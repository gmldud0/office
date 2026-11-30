// 새 디자인(v3) 후보 3종 시안: 폴라로이드 & 메모 / 잡지 표지 / 휴대폰 화면. 대기열에 넣지 않음.
// 같은 주제(겨울 건조함)로 표지·안쪽·마지막 장 3장씩 → instagram/시안/v3-*/ + 시안/v3-모아보기.jpg
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '시안');
const font = (f) => pathToFileURL(path.join(here, 'fonts', f)).href;
const photo = pathToFileURL(path.resolve(here, '..', 'assets', 'photos', 'humidifier.jpg')).href;
const credit = '사진: Editor B / CC BY 2.0';

const base = `
  @font-face{font-family:BHS;src:url(${font('BlackHanSans.woff2')})}
  @font-face{font-family:Pen;src:url(${font('NanumPen.woff2')})}
  @font-face{font-family:DoHyeon;src:url(${font('DoHyeon.woff2')})}
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  *{margin:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all}
  b,strong{font-weight:inherit}
  .emo{font-family:'Noto Color Emoji';line-height:1}
  .credit{position:absolute;right:28px;bottom:20px;font:500 20px Noto;color:rgba(255,255,255,.85);text-shadow:0 1px 3px rgba(0,0,0,.5)}
`;

// ───────────── 1. 폴라로이드 & 메모 ─────────────
const kraft = `background:#c8a57a;background-image:
  radial-gradient(rgba(255,255,255,.10) 1.2px,transparent 1.5px),
  radial-gradient(rgba(90,60,30,.12) 1px,transparent 1.4px),
  linear-gradient(160deg,#cfae84,#bf9a6c);
  background-size:7px 7px,11px 11px,100% 100%;background-position:0 0,3px 5px,0 0`;
const tape = (x, y, r, w = 190, c = 'rgba(255,240,180,.78)') =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:54px;background:${c};transform:rotate(${r}deg);box-shadow:0 2px 4px rgba(0,0,0,.12)"></div>`;
const note = (x, y, r, w, bg, num, title, sub) => `
  <div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;padding:30px 34px 34px;background:${bg};transform:rotate(${r}deg);
    box-shadow:0 14px 22px rgba(60,35,10,.28)">
    <div style="font:72px DoHyeon;color:#2b2118;line-height:1">${num}</div>
    <div style="font:66px/1.05 Pen;color:#1f1a15;margin-top:8px">${title}</div>
    <div style="font:500 30px/1.4 Noto;color:#4a3b2c;margin-top:10px">${sub}</div>
  </div>`;
