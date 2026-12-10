const DUMMY_JSON_BASE = 'https://dummyjson.com';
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

export const FALLBACK_PRODUCTS = [
  {
    _id: 'ug-101',
    id: 'ug-101',
    name: 'iPhone 15 Pro Titanium 256GB (Natural Titanium)',
    brand: 'Apple',
    category: 'Smartphones & Tech',
    price: 118990,
    mrp: 134900,
    discountPercentage: 12,
    rating: 4.8,
    stock: 22,
    image: 'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
      'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/2.png',
      'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/3.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
    description: 'Aerospace-grade titanium design with A17 Pro chip, 48MP main Pro camera system, and USB-C.',
    warrantyInformation: '1 Year Apple Care India Warranty · 7-Day Service Replacement',
    shippingInformation: 'Free Express Delivery by Tomorrow',
    reviews: [
      { reviewerName: 'Aarav Mehta', rating: 5, comment: 'Genuine sealed box and delivered next morning.', date: '2026-09-12' },
      { reviewerName: 'Sneha Nair', rating: 5, comment: 'Camera stability and battery backup are noticeably better.', date: '2026-10-03' },
    ],
  },
  {
    _id: 'ug-102',
    id: 'ug-102',
    name: 'MacBook Pro 14 M3 Pro (18GB / 512GB SSD)',
    brand: 'Apple',
    category: 'Laptops & Audio',
    price: 169900,
    mrp: 199900,
    discountPercentage: 15,
    rating: 4.9,
    stock: 11,
    image: 'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/1.png',
      'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/2.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/1.png',
    description: 'Liquid Retina XDR display, 18-hour battery, MagSafe 3 fast charge, and studio-grade mics.',
    warrantyInformation: '1 Year Onsite Official Warranty',
    shippingInformation: 'Insured Priority Delivery',
    reviews: [
      { reviewerName: 'Rohan Verma', rating: 5, comment: 'No-cost EMI + GST invoice worked seamlessly for our studio.', date: '2026-08-21' },
    ],
  },
  {
    _id: 'ug-103',
    id: 'ug-103',
    name: 'Studio ANC Wireless Over-Ear Headphones',
    brand: 'SoundCore Pro',
    category: 'Laptops & Audio',
    price: 21990,
    mrp: 29990,
    discountPercentage: 27,
    rating: 4.7,
    stock: 29,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    description: 'Hybrid active noise cancellation, spatial sound stage, and 38 hours wireless playback.',
    warrantyInformation: '1 Year India Replacement Warranty',
    shippingInformation: 'Same-Day Hub Dispatch',
    reviews: [],
  },
  {
    _id: 'ug-104',
    id: 'ug-104',
    name: 'U-GAUR Merino Textured Overshirt Jacket',
    brand: 'U-GAUR Studio',
    category: 'Fashion & Apparel',
    price: 2699,
    mrp: 4299,
    discountPercentage: 37,
    rating: 4.5,
    stock: 46,
    image: 'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    description: 'Heavyweight brushed cotton-merino overshirt tailored for layered daily wear.',
    warrantyInformation: '30-Day Easy Size Exchange & Return',
    shippingInformation: 'Free Delivery above ₹499',
    reviews: [],
  },
  {
    _id: 'ug-105',
    id: 'ug-105',
    name: 'Chronograph Ceramic Edition Smartwatch',
    brand: 'Apple',
    category: 'Fashion & Apparel',
    price: 38900,
    mrp: 45900,
    discountPercentage: 15,
    rating: 4.8,
    stock: 14,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    description: 'Always-on sapphire OLED dial, dual-frequency GPS, and sleep/ECG telemetry.',
    warrantyInformation: '1 Year Manufacturer Warranty',
    shippingInformation: 'Express Delivery Eligible',
    reviews: [],
  },
  {
    _id: 'ug-106',
    id: 'ug-106',
    name: 'Artisan Borosilicate Pour-Over Kettle & Carafe',
    brand: 'Hearth & Clay',
    category: 'Home & Living',
    price: 2999,
    mrp: 4499,
    discountPercentage: 33,
    rating: 4.6,
    stock: 31,
    image: 'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    description: 'Thermal-shock resistant borosilicate brewer crafted for clean morning pour-overs.',
    warrantyInformation: '2 Year Kitchen Hardware Warranty',
    shippingInformation: 'Free Delivery above ₹499',
    reviews: [],
  },
  {
    _id: 'ug-107',
    id: 'ug-107',
    name: 'MagSafe 15W Fast Charging Pad & Aluminum Stand',
    brand: 'Anker',
    category: 'Accessories',
    price: 3499,
    mrp: 4999,
    discountPercentage: 30,
    rating: 4.6,
    stock: 54,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20MagSafe%20Battery%20Pack/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20MagSafe%20Battery%20Pack/1.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20MagSafe%20Battery%20Pack/1.png',
    description: 'Qi2 magnetic snap battery and desk pass-through charger with thermal protection.',
    warrantyInformation: '18-Month Replacement Warranty',
    shippingInformation: 'Same-Day Hub Dispatch',
    reviews: [],
  },
  {
    _id: 'ug-108',
    id: 'ug-108',
    name: 'Botanical Ceramide Barrier Repair Serum (50ml)',
    brand: 'Verity Labs',
    category: 'Daily Essentials',
    price: 1299,
    mrp: 1799,
    discountPercentage: 28,
    rating: 4.7,
    stock: 62,
    image: 'https://cdn.dummyjson.com/products/images/skin-care/Attitude%20Super%20Leaves%20Hand%20Soap/1.png',
    images: [
      'https://cdn.dummyjson.com/products/images/skin-care/Attitude%20Super%20Leaves%20Hand%20Soap/1.png',
    ],
    thumbnail: 'https://cdn.dummyjson.com/products/images/skin-care/Attitude%20Super%20Leaves%20Hand%20Soap/1.png',
    description: 'Fragrance-free hyaluronic & ceramide complex dermatologist-tested for humid climates.',
    warrantyInformation: 'Seal-Verified Original Formulation',
    shippingInformation: 'Free Delivery above ₹499',
    reviews: [],
  },
];

