// scripts/download-assets.mjs
// Downloads all site assets to public/

import { createWriteStream, mkdirSync } from 'fs';
import { pipeline } from 'stream/promises';
import { dirname } from 'path';

const BASE = 'E:/web_project/build-the-future/public';

const assets = [
  // SVG / UI
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYeIUequPeu__logo.svg',       dest: 'images/logo.svg' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYeJbDTCmRu__menu.svg',       dest: 'images/menu.svg' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYeJSTPvbsa__%E9%BC%A0%E6%A0%87%201.svg', dest: 'images/mouse.svg' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYkRUoJUosZ__Group%2026.svg',  dest: 'images/arrow.svg' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYeLqNwmsav__+.svg',           dest: 'images/plus.svg' },
  // Favicon
  { url: 'https://fsb.huglight.cn/project/mTvjvpabzGW/maifdMEZVHu__icon_1.png?w=768&fmt=webp', dest: 'seo/favicon.webp' },
  // Video posters
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYxJKkOUJrE__poster.webp',    dest: 'images/hero-poster.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYxPHjQFvZx__20241031192337.jpg', dest: 'images/story-poster.jpg' },
  // Portfolio work images
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYheTYJuTdO__1.png?w=3072&fmt=webp', dest: 'images/work/1.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYheWuAUKjl__2.png?w=3072&fmt=webp', dest: 'images/work/2.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYheWYBkmSm__3.png?w=3072&fmt=webp', dest: 'images/work/3.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYheXSqgYHt__4.png?w=3072&fmt=webp', dest: 'images/work/4.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYheYyVDtAY__5.png?w=3072&fmt=webp', dest: 'images/work/5.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYhfImJYFWb__6.png?w=3072&fmt=webp', dest: 'images/work/6.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYhfIZJRGwc__7.png?w=3072&fmt=webp', dest: 'images/work/7.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYhfJFWusUo__8.png?w=3072&fmt=webp', dest: 'images/work/8.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYhfKlptoSz__9.png?w=3072&fmt=webp', dest: 'images/work/9.webp' },
  { url: 'https://fsu.creght.com/project/mOqPVUlHmeW/lYhfKWonijn__10.png?w=3072&fmt=webp', dest: 'images/work/10.webp' },
];

async function download(url, destRel) {
  const dest = `${BASE}/${destRel}`;
  mkdirSync(dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) { console.error(`FAIL ${res.status} ${url}`); return; }
  await pipeline(res.body, createWriteStream(dest));
  console.log(`OK  ${destRel}`);
}

// 4 at a time
const BATCH = 4;
for (let i = 0; i < assets.length; i += BATCH) {
  await Promise.all(assets.slice(i, i + BATCH).map(a => download(a.url, a.dest)));
}
console.log('Done.');