const polaroid = [
  `<style>body{${kraft}}</style>
   <div style="position:absolute;left:44px;top:40px;font:700 30px Noto;color:#3a2a1a;letter-spacing:2px">yozmbom · 생활 메모</div>
   <div style="position:absolute;left:120px;top:150px;width:840px;padding:34px 34px 0;background:#fdfcf8;transform:rotate(-2.5deg);box-shadow:0 26px 40px rgba(60,35,10,.35)">
     <div style="height:640px;background:url(${photo}) center 60%/cover"></div>
     <div style="height:250px;display:flex;flex-direction:column;justify-content:center;align-items:center">
       <div style="font:118px/1 Pen;color:#1b1b1b">겨울 건조함 잡는 법</div>
       <div style="font:58px/1.1 Pen;color:#c0392b;margin-top:14px">— 돈 거의 안 드는 습관 5개</div>
     </div>
   </div>
   ${tape(430, 120, -4)}
   <div style="position:absolute;right:46px;top:250px;width:300px;height:250px;background:#ffe76b;transform:rotate(6deg);box-shadow:0 14px 20px rgba(60,35,10,.3);
     display:flex;align-items:center;justify-content:center;text-align:center;font:62px/1.05 Pen;color:#222">아침마다<br>목 칼칼한 사람?</div>
   <div style="position:absolute;left:60px;bottom:40px;font:500 20px Noto;color:#3a2a1a">${credit}</div>`,
  `<style>body{${kraft}}</style>
   <div style="position:absolute;left:44px;top:40px;font:700 30px Noto;color:#3a2a1a;letter-spacing:2px">yozmbom · 생활 메모</div>
   <div style="position:absolute;left:60px;top:110px;font:96px/1 Pen;color:#1b1b1b">오늘부터 할 것 ✍</div>
   <div style="position:absolute;left:640px;top:96px;width:340px;padding:18px 18px 54px;background:#fdfcf8;transform:rotate(5deg);box-shadow:0 16px 26px rgba(60,35,10,.32)">
     <div style="height:300px;background:url(${photo}) center 55%/cover"></div>
     <div style="position:absolute;left:0;right:0;bottom:8px;text-align:center;font:40px Pen;color:#333">우리 집 가습기</div>
   </div>
   ${tape(720, 80, 8, 150)}
   ${note(60, 330, -2, 520, '#fff3a8', '01', '습도계부터 두기', '보통 권장 실내 습도 <b style="background:linear-gradient(transparent 55%,#ffd23f 55%)">40~60%</b>')}
   ${note(560, 560, 3, 460, '#ffd1dc', '02', '젖은 수건 널기', '가습기 없어도 습도가 올라가요')}
   ${note(90, 820, 1.5, 480, '#c9f0d8', '03', '물은 조금씩 자주', '한 번에 많이보다 자주')}
   <div style="position:absolute;right:80px;bottom:150px;font:54px/1.1 Pen;color:#3a2a1a;transform:rotate(-3deg);text-align:right">다음 장에<br>04·05 ▶</div>
   <div style="position:absolute;left:60px;bottom:40px;font:500 20px Noto;color:#3a2a1a">${credit}</div>`,
  `<style>body{${kraft}}</style>
   <div style="position:absolute;left:44px;top:40px;font:700 30px Noto;color:#3a2a1a;letter-spacing:2px">yozmbom · 생활 메모</div>
   <div style="position:absolute;left:110px;top:150px;width:860px;height:940px;background:#fdfcf8;transform:rotate(-1deg);box-shadow:0 22px 34px rgba(60,35,10,.32);
     background-image:repeating-linear-gradient(transparent 0 78px,#cfe0f2 78px 80px);padding:90px 80px">
     <div style="position:absolute;left:62px;top:0;bottom:0;width:3px;background:#f3a7a7"></div>
     <div style="font:104px/1.15 Pen;color:#1b1b1b">목 아프다는 친구한테<br>보내 주기 💌</div>
     <div style="font:60px/1.3 Pen;color:#444;margin-top:40px">저장해 두고 오늘 밤부터!</div>
     <div style="font:60px/1.3 Pen;color:#c0392b;margin-top:30px">Q. 겨울에 제일 건조한 곳은?<br>&nbsp;&nbsp;&nbsp;입술? 눈? 손?</div>
   </div>
   ${tape(440, 120, -3)}
   <div style="position:absolute;left:150px;bottom:110px;display:flex;gap:30px">
     ${['📌 저장', '📤 공유', '➕ 팔로우'].map((t, i) => `<div style="padding:22px 34px;background:${['#fff3a8', '#ffd1dc', '#c9f0d8'][i]};transform:rotate(${[-3, 2, -1][i]}deg);box-shadow:0 10px 16px rgba(60,35,10,.25);font:52px Pen;color:#222">${t}</div>`).join('')}
   </div>`,
];