function mapCategory(rawCategory = '') {
  const c = String(rawCategory).toLowerCase();
  if (c.includes('smartphone') || c.includes('tablet')) return 'Smartphones & Tech';
  if (c.includes('laptop')) return 'Laptops & Audio';
  if (c.includes('mobile-accessories')) return 'Accessories';
  if (
    c.includes('shirt') ||
    c.includes('dress') ||
    c.includes('shoe') ||
    c.includes('watch') ||
    c.includes('bag') ||
    c.includes('sunglass') ||
    c.includes('tops') ||
    c.includes('jewel')
  ) {
    return 'Fashion & Apparel';
  }
  if (c.includes('home') || c.includes('kitchen') || c.includes('furniture')) {
    return 'Home & Living';
  }
  return 'Daily Essentials';
}

export function normalizeProduct(raw) {
  const usdPrice = Number(raw.price) || 19;
  const priceInr = Math.max(299, Math.round(usdPrice * 84));
  const discount = Math.max(5, Math.min(65, Math.round(Number(raw.discountPercentage) || 12)));
  const mrpInr = Math.round(priceInr / (1 - discount / 100));
  const images =
    Array.isArray(raw.images) && raw.images.length
      ? raw.images
      : [raw.thumbnail || raw.image || FALLBACK_PRODUCTS[0].image];

  return {
    _id: String(raw.id || raw._id),
    id: String(raw.id || raw._id),
    name: raw.title || raw.name,
    brand: raw.brand || 'U-GAUR Assured',
    category: mapCategory(raw.category),
    rawCategory: raw.category || 'general',
    price: priceInr,
    mrp: mrpInr,
    discountPercentage: discount,
    rating: Number((raw.rating || 4.4).toFixed(1)),
    stock: raw.stock ?? 18,
    image: raw.thumbnail || images[0],
    images,
    description: raw.description || 'Verified product backed by U-GAUR Buyer Protection.',
    warrantyInformation: raw.warrantyInformation || '1 Year U-GAUR Service Warranty',
    shippingInformation: raw.shippingInformation || 'Free Express Delivery above ₹499',
    returnPolicy: raw.returnPolicy || '7-Day Easy Replacement Policy',
    reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
    assured: (raw.rating || 4.4) >= 3.8,
  };
}

export async function fetchCatalogProducts(searchQuery = '') {
  try {
    const q = searchQuery.trim();
    const url = q
      ? `${DUMMY_JSON_BASE}/products/search?q=${encodeURIComponent(q)}&limit=40`
      : `${DUMMY_JSON_BASE}/products?limit=60`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`Catalog API ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data?.products) ? data.products.map(normalizeProduct) : [];
    return {
      products: list.length ? list : FALLBACK_PRODUCTS,
      source: list.length ? 'live-api' : 'fallback',
    };
  } catch {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? FALLBACK_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            (p.brand || '').toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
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

  try {
    const res = await fetch(`${DUMMY_JSON_BASE}/products/${encodeURIComponent(cleanId)}`);
    if (!res.ok) throw new Error(`Product ${res.status}`);
    const raw = await res.json();
    if (!raw || !raw.id) throw new Error('Invalid product payload');
    return { product: normalizeProduct(raw), source: 'live-api' };
  } catch {
    return {
      product: localMatch || FALLBACK_PRODUCTS[0],
      source: 'fallback',
    };
  }
}

export async function searchProductsAutocomplete(query) {
  const q = String(query || '').trim();
  if (q.length < 2) return [];
  try {
    const res = await fetch(`${DUMMY_JSON_BASE}/products/search?q=${encodeURIComponent(q)}&limit=6`);
    if (!res.ok) throw new Error('Search failed');
    const data = await res.json();
    return Array.isArray(data?.products) ? data.products.map(normalizeProduct) : [];
  } catch {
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

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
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
    return base;
  }
}
