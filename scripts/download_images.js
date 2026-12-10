const fs = require('fs');
const path = require('path');

const html = fs.readFileSync('about_raw.html', 'utf8');

// Find all image URLs with extension
const regex = /https?:\/\/[^\s"'<>]+\.(jpg|jpeg|png|webp|svg)/gi;
const matches = html.match(regex) || [];

// Filter to uploads
const uploads = [...new Set(matches.filter(m => m.includes('wp-content/uploads')))];

console.log('Found uploads images:', uploads.length);
uploads.forEach(u => console.log(u));

const outDir = path.join(__dirname, '..', 'public', 'images', 'about');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function downloadAll() {
  for (const url of uploads) {
    try {
      const parsedUrl = new URL(url);
      const filename = path.basename(parsedUrl.pathname);
      const targetPath = path.join(outDir, filename);

      console.log(`Downloading ${url} -> ${filename}...`);
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) {
        console.error(`Failed ${url}: ${res.status}`);
        continue;
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(targetPath, buffer);
      console.log(`Saved ${filename} (${buffer.length} bytes)`);
    } catch (e) {
      console.error(`Error downloading ${url}:`, e.message);
    }
  }
}

downloadAll();
