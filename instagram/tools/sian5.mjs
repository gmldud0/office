// 시안 v5 "mag" (사진 매거진) 확인용. 대기열에 넣지 않음.  node sian5.mjs → instagram/시안/v5-사진매거진/ + v5-사진매거진.jpg
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { slideMag } from './design-mag.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..', '시안', 'v5-사진매거진');
fs.mkdirSync(out, { recursive: true });
const font = (f) => pathToFileURL(path.join(here, 'fonts', f)).href;
const brand = { name: 'Yozmbom' };
const slides = [
  { type: 'cover', photo: 'assets/wallpapers/ai1-window.jpg', credit: 'AI로 만든 이미지', photoPos: 'center 78%', title: '추운 겨울밤\n**집콕 꿀조합** 4가지', sub: '자취방에서 바로 따라 하기' },
  { type: 'item', photo: 'assets/photos/humidifier.jpg', credit: 'Editor B / CC BY 2.0', meta: '난방 켠 방 · 필수템', title: '가습기', tag: '건조할 때', body: '난방을 켜면 방이 금방 건조해짐.\n머리맡 바로 옆보다 조금 떨어진 곳에 두기.\n물통은 자주 비우고 씻는 게 좋음.' },
  { type: 'item', photo: 'assets/photos/ramen-egg.jpg', credit: 'manchesterunitedbowie / 공개 도메인', meta: '겨울밤 야식 · 5분', title: '라면엔 **반숙 달걀**', body: '삶은 뒤 찬물에 바로 담그면 껍질이 잘 까짐.\n간장에 하룻밤 담가 두면 아침 반찬까지 해결.' },
  { type: 'item', photo: 'assets/photos/fried-chicken-takeout.jpg', credit: 'jeffgunn / CC BY 2.0', meta: '남은 배달 음식 · 데우기', title: '남은 치킨은', tag: '에어프라이어', body: '전자레인지보다 겉이 바삭하게 살아남.\n껍질 쪽이 위로 가게 넣는 게 포인트.' },
  { type: 'item', photo: 'assets/photos/fruit-mochi.jpg', credit: 'Studio Sarah Lou / CC BY 2.0', meta: '달달한 마무리 · 편의점·마트', title: '과일 찹쌀떡', body: '쫀득한 떡 안에 상큼한 과일이 들어 있음.\n냉동 제품이면 실온에 잠깐 두었다 먹기.' },
  { type: 'end', title: '집콕 메이트한테\n**공유** 📤', sub: '오늘 밤 같이 해 보자!', ask: '겨울밤 최애 조합은? 댓글로!' },
];
function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try { return req('playwright'); } catch {}
  return createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright');
}
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const tmp = path.join(here, '.sian5.html');
for (const [i, s] of slides.entries()) {
  fs.writeFileSync(tmp, slideMag(s, i, slides.length, brand, here, font));
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 90 });
}
fs.rmSync(tmp);
await browser.close();
execSync(`montage "${out}"/0*.jpg -tile 3x -geometry 432x540+6+6 -background '#e9e9e9' "${path.resolve(out, '..', 'v5-사진매거진.jpg')}"`);
console.log('✓', out);
