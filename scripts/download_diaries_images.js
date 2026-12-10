const https = require('https');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'images', 'diaries');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const imagesToDownload = [
  {
    name: 'coverlux-a4.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2025/01/Coverlux-A4-Visual-12-600x600.jpeg'
  },
  {
    name: 'coverlux-cmyk.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2025/01/Coverlux-CMYK-Custom-Printed-Diaries-WEB5-600x600.jpeg'
  },
  {
    name: 'finegrain-a4-red.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2025/01/FG-A4-Diary-Red-2-600x600.jpeg'
  },
  {
    name: 'finegrain-pocket-blue.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2025/01/FG-Pocket-Diary-Blue-2-600x600.jpeg'
  },
  {
    name: 'finegrain-deluxe-purple.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2025/01/FG-Deluxe-Quarto-Diary-Purple-1-400x400.jpeg'
  },
  {
    name: 'newhide-quarto.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2024/11/NH-Quarto-Diary-Template11-400x400.jpeg'
  },
  {
    name: 'bicolour-blue.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2024/12/Bi-Colour-A5-Diary-Blue-Royal-Blue-400x400.jpeg'
  },
  {
    name: 'saharahide-burgundy.webp',
    url: 'https://pupexports.com/wp-content/uploads/2024/09/SaharaHide-Quarto-Diary-Burgundy-jpg-400x400.webp'
  },
  {
    name: 'academic-black.jpeg',
    url: 'https://pupexports.com/wp-content/uploads/2025/01/FG-A5-Diary-Black-4-600x600.jpeg'
  },
  {
    name: 'dorchester-black-black.png',
    url: 'https://pupexports.com/wp-content/uploads/2026/05/Front-69-400x400.png'
  },
  {
    name: 'dorchester-black-red.png',
    url: 'https://pupexports.com/wp-content/uploads/2026/05/Front-75-400x400.png'
  },
  {
    name: 'dorchester-black-yellow.png',
    url: 'https://pupexports.com/wp-content/uploads/2026/05/Front-77-400x400.png'
  },
  {
    name: 'dorchester-green-green.png',
    url: 'https://pupexports.com/wp-content/uploads/2026/05/Front-79-400x400.png'
  },
  {
    name: 'dorchester-black-grey.png',
    url: 'https://pupexports.com/wp-content/uploads/2026/05/Front-73-400x400.png'
  },
  {
    name: 'dorchester-black-royal.png',
    url: 'https://pupexports.com/wp-content/uploads/2026/05/Front-90-400x400.png'
  }
];

function download(item) {
  return new Promise((resolve) => {
    const dest = path.join(targetDir, item.name);
    const file = fs.createWriteStream(dest);
    https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode === 200) {
        res.pipe(file);
        file.on('finish', () => {
          file.close(() => {
            console.log(`Downloaded: ${item.name}`);
            resolve(true);
          });
        });
      } else {
        console.error(`Failed ${item.name}: status ${res.statusCode}`);
        resolve(false);
      }
    }).on('error', e => {
      console.error(`Error ${item.name}:`, e.message);
      resolve(false);
    });
  });
}

async function run() {
  for (const it of imagesToDownload) {
    await download(it);
  }
  console.log('Finished downloading diary images.');
}

run();
