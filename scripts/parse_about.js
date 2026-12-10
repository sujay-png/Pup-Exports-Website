const fs = require('fs');
const html = fs.readFileSync('about_raw.html', 'utf8');

// Extract images
const imgMatches = html.match(/src="([^"]+wp-content\/uploads\/[^"]+)"/g) || [];
const uniqueImages = [...new Set(imgMatches.map(m => m.replace(/^src="/, '').replace(/"$/, '')))];
console.log('--- FOUND UPLOADS IMAGES ---');
uniqueImages.forEach(u => console.log(u));

// Extract headings
const headings = html.match(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi) || [];
console.log('\n--- FOUND HEADINGS ---');
headings.forEach(h => {
  const clean = h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#8217;/g, "'").trim();
  if (clean) console.log(clean);
});
