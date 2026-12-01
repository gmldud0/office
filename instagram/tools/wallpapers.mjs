// 「AI로 만드는 연말 배경화면」 게시물용 예시 그림 4장 (코드로 직접 그림 — 실제 AI 결과가 아니라 '이런 느낌' 예시)
// node wallpapers.mjs → instagram/assets/wallpapers/w1~w4.jpg (1080x1920, 잠금화면 시계 포함)
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..', 'assets', 'wallpapers');
fs.mkdirSync(out, { recursive: true });
const font = (f) => pathToFileURL(path.join(here, 'fonts', f)).href;
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const base = `
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  *{margin:0;box-sizing:border-box}
  html,body{width:1080px;height:1920px;overflow:hidden}
  body{position:relative;font-family:Noto,sans-serif}
  .emo{font-family:'Noto Color Emoji';line-height:1;position:absolute}
  .clock{position:absolute;left:0;right:0;top:150px;text-align:center;color:#fff;text-shadow:0 4px 20px rgba(0,0,0,.25);z-index:20}
  .clock div:first-child{font:500 46px Noto}
  .clock div:last-child{font:200 260px/1 Noto;letter-spacing:-8px}
  .tag{position:absolute;right:40px;bottom:40px;font:600 30px Noto;color:rgba(255,255,255,.85);background:rgba(0,0,0,.3);padding:8px 20px;border-radius:999px;z-index:20}
`;
const clock = `<div class="clock"><div>12월 24일 목요일</div><div>9:41</div></div><div class="tag">예시 그림</div>`;
const snow = (n, seed, color = '#fff') => { const r = rnd(seed); let h = ''; for (let i = 0; i < n; i++) { const s = 6 + r() * 16; h += `<div style="position:absolute;left:${r() * 1080}px;top:${r() * 1920}px;width:${s}px;height:${s}px;border-radius:50%;background:${color};opacity:${0.5 + r() * 0.5}"></div>`; } return h; };
const bulbs = (n, y0, seed) => { const r = rnd(seed); const c = ['#ffd84d', '#ff6b6b', '#7bdcff', '#9dff8a', '#ffb3e6']; let h = ''; for (let i = 0; i < n; i++) { const x = 60 + i * (960 / (n - 1)); const y = y0 + Math.sin(i / 1.6) * 40; h += `<div style="position:absolute;left:${x}px;top:${y}px;width:28px;height:38px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:${c[i % 5]};box-shadow:0 0 30px 10px ${c[i % 5]}88"></div>`; } return h + `<svg style="position:absolute;left:0;top:${y0 - 30}px" width="1080" height="160"><path d="M40 40 ${Array.from({ length: n }, (_, i) => `L ${74 + i * (960 / (n - 1))} ${40 + Math.sin(i / 1.6) * 40}`).join(' ')}" stroke="#333" stroke-width="4" fill="none"/></svg>`; };

