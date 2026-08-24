const fs = require('fs');
const path = require('path');

// Read current products.ts
const content = fs.readFileSync('lib/data/products.ts', 'utf8');

// Extract the JSON array between "export const products: Product[] = [" and "];"
const startIdx = content.indexOf('export const products: Product[] = [');
const endIdx = content.lastIndexOf('];');
const arrayBody = content.substring(startIdx + 'export const products: Product[] = ['.length, endIdx).trim();

// Parse products by evaluating as JS object array
const products = eval('[' + arrayBody + ']');
console.log('Loaded', products.length, 'products');

// Group by category
const byCat = {};
for (const p of products) {
  if (!byCat[p.categorySlug]) byCat[p.categorySlug] = [];
  byCat[p.categorySlug].push(p);
}

// Log current counts
for (const [cat, items] of Object.entries(byCat)) {
  console.log(`  ${cat}: ${items.length}`);
}

// Rebalance: cap each category at 30, move some home-decor "print"/"poster" to photo-gifts
const MAX_PER_CAT = 30;

// Move photo-related items from home-decor to photo-gifts
if (byCat['photo-gifts'] && byCat['photo-gifts'].length < 20 && byCat['home-decor']) {
  const photoKeywords = ['print', 'poster', 'frame', 'photo', 'wall art', 'canvas', 'picture'];
  const moved = [];
  byCat['home-decor'] = byCat['home-decor'].filter(p => {
    if (byCat['photo-gifts'].length + moved.length >= 22) return true;
    const haystack = (p.title + ' ' + p.description + ' ' + (p.tags || []).join(' ')).toLowerCase();
    if (photoKeywords.some(kw => haystack.includes(kw))) {
      p.categorySlug = 'photo-gifts';
      p.category = 'Photo Gifts';
      moved.push(p);
      return false;
    }
    return true;
  });
  byCat['photo-gifts'] = byCat['photo-gifts'].concat(moved);
  console.log(`Moved ${moved.length} items from home-decor to photo-gifts`);
}

// Also try moving from accessories and stationery
if (byCat['photo-gifts'].length < 20) {
  for (const srcCat of ['accessories', 'stationery', 'custom-jewelry']) {
    if (!byCat[srcCat]) continue;
    const photoKeywords = ['print', 'poster', 'frame', 'photo', 'album'];
    const moved = [];
    byCat[srcCat] = byCat[srcCat].filter(p => {
      if (byCat['photo-gifts'].length + moved.length >= 22) return true;
      const haystack = (p.title + ' ' + p.description).toLowerCase();
      if (photoKeywords.some(kw => haystack.includes(kw))) {
        p.categorySlug = 'photo-gifts';
        p.category = 'Photo Gifts';
        moved.push(p);
        return false;
      }
      return true;
    });
    byCat['photo-gifts'] = byCat['photo-gifts'].concat(moved);
    if (moved.length > 0) console.log(`Moved ${moved.length} from ${srcCat} to photo-gifts`);
  }
}

// Cap each category at MAX_PER_CAT
const final = [];
for (const [cat, items] of Object.entries(byCat)) {
  const capped = items.slice(0, MAX_PER_CAT);
  console.log(`  Final ${cat}: ${capped.length}`);
  final.push(...capped);
}

console.log('Total final:', final.length);

// Write back
const header = 'export interface ProductVariant { id: string; title: string; price: number; available: boolean; }\nexport interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }\nexport interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }\nexport const products: Product[] = [\n';
const body = final.map(p => '  ' + JSON.stringify(p, null, 2).replace(/\n/g, '\n  ') + ',').join('\n');
const ts = header + body + '\n];\n';

fs.writeFileSync('lib/data/products.ts', ts);
console.log('Wrote', final.length, 'products');
