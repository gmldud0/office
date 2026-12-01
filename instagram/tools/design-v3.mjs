// 디자인 v3 (2026-12-01 시험 시작) — 게시물마다 post.design 으로 고른다.
//   "phone"    📱 휴대폰 화면: 표지=잠금화면 알림, list=메모·체크리스트 앱, end=단톡방 대화  (오전 실용 정보용)
//   "polaroid" 📸 폴라로이드 & 메모: 표지=폴라로이드 사진+손글씨, list=크라프트지+포스트잇, end=줄노트  (오후 생활·감성용)
// 슬라이드 형식은 v2와 같다 (cover / list / photo / image / end) → reel.mjs도 그대로 쓸 수 있다.
//   cover: { kicker, title, src?, emoji?, credit?, notis?: [{icon, app, title, body}] }  (notis는 phone 표지 알림, 없으면 자동)
//   list:  { num?, title, body?, items?[], note?, check?: true, done?: [0,1] }  (check=true면 체크리스트 모양)
//   end:   { title, sub?, ask? }
// 강조: **굵게+형광펜**, ((형광펜))
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) => String(s ?? '').replace(/\*\*/g, '').replace(/\(\(|\)\)/g, '');
const width = (l) => [...plain(l)].reduce((a, ch) => a + (ch === ' ' ? 0.35 : /[A-Za-z0-9.,·~%!?:()\-]/.test(ch) ? 0.55 : 1), 0);
const fit = (text, max, room) => Math.min(max, Math.floor(room / Math.max(3, ...String(text ?? '').split('\n').map(width))));
function rich(s, hl, ink = 'inherit') {
  return esc(s)
    .replace(/\(\(([\s\S]+?)\)\)/g, `<mark style="background:linear-gradient(transparent 55%, ${hl} 55% 92%, transparent 92%);color:inherit">$1</mark>`)
    .replace(/\*\*([\s\S]+?)\*\*/g, `<b style="color:${ink};background:linear-gradient(transparent 58%, ${hl} 58%)">$1</b>`)
    .replace(/\n/g, '<br>');
}

