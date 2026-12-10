const https = require('https');
const fs = require('fs');

const subcategories = [
  { name: 'Coverlux Diaries', slug: 'coverlux-diaries', url: 'https://pupexports.com/product-category/diaries/coverlux-diaries/' },
  { name: 'FineGrain Padded Diaries', slug: 'finegrain-padded-diaries', url: 'https://pupexports.com/product-category/diaries/finegrain-padded-diaries/' },
  { name: 'FineGrain Deluxe Diaries', slug: 'finegrain-deluxe-diaries', url: 'https://pupexports.com/product-category/diaries/finegrain-deluxe-diaries/' },
  { name: 'NewHide Premium Diaries', slug: 'newhide-premium-diaries', url: 'https://pupexports.com/product-category/diaries/newhide-premium-diaries/' },
  { name: 'SaharaHide Diaries', slug: 'saharahide-diaries', url: 'https://pupexports.com/product-category/diaries/saharahide-diaries/' },
  { name: 'Mid-Year Academic A5 Diaries', slug: 'mid-year-academic-a5-diaries', url: 'https://pupexports.com/product-category/diaries/mid-year-academic-a5-diaries/' },
  { name: 'Pocket Diaries', slug: 'pocket-diaries', url: 'https://pupexports.com/product-category/diaries/pocket-diaries/' },
  { name: 'Dorchester Collection', slug: 'dorchester-collection', url: 'https://pupexports.com/product-category/dorchester-collection/' }
];

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function scrapeAll() {
  const allResults = [];
  for (const cat of subcategories) {
    try {
      console.log('Fetching', cat.name);
      const html = await fetchHtml(cat.url);
      
      // Extract category description if any
      const descMatch = html.match(/<div class="[^"]*term-description[^"]*">([\s\S]*?)<\/div>/i);
      const description = descMatch ? descMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';

      // Extract products
      const productBlocks = html.match(/<li[^>]*class="[^"]*product[^"]*"[\s\S]*?<\/li>/gi) || [];
      const products = [];
      productBlocks.forEach(b => {
        const titleMatch = b.match(/<h2[^>]*class="[^"]*woocommerce-loop-product__title[^"]*"[^>]*>([\s\S]*?)<\/h2>/i) ||
                           b.match(/<h[234][^>]*>([\s\S]*?)<\/h[234]>/i);
        const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '';
        const imgMatch = b.match(/<img[^>]*src="([^"]+)"/i);
        const img = imgMatch ? imgMatch[1] : '';
        if (title && !title.toLowerCase().includes('welcome')) {
          products.push({ title, img });
        }
      });
      allResults.push({
        ...cat,
        description,
        products
      });
    } catch (e) {
      console.error('Error fetching', cat.name, e.message);
    }
  }
  fs.writeFileSync('scripts/diaries_full_catalog.json', JSON.stringify(allResults, null, 2));
  console.log('Saved to scripts/diaries_full_catalog.json');
}

scrapeAll();
