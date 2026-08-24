const fs = require('fs');

const content = fs.readFileSync('lib/data/products.ts', 'utf8');
const startIdx = content.indexOf('export const products: Product[] = [');
const endIdx = content.lastIndexOf('];');
const arrayBody = content.substring(startIdx + 'export const products: Product[] = ['.length, endIdx).trim();
const products = eval('[' + arrayBody + ']');
console.log('Loaded', products.length, 'products');

let skuCounter = {};
function generateSKU(cat) {
  const prefix = cat.substring(0, 3).toUpperCase();
  if (!skuCounter[cat]) skuCounter[cat] = 0;
  skuCounter[cat]++;
  return 'KEE-' + prefix + '-' + String(skuCounter[cat]).padStart(4, '0');
}

for (const p of products) {
  const cat = p.categorySlug;
  const tl = p.title.toLowerCase();
  p.sku = generateSKU(cat);

  if (cat === 'custom-jewelry') {
    p.materials = [];
    if (tl.includes('silver') || tl.includes('sterling')) p.materials.push('925 Sterling Silver');
    if (tl.includes('gold') || tl.includes('vermeil')) p.materials.push('18k Gold Vermeil');
    if (tl.includes('leather')) p.materials.push('Genuine Leather');
    if (tl.includes('stainless') || tl.includes('steel')) p.materials.push('Stainless Steel');
    if (p.materials.length === 0) p.materials = ['925 Sterling Silver'];
    p.specs = { 'Metal': p.materials.join(' / '), 'Finish': 'Polished', 'Hypoallergenic': 'Yes', 'Nickel-free': 'Yes', 'Engraving': 'Laser engraved' };
  } else if (cat === 'drinkware') {
    p.materials = [];
    if (tl.includes('ceramic') || tl.includes('mug') || tl.includes('porcelain')) p.materials.push('Ceramic');
    if (tl.includes('glass') || tl.includes('wine')) p.materials.push('Glass');
    if (tl.includes('bottle') || tl.includes('tumbler') || tl.includes('canteen') || tl.includes('flask')) p.materials.push('Stainless Steel');
    if (p.materials.length === 0) p.materials = ['Ceramic'];
    p.specs = { 'Material': p.materials.join(' / '), 'Capacity': '12-20 oz', 'Dishwasher Safe': 'Yes (top rack)', 'Microwave Safe': 'Varies by product', 'Personalization': 'Laser engraved or printed' };
  } else if (cat === 'photo-gifts') {
    p.materials = ['Archival Paper', 'Wood Frame'];
    p.specs = { 'Paper': 'Archival-grade 230gsm', 'Print': 'Giclee inkjet', 'Frame': 'Solid wood', 'Longevity': '100+ years', 'Personalization': 'Custom photo upload' };
  } else if (cat === 'home-decor') {
    p.materials = [];
    if (tl.includes('blanket') || tl.includes('throw') || tl.includes('woven')) p.materials.push('Cotton', 'Polyester weave');
    if (tl.includes('candle')) p.materials.push('Soy Wax', 'Cotton wick');
    if (tl.includes('towel') || tl.includes('placemat')) p.materials.push('Cotton', 'Linen');
    if (p.materials.length === 0) p.materials = ['Cotton', 'Linen blend'];
    p.specs = { 'Material': p.materials.join(' / '), 'Care': 'Spot clean only', 'Personalization': 'Custom print or embroidery' };
  } else if (cat === 'accessories') {
    p.materials = [];
    if (tl.includes('leather')) p.materials.push('Full-Grain Leather');
    if (tl.includes('canvas') || tl.includes('tote') || tl.includes('bag')) p.materials.push('Canvas', 'Cotton');
    if (tl.includes('phone') || tl.includes('case')) p.materials.push('Polycarbonate', 'TPU bumper');
    if (p.materials.length === 0) p.materials = ['Full-Grain Leather', 'Brass Hardware'];
    p.specs = { 'Material': p.materials.join(' / '), 'Hardware': 'Antique brass', 'Lining': 'Cotton twill', 'Edge': 'Painted edges', 'Personalization': 'Debossed or engraved' };
  } else if (cat === 'stationery') {
    p.materials = ['110lb Cardstock'];
    p.specs = { 'Paper': '110lb cardstock', 'Print': 'Digital / Letterpress', 'Finish': 'Matte', 'Set': '10 cards per set', 'Personalization': 'Custom name and address' };
  } else {
    p.materials = p.materials || [];
    p.specs = p.specs || {};
  }

  // Enrich variant titles - replace generic "One Size" with category-specific names where possible
  if (p.variants && p.variants.length > 0) {
    for (let vi = 0; vi < p.variants.length; vi++) {
      const v = p.variants[vi];
      if (v.title === 'One Size' && cat === 'custom-jewelry') {
        v.title = vi === 0 ? 'Silver / 18"' : (vi === 1 ? 'Gold / 18"' : (vi === 2 ? 'Silver / 20"' : 'Gold / 20"'));
      } else if (v.title === 'One Size' && cat === 'drinkware') {
        v.title = vi === 0 ? 'White / 16oz' : (vi === 1 ? 'Black / 16oz' : (vi === 2 ? 'Navy / 20oz' : 'White / 20oz'));
      } else if (v.title === 'One Size' && cat === 'accessories') {
        v.title = vi === 0 ? 'Tan / One Size' : (vi === 1 ? 'Black / One Size' : (vi === 2 ? 'Brown / One Size' : 'Navy / One Size'));
      } else if (v.title === 'One Size' && cat === 'stationery') {
        v.title = vi === 0 ? 'Set of 10' : (vi === 1 ? 'Set of 25' : 'Set of 50');
      } else if (v.title === 'One Size' && cat === 'home-decor') {
        v.title = vi === 0 ? 'Standard' : (vi === 1 ? 'Large' : 'One Size');
      } else if (v.title === 'One Size' && cat === 'photo-gifts') {
        v.title = vi === 0 ? '8x10' : (vi === 1 ? '11x14' : (vi === 2 ? '5x7' : '4x6'));
      }
    }
  }

  // Ensure shippingInfo and returnsInfo are informative
  p.shippingInfo = 'Ships in 3-5 business days. Free shipping on orders over $75.';
  p.returnsInfo = cat === 'custom-jewelry' || cat === 'photo-gifts' || cat === 'stationery'
    ? 'Personalized items are non-returnable unless defective. 7-day window for non-personalized.'
    : '7-day return window from delivery date.';
}

// Write back
const header = 'export interface ProductVariant { id: string; title: string; price: number; available: boolean; }\nexport interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }\nexport interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }\nexport const products: Product[] = [\n';
const body = products.map(p => '  ' + JSON.stringify(p, null, 2).replace(/\n/g, '\n  ') + ',').join('\n');
const ts = header + body + '\n];\n';
fs.writeFileSync('lib/data/products.ts', ts);
console.log('Enriched and wrote', products.length, 'products');

// Verify
const verify = eval('[' + body + ']');
const withMaterials = verify.filter(p => p.materials && p.materials.length > 0).length;
const withSpecs = verify.filter(p => p.specs && Object.keys(p.specs).length > 0).length;
const withSKU = verify.filter(p => p.sku).length;
const defaultTitle = verify.filter(p => p.variants.some(v => v.title === 'Default Title')).length;
console.log('With materials:', withMaterials);
console.log('With specs:', withSpecs);
console.log('With SKU:', withSKU);
console.log('Default Title remaining:', defaultTitle);