// ───────────── 2. 잡지 표지 ─────────────
const ACC = '#ff5a36';
const mag = [
  `<div style="position:absolute;inset:0;background:url(${photo}) center 60%/cover"></div>
   <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55) 0,rgba(0,0,0,0) 26%,rgba(0,0,0,0) 45%,rgba(0,0,0,.85) 100%)"></div>
   <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.6) 0,rgba(0,0,0,.35) 30%,rgba(0,0,0,0) 50%)"></div>
   <div style="position:absolute;left:0;right:0;top:34px;text-align:center;font:150px/1 BHS;color:#fff;letter-spacing:10px">YOZMBOM</div>
   <div style="position:absolute;left:0;right:0;top:196px;display:flex;justify-content:space-between;padding:0 64px;font:700 26px Noto;color:#fff;letter-spacing:3px">
     <span>VOL.12 · WINTER</span><span>2030 생활 매거진</span></div>
   <div style="position:absolute;left:64px;top:300px;width:300px;color:#fff">
     <div style="font:800 30px Noto;color:${ACC}">SPECIAL</div>
     <div style="font:700 34px/1.35 Noto;margin-top:8px">권장 실내 습도<br>40~60%</div>
     <div style="width:60px;height:4px;background:#fff;margin:26px 0"></div>
     <div style="font:700 34px/1.35 Noto">가습기 물<br>매일 갈아야 할까?</div>
   </div>
   <div style="position:absolute;left:64px;right:64px;bottom:90px;color:#fff">
     <div style="display:inline-block;background:${ACC};font:800 32px Noto;padding:8px 18px;letter-spacing:2px">COVER STORY</div>
     <div style="font:900 128px/1.02 Noto;letter-spacing:-5px;margin-top:22px">겨울 건조함<br>잡는 5가지 습관</div>
     <div style="font:500 36px Noto;margin-top:18px;opacity:.92">난방 틀면 아침마다 목이 칼칼한 당신에게</div>
   </div>
   <div class="credit">${credit}</div>`,
  `<style>body{background:#f6f3ee}</style>
   <div style="position:absolute;left:64px;right:64px;top:50px;display:flex;justify-content:space-between;font:800 24px Noto;letter-spacing:3px;color:#111;border-bottom:3px solid #111;padding-bottom:16px">
     <span>YOZMBOM</span><span style="color:${ACC}">COVER STORY</span><span>P.03</span></div>
   ${[['01', '습도계부터 두기', '감으로 말고 숫자로. 보통 권장되는 실내 습도는 40~60%예요.'],
      ['02', '젖은 수건을 방에', '가습기가 없어도 자기 전 침대 근처에 널면 습도가 올라가요.'],
      ['03', '물은 조금씩 자주', '한 번에 많이 마시는 것보다 자주 마시는 게 좋아요.']].map(([n, t, d], i) => `
   <div style="position:absolute;left:64px;right:64px;top:${150 + i * 370}px;display:flex;gap:40px;border-bottom:1px solid #cfc8bd;padding-bottom:40px">
     <div style="font:190px/0.85 BHS;color:transparent;-webkit-text-stroke:4px ${ACC};width:260px">${n}</div>
     <div style="flex:1;padding-top:6px">
       <div style="font:900 72px/1.1 Noto;color:#111;letter-spacing:-2px">${t}</div>
       <div style="font:500 36px/1.55 Noto;color:#444;margin-top:18px">${d}</div>
     </div>
   </div>`).join('')}
   <div style="position:absolute;left:64px;right:64px;bottom:40px;display:flex;justify-content:space-between;font:700 22px Noto;color:#888;letter-spacing:2px"><span>WINTER LIFE</span><span>다음 장 → 04·05</span></div>`,
  `<style>body{background:#111}</style>
   <div style="position:absolute;left:64px;right:64px;top:50px;display:flex;justify-content:space-between;font:800 24px Noto;letter-spacing:3px;color:#fff;border-bottom:3px solid #fff;padding-bottom:16px">
     <span>YOZMBOM</span><span style="color:${ACC}">이번 호 요약</span><span>P.08</span></div>
   <div style="position:absolute;left:64px;right:64px;top:170px;color:#fff">
     ${['습도계로 숫자 확인', '젖은 수건·빨래 널기', '물은 조금씩 자주', '샤워 후 바로 보습', '가습기 물은 매일 갈기'].map((t, i) => `
       <div style="display:flex;align-items:baseline;gap:30px;padding:26px 0;border-bottom:1px solid #333">
         <span style="font:60px BHS;color:${ACC};width:90px">${String(i + 1).padStart(2, '0')}</span>
         <span style="font:800 54px Noto;letter-spacing:-1px">${t}</span></div>`).join('')}
   </div>
   <div style="position:absolute;left:64px;right:64px;bottom:90px;color:#fff">
     <div style="font:900 64px/1.15 Noto;letter-spacing:-2px">목 아프다는 친구한테<br>이번 호 보내 주기</div>
     <div style="display:flex;gap:18px;margin-top:30px">${['저장', '공유', '팔로우'].map((t, i) => `<div style="padding:16px 34px;border:3px solid ${i ? '#fff' : ACC};background:${i ? 'transparent' : ACC};font:800 34px Noto">${t}</div>`).join('')}</div>
     <div style="font:500 28px Noto;color:#aaa;margin-top:26px">NEXT ISSUE · 12월 서울, 어디 갈까?</div>
   </div>`,
];

