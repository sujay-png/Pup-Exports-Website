const https = require('https');
const fs = require('fs');

const urls = [
  'https://pupexports.com/product/coverlux-dairies-2/',
  'https://pupexports.com/product/finegrain-padded-diaries/',
  'https://pupexports.com/product/newhide-premium-diaries/',
  'https://pupexports.com/product/saharahide-diaries/',
  'https://pupexports.com/product/mid-year-academic-a5-diaries/'
];

function getPage(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ url, html: d }));
    }).on('error', e => resolve({ url, error: e.message }));
  });
}

async function run() {
  const specs = [];
  for (const u of urls) {
    const res = await getPage(u);
    if (!res.html) continue;
    const titleMatch = res.html.match(/<h1[^>]*class="[^"]*product_title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i);
    const shortDescMatch = res.html.match(/<div[^>]*class="[^"]*woocommerce-product-details__short-description[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    const fullDescMatch = res.html.match(/<div[^>]*id="tab-description"[^>]*>([\s\S]*?)<\/div>/i);
    
    // images
    const imgMatches = res.html.match(/https:\/\/pupexports\.com\/wp-content\/uploads\/[a-zA-Z0-9_\-\.\/]+(?:\.jpg|\.png|\.webp|\.jpeg)/gi) || [];

    specs.push({
      url: u,
      title: titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '',
      shortDesc: shortDescMatch ? shortDescMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '',
      fullDesc: fullDescMatch ? fullDescMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '',
      images: [...new Set(imgMatches)].filter(img => !img.includes('logo') && !img.includes('placeholder'))
    });
  }
  fs.writeFileSync('scripts/diary_specs.json', JSON.stringify(specs, null, 2));
  console.log('Saved product specs');
}

run();