function head(font) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:BHS;src:url(${font('BlackHanSans.woff2')})}
  @font-face{font-family:Pen;src:url(${font('NanumPen.woff2')})}
  @font-face{font-family:DoHyeon;src:url(${font('DoHyeon.woff2')})}
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  *{margin:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;overflow-wrap:break-word}
  b,mark{font-weight:inherit}
  .emo{font-family:'Noto Color Emoji';line-height:1}
  .credit{position:absolute;right:28px;bottom:18px;font:500 20px Noto;color:rgba(255,255,255,.88);text-shadow:0 1px 3px rgba(0,0,0,.6);z-index:9}
  </style></head><body>`;
}
const srcUrl = (here, src) => pathToFileURL(path.resolve(here, '..', src)).href;
const emojiOf = (s) => (Array.isArray(s.emoji) ? s.emoji[0] : s.emoji) || '📝';

// ─────────────────────────── 📱 phone ───────────────────────────
const P = { ac: '#6c5ce7', ac2: '#00b8d9', bg: '#eef0f6', hl: '#ffe45c', ink: '#111' };
const glass = 'background:rgba(255,255,255,.82);backdrop-filter:blur(18px);border-radius:44px;box-shadow:0 10px 30px rgba(0,0,0,.15)';
const statusBar = (time, dark) => `<div style="position:absolute;left:0;right:0;top:0;height:86px;display:flex;justify-content:space-between;align-items:center;padding:0 60px;font:700 30px Noto;color:${dark ? '#fff' : '#111'}"><span>${time}</span><span style="letter-spacing:6px">▂▄▆ ▮</span></div>`;
const pageTag = (i, total, dark) => `<div style="position:absolute;right:60px;bottom:40px;font:700 24px Noto;color:${dark ? 'rgba(255,255,255,.8)' : '#9aa0b0'}">${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</div>`;
const brandTag = (brand, dark) => `<div style="position:absolute;left:60px;bottom:40px;font:700 24px Noto;color:${dark ? 'rgba(255,255,255,.8)' : '#9aa0b0'}">@${esc(String(brand.name).toLowerCase())} · ${esc(brand.topic ?? '')}</div>`;

function phoneCover(s, i, total, brand, here) {
  const bg = s.src
    ? `<div style="position:absolute;inset:-40px;background:url(${srcUrl(here, s.src)}) center/cover;filter:blur(2px) brightness(.72)"></div>
       <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,20,80,.35),rgba(0,0,0,.15) 45%,rgba(0,0,0,.55))"></div>`
    : `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#5b4bd6,#2a8fd8 60%,#22c1c3)"></div>
       <div class="emo" style="position:absolute;right:-60px;top:330px;font-size:520px;opacity:.22;transform:rotate(-12deg)">${emojiOf(s)}</div>`;
  const notis = (s.notis?.length ? s.notis : [{ icon: emojiOf(s), app: String(brand.name).toLowerCase(), title: plain(s.title).replace(/\n/g, ' '), body: plain(s.kicker) }]).slice(0, 3);
  const nt = notis.map((n, k) => `
    <div style="${glass};padding:22px 32px;display:flex;gap:22px;margin-top:${k ? 18 : 0}px">
      <div class="emo" style="width:80px;height:80px;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:48px;flex:none">${esc(n.icon ?? '🔔')}</div>
      <div style="flex:1;min-width:0">
        <div style="display:flex;justify-content:space-between;font:600 25px Noto;color:#666"><span>${esc(n.app ?? '알림')}</span><span>${k ? '방금' : '지금'}</span></div>
        <div style="font:800 38px/1.25 Noto;color:#111;margin-top:4px">${esc(n.title)}</div>
        ${n.body ? `<div style="font:500 30px/1.35 Noto;color:#333;margin-top:4px">${esc(n.body)}</div>` : ''}
      </div></div>`).join('');
  const tsize = fit(s.title, 96, 940);
  return `${bg}${statusBar('07:30', true)}
   <div style="position:absolute;left:0;right:0;top:96px;text-align:center;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.25)">
     <div style="font:600 34px Noto">${esc(s.date ?? '오늘')}</div>
     <div style="font:200 170px/1 Noto;letter-spacing:-5px">07:30</div></div>
   <div style="position:absolute;left:64px;right:64px;top:340px">${nt}</div>
   <div style="position:absolute;left:64px;right:64px;bottom:96px;color:#fff;text-shadow:0 3px 16px rgba(0,0,0,.45)">
     ${s.kicker ? `<div style="display:inline-block;font:800 34px Noto;background:${P.hl};color:#111;padding:8px 20px;border-radius:14px;text-shadow:none;margin-bottom:22px">${esc(s.kicker)}</div>` : ''}
     <div style="font:900 ${tsize}px/1.1 Noto;letter-spacing:-3px">${esc(s.title).replace(/\*\*([\s\S]+?)\*\*/g, '<b style="color:#ffe45c">$1</b>').replace(/\n/g, '<br>')}</div></div>
   <div style="position:absolute;left:50%;bottom:44px;width:300px;height:10px;margin-left:-150px;border-radius:9px;background:#fff"></div>
   ${s.credit ? `<div class="credit" style="bottom:64px">${esc(s.credit)}</div>` : ''}`;
}