const walls = {
  // 1. 눈 오는 창가
  w1: `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1b2a4a,#3a4d7a 60%,#5d6fa0)"></div>
    ${snow(140, 7)}
    <div style="position:absolute;left:170px;top:620px;width:740px;height:880px;background:#2b1d14;border-radius:30px;padding:36px">
      <div style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1fr;gap:28px">
        ${[0, 1, 2, 3].map(() => `<div style="background:linear-gradient(180deg,#2f4470,#5b74a8);border-radius:10px;position:relative;overflow:hidden">${snow(18, 3 + Math.floor(Math.random() * 99))}</div>`).join('')}
      </div></div>
    <div style="position:absolute;left:120px;top:1480px;width:840px;height:70px;background:#3b2a1f;border-radius:16px"></div>
    <div style="position:absolute;left:0;right:0;top:1550px;bottom:0;background:linear-gradient(180deg,#f3c98b,#e0a861)"></div>
    <div style="position:absolute;left:0;top:1400px;width:1080px;height:520px;background:radial-gradient(ellipse at 50% 70%,rgba(255,200,120,.55),transparent 65%)"></div>
    <div style="position:absolute;left:600px;top:1330px;width:220px;height:200px;background:#e86a5a;border-radius:0 0 50px 50px;box-shadow:inset -20px 0 0 rgba(0,0,0,.12)"></div>
    <div style="position:absolute;left:800px;top:1370px;width:90px;height:110px;border:22px solid #e86a5a;border-left:none;border-radius:0 60px 60px 0"></div>
    <svg style="position:absolute;left:620px;top:1110px" width="200" height="220"><path d="M50 210 C 20 160, 90 140, 60 90 S 90 30, 70 0" stroke="rgba(255,255,255,.7)" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M130 210 C 100 160, 170 140, 140 90 S 170 30, 150 0" stroke="rgba(255,255,255,.55)" stroke-width="12" fill="none" stroke-linecap="round"/></svg>
    <div class="emo" style="left:260px;top:1330px;font-size:180px">🕯️</div>
    ${clock}`,
  // 2. 미니어처 크리스마스 방
  w2: `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#ffe3ea,#ffd1dc)"></div>
    ${snow(60, 11, '#fff')}
    <div style="position:absolute;left:140px;top:700px;width:800px;height:820px;background:#fff6e9;border-radius:24px;box-shadow:0 40px 80px rgba(160,60,90,.25);overflow:hidden">
      <div style="position:absolute;left:0;right:0;top:0;height:560px;background:repeating-linear-gradient(90deg,#fdebd3 0 60px,#fbe2c4 60px 120px)"></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:260px;background:#d9a77a"></div>
      <div style="position:absolute;left:470px;top:110px;width:240px;height:200px;background:#bfe3ff;border:14px solid #fff;border-radius:8px"></div>
    </div>
    <div style="position:absolute;left:140px;top:660px;width:800px">${bulbs(9, 70, 5)}</div>
    <div class="emo" style="left:170px;top:870px;font-size:470px">🎄</div>
    <div class="emo" style="left:600px;top:1260px;font-size:150px">🎁</div>
    <div class="emo" style="left:760px;top:1300px;font-size:120px">🎁</div>
    <div class="emo" style="left:640px;top:1100px;font-size:120px">🧸</div>
    ${clock}`,
  // 3. HELLO 2027 불꽃놀이
  w3: `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 110%,#3a2a6a,#120d2a 60%,#07051a)"></div>
    ${snow(90, 21, '#fff8d0')}
    ${[[300, 820, '#ffd84d', 260], [780, 700, '#ff7ab6', 220], [560, 1050, '#7bdcff', 300], [220, 1250, '#b388ff', 180], [860, 1180, '#9dff8a', 200]].map(([x, y, c, r]) => `<svg style="position:absolute;left:${x - r}px;top:${y - r}px" width="${r * 2}" height="${r * 2}">${Array.from({ length: 20 }, (_, k) => { const a = (k / 20) * Math.PI * 2; return `<line x1="${r + Math.cos(a) * r * 0.25}" y1="${r + Math.sin(a) * r * 0.25}" x2="${r + Math.cos(a) * r * 0.95}" y2="${r + Math.sin(a) * r * 0.95}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity=".9"/>`; }).join('')}<circle cx="${r}" cy="${r}" r="10" fill="${c}"/></svg>`).join('')}
    <div style="position:absolute;left:0;right:0;top:1440px;text-align:center;color:#fff;font:200 150px/1 Noto;letter-spacing:22px;text-shadow:0 0 40px rgba(255,220,120,.6)">HELLO</div>
    <div style="position:absolute;left:0;right:0;top:1600px;text-align:center;color:#ffd84d;font:800 190px/1 Noto;letter-spacing:10px;text-shadow:0 0 50px rgba(255,200,80,.7)">2027</div>
    ${clock}`,
  // 4. 반려동물 산타 카드
  w4: `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#b3202b,#7d0f19)"></div>
    ${snow(120, 31)}
    <div style="position:absolute;left:150px;top:640px;width:780px;height:900px;background:#fffaf0;border-radius:30px;box-shadow:0 30px 60px rgba(0,0,0,.35)"></div>
    <div style="position:absolute;left:190px;top:680px;width:700px;height:620px;background:radial-gradient(circle at 50% 60%,#ffe8c2,#f6cf95);border-radius:20px"></div>
    <div class="emo" style="left:300px;top:800px;font-size:480px">🐶</div>
    <svg style="position:absolute;left:330px;top:640px" width="420" height="330" viewBox="0 0 420 330"><path d="M30 300 C 90 120, 230 30, 360 60 L 330 130 C 250 120, 170 190, 140 300 Z" fill="#d9232f"/><rect x="10" y="270" width="320" height="60" rx="30" fill="#fff"/><circle cx="370" cy="70" r="42" fill="#fff"/></svg>
    <div style="position:absolute;left:150px;right:150px;top:1340px;text-align:center;color:#b3202b;font:800 92px/1.1 Noto">Merry<br>Christmas</div>
    ${clock}`,
};

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try { return req('playwright'); } catch {}
  return createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright');
}
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const tmp = path.join(out, '.tmp.html');
for (const [name, body] of Object.entries(walls)) {
  fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 88 });
}
fs.rmSync(tmp);
await browser.close();
console.log('✓', Object.keys(walls).join(', '), '→', out);
