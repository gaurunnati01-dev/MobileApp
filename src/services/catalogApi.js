const DUMMY_JSON_BASE = 'https://dummyjson.com';
const FAKESTORE_BASE = 'https://fakestoreapi.com';
const POSTAL_PIN_BASE = 'https://api.postalpincode.in/pincode';

export const STORE_CATEGORIES = [
  { id: 'All', label: 'All Storefront', query: '' },
  { id: 'Smartphones & Tech', label: 'Mobiles & Tech', query: 'smartphones' },
  { id: 'Laptops & Audio', label: 'Laptops & Audio', query: 'laptops' },
  { id: 'Fashion & Apparel', label: 'Fashion & Watches', query: 'fashion' },
  { id: 'Home & Living', label: 'Home & Kitchen', query: 'home' },
  { id: 'Accessories', label: 'Mobile Accessories', query: 'accessories' },
  { id: 'Daily Essentials', label: 'Beauty & Essentials', query: 'essentials' },
];

const CATEGORY_PALETTE = {
  'Smartphones & Tech': { bg: '#F7EFE6', fg: '#C85A17', badge: '5G TECH' },
  'Laptops & Audio': { bg: '#EDF3FA', fg: '#1D4ED8', badge: 'PRO GEAR' },
  'Fashion & Apparel': { bg: '#F5EEFA', fg: '#6D28D9', badge: 'STUDIO WEAR' },
  'Home & Living': { bg: '#EBF5EF', fg: '#1B5E3A', badge: 'HOME CRAFT' },
  Accessories: { bg: '#FEF4E6', fg: '#B45309', badge: 'ESSENTIALS' },
  'Daily Essentials': { bg: '#FCEEF1', fg: '#BE185D', badge: 'DAILY CARE' },
};

