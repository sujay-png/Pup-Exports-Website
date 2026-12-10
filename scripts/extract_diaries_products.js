const fs = require('fs');

const html = fs.readFileSync('scripts/diaries_raw.html', 'utf8');

// WooCommerce products typically sit inside <li class="product ..."> ... </li>
const productBlocks = html.match(/<li[^>]*class="[^"]*product[^"]*"[\s\S]*?<\/li>/gi) || [];

console.log('Total product blocks:', productBlocks.length);

const products = [];

productBlocks.forEach((block, index) => {
  // Title
  const titleMatch = block.match(/<h2[^>]*class="[^"]*woocommerce-loop-product__title[^"]*"[^>]*>([\s\S]*?)<\/h2>/i) ||
                     block.match(/<h[234][^>]*>([\s\S]*?)<\/h[234]>/i);
  const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '';

  // Link
  const linkMatch = block.match(/<a[^>]*href="([^"]+)"[^>]*class="[^"]*woocommerce-LoopProduct-link[^"]*"[^>]*>/i) ||
                    block.match(/<a[^>]*href="([^"]+)"/i);
  const link = linkMatch ? linkMatch[1] : '';

  // Image
  const imgMatch = block.match(/<img[^>]*src="([^"]+)"/i);
  const img = imgMatch ? imgMatch[1] : '';

  // Price or B2B note
  const priceMatch = block.match(/<span class="[^"]*price[^"]*">([\s\S]*?)<\/span>/i);
  const price = priceMatch ? priceMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : 'Enquire for Trade Price';

  if (title) {
    products.push({ index: index + 1, title, link, img, price });
  }
});

console.log(JSON.stringify(products, null, 2));
fs.writeFileSync('scripts/diaries_products.json', JSON.stringify(products, null, 2));