// ───────────── 3. 휴대폰 화면 ─────────────
const glass = 'background:rgba(255,255,255,.78);backdrop-filter:blur(18px);border-radius:44px;box-shadow:0 10px 30px rgba(0,0,0,.15)';
const noti = (top, icon, app, time, title, body) => `
  <div style="position:absolute;left:70px;right:70px;top:${top}px;${glass};padding:30px 36px;display:flex;gap:26px">
    <div style="width:84px;height:84px;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:52px" class="emo">${icon}</div>
    <div style="flex:1">
      <div style="display:flex;justify-content:space-between;font:600 26px Noto;color:#666"><span>${app}</span><span>${time}</span></div>
      <div style="font:800 40px/1.25 Noto;color:#111;margin-top:6px">${title}</div>
      <div style="font:500 32px/1.35 Noto;color:#333;margin-top:4px">${body}</div>
    </div>
  </div>`;
const phone = [
  `<div style="position:absolute;inset:-40px;background:url(${photo}) center 60%/cover;filter:blur(3px) brightness(.8)"></div>
   <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(40,30,90,.35),rgba(0,0,0,.25))"></div>
   <div style="position:absolute;left:0;right:0;top:70px;text-align:center;color:#fff">
     <div style="font:600 36px Noto">12월 1일 월요일</div>
     <div style="font:200 230px/1 Noto;letter-spacing:-6px">07:30</div>
   </div>
   ${noti(420, '💧', '습도 알림', '지금', '실내 습도 32% · 건조 주의', '권장 습도 40~60%보다 낮아요')}
   ${noti(640, '🗒️', 'yozmbom', '방금', '겨울 건조함 잡는 습관 5', '돈 거의 안 드는 방법만 모았어요 →')}
   <div style="position:absolute;left:70px;right:70px;bottom:110px;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.45)">
     <div style="font:900 104px/1.08 Noto;letter-spacing:-4px">아침마다<br>목 칼칼한 사람 🙋</div>
   </div>
   <div style="position:absolute;left:50%;bottom:44px;width:300px;height:10px;margin-left:-150px;border-radius:9px;background:#fff"></div>
   <div class="credit" style="bottom:70px">${credit}</div>`,
  `<style>body{background:#eef0f6}</style>
   <div style="position:absolute;left:0;right:0;top:0;height:90px;display:flex;justify-content:space-between;align-items:center;padding:0 60px;font:700 30px Noto;color:#111"><span>07:31</span><span>📶 🔋</span></div>
   <div style="position:absolute;left:60px;right:60px;top:120px">
     <div style="font:900 72px Noto;color:#111;letter-spacing:-2px">오늘의 체크리스트</div>
     <div style="font:600 32px Noto;color:#7a7f8e;margin-top:6px">겨울 건조함 잡기 · 2/5 완료</div>
     <div style="height:20px;border-radius:12px;background:#d9dce6;margin-top:24px"><div style="width:40%;height:100%;border-radius:12px;background:linear-gradient(90deg,#6c5ce7,#00b8d9)"></div></div>
   </div>
   <div style="position:absolute;left:60px;right:60px;top:380px;background:#fff;border-radius:44px;box-shadow:0 10px 30px rgba(30,40,90,.08);padding:10px 40px">
     ${[[1, '습도계부터 두기', '권장 습도 40~60% · 숫자로 확인'], [1, '젖은 수건 널기', '자기 전에 침대 근처에'], [0, '물은 조금씩 자주', '책상에 물병 하나'], [0, '샤워 후 바로 보습', '물기 마르기 전에'], [0, '가습기 물 매일 갈기', '물통은 씻고 완전히 말리기']].map(([d, t, s], i) => `
       <div style="display:flex;gap:30px;align-items:center;padding:24px 0;${i ? 'border-top:2px solid #eef0f6' : ''}">
         <div style="width:66px;height:66px;border-radius:20px;flex:none;${d ? 'background:#6c5ce7' : 'border:5px solid #c5c9d6'};display:flex;align-items:center;justify-content:center;color:#fff;font:900 44px Noto">${d ? '✓' : ''}</div>
         <div><div style="font:800 46px Noto;color:${d ? '#9aa0b0' : '#111'};${d ? 'text-decoration:line-through' : ''}">${t}</div>
           <div style="font:500 30px Noto;color:#7a7f8e;margin-top:4px">${s}</div></div>
       </div>`).join('')}
   </div>
   <div style="position:absolute;left:60px;right:60px;bottom:50px;text-align:center;font:600 28px Noto;color:#7a7f8e">yozmbom · 2030 생활 꿀팁</div>`,
  `<style>body{background:linear-gradient(160deg,#cfd8ff,#f3e8ff)}</style>
   <div style="position:absolute;left:0;right:0;top:0;height:90px;display:flex;justify-content:space-between;align-items:center;padding:0 60px;font:700 30px Noto;color:#111"><span>07:32</span><span>📶 🔋</span></div>
   <div style="position:absolute;left:60px;right:60px;top:130px;text-align:center;font:800 40px Noto;color:#333">💬 목 아프다는 친구</div>
   <div style="position:absolute;left:60px;right:60px;top:230px;display:flex;flex-direction:column;gap:26px">
     <div style="align-self:flex-start;max-width:720px;background:#fff;border-radius:40px 40px 40px 10px;padding:28px 38px;font:600 42px/1.4 Noto;color:#111">요즘 아침마다 목이 너무 칼칼해 😭</div>
     <div style="align-self:flex-end;max-width:760px;background:#6c5ce7;border-radius:40px 40px 10px 40px;padding:28px 38px;font:600 42px/1.4 Noto;color:#fff">이거 봐 봐! 습도계부터 두래 👇</div>
     <div style="align-self:flex-end;width:560px;background:#fff;border-radius:36px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.08)">
       <div style="height:300px;background:url(${photo}) center 60%/cover"></div>
       <div style="padding:22px 30px;font:800 36px Noto;color:#111">겨울 건조함 잡는 습관 5<div style="font:500 26px Noto;color:#777;margin-top:4px">@yozmbom</div></div>
     </div>
   </div>
   <div style="position:absolute;left:40px;right:40px;bottom:40px;${glass};padding:34px 40px">
     <div style="font:800 40px Noto;color:#111">Q. 겨울에 제일 건조한 곳은? 입술? 눈? 손?</div>
     <div style="display:flex;gap:20px;margin-top:26px">${['📌 저장', '📤 공유', '➕ 팔로우'].map((t, i) => `<div style="flex:1;text-align:center;padding:22px 0;border-radius:28px;background:${i === 1 ? '#6c5ce7' : '#fff'};color:${i === 1 ? '#fff' : '#111'};font:800 36px Noto">${t}</div>`).join('')}</div>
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
const sets = [['v3-1-폴라로이드', polaroid], ['v3-2-잡지', mag], ['v3-3-휴대폰', phone]];
const all = [];
for (const [name, slides] of sets) {
  const out = path.join(root, name);
  fs.mkdirSync(out, { recursive: true });
  const tmp = path.join(out, '.tmp.html');
  for (const [i, body] of slides.entries()) {
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const f = path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`);
    await page.screenshot({ path: f, type: 'jpeg', quality: 90 });
    all.push(f);
  }
  fs.rmSync(tmp);
  execSync(`montage ${slides.map((_, i) => `"${path.join(out, String(i + 1).padStart(2, '0') + '.jpg')}"`).join(' ')} -tile 3x -geometry 540x675+8+8 -background '#e9e9e9' "${path.join(root, name + '.jpg')}"`);
}
await browser.close();
console.log('✓', sets.map((s) => s[0]).join(', '));