export function getProductFallbackSvg(product) {
  const cat = product?.category || 'Daily Essentials';
  const theme = CATEGORY_PALETTE[cat] || CATEGORY_PALETTE['Daily Essentials'];
  const shortTitle = String(product?.name || 'U-GAUR Product')
    .replace(/[<>&"]/g, '')
    .slice(0, 26);
  const brand = String(product?.brand || 'U-GAUR Assured')
    .replace(/[<>&"]/g, '')
    .slice(0, 18);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320">
    <rect width="420" height="320" rx="22" fill="${theme.bg}"/>
    <circle cx="210" cy="130" r="66" fill="#FFFFFF" stroke="${theme.fg}" stroke-opacity="0.22" stroke-width="2"/>
    <rect x="178" y="96" width="64" height="68" rx="14" fill="${theme.fg}" fill-opacity="0.12" stroke="${theme.fg}" stroke-width="3"/>
    <circle cx="210" cy="130" r="12" fill="${theme.fg}"/>
    <rect x="145" y="218" width="130" height="22" rx="11" fill="${theme.fg}" fill-opacity="0.14"/>
    <text x="210" y="233" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="${theme.fg}" text-anchor="middle">${theme.badge} · ${brand}</text>
    <text x="210" y="268" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#1B1917" text-anchor="middle">${shortTitle}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachVariantChoices(category = '', basePrice = 999) {
  if (category === 'Smartphones & Tech' || category === 'Laptops & Audio') {
    return {
      variantLabel: 'Configuration',
      variants: [
        { label: '128GB · 8GB', priceDelta: 0 },
        { label: '256GB · 12GB', priceDelta: Math.round(basePrice * 0.08) },
        { label: '512GB · 16GB', priceDelta: Math.round(basePrice * 0.16) },
      ],
      colors: ['Titanium Black', 'Silver Mist', 'Burnt Copper'],
    };
  }
  if (category === 'Fashion & Apparel') {
    return {
      variantLabel: 'Size',
      variants: [
        { label: 'S', priceDelta: 0 },
        { label: 'M', priceDelta: 0 },
        { label: 'L', priceDelta: 0 },
        { label: 'XL', priceDelta: 0 },
      ],
      colors: ['Espresso Check', 'Warm Ivory', 'Slate Indigo'],
    };
  }
  return {
    variantLabel: 'Edition',
    variants: [
      { label: 'Standard Pack', priceDelta: 0 },
      { label: 'Pro Care Bundle', priceDelta: 499 },
    ],
    colors: ['Obsidian', 'Warm Sand', 'Sage Green'],
  };
}

export const FALLBACK_PRODUCTS = [
  {
    _id: 'ug-101',
    id: 'ug-101',
    name: 'iPhone 15 Pro Titanium 5G (A17 Pro)',
    brand: 'Apple',
    category: 'Smartphones & Tech',
    price: 118990,
    mrp: 134900,
    discountPercentage: 12,
    rating: 4.8,
    stock: 22,
    claimedPercent: 78,
    image: 'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
      'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/2.png',
    ],
    description: 'Aerospace-grade titanium frame with A17 Pro chip, 48MP Pro camera, and USB-C fast data.',
    warrantyInformation: '1 Year Apple Care India Warranty',
    shippingInformation: 'Free Express Delivery by Tomorrow',
    returnPolicy: '7-Day Service Center Replacement',
    assured: true,
    ...attachVariantChoices('Smartphones & Tech', 118990),
    reviews: [
      { reviewerName: 'Aarav Mehta', rating: 5, comment: 'Genuine sealed box and super crisp OLED brightness.', date: '2026-10-12' },
    ],
  },
  {
    _id: 'ug-102',
    id: 'ug-102',
    name: 'MacBook Pro 14 M3 Pro Liquid XDR',
    brand: 'Apple',
    category: 'Laptops & Audio',
    price: 169900,
    mrp: 199900,
    discountPercentage: 15,
    rating: 4.9,
    stock: 11,
    claimedPercent: 64,
    image: 'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/1.png',
    ],
    description: 'Liquid Retina XDR display, 18-hour battery life, MagSafe 3 fast charge, and studio mics.',
    warrantyInformation: '1 Year Onsite Official Warranty',
    shippingInformation: 'Insured Priority Delivery',
    returnPolicy: '7-Day Sealed Return',
    assured: true,
    ...attachVariantChoices('Laptops & Audio', 169900),
    reviews: [],
  },
  {
    _id: 'ug-103',
    id: 'ug-103',
    name: 'Studio ANC Wireless Over-Ear Headphones',
    brand: 'SoundCore Pro',
    category: 'Laptops & Audio',
    price: 19990,
    mrp: 29990,
    discountPercentage: 33,
    rating: 4.7,
    stock: 29,
    claimedPercent: 86,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    ],
    description: 'Hybrid active noise cancellation, spatial audio stage, and 38 hours wireless playback.',
    warrantyInformation: '1 Year India Replacement Warranty',
    shippingInformation: 'Same-Day Hub Dispatch',
    returnPolicy: '7-Day Easy Replacement',
    assured: true,
    ...attachVariantChoices('Laptops & Audio', 19990),
    reviews: [],
  },
  {
    _id: 'ug-104',
    id: 'ug-104',
    name: 'U-GAUR Merino Textured Overshirt Jacket',
    brand: 'U-GAUR Studio',
    category: 'Fashion & Apparel',
    price: 2499,
    mrp: 4299,
    discountPercentage: 42,
    rating: 4.6,
    stock: 46,
    claimedPercent: 81,
    image: 'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    ],
    description: 'Heavyweight brushed cotton-merino overshirt tailored for layered urban commutes.',
    warrantyInformation: '30-Day Size Exchange Guarantee',
    shippingInformation: 'Free Delivery above ₹499',
    returnPolicy: '30-Day Wardrobe Return',
    assured: true,
    ...attachVariantChoices('Fashion & Apparel', 2499),
    reviews: [],
  },
  {
    _id: 'ug-105',
    id: 'ug-105',
    name: 'Chronograph Sapphire Edition Smartwatch',
    brand: 'Apple',
    category: 'Fashion & Apparel',
    price: 36900,
    mrp: 45900,
    discountPercentage: 20,
    rating: 4.8,
    stock: 14,
    claimedPercent: 58,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    ],
    description: 'Always-on sapphire OLED dial, dual-frequency GPS, and sleep/ECG telemetry.',
    warrantyInformation: '1 Year Manufacturer Warranty',
    shippingInformation: 'Express Delivery Eligible',
    returnPolicy: '7-Day Easy Replacement',
    assured: true,
    ...attachVariantChoices('Fashion & Apparel', 36900),
    reviews: [],
  },
  {
    _id: 'ug-106',
    id: 'ug-106',
    name: 'Artisan Borosilicate Pour-Over Kettle & Carafe',
    brand: 'Hearth & Clay',
    category: 'Home & Living',
    price: 2799,
    mrp: 4499,
    discountPercentage: 38,
    rating: 4.6,
    stock: 31,
    claimedPercent: 72,
    image: 'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    ],
    description: 'Thermal-shock resistant borosilicate brewer crafted for clean morning pour-overs.',
    warrantyInformation: '2 Year Kitchen Hardware Warranty',
    shippingInformation: 'Free Delivery above ₹499',
    returnPolicy: '7-Day Easy Replacement',
    assured: true,
    ...attachVariantChoices('Home & Living', 2799),
    reviews: [],
  },
  {
    _id: 'ug-107',
    id: 'ug-107',
    name: 'MagSafe Qi2 15W Wireless Battery Pack',
    brand: 'Anker',
    category: 'Accessories',
    price: 3299,
    mrp: 4999,
    discountPercentage: 34,
    rating: 4.6,
    stock: 54,
    claimedPercent: 91,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20MagSafe%20Battery%20Pack/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20MagSafe%20Battery%20Pack/1.png',
    ],
    description: 'Qi2 magnetic snap battery and desk pass-through charger with thermal protection.',
    warrantyInformation: '18-Month Replacement Warranty',
    shippingInformation: 'Same-Day Hub Dispatch',
    returnPolicy: '7-Day Easy Replacement',
    assured: true,
    ...attachVariantChoices('Accessories', 3299),
    reviews: [],
  },
  {
    _id: 'ug-108',
    id: 'ug-108',
    name: 'Botanical Ceramide Barrier Repair Complex (50ml)',
    brand: 'Verity Labs',
    category: 'Daily Essentials',
    price: 1199,
    mrp: 1799,
    discountPercentage: 33,
    rating: 4.7,
    stock: 62,
    claimedPercent: 69,
    image: 'https://cdn.dummyjson.com/products/images/skin-care/Attitude%20Super%20Leaves%20Hand%20Soap/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/skin-care/Attitude%20Super%20Leaves%20Hand%20Soap/1.png',
    ],
    description: 'Fragrance-free hyaluronic & ceramide formula dermatologist-tested for humid climates.',
    warrantyInformation: 'Seal-Verified Original Formulation',
    shippingInformation: 'Free Delivery above ₹499',
    returnPolicy: '7-Day Easy Replacement',
    assured: true,
    ...attachVariantChoices('Daily Essentials', 1199),
    reviews: [],
  },
  {
    _id: 'ug-109',
    id: 'ug-109',
    name: 'Samsung Galaxy S24 Ultra 5G AI',
    brand: 'Samsung',
    category: 'Smartphones & Tech',
    price: 114999,
    mrp: 134999,
    discountPercentage: 15,
    rating: 4.8,
    stock: 19,
    claimedPercent: 74,
    image: 'https://cdn.dummyjson.com/products/images/smartphones/Samsung%20Galaxy%20S10/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/smartphones/Samsung%20Galaxy%20S10/1.png',
    ],
    description: '200MP Quad Telephoto Camera, built-in S Pen, QHD+ 120Hz AMOLED, and Titanium armor.',
    warrantyInformation: '1 Year Samsung India Warranty',
    shippingInformation: 'Express Tomorrow Eligible',
    returnPolicy: '7-Day Service Center Replacement',
    assured: true,
    ...attachVariantChoices('Smartphones & Tech', 114999),
    reviews: [],
  },
  {
    _id: 'ug-110',
    id: 'ug-110',
    name: 'Minimalist Leather Everyday Weekender Tote',
    brand: 'Atelier Loom',
    category: 'Fashion & Apparel',
    price: 3899,
    mrp: 6499,
    discountPercentage: 40,
    rating: 4.5,
    stock: 21,
    claimedPercent: 62,
    image: 'https://cdn.dummyjson.com/products/images/womens-bags/Blue%20Women%27s%20Handbag/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/womens-bags/Blue%20Women%27s%20Handbag/1.png',
    ],
    description: 'Padded 14-inch laptop sleeve, brass zip hardware, and water-repellent pebble grain.',
    warrantyInformation: '1 Year Stitching Warranty',
    shippingInformation: 'Free Delivery above ₹499',
    returnPolicy: '30-Day Easy Return',
    assured: true,
    ...attachVariantChoices('Fashion & Apparel', 3899),
    reviews: [],
  },
  {
    _id: 'ug-111',
    id: 'ug-111',
    name: 'Nordic Solid Oak Work Desk Lamp',
    brand: 'Kanso Home',
    category: 'Home & Living',
    price: 2199,
    mrp: 3299,
    discountPercentage: 33,
    rating: 4.6,
    stock: 27,
    claimedPercent: 55,
    image: 'https://cdn.dummyjson.com/products/images/home-decoration/Decoration%20Swing%20Arm/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/home-decoration/Decoration%20Swing%20Arm/1.png',
    ],
    description: '3-tone stepless warm dimmer engineered for late-night reading without blue glare.',
    warrantyInformation: '2 Year Electrical Warranty',
    shippingInformation: 'Free Delivery above ₹499',
    returnPolicy: '7-Day Replacement',
    assured: true,
    ...attachVariantChoices('Home & Living', 2199),
    reviews: [],
  },
  {
    _id: 'ug-112',
    id: 'ug-112',
    name: 'USB-C 100W GaN Dual-Port Turbo Charger',
    brand: 'Belkin',
    category: 'Accessories',
    price: 2499,
    mrp: 3999,
    discountPercentage: 38,
    rating: 4.7,
    stock: 44,
    claimedPercent: 89,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Selfie%20Stick%20Monopod/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Selfie%20Stick%20Monopod/1.png',
    ],
    description: 'Compact GaN wall adapter simultaneously fast-charging laptops & phones safely.',
    warrantyInformation: '2 Year Belkin Safety Warranty',
    shippingInformation: 'Same-Day Dispatch',
    returnPolicy: '7-Day Replacement',
    assured: true,
    ...attachVariantChoices('Accessories', 2499),
    reviews: [],
  },
];

