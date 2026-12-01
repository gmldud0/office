// 시안 v4 「사진 한 장 + 한 줄」 — 큰 꿀팁 계정들의 원리(꽉 찬 실제 사진, 아래 2줄 큰 제목, 강조 단어 색, 짧은 장수)를
// Yozmbom 식으로 만든 확인용 시안. 대기열에 넣지 않음.  node sian4.mjs → instagram/시안/v4-사진한장/
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..', '시안', 'v4-사진한장');
fs.mkdirSync(out, { recursive: true });
const font = (f) => pathToFileURL(path.join(here, 'fonts', f)).href;
const ph = (n) => pathToFileURL(path.resolve(here, '..', 'assets', 'photos', n + '.jpg')).href;
const Y = '#ffe14d';

const base = `
  @font-face{font-family:BHS;src:url(${font('BlackHanSans.woff2')})}
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  *{margin:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden;background:#111}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;color:#fff}
  .emo{font-family:'Noto Color Emoji'}
  .bg{position:absolute;inset:0;background-size:cover;background-position:center}
  .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25) 0,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 45%,rgba(0,0,0,.88) 100%)}
  .tag{position:absolute;left:56px;top:50px;display:flex;align-items:center;gap:12px;font:800 28px Noto;letter-spacing:1px}
  .tag i{display:inline-block;width:16px;height:16px;border-radius:50%;background:${Y}}
  .cnt{position:absolute;right:56px;top:44px;font:800 26px Noto;background:rgba(0,0,0,.45);padding:8px 18px;border-radius:999px}
  .credit{position:absolute;right:30px;bottom:20px;font:500 19px Noto;color:rgba(255,255,255,.7)}
  .label{display:inline-block;background:${Y};color:#111;font:900 34px Noto;padding:8px 22px;transform:rotate(-1.5deg);box-shadow:4px 4px 0 #111}
  .t{font:900 104px/1.1 Noto;letter-spacing:-4px;text-shadow:0 4px 18px rgba(0,0,0,.5)}
  .t b{color:${Y};font-weight:900}
  .s{font:600 38px/1.45 Noto;color:#eee;margin-top:18px}
`;
const tag = (i, n) => `<div class="tag"><i></i>yozmbom tip</div><div class="cnt">${i} / ${n}</div>`;
const N = 5;
const slides = [
  `<div class="bg" style="background-image:url(${ph('ramen-egg')})"></div><div class="shade"></div>${tag(1, N)}
   <div style="position:absolute;left:56px;right:56px;bottom:110px">
     <div class="label">자취생 겨울밤 필수</div>
     <div class="t" style="margin-top:26px">야식 고민 끝<br><b>겨울밤 TOP 3</b></div>
   </div><div class="credit">사진: manchesterunitedbowie / 공개 도메인</div>`,
  `<div class="bg" style="background-image:url(${ph('ramen-egg')})"></div><div class="shade"></div>${tag(2, N)}
   <div style="position:absolute;left:56px;right:56px;bottom:110px">
     <div class="label">01</div>
     <div class="t" style="margin-top:22px;font-size:92px">라면엔 <b>반숙 달걀</b></div>
     <div class="s">삶은 뒤 찬물에 바로 담그면 껍질이 잘 까져요<br>➕ 간장에 하룻밤 담그면 아침 반찬까지</div>
   </div><div class="credit">사진: manchesterunitedbowie / 공개 도메인</div>`,
  `<div class="bg" style="background-image:url(${ph('fried-chicken-takeout')})"></div><div class="shade"></div>${tag(3, N)}
   <div style="position:absolute;left:56px;right:56px;bottom:110px">
     <div class="label">02</div>
     <div class="t" style="margin-top:22px;font-size:92px">남은 치킨은 <b>에어프라이어</b></div>
     <div class="s">전자레인지보다 바삭하게 살아나요<br>➕ 껍질 쪽이 위로 가게 넣기</div>
   </div><div class="credit">사진: jeffgunn / CC BY 2.0</div>`,
  `<div class="bg" style="background-image:url(${ph('fruit-mochi')})"></div><div class="shade"></div>${tag(4, N)}
   <div style="position:absolute;left:56px;right:56px;bottom:110px">
     <div class="label">03</div>
     <div class="t" style="margin-top:22px;font-size:92px">달달한 건 <b>과일 찹쌀떡</b></div>
     <div class="s">편의점·마트에서 쉽게 사요<br>➕ 냉동이면 실온에 잠깐 두었다가</div>
   </div><div class="credit">사진: Studio Sarah Lou / CC BY 2.0</div>`,
  `<style>body{background:#111}</style>${tag(5, N)}
   <div style="position:absolute;left:56px;right:56px;top:220px">
     <div class="label">오늘 밤 뭐 먹지?</div>
     <div class="t" style="margin-top:30px;font-size:96px">야식 메이트한테<br><b>공유</b> 📤</div>
     <div class="s" style="margin-top:40px">💬 겨울밤 최애 야식은? 댓글로!</div>
   </div>
   <div style="position:absolute;left:56px;right:56px;bottom:120px;display:flex;gap:20px">
     ${['📌 저장', '📤 공유', '➕ 팔로우'].map((t, i) => `<div style="flex:1;text-align:center;padding:26px 0;border:3px solid ${i === 1 ? Y : '#fff'};background:${i === 1 ? Y : 'transparent'};color:${i === 1 ? '#111' : '#fff'};font:900 38px Noto">${t}</div>`).join('')}
   </div>`,
];

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try { return req('playwright'); } catch {}
  return createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright');
}
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const tmp = path.join(out, '.tmp.html');
for (const [i, body] of slides.entries()) {
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 90 });
}
fs.rmSync(tmp);
await browser.close();
execSync(`montage "${out}"/0*.jpg -tile 5x -geometry 432x540+6+6 -background '#e9e9e9' "${path.resolve(out, '..', 'v4-사진한장.jpg')}"`);
console.log('✓', out);
