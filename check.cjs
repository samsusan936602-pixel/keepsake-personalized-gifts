const fs = require('fs');
const c = fs.readFileSync('lib/data/products.ts', 'utf8');
const ids = (c.match(/"id":\s*"/g) || []).length;
const imgs = (c.match(/cdn\.shopify\.com/g) || []).length;
const dt = (c.match(/Default Title/g) || []).length;
const uns = (c.match(/unsplash/g) || []).length;
const rc0 = (c.match(/"reviewCount":\s*0/g) || []).length;
const rcall = (c.match(/"reviewCount":\s*\d+/g) || []).length;
console.log('IDs:', ids, 'Imgs:', imgs, 'DefaultTitle:', dt, 'Unsplash:', uns, 'RC=0:', rc0, 'RCall:', rcall, 'Match:', rc0 === rcall);
// Count per category
const cats = {};
const catMatches = c.matchAll(/"categorySlug":\s*"([^"]+)"/g);
for (const m of catMatches) { cats[m[1]] = (cats[m[1]] || 0) + 1; }
console.log('Categories:', JSON.stringify(cats, null, 2));
