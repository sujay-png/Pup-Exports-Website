const fs = require('fs');
const html = fs.readFileSync('about_raw.html', 'utf8');

// Also look for all image URLs in CSS background-image or tags
const allUrls = html.match(/(https?:)?\/\/[^\s"'<>]+\.(jpe?g|png|svg|webp)/gi) || [];
console.log('--- ALL IMAGE URLS ---');
[...new Set(allUrls.filter(u => u.includes('wp-content')))].forEach(u => console.log(u));

// Extract all text paragraphs and content sections
const textBlocks = html.match(/<(p|h1|h2|h3|h4|li|span)[^>]*>[\s\S]*?<\/\1>/gi) || [];
console.log('\n--- TEXT CONTENT SAMPLES ---');
let output = '';
textBlocks.forEach(b => {
  const clean = b.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;/g, "'").replace(/&#8211;/g, "-").replace(/\s+/g, ' ').trim();
  if (clean.length > 20 && !clean.includes('function(') && !clean.includes('var ')) {
    output += clean + '\n\n';
  }
});
fs.writeFileSync('scripts/about_text.txt', output);
console.log('Saved scripts/about_text.txt, length:', output.length);
