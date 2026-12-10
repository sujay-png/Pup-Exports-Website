const fs = require('fs');

const html = fs.readFileSync('scripts/diaries_raw.html', 'utf8');

// Find headings, titles, product items, and images
const imgRegex = /https:\/\/pupexports\.com\/wp-content\/uploads\/[a-zA-Z0-9_\-\.\/]+(?:\.jpg|\.png|\.webp|\.jpeg)/gi;
const images = [...new Set(html.match(imgRegex) || [])];

console.log('Images found:', images.length);
images.slice(0, 20).forEach(img => console.log('IMG:', img));

// Find product titles / links
const productRegex = /<h[234][^>]*class="[^"]*(?:woocommerce-loop-product__title|product-title|title)[^"]*"[^>]*>(.*?)<\/h[234]>/gi;
let match;
console.log('\n--- Products ---');
while ((match = productRegex.exec(html)) !== null) {
  console.log('Product:', match[1].replace(/<[^>]+>/g, '').trim());
}

// Find categories or menu items for diaries
const catRegex = /<li[^>]*class="[^"]*cat-item[^"]*"[^>]*><a href="([^"]+)">([^<]+)<\/a>/gi;
while ((match = catRegex.exec(html)) !== null) {
  console.log('Category:', match[2], '->', match[1]);
}

// Extract any descriptive text
const descMatch = html.match(/<div class="[^"]*term-description[^"]*">([\s\S]*?)<\/div>/i);
if (descMatch) {
  console.log('\n--- Category Description ---');
  console.log(descMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}