function phoneList(s, i, total, brand) {
  const items = s.items ?? [];
  const head = `${statusBar(`07:${String(30 + i).padStart(2, '0')}`)}
    <div style="position:absolute;left:60px;right:60px;top:104px;display:flex;align-items:center;gap:16px;font:700 28px Noto;color:${P.ac}">
      <span>‹ 메모</span><span style="flex:1"></span>${s.num ? `<span style="background:${P.ac};color:#fff;padding:6px 18px;border-radius:999px">${esc(s.num)}</span>` : ''}</div>`;
  const tsize = fit(s.title, 76, 940);
  if (s.check) {
    const done = new Set(s.done ?? []);
    const pct = items.length ? Math.round((done.size / items.length) * 100) : 0;
    return `<style>body{background:${P.bg}}</style>${head}
      <div style="position:absolute;left:60px;right:60px;top:170px">
        <div style="font:900 ${tsize}px/1.15 Noto;color:#111;letter-spacing:-2px">${rich(s.title, P.hl)}</div>
        ${s.body ? `<div style="font:600 32px/1.45 Noto;color:#666;margin-top:12px">${rich(s.body, P.hl)}</div>` : ''}
        <div style="height:18px;border-radius:12px;background:#d9dce6;margin-top:24px"><div style="width:${Math.max(4, pct)}%;height:100%;border-radius:12px;background:linear-gradient(90deg,${P.ac},${P.ac2})"></div></div>
        <div style="background:#fff;border-radius:44px;box-shadow:0 10px 30px rgba(30,40,90,.08);padding:6px 40px;margin-top:32px">
        ${items.map((t, k) => { const [a, b] = String(t).split(' — '); const d = done.has(k); return `
          <div style="display:flex;gap:28px;align-items:center;padding:26px 0;${k ? 'border-top:2px solid #eef0f6' : ''}">
            <div style="width:62px;height:62px;border-radius:18px;flex:none;${d ? `background:${P.ac}` : 'border:5px solid #c5c9d6'};display:flex;align-items:center;justify-content:center;color:#fff;font:900 40px Noto">${d ? '✓' : ''}</div>
            <div><div style="font:800 42px/1.3 Noto;color:${d ? '#9aa0b0' : '#111'};${d ? 'text-decoration:line-through' : ''}">${rich(a, P.hl)}</div>
            ${b ? `<div style="font:500 29px/1.35 Noto;color:#7a7f8e;margin-top:4px">${rich(b, P.hl)}</div>` : ''}</div></div>`; }).join('')}
        </div>
        ${s.note ? `<div style="font:500 26px/1.4 Noto;color:#8a8fa0;margin-top:22px">※ ${esc(s.note)}</div>` : ''}
      </div>${brandTag(brand)}${pageTag(i, total)}`;
  }
  return `<style>body{background:${P.bg}}</style>${head}
    <div style="position:absolute;left:60px;right:60px;top:170px;bottom:110px;background:#fff;border-radius:48px;box-shadow:0 10px 30px rgba(30,40,90,.08);padding:56px 56px">
      <div style="font:900 ${tsize}px/1.18 Noto;color:#111;letter-spacing:-2px">${rich(s.title, P.hl)}</div>
      ${s.body ? `<div style="font:600 38px/1.55 Noto;color:#333;margin-top:26px">${rich(s.body, P.hl, '#111')}</div>` : ''}
      ${items.length ? `<div style="margin-top:34px;border-top:3px dashed #e1e3ea">${items.map((t) => {
        const plus = /^➕/.test(t); const txt = String(t).replace(/^➕\s*/, '');
        return `<div style="display:flex;gap:22px;align-items:flex-start;padding:24px 0;border-bottom:2px solid #f0f1f5">
          <div style="flex:none;width:52px;height:52px;border-radius:16px;margin-top:2px;background:${plus ? P.hl : '#efeafe'};color:${plus ? '#111' : P.ac};display:flex;align-items:center;justify-content:center;font:900 34px Noto">${plus ? '+' : '•'}</div>
          <div style="font:700 36px/1.45 Noto;color:#222">${rich(txt, P.hl, '#111')}</div></div>`; }).join('')}</div>` : ''}
      ${s.note ? `<div style="position:absolute;left:56px;right:56px;bottom:40px;font:500 26px/1.4 Noto;color:#8a8fa0">※ ${esc(s.note)}</div>` : ''}
    </div>${brandTag(brand)}${pageTag(i, total)}`;
}

function phoneEnd(s, i, total, brand) {
  return `<style>body{background:linear-gradient(160deg,#cfd8ff,#f3e8ff)}</style>${statusBar('07:39')}
   <div style="position:absolute;left:60px;right:60px;top:110px;text-align:center;font:800 36px Noto;color:#333">💬 단톡방</div>
   <div style="position:absolute;left:60px;right:60px;top:200px;display:flex;flex-direction:column;gap:24px">
     <div style="align-self:flex-start;max-width:760px;background:#fff;border-radius:40px 40px 40px 10px;padding:28px 38px;font:600 40px/1.4 Noto;color:#111">${rich(s.sub || '이거 저장해 둬!', P.hl)}</div>
     <div style="align-self:flex-end;max-width:860px;background:${P.ac};border-radius:40px 40px 10px 40px;padding:34px 42px;font:800 ${fit(s.title, 58, 760)}px/1.3 Noto;color:#fff">${rich(s.title, 'rgba(255,228,92,.45)')}</div>
   </div>
   <div style="position:absolute;left:40px;right:40px;bottom:110px;${glass};padding:36px 40px">
     ${s.ask ? `<div style="font:800 40px/1.35 Noto;color:#111">Q. ${rich(s.ask, P.hl)}</div>` : ''}
     <div style="display:flex;gap:18px;margin-top:28px">${['📌 저장', '📤 공유', '➕ 팔로우'].map((t, k) => `<div style="flex:1;text-align:center;padding:22px 0;border-radius:28px;background:${k === 1 ? P.ac : '#fff'};color:${k === 1 ? '#fff' : '#111'};font:800 34px Noto">${t}</div>`).join('')}</div>
     <div style="font:600 26px Noto;color:#666;margin-top:20px;text-align:center">${esc(brand.cta ?? '')}</div>
   </div>${pageTag(i, total)}`;
}

