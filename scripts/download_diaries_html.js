const https = require('https');
const fs = require('fs');

function fetchUrl(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchUrl(res.headers.location, dest).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(dest));
      });
    }).on('error', reject);
  });
}

fetchUrl('https://pupexports.com/product-category/diaries/', 'scripts/diaries_raw.html')
  .then(() => console.log('Downloaded diaries_raw.html successfully'))
  .catch(err => console.error(err));
