const fs = require('fs');
const path = require('path');

const STORES = [
  { url: 'https://www.riflepaperco.com/products.json?limit=250&page=1', slug: 'riflepaperco' },
  { url: 'https://www.greatjones.com/products.json?limit=250&page=1', slug: 'greatjones' },
];

const CATEGORY_MAP = {
  'custom-jewelry': { name: 'Custom Jewelry', keywords: ['necklace', 'pendant', 'ring', 'bracelet', 'bangle', 'earring', 'chain', 'charm', 'stud', 'hoop', 'jewelry', 'watch', 'cufflink', 'tie clip'] },
  'drinkware': { name: 'Personalized Drinkware', keywords: ['mug', 'cup', 'tumbler', 'bottle', 'glass', 'wine', 'canteen', 'drinkware', 'stein', 'flask', 'teapot', 'kettle', 'decanter'] },
  'home-decor': { name: 'Custom Home Decor', keywords: ['decor', 'blanket', 'wall art', 'frame', 'pillow', 'sign', 'poster', 'print', 'canvas', 'tapestry', 'throw', 'rug', 'candle', 'vase', 'book', 'jigsaw', 'puzzle', 'woven', 'placemat', 'towel', 'tea towel'] },
  'accessories': { name: 'Monogrammed Accessories', keywords: ['accessory', 'accessories', 'bag', 'wallet', 'keychain', 'key ring', 'phone case', 'tote', 'pouch', 'scarf', 'hat', 'apron', 'case', 'strap', 'card holder', 'passport', 'lanyard', 'smock', 'fabric'] },
  'stationery': { name: 'Custom Stationery', keywords: ['stationery', 'card', 'notepad', 'journal', 'notebook', 'planner', 'calendar', 'gift wrap', 'paper', 'envelope', 'sticker', 'stamp', 'writing', 'pen', 'pencil', 'bookmark', 'desk', 'playing card', 'paper chain', 'paper plate', 'napkin'] },
  'photo-gifts': { name: 'Photo Gifts', keywords: ['photo', 'album', 'photo frame', 'framed'] },
};

function categorizeProduct(title, productType, tags) {
  const haystack = `${title} ${productType} ${Array.isArray(tags) ? tags.join(' ') : String(tags||'')}`.toLowerCase();
  if (CATEGORY_MAP['photo-gifts'].keywords.some(kw => haystack.includes(kw))) return 'photo-gifts';
  for (const [slug, info] of Object.entries(CATEGORY_MAP)) {
    if (slug === 'photo-gifts') continue;
    if (info.keywords.some(kw => haystack.includes(kw))) return slug;
  }
  return null;
}

function stripHtml(html) {
  return (html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
}

function transformProduct(p, storeSlug) {
  const title = p.title || '';
  const handle = p.handle || '';
  const productType = p.product_type || '';
  const tags = Array.isArray(p.tags) ? p.tags : String(p.tags || '');
  const categorySlug = categorizeProduct(title, productType, tags);
  if (!categorySlug) return null;
  const images = (p.images || []).filter(img => img && img.src && img.src.includes('cdn.shopify.com')).map(img => img.src);
  if (images.length === 0) return null;
  const variants = (p.variants || []).map((v, i) => ({
    id: `${handle}-v${i+1}`,
    title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
    price: parseFloat(v.price) || 0,
    available: v.available !== false,
  }));
  if (variants.length === 0) return null;
  if (!variants.some(v => v.available)) return null;
  const price = parseFloat(variants.find(v => v.available)?.price || variants[0].price) || 0;
  if (price <= 0) return null;
  const id = handle || `${storeSlug}-${p.id}`;
  const desc = stripHtml(p.body_html).substring(0, 200);
  return {
    id, title, slug: id,
    description: desc || title,
    longDescription: stripHtml(p.body_html) || title,
    price, images: [...new Set(images)].slice(0, 5),
    category: CATEGORY_MAP[categorySlug].name, categorySlug,
    tags: Array.isArray(tags) ? tags.slice(0, 10) : [],
    rating: 0, reviewCount: 0,
    variants, materials: [], specs: {},
    shippingInfo: 'Ships in 3-5 business days',
    returnsInfo: '7-day return window',
    reviews: [],
  };
}

async function fetchStore(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }, signal: AbortSignal.timeout(10000) });
      if (res.status === 429) { console.log(`  429, waiting 5s...`); await new Promise(r => setTimeout(r, 5000)); continue; }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      return await res.json();
    } catch(e) { console.log(`  Error: ${e.message}`); await new Promise(r => setTimeout(r, 3000)); }
  }
  return null;
}