// ─────────────────────────── 📸 polaroid ───────────────────────────
const kraft = `background:#c8a57a;background-image:radial-gradient(rgba(255,255,255,.10) 1.2px,transparent 1.5px),radial-gradient(rgba(90,60,30,.12) 1px,transparent 1.4px),linear-gradient(160deg,#cfae84,#bf9a6c);background-size:7px 7px,11px 11px,100% 100%;background-position:0 0,3px 5px,0 0`;
const NOTE = ['#fff3a8', '#ffd1dc', '#c9f0d8', '#cfe6ff'];
const tape = (x, y, r, w = 190) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:52px;background:rgba(255,240,180,.8);transform:rotate(${r}deg);box-shadow:0 2px 4px rgba(0,0,0,.12);z-index:3"></div>`;
const polaTop = (brand) => `<div style="position:absolute;left:48px;top:40px;font:700 28px Noto;color:#3a2a1a;letter-spacing:2px">${esc(String(brand.name).toLowerCase())} · 생활 메모</div>`;
const polaPage = (i, total) => `<div style="position:absolute;right:52px;top:40px;font:44px Pen;color:#3a2a1a">${i + 1} / ${total}</div>`;
const HL = '#ffd23f';
// ── 꾸밈 요소 (2026-12-01 사용자: "폴라로이드가 밋밋함") ──
const TAPES = [
  'repeating-linear-gradient(45deg,rgba(255,170,190,.85) 0 12px,rgba(255,235,240,.85) 12px 24px)',
  'repeating-linear-gradient(90deg,rgba(140,200,255,.85) 0 10px,rgba(235,246,255,.85) 10px 20px)',
  'radial-gradient(rgba(255,255,255,.9) 3px,transparent 3.5px) 0 0/16px 16px, rgba(170,225,190,.88)',
  'rgba(255,240,180,.85)',
];
const ptape = (x, y, r, w = 190, k = 0) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:50px;background:${TAPES[k % TAPES.length]};transform:rotate(${r}deg);box-shadow:0 2px 4px rgba(0,0,0,.12);z-index:6;opacity:.95"></div>`;
// 흰 테두리 스티커
const outline = 'drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 8px 10px rgba(60,35,10,.35))';
const sticker = (e, x, y, size, r = 0) => `<div class="emo" style="position:absolute;left:${x}px;top:${y}px;font-size:${size}px;transform:rotate(${r}deg);filter:${outline};z-index:7">${e}</div>`;
// 손그림 낙서 (SVG)
const ink = '#3a2a1a';
const doodle = {
  star: (x, y, s = 70, c = ink, r = 0) => `<svg style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg);z-index:5" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 6 L61 38 L95 39 L68 59 L78 92 L50 72 L22 92 L32 59 L5 39 L39 38 Z" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
  arrow: (x, y, w = 200, r = 0, c = ink) => `<svg style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg);z-index:5" width="${w}" height="${w * 0.6}" viewBox="0 0 200 120"><path d="M8 20 C 60 110, 130 110, 180 60" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M150 52 L182 58 L170 88" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  squiggle: (x, y, w = 300, c = '#c0392b') => `<svg style="position:absolute;left:${x}px;top:${y}px;z-index:5" width="${w}" height="30" viewBox="0 0 300 30"><path d="M4 18 Q 30 2, 55 16 T 105 16 T 155 16 T 205 16 T 255 16 T 296 14" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/></svg>`,
  heart: (x, y, s = 80, c = '#e0567a', r = 0) => `<svg style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg);z-index:5" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 86 C 10 60, 4 30, 26 18 C 40 10, 50 22, 50 30 C 50 22, 60 10, 74 18 C 96 30, 90 60, 50 86 Z" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/></svg>`,
  ring: (x, y, s = 260) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;border:14px solid rgba(110,70,30,.13);box-shadow:inset 0 0 0 6px rgba(110,70,30,.06);z-index:1"></div>`,
};
const emojisIn = (t) => [...String(t ?? '').matchAll(/\p{Extended_Pictographic}/gu)].map((m) => m[0]);
// 작은 폴라로이드 (사진이 있으면 사진, 없으면 큰 이모지)
const miniPola = (x, y, r, pic, cap, w = 300) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;padding:16px 16px 0;background:#fdfcf8;transform:rotate(${r}deg);box-shadow:0 16px 24px rgba(60,35,10,.32);z-index:4">
  ${pic}<div style="height:74px;display:flex;align-items:center;justify-content:center;font:42px Pen;color:#333">${esc(cap ?? '')}</div></div>`;

function polaCover(s, i, total, brand, here) {
  const pic = s.src
    ? `<div style="height:600px;background:url(${srcUrl(here, s.src)}) center/cover"></div>`
    : `<div style="height:600px;background:#f1ebe0;display:flex;align-items:center;justify-content:center"><span class="emo" style="font-size:380px">${emojiOf(s)}</span></div>`;
  const lines = String(s.title).split('\n');
  const tsize = fit(s.title, 130, 740);
  return `<style>body{${kraft}}</style>${polaTop(brand)}
   <div style="position:absolute;left:110px;top:140px;width:860px;padding:34px 34px 0;background:#fdfcf8;transform:rotate(-2.2deg);box-shadow:0 26px 40px rgba(60,35,10,.35)">
     ${pic}
     <div style="height:330px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
       <div style="font:${tsize}px/1.02 Pen;color:#1b1b1b">${rich(s.title, HL)}</div>
       ${s.sub ? `<div style="font:52px/1.1 Pen;color:#c0392b;margin-top:8px">— ${esc(s.sub)}</div>` : ''}
     </div></div>
   ${ptape(440, 112, -4, 200, i)}
   ${doodle.ring(-60, 1040)}
   ${sticker((Array.isArray(s.emoji) && s.emoji[1]) || '✨', 70, 1090, 110, -12)}
   ${sticker((Array.isArray(s.emoji) && s.emoji[2]) || '⭐', 880, 1150, 90, 10)}
   ${doodle.star(930, 560, 80, '#c0392b', 12)}
   ${doodle.arrow(760, 1030, 190, 160)}
   ${s.kicker ? `<div style="position:absolute;right:40px;top:230px;width:310px;min-height:230px;padding:26px;background:#ffe76b;transform:rotate(6deg);box-shadow:0 14px 20px rgba(60,35,10,.3);display:flex;align-items:center;justify-content:center;text-align:center;font:${fit(s.kicker, 62, 560)}px/1.08 Pen;color:#222;z-index:4">${esc(s.kicker).replace(/\n/g, '<br>')}</div>` : ''}
   ${s.credit ? `<div style="position:absolute;left:60px;bottom:30px;font:500 20px Noto;color:#3a2a1a">${esc(s.credit)}</div>` : ''}`;
}

function polaShot(s, i, total, brand, here) {
  // 예시 화면이 있는 장: 위에 제목·프롬프트, 아래 왼쪽 휴대폰 화면, 오른쪽 포스트잇
  const items = s.items ?? [];
  const notes = items.map((t, k) => {
    const plus = /^➕/.test(t); const txt = String(t).replace(/^➕\s*/, '');
    return `<div style="position:relative;width:440px;padding:24px 30px;background:${NOTE[(k + i) % 4]};transform:rotate(${[-2, 2.5, -1.2][k % 3]}deg);box-shadow:0 12px 18px rgba(60,35,10,.26)">
      ${k === 0 ? ptape(150, -24, -3, 130, i + 1) : ''}<div style="font:50px/1.12 Pen;color:#1f1a15">${plus ? '➕ ' : '✔ '}${rich(txt, HL)}</div></div>`;
  }).join('');
  return `<style>body{${kraft}}</style>${polaTop(brand)}${polaPage(i, total)}${doodle.ring(820, -90, 300)}
   <div style="position:absolute;left:60px;right:60px;top:100px">
     ${s.num ? `<div style="display:inline-block;font:50px DoHyeon;color:#fff;background:#3a2a1a;padding:4px 20px;transform:rotate(-2deg)">${esc(s.num)}</div>` : ''}
     <div style="font:${fit(s.title, 92, 900)}px/1.08 Pen;color:#1b1b1b;margin-top:10px">${rich(s.title, HL)}</div>
   </div>
   ${s.body ? `<div style="position:absolute;left:70px;right:70px;top:300px;padding:26px 36px;background:#fdfcf8;transform:rotate(-.8deg);box-shadow:0 14px 22px rgba(60,35,10,.25);z-index:3;
      background-image:repeating-linear-gradient(transparent 0 58px,#cfe0f2 58px 60px);font:500 33px/60px Noto;color:#2b2118">${rich(s.body, HL, '#1b1b1b')}</div>
      ${sticker('📎', 80, 270, 80, -20)}` : ''}
   <div style="position:absolute;left:90px;top:520px;width:400px;height:760px;border-radius:56px;background:#111;padding:14px;transform:rotate(-3deg);box-shadow:0 26px 40px rgba(40,20,5,.45);z-index:4">
     <div style="width:100%;height:100%;border-radius:44px;background:url(${srcUrl(here, s.shot)}) center/cover"></div>
     <div style="position:absolute;left:50%;top:26px;width:110px;height:30px;margin-left:-55px;border-radius:20px;background:#111"></div>
   </div>
   ${ptape(210, 500, -6, 150, i + 2)}
   <div style="position:absolute;left:560px;top:600px;display:flex;flex-direction:column;gap:56px;z-index:3">${notes}</div>
   ${doodle.arrow(500, 1060, 150, 200)}
   ${sticker(['✨', '💛', '👍', '🌟'][i % 4], 900, 1170, 90, 10)}
   <div style="position:absolute;left:600px;top:1200px;font:44px/1.2 Pen;color:#c0392b;transform:rotate(-2deg)">↖ 이런 느낌!<br><span style="font-size:30px">(${/wallpapers\/ai/.test(s.shot) ? 'AI로 만든 결과' : '예시 그림'})</span></div>
   ${s.note ? `<div style="position:absolute;left:60px;right:60px;bottom:30px;font:500 24px/1.4 Noto;color:#3a2a1a">※ ${esc(s.note)}</div>` : ''}`;
}

function polaList(s, i, total, brand, here) {
  if (s.shot) return polaShot(s, i, total, brand, here);
  const items = s.items ?? [];
  const tsize = fit(s.title, 100, 900);
  const notes = items.map((t, k) => {
    const plus = /^➕/.test(t); const txt = String(t).replace(/^➕\s*/, '');
    const rot = [-2, 2.5, -1.2, 1.8][k % 4];
    return `<div style="position:relative;margin-left:${k % 2 ? 40 : 0}px;width:600px;padding:26px 34px;background:${NOTE[(k + i) % 4]};transform:rotate(${rot}deg);box-shadow:0 12px 18px rgba(60,35,10,.26)">
      ${k === 0 ? ptape(220, -26, -3, 150, i + 1) : ''}
      <div style="font:${items.length <= 3 ? 64 : 56}px/1.12 Pen;color:#1f1a15">${plus ? '➕ ' : '✔ '}${rich(txt, HL)}</div></div>`;
  }).join('');
  const em = emojisIn(s.title)[0] || (Array.isArray(s.emoji) ? s.emoji[0] : s.emoji) || ['📝', '💡', '✏️', '📌'][i % 4];
  const pic = s.src
    ? `<div style="height:268px;background:url(${srcUrl(here, s.src)}) center/cover"></div>`
    : `<div style="height:268px;background:#f1ebe0;display:flex;align-items:center;justify-content:center"><span class="emo" style="font-size:170px">${em}</span></div>`;
  const notesTop = s.body ? (s.num ? 720 : 660) : (s.num ? 400 : 330);
  const deco = `${doodle.ring(820, -90, 300)}${doodle.ring(-110, 1110, 280)}
   ${miniPola(740, Math.min(notesTop + 40, 900), 6, pic, s.num || '오늘의 메모', 290)}
   ${ptape(830, Math.min(notesTop + 40, 900) - 24, 8, 120, i + 2)}
   ${doodle.star(950, Math.min(notesTop + 40, 900) + 400, 70, '#c0392b', -8)}
   ${sticker(['✨', '💛', '👍', '🌟'][i % 4], 760, Math.min(notesTop + 40, 900) + 420, 90, -10)}
   ${s.body ? sticker('📎', 80, (s.num ? 330 : 270), 90, -20) : ''}
   ${doodle.squiggle(60, s.num ? 330 : 250, 340)}`;
  return `<style>body{${kraft}}</style>${polaTop(brand)}${polaPage(i, total)}${deco}
   <div style="position:absolute;left:60px;right:60px;top:110px">
     ${s.num ? `<div style="display:inline-block;font:54px DoHyeon;color:#fff;background:#3a2a1a;padding:6px 22px;transform:rotate(-2deg)">${esc(s.num)}</div>` : ''}
     <div style="font:${tsize}px/1.08 Pen;color:#1b1b1b;margin-top:14px">${rich(s.title, HL)}</div>
   </div>
   ${s.body ? `<div style="position:absolute;left:70px;right:70px;top:${s.num ? 360 : 300}px;padding:34px 40px;background:#fdfcf8;transform:rotate(-.8deg);z-index:3;box-shadow:0 14px 22px rgba(60,35,10,.25);
      background-image:repeating-linear-gradient(transparent 0 66px,#cfe0f2 66px 68px);font:500 36px/68px Noto;color:#2b2118">${rich(s.body, HL, '#1b1b1b')}</div>
      ${ptape(450, s.num ? 335 : 275, 3, 160, i)}` : ''}
   <div style="position:absolute;left:70px;width:680px;top:${notesTop}px;display:flex;flex-direction:column;gap:${items.length <= 3 ? 72 : 44}px;z-index:3">${notes}</div>
   ${s.note ? `<div style="position:absolute;left:60px;right:60px;bottom:40px;font:500 24px/1.4 Noto;color:#3a2a1a">※ ${esc(s.note)}</div>` : ''}`;
}

function polaEnd(s, i, total, brand) {
  return `<style>body{${kraft}}</style>${polaTop(brand)}
   <div style="position:absolute;left:100px;top:140px;width:880px;height:900px;background:#fdfcf8;transform:rotate(-1deg);box-shadow:0 22px 34px rgba(60,35,10,.32);
     background-image:repeating-linear-gradient(transparent 0 78px,#cfe0f2 78px 80px);padding:86px 80px 60px 100px">
     <div style="position:absolute;left:66px;top:0;bottom:0;width:3px;background:#f3a7a7"></div>
     <div style="font:${fit(s.title, 100, 700)}px/1.15 Pen;color:#1b1b1b">${rich(s.title, HL)}</div>
     ${s.sub ? `<div style="font:58px/1.35 Pen;color:#444;margin-top:34px">${rich(s.sub, HL)}</div>` : ''}
     ${s.ask ? `<div style="font:58px/1.35 Pen;color:#c0392b;margin-top:26px">Q. ${rich(s.ask, HL)}</div>` : ''}
   </div>${ptape(440, 114, -3, 200, i)}
   ${sticker('💌', 820, 860, 120, 12)}
   ${sticker('🌟', 860, 160, 80, -8)}
   ${doodle.heart(170, 740, 110, '#e0567a', -10)}
   ${doodle.star(340, 780, 70, '#c0392b', 15)}
   ${doodle.arrow(560, 880, 200, 20)}
   <div style="position:absolute;left:120px;bottom:120px;display:flex;gap:28px">
     ${['📌 저장', '📤 공유', '➕ 팔로우'].map((t, k) => `<div style="padding:22px 34px;background:${NOTE[k]};transform:rotate(${[-3, 2, -1][k]}deg);box-shadow:0 10px 16px rgba(60,35,10,.25);font:52px Pen;color:#222">${t}</div>`).join('')}
   </div>
   <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 26px Noto;color:#3a2a1a">${esc(brand.cta ?? '')}</div>`;
}

export const V3_DESIGNS = ['phone', 'polaroid'];
export function slideV3(design, slide, i, total, brand, here, font) {
  const t = slide.type === 'photo' || slide.type === 'image' ? 'cover' : slide.type;
  const fn = design === 'phone'
    ? { cover: phoneCover, list: phoneList, end: phoneEnd }[t] ?? phoneList
    : { cover: polaCover, list: polaList, end: polaEnd }[t] ?? polaList;
  return head(font) + fn(slide, i, total, brand, here) + '</body></html>';
}