function mapCategory(rawCategory = '') {
  const c = String(rawCategory).toLowerCase();
  if (c.includes('smartphone') || c.includes('tablet')) return 'Smartphones & Tech';
  if (c.includes('laptop') || c.includes('electronic')) return 'Laptops & Audio';
  if (c.includes('mobile-accessories')) return 'Accessories';
  if (
    c.includes('shirt') ||
    c.includes('dress') ||
    c.includes('shoe') ||
    c.includes('watch') ||
    c.includes('bag') ||
    c.includes('sunglass') ||
    c.includes('tops') ||
    c.includes('jewel') ||
    c.includes('clothing')
  ) {
    return 'Fashion & Apparel';
  }
  if (c.includes('home') || c.includes('kitchen') || c.includes('furniture')) {
    return 'Home & Living';
  }
  return 'Daily Essentials';
}

export function normalizeProduct(raw, prefixId = '') {
  const usdPrice = Number(raw.price) || 19;
  const priceInr = Math.max(299, Math.round(usdPrice * 84));
  const discount = Math.max(8, Math.min(62, Math.round(Number(raw.discountPercentage) || 18)));
  const mrpInr = Math.round(priceInr / (1 - discount / 100));
  const mappedCat = mapCategory(raw.category);
  const images =
    Array.isArray(raw.images) && raw.images.length
      ? raw.images
      : [raw.thumbnail || raw.image].filter(Boolean);

  const rawId = `${prefixId}${raw.id || raw._id}`;

  return {
    _id: rawId,
    id: rawId,
    name: raw.title || raw.name,
    brand: raw.brand || 'U-GAUR Assured',
    category: mappedCat,
    rawCategory: raw.category || 'general',
    price: priceInr,
    mrp: mrpInr,
    discountPercentage: discount,
    rating: Number((raw.rating?.rate || raw.rating || 4.4).toFixed(1)),
    stock: raw.stock ?? 22,
    claimedPercent: Math.min(94, 48 + ((Number(String(raw.id).replace(/\D/g, '')) || 5) * 7) % 45),
    image: raw.thumbnail || images[0] || FALLBACK_PRODUCTS[0].image,
    images: images.length ? images : [FALLBACK_PRODUCTS[0].image],
    description: raw.description || 'Verified product backed by U-GAUR Buyer Protection.',
    warrantyInformation: raw.warrantyInformation || '1 Year U-GAUR Service Warranty',
    shippingInformation: raw.shippingInformation || 'Free Express Delivery above ₹499',
    returnPolicy: raw.returnPolicy || '7-Day Easy Replacement Policy',
    reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
    assured: (raw.rating?.rate || raw.rating || 4.4) >= 3.8,
    ...attachVariantChoices(mappedCat, priceInr),
  };
}

