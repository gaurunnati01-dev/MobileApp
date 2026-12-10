const DUMMY_JSON_BASE = 'https://dummyjson.com';

const FALLBACK_PRODUCTS = [
  {
    _id: 'ug-101',
    id: 'ug-101',
    name: 'Nothing Phone (2a) Plus 5G (12GB / 256GB)',
    brand: 'Nothing',
    category: 'Smartphones & Tech',
    price: 27999,
    mrp: 31999,
    discountPercentage: 13,
    rating: 4.6,
    stock: 28,
    image: 'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
    thumbnail: 'https://cdn.dummyjson.com/products/images/smartphones/iPhone%2013%20Pro/1.png',
    description: 'Glyph Interface, 50MP dual OIS camera, Dimensity 7350 Pro 5G, and clean OS experience.',
    warrantyInformation: '1 Year Manufacturer Warranty · 7-Day Replacement',
    shippingInformation: 'Free Express Delivery by Tomorrow',
  },
  {
    _id: 'ug-102',
    id: 'ug-102',
    name: 'Sony WH-1000XM5 Wireless ANC Headphones',
    brand: 'Sony',
    category: 'Smartphones & Tech',
    price: 24990,
    mrp: 34990,
    discountPercentage: 29,
    rating: 4.8,
    stock: 15,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    thumbnail: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/1.png',
    description: 'Industry-leading active noise cancellation, 30-hour battery life, multipoint Bluetooth.',
    warrantyInformation: '1 Year Official India Warranty',
    shippingInformation: 'Free Scheduled Delivery',
  },
  {
    _id: 'ug-103',
    id: 'ug-103',
    name: 'U-GAUR Merino Textured Overshirt Jacket',
    brand: 'U-GAUR Studio',
    category: 'Fashion & Apparel',
    price: 2899,
    mrp: 4599,
    discountPercentage: 37,
    rating: 4.5,
    stock: 42,
    image: 'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    thumbnail: 'https://cdn.dummyjson.com/products/images/mens-shirts/Blue%20&%20Black%20Check%20Shirt/1.png',
    description: 'Heavyweight brushed twill overshirt cut for layered urban commutes.',
    warrantyInformation: '30-Day Hassle-Free Return & Exchange',
    shippingInformation: 'Same-Day Dispatch',
  },
  {
    _id: 'ug-104',
    id: 'ug-104',
    name: 'Apple Watch Series 10 GPS 46mm',
    brand: 'Apple',
    category: 'Smartphones & Tech',
    price: 44900,
    mrp: 49900,
    discountPercentage: 10,
    rating: 4.9,
    stock: 9,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    thumbnail: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.png',
    description: 'Thinnest Retina OLED watch display, sleep apnea tracking, 50m water resistance.',
    warrantyInformation: '1 Year Apple Care Standard',
    shippingInformation: 'Priority Secured Delivery',
  },
  {
    _id: 'ug-105',
    id: 'ug-105',
    name: 'Artisan Espresso Pour-Over Kettles & Set',
    brand: 'Hearth & Clay',
    category: 'Home & Living',
    price: 3499,
    mrp: 4999,
    discountPercentage: 30,
    rating: 4.7,
    stock: 19,
    image: 'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    thumbnail: 'https://cdn.dummyjson.com/products/images/kitchen-accessories/Glass%20Measuring%20Jug/1.png',
    description: 'Precision stainless thermal kettle engineered for temperature-stable morning brews.',
    warrantyInformation: '2 Year Kitchen Hardware Warranty',
    shippingInformation: 'Free Delivery above ₹499',
  },
  {
    _id: 'ug-106',
    id: 'ug-106',
    name: 'Anker MagGo 10000mAh Qi2 Fast Power Bank',
    brand: 'Anker',
    category: 'Accessories',
    price: 4299,
    mrp: 5999,
    discountPercentage: 28,
    rating: 4.6,
    stock: 35,
    image: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Selfie%20Stick%20Monopod/1.png',
    thumbnail: 'https://cdn.dummyjson.com/products/images/mobile-accessories/Selfie%20Stick%20Monopod/1.png',
    description: '15W certified magnetic fast charging with smart thermal LCD telemetry.',
    warrantyInformation: '18-Month Replacement Warranty',
    shippingInformation: 'Express Tomorrow Eligible',
  },
];

function mapCategory(rawCategory = '') {
  const c = String(rawCategory).toLowerCase();
  if (c.includes('smartphone') || c.includes('laptop') || c.includes('tablet')) {
    return 'Smartphones & Tech';
  }
  if (c.includes('mobile-accessories')) return 'Accessories';
  if (c.includes('shirt') || c.includes('dress') || c.includes('shoe') || c.includes('watch') || c.includes('bag')) {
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
  const discount = Math.round(Number(raw.discountPercentage) || 12);
  const mrpInr = Math.round(priceInr / (1 - Math.min(discount, 65) / 100));

  return {
    _id: String(raw.id),
    id: String(raw.id),
    name: raw.title || raw.name,
    brand: raw.brand || 'U-GAUR Assured',
    category: mapCategory(raw.category),
    rawCategory: raw.category,
    price: priceInr,
    mrp: mrpInr,
    discountPercentage: discount,
    rating: Number((raw.rating || 4.4).toFixed(1)),
    stock: raw.stock ?? 18,
    image: raw.thumbnail || (raw.images && raw.images[0]) || FALLBACK_PRODUCTS[0].image,
    images: raw.images && raw.images.length ? raw.images : [raw.thumbnail],
    description: raw.description || 'Verified product backed by U-GAUR Buyer Protection.',
    warrantyInformation: raw.warrantyInformation || '1 Year U-GAUR Service Warranty',
    shippingInformation: raw.shippingInformation || 'Free Express Delivery above ₹499',
  };
}

export async function fetchCatalogProducts(searchQuery = '') {
  try {
    const url = searchQuery.trim()
      ? `${DUMMY_JSON_BASE}/products/search?q=${encodeURIComponent(searchQuery.trim())}&limit=32`
      : `${DUMMY_JSON_BASE}/products?limit=48`;

    const res = await fetch(url);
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
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
      : FALLBACK_PRODUCTS;
    return { products: filtered, source: 'fallback' };
  }
}

export function checkPincodeServiceability(pincode) {
  const clean = String(pincode || '').replace(/\D/g, '');
  if (clean.length !== 6) {
    return {
      valid: false,
      message: 'Enter a valid 6-digit Indian pincode (e.g. 560001 or 202001).',
    };
  }
  const firstDigit = Number(clean[0]);
  const isMetro = ['1', '2', '4', '5'].includes(String(firstDigit));
  return {
    valid: true,
    pincode: clean,
    eta: isMetro ? 'Tomorrow by 9 PM' : 'In 2–3 business days',
    codAvailable: true,
    freeShippingAbove: 499,
    hub: isMetro ? 'Regional Express Fulfillment Hub' : 'National Surface & Air Partner',
  };
}