async function main() {
  const all = [];
  const seenIds = new Set();
  const seenImages = new Set();

  for (const store of STORES) {
    console.log(`Fetching ${store.slug}...`);
    await new Promise(r => setTimeout(r, 2000));
    const data = await fetchStore(store.url);
    if (!data) continue;
    const prods = data.products || [];
    console.log(`  Got ${prods.length} products`);
    for (const p of prods) {
      const t = transformProduct(p, store.slug);
      if (!t || seenIds.has(t.id)) continue;
      const uniqueImgs = t.images.filter(img => !seenImages.has(img));
      if (uniqueImgs.length === 0) continue;
      t.images = uniqueImgs;
      uniqueImgs.forEach(img => seenImages.add(img));
      seenIds.add(t.id);
      all.push(t);
    }
  }

  // If we don't have enough, try miansai
  if (all.length < 80) {
    console.log('Trying miansai for more products...');
    await new Promise(r => setTimeout(r, 3000));
    const data = await fetchStore('https://miansai.com/products.json?limit=250&page=1');
    if (data && data.products) {
      console.log(`  Got ${data.products.length} products from miansai`);
      for (const p of data.products) {
        const t = transformProduct(p, 'miansai');
        if (!t || seenIds.has(t.id)) continue;
        const uniqueImgs = t.images.filter(img => !seenImages.has(img));
        if (uniqueImgs.length === 0) continue;
        t.images = uniqueImgs;
        uniqueImgs.forEach(img => seenImages.add(img));
        seenIds.add(t.id);
        all.push(t);
      }
    }
  }

  const counts = {};
  for (const p of all) { counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1; }
  console.log('\nCategory counts:');
  console.log(JSON.stringify(counts, null, 2));
  console.log(`Total: ${all.length}`);

  // Also fetch page 2 of riflepaperco if we need more
  if (all.length < 80) {
    console.log('Trying riflepaperco page 2...');
    await new Promise(r => setTimeout(r, 3000));
    const data = await fetchStore('https://www.riflepaperco.com/products.json?limit=250&page=2');
    if (data && data.products) {
      console.log(`  Got ${data.products.length} products from riflepaperco p2`);
      for (const p of data.products) {
        const t = transformProduct(p, 'riflepaperco');
        if (!t || seenIds.has(t.id)) continue;
        const uniqueImgs = t.images.filter(img => !seenImages.has(img));
        if (uniqueImgs.length === 0) continue;
        t.images = uniqueImgs;
        uniqueImgs.forEach(img => seenImages.add(img));
        seenIds.add(t.id);
        all.push(t);
      }
    }
  }

  const finalCounts = {};
  for (const p of all) { finalCounts[p.categorySlug] = (finalCounts[p.categorySlug] || 0) + 1; }
  console.log('\nFinal counts:');
  console.log(JSON.stringify(finalCounts, null, 2));
  console.log(`Final total: ${all.length}`);

  const header = `export interface ProductVariant { id: string; title: string; price: number; available: boolean; }\nexport interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }\nexport interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }\nexport const products: Product[] = [\n`;
  const body = all.map(p => `  ${JSON.stringify(p, null, 2).replace(/\n/g, '\n  ')},`).join('\n');
  const ts = header + body + '\n];\n';

  const outputPath = path.join(__dirname, 'lib', 'data', 'products.ts');
  fs.writeFileSync(outputPath, ts);
  console.log(`\nWrote ${all.length} products to ${outputPath}`);
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