export async function fetchCatalogProducts(searchQuery = '') {
  const q = searchQuery.trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    if (q) {
      const res = await fetch(
        `${DUMMY_JSON_BASE}/products/search?q=${encodeURIComponent(q)}&limit=60`,
        { signal: controller.signal }
      );
      clearTimeout(timer);
      if (!res.ok) throw new Error(`Search ${res.status}`);
      const data = await res.json();
      const list = Array.isArray(data?.products) ? data.products.map((p) => normalizeProduct(p)) : [];
      return { products: list.length ? list : FALLBACK_PRODUCTS, source: list.length ? 'live-api' : 'fallback' };
    }

    const [dummyRes, fakeRes] = await Promise.allSettled([
      fetch(`${DUMMY_JSON_BASE}/products?limit=194`, { signal: controller.signal }).then((r) =>
        r.ok ? r.json() : Promise.reject(new Error('DummyJSON error'))
      ),
      fetch(`${FAKESTORE_BASE}/products`, { signal: controller.signal }).then((r) =>
        r.ok ? r.json() : Promise.reject(new Error('FakeStore error'))
      ),
    ]);
    clearTimeout(timer);

    const combined = [];
    if (dummyRes.status === 'fulfilled' && Array.isArray(dummyRes.value?.products)) {
      combined.push(...dummyRes.value.products.map((p) => normalizeProduct(p)));
    }
    if (fakeRes.status === 'fulfilled' && Array.isArray(fakeRes.value)) {
      combined.push(...fakeRes.value.map((p) => normalizeProduct(p, 'fs-')));
    }

    // Prioritize Electronics, Fashion & Home first like Amazon/Flipkart frontpages
    const weight = {
      'Smartphones & Tech': 1,
      'Laptops & Audio': 2,
      Accessories: 3,
      'Fashion & Apparel': 4,
      'Home & Living': 5,
      'Daily Essentials': 6,
    };
    combined.sort((a, b) => {
      const aFs = String(a._id).startsWith('fs-') ? 1 : 0;
      const bFs = String(b._id).startsWith('fs-') ? 1 : 0;
      if (aFs !== bFs) return aFs - bFs;
      return (weight[a.category] || 9) - (weight[b.category] || 9);
    });

    return {
      products: combined.length >= 25 ? combined : [...FALLBACK_PRODUCTS, ...combined],
      source: combined.length ? 'live-api' : 'fallback',
    };
  } catch {
    clearTimeout(timer);
    const lower = q.toLowerCase();
    const filtered = lower
      ? FALLBACK_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(lower) ||
            (p.brand || '').toLowerCase().includes(lower) ||
            p.category.toLowerCase().includes(lower)
        )
      : FALLBACK_PRODUCTS;
    return { products: filtered, source: 'fallback' };
  }
}

