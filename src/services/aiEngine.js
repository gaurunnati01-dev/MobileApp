/**
 * U-GAUR AI Engineering Service Layer
 * - Content-based TF-IDF / Cosine Similarity Recommender
 * - Semantic & Intent Search Ranker
 * - Live FX Rate Service (Frankfurter free API + deterministic fallback)
 */

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'your', 'you', 'are', 'our',
]);

function tokenize(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

function buildFeatureVector(product) {
  const vec = new Map();
  const addTokens = (tokens, weight) => {
    for (const t of tokens) {
      vec.set(t, (vec.get(t) || 0) + weight);
    }
  };
  addTokens(tokenize(product.category), 3.0);
  addTokens(tokenize(product.brand), 2.5);
  addTokens(tokenize(product.name), 2.0);
  addTokens(tokenize(product.description), 1.0);
  return vec;
}

function cosineSimilarity(vecA, vecB) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const [k, v] of vecA.entries()) {
    normA += v * v;
    if (vecB.has(k)) dot += v * vecB.get(k);
  }
  for (const v of vecB.values()) normB += v * v;
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Recommend top-K similar products using weighted cosine similarity + price-tier proximity.
 */
export function recommendSimilarProducts(targetProduct, catalog = [], topK = 4) {
  if (!targetProduct || !Array.isArray(catalog) || catalog.length === 0) return [];
  const targetVec = buildFeatureVector(targetProduct);
  const targetPrice = Number(targetProduct.price || 1);

  return catalog
    .filter((p) => String(p._id) !== String(targetProduct._id))
    .map((candidate) => {
      const sim = cosineSimilarity(targetVec, buildFeatureVector(candidate));
      const priceRatio = Math.min(targetPrice, Number(candidate.price || 1)) /
        Math.max(targetPrice, Number(candidate.price || 1));
      const score = sim * 0.8 + priceRatio * 0.2;
      return { product: candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((entry) => entry.product);
}

/**
 * Semantic & intent-weighted search ranker.
 */
export function rankSearchResults(query, catalog = []) {
  const tokens = tokenize(query);
  if (tokens.length === 0) return catalog;
  return catalog
    .map((p) => {
      const hay = `${p.name} ${p.brand || ''} ${p.category} ${p.description || ''}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if ((p.name || '').toLowerCase().includes(tok)) score += 3;
        if ((p.brand || '').toLowerCase().includes(tok)) score += 2.5;
        if ((p.category || '').toLowerCase().includes(tok)) score += 2;
        if (hay.includes(tok)) score += 1;
      }
      return { product: p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.product);
}

/**
 * Free Frankfurter FX API (no API key required) with deterministic fallback.
 */
export async function fetchInrRates() {
  const fallback = { USD: 0.0119, EUR: 0.011, source: 'fallback' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=INR&to=USD,EUR', {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    const data = await res.json();
    if (!data?.rates?.USD) return fallback;
    return {
      USD: data.rates.USD,
      EUR: data.rates.EUR || fallback.EUR,
      source: 'frankfurter-api',
    };
  } catch {
    clearTimeout(timer);
    return fallback;
  }
}