export async function fetchProductById(id) {
  const cleanId = String(id || '').trim();
  const localMatch = FALLBACK_PRODUCTS.find((p) => p._id === cleanId || p.id === cleanId);
  if (localMatch && cleanId.startsWith('ug-')) {
    return { product: localMatch, source: 'fallback' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const isFakeStore = cleanId.startsWith('fs-');
    const url = isFakeStore
      ? `${FAKESTORE_BASE}/products/${encodeURIComponent(cleanId.replace(/^fs-/, ''))}`
      : `${DUMMY_JSON_BASE}/products/${encodeURIComponent(cleanId)}`;

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`Product ${res.status}`);
    const raw = await res.json();
    if (!raw || !raw.id) throw new Error('Invalid product payload');
    return { product: normalizeProduct(raw, isFakeStore ? 'fs-' : ''), source: 'live-api' };
  } catch {
    clearTimeout(timer);
    return { product: localMatch || FALLBACK_PRODUCTS[0], source: 'fallback' };
  }
}

export async function searchProductsAutocomplete(query) {
  const q = String(query || '').trim();
  if (q.length < 2) return [];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`${DUMMY_JSON_BASE}/products/search?q=${encodeURIComponent(q)}&limit=6`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error('Search failed');
    const data = await res.json();
    return Array.isArray(data?.products) ? data.products.map((p) => normalizeProduct(p)) : [];
  } catch {
    clearTimeout(timer);
    const lower = q.toLowerCase();
    return FALLBACK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        (p.brand || '').toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower)
    ).slice(0, 6);
  }
}

export function checkPincodeServiceability(pincode) {
  const clean = String(pincode || '').replace(/\D/g, '');
  if (clean.length !== 6) {
    return {
      valid: false,
      message: 'Enter a valid 6-digit Indian pincode (e.g. 560001 or 244001).',
    };
  }
  const firstDigit = Number(clean[0]);
  const isMetro = ['1', '2', '4', '5'].includes(String(firstDigit));
  return {
    valid: true,
    pincode: clean,
    city: clean === '560001' ? 'Bengaluru' : clean === '244001' ? 'Moradabad' : 'India Express Zone',
    state: clean === '560001' ? 'Karnataka' : clean === '244001' ? 'Uttar Pradesh' : '',
    eta: isMetro ? 'Tomorrow by 9 PM' : 'In 2–3 business days',
    codAvailable: true,
    freeShippingAbove: 499,
    hub: isMetro ? 'Regional Express Fulfillment Hub' : 'National Surface & Air Partner',
    source: 'heuristic',
  };
}

export async function lookupPincodeLive(pincode) {
  const base = checkPincodeServiceability(pincode);
  if (!base.valid) return base;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`${POSTAL_PIN_BASE}/${base.pincode}`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return base;
    const json = await res.json();
    const first = Array.isArray(json) ? json[0] : null;
    const po = first?.Status === 'Success' && Array.isArray(first.PostOffice) ? first.PostOffice[0] : null;
    if (!po) return base;

    const district = po.District || po.Block || base.city;
    const state = po.State || '';
    const isMetroHub = ['Delhi', 'Maharashtra', 'Karnataka', 'Telangana', 'Tamil Nadu', 'Uttar Pradesh'].includes(state);

    return {
      valid: true,
      pincode: base.pincode,
      city: district,
      state,
      postOffice: po.Name,
      eta: isMetroHub ? 'Tomorrow by 9 PM' : 'In 2–3 business days',
      codAvailable: true,
      freeShippingAbove: 499,
      hub: `${po.Name} (${district}, ${state})`,
      source: 'postal-api',
    };
  } catch {
    clearTimeout(timer);
    return base;
  }
}
