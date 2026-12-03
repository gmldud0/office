// 디자인 "mag" (2026-12-02, 사용자가 보내 준 큰 꿀팁 계정 화면 느낌 — 복사 아님, 원리만):
//  - 카드마다 꽉 찬 실제 사진 1장, 아래쪽은 짙은 남색 그라데이션
//  - 아래 왼쪽: 작은 정보 줄(meta) → 굵은 큰 제목(+노란 괄호 꼬리표 tag) → 설명 2~3줄(~임/~요 짧게)
//  - 위 왼쪽: 사진 출처, 위 오른쪽: 2/10 같은 장수 칩
//  - 표지: 브랜드 꼬리표 + 2~3줄 큰 제목, **강조** 단어는 노란 상자
// 슬라이드: {type:"cover", photo, credit, label?, title}
//          {type:"item",  photo, credit, meta?, title, tag?, body}
//          {type:"list"|"end", ...}  → 사진 없이 짙은 바탕(앞뒤 안내용)
// photoPos: 사진에서 보여 줄 위치(CSS background-position, 예 "center 78%")
// photo 경로는 instagram/ 기준 (예: "assets/photos/ramen-egg.jpg")
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const MAG_DESIGNS = ['mag'];
const Y = '#ffe14d';
const R = '#ff3b30';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s = '', cls = 'hl') => esc(s).replace(/!!(.+?)!!/g, '<span class="rb">$1</span>').replace(/\*\*(.+?)\*\*/g, `<span class="${cls}">$1</span>`).replace(/\n/g, '<br>');

function head(font) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  *{margin:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden;background:#0d1424}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;color:#fff;-webkit-font-smoothing:antialiased}
  .emo{font-family:'Noto Color Emoji'}
  .bg{position:absolute;inset:0;background-size:cover;background-position:center}
  .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,12,24,.45) 0,rgba(8,12,24,0) 14%,rgba(8,12,24,0) 46%,rgba(10,16,32,.82) 70%,rgba(10,16,32,.97) 100%)}
  .credit{position:absolute;left:44px;top:36px;font:500 24px Noto;color:rgba(255,255,255,.78);text-shadow:0 1px 6px rgba(0,0,0,.5)}
  .cnt{position:absolute;right:44px;top:34px;font:600 26px Noto;background:rgba(20,24,34,.62);padding:8px 20px;border-radius:999px;color:#eee}
  .box{position:absolute;left:62px;right:62px;bottom:84px}
  .meta{font:600 32px Noto;color:#f2f2f2;letter-spacing:-.5px}
  .t{font:900 96px/1.1 Noto;letter-spacing:-4px;margin-top:14px;text-shadow:0 4px 20px rgba(0,0,0,.5)}
  .hook{display:inline-block;background:${R};color:#fff;font:900 52px Noto;padding:12px 30px;border:4px solid #fff;border-radius:12px;transform:rotate(-2deg);box-shadow:5px 5px 0 rgba(0,0,0,.35);margin-bottom:22px}
  .badge{position:absolute;left:44px;top:96px;background:${R};color:#fff;font:900 44px Noto;padding:12px 28px;border-radius:14px;transform:rotate(-3deg);box-shadow:6px 6px 0 rgba(0,0,0,.35)}
  .stamp{position:absolute;right:56px;top:150px;width:230px;height:230px;border-radius:50%;background:${Y};color:#111;display:flex;align-items:center;justify-content:center;text-align:center;font:900 46px/1.1 Noto;transform:rotate(10deg);box-shadow:0 10px 30px rgba(0,0,0,.4);border:6px solid #111}
  .t .tag{font:800 44px Noto;color:${Y};letter-spacing:-1px;margin-left:8px;vertical-align:6px}
  .b{font:500 33px/1.58 Noto;color:#eef0f4;margin-top:30px;letter-spacing:-.5px}
  .brand{display:inline-flex;align-items:center;gap:10px;font:700 26px Noto;color:#fff;opacity:.92}
  .brand i{width:12px;height:12px;border-radius:50%;background:${Y};display:inline-block}
  .ct{font:900 126px/1.12 Noto;letter-spacing:-6px;margin-top:22px;-webkit-text-stroke:6px #111;paint-order:stroke fill;text-shadow:0 8px 30px rgba(0,0,0,.7)}
  .r{color:${R}}
  .rb{background:${R};color:#fff;padding:0 14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;text-shadow:none}
  .tape{position:absolute;left:-80px;right:-80px;height:74px;background:repeating-linear-gradient(-45deg,${Y} 0 34px,#111 34px 68px);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.45);z-index:5}
  .tape span{background:#111;color:${Y};font:900 36px Noto;padding:4px 26px;letter-spacing:1px;white-space:nowrap}
  .giant{position:absolute;font:900 400px/0.9 Noto;letter-spacing:-24px;color:${Y};-webkit-text-stroke:10px #111;paint-order:stroke fill;text-shadow:12px 14px 0 ${R},0 20px 60px rgba(0,0,0,.6);transform:rotate(-5deg);z-index:4}
  .callout{position:absolute;background:${R};color:#fff;font:900 46px/1.15 Noto;padding:22px 30px;border-radius:26px;transform:rotate(5deg);box-shadow:8px 8px 0 #111;border:5px solid #fff;z-index:6;text-align:center}
  .callout:after{content:'';position:absolute;left:60px;top:-34px;border:18px solid transparent;border-bottom:22px solid #fff}
  .hl{background:${Y};color:#111;padding:0 14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;text-shadow:none}
  .y{color:${Y}}
  .sub{font:600 36px Noto;color:#e6e6e6;margin-top:26px}
  </style></head><body>`;
}

const photoUrl = (p, here) => pathToFileURL(path.resolve(here, '..', p)).href;

export function slideMag(slide, i, total, brand, here, font) {
  const cnt = `<div class="cnt">${i + 1}/${total}</div>`;
  const credit = slide.credit ? `<div class="credit">사진 · ${esc(slide.credit)}</div>` : '';
  const bg = slide.photo ? `<div class="bg" style="background-image:url(${photoUrl(slide.photo, here)});background-position:${slide.photoPos || "center"}"></div><div class="shade"></div>` : slide.sky ? sky(i + 7) : '';
  let body = '';
  if (slide.type === 'cover') {
    body = `${bg}${credit}
      ${slide.badge ? `<div class="badge">${esc(slide.badge)}</div>` : ''}
      ${slide.stamp ? `<div class="stamp">${rich(slide.stamp)}</div>` : ''}
      ${slide.tape ? `<div class="tape" style="top:0;transform:rotate(0deg)"><span>${esc(slide.tape)}</span></div>` : ''}
      ${slide.giant ? `<div class="giant" style="${slide.giantPos || 'right:60px;top:300px'}">${esc(slide.giant)}</div>` : ''}
      <div class="box" style="bottom:96px;z-index:5">
        <div class="brand"><i></i>${esc(brand.name.toLowerCase())} tip</div>
        <div class="ct">${rich(slide.title)}</div>
        ${slide.sub ? `<div class="sub">${rich(slide.sub)}</div>` : ''}
      </div>`;
  } else if (slide.type === 'item') {
    const plain = bg ? '' : '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 85% 0%,#5a1620,transparent 45%),radial-gradient(ellipse at 10% 100%,#24345e,#0b0f1a 60%)"></div>';
    body = `${bg || plain}${credit}${cnt}${visual(slide)}${slide.callout ? `<div class="callout" style="${slide.calloutPos || 'right:70px;top:560px'}">${rich(slide.callout)}</div>` : ''}
      <div class="box">
        ${slide.hook ? `<div class="hook">${esc(slide.hook)}</div>` : ''}
        ${slide.meta ? `<div class="meta">${esc(slide.meta)}</div>` : ''}
        <div class="t">${rich(slide.title, 'y')}${slide.tag ? `<span class="tag">(${esc(slide.tag)})</span>` : ''}</div>
        ${slide.body ? `<div class="b">${rich(slide.body, 'y')}</div>` : ''}
      </div>`;
  } else if (slide.type === 'end') {
    body = `${slide.sky ? sky(i + 3) : '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 20%,#1e2a4a,#0d1424 70%)"></div>'}${cnt}
      <div class="box" style="top:300px;bottom:auto">
        <div class="brand"><i></i>${esc(brand.name.toLowerCase())} tip</div>
        <div class="ct" style="font-size:88px">${rich(slide.title)}</div>
        ${slide.sub ? `<div class="sub">${rich(slide.sub)}</div>` : ''}
        ${slide.ask ? `<div class="b" style="margin-top:60px;font-size:38px">💬 ${rich(slide.ask, 'y')}</div>` : ''}
      </div>
      <div style="position:absolute;left:62px;right:62px;bottom:100px;display:flex;gap:18px">
        ${['📌 저장', '📤 공유', '➕ 팔로우'].map((t, k) => `<div style="flex:1;text-align:center;padding:26px 0;border-radius:18px;border:3px solid ${k === 1 ? Y : 'rgba(255,255,255,.7)'};background:${k === 1 ? Y : 'transparent'};color:${k === 1 ? '#111' : '#fff'};font:800 36px Noto">${t}</div>`).join('')}
      </div>`;
  } else {
    // list: 사진 없는 안내 카드 (있으면 사진 위)
    body = `${bg || '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 10%,#1e2a4a,#0d1424 70%)"></div>'}${credit}${cnt}
      <div class="box">
        ${slide.num ? `<div class="meta">${esc(slide.num)}</div>` : ''}
        <div class="t" style="font-size:80px">${rich(slide.title, 'y')}</div>
        ${slide.body ? `<div class="b">${rich(slide.body, 'y')}</div>` : ''}
        ${(slide.items || []).length ? `<div class="b" style="margin-top:26px">${slide.items.map((t) => `· ${rich(t, 'y')}`).join('<br>')}</div>` : ''}
      </div>`;
  }
  return head(font) + body + '</body></html>';
}

// 사진 없는 item 카드의 위쪽 그림: 달력(cal) / 큰 숫자(big) / 날짜 칩(chips)
// cal: {y, m, from, to, leave:[일], names:{일:"설날"}}  → 쉬는 날은 노란 칸, 연차는 노란 테두리
function visual(s) {
  if (s.cal) {
    const { y, m, from, to, leave = [], names = {} } = s.cal;
    const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const cells = [];
    for (let k = 0; k < first; k++) cells.push('<div></div>');
    for (let d = 1; d <= days; d++) {
      const dow = (first + d - 1) % 7;
      const inR = d >= from && d <= to;
      const isLeave = leave.includes(d);
      const st = inR
        ? isLeave
          ? `background:${R};color:#fff;box-shadow:0 0 0 4px #fff inset`
          : `background:${Y};color:#111`
        : `color:${dow === 0 ? '#ff8a8a' : dow === 6 ? '#9ec3ff' : '#cfd5e2'}`;
      const lab = isLeave ? '연차' : names[d] || '';
      cells.push(`<div style="height:${Math.ceil((first + days) / 7) > 5 ? 84 : 92}px;line-height:1.15;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;${st}"><div style="font:800 40px Noto">${d}</div>${lab ? `<div style="font:700 19px Noto;margin-top:-2px">${esc(lab)}</div>` : ''}</div>`);
    }
    return `<div style="position:absolute;left:62px;right:62px;top:96px">
      <div style="font:800 40px Noto;margin-bottom:18px">${y}년 ${m}월</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;text-align:center;font:600 24px Noto;color:#8f9ab3;margin-bottom:8px">${'일월화수목금토'.split('').map((w) => `<div>${w}</div>`).join('')}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">${cells.join('')}</div></div>`;
  }
  if (s.big) {
    return `<div style="position:absolute;left:62px;right:62px;top:150px;text-align:left">
      <div style="font:900 ${s.bigSize || (s.big.length > 3 ? 280 : 380)}px/1 Noto;color:${Y};letter-spacing:-16px">${esc(s.big)}</div>
      ${s.bigSub ? `<div style="font:700 44px Noto;color:#dfe5f2;margin-top:10px">${esc(s.bigSub)}</div>` : ''}</div>`;
  }
  if (s.chips) {
    return `<div style="position:absolute;left:62px;right:62px;top:${s.chips.length <= 4 ? 130 : 110}px;display:grid;grid-template-columns:1fr 1fr;gap:${s.chips.length <= 4 ? 26 : 18}px">
      ${s.chips.map(([d, n]) => `<div style="background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.14);border-radius:20px;padding:${s.chips.length <= 4 ? 40 : 20}px 30px"><div style="font:900 ${s.chips.length <= 4 ? 54 : 40}px Noto;color:${Y}">${esc(d)}</div><div style="font:600 ${s.chips.length <= 4 ? 34 : 30}px Noto;color:#e6eaf3;margin-top:8px">${esc(n)}</div></div>`).join('')}</div>`;
  }
  return '';
}

// 사진 대신 쓰는 밤하늘 그림 (코드로 그린 별 + 별똥별, 사진 아님)
function sky(seed) {
  let x = seed * 9301 + 49297;
  const r = () => ((x = (x * 16807) % 2147483647) / 2147483647);
  let st = '';
  for (let k = 0; k < 170; k++) {
    const s = 1.5 + r() * 3.5;
    st += `<div style="position:absolute;left:${r() * 1080}px;top:${r() * 900}px;width:${s}px;height:${s}px;border-radius:50%;background:#fff;opacity:${0.35 + r() * 0.65};box-shadow:0 0 ${s * 3}px rgba(255,255,255,.8)"></div>`;
  }
  const streaks = [[760, 120, 520], [430, 260, 380], [930, 420, 300], [250, 80, 260]].map(([l, t, w]) =>
    `<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:5px;border-radius:5px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.95));transform:rotate(-32deg);transform-origin:right center;box-shadow:0 0 18px rgba(180,210,255,.9)"></div>`).join('');
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 10%,#1d2f63,#070a18 70%)"></div>${st}${streaks}<div class="shade" style="background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(7,10,24,.85) 72%,rgba(7,10,24,.97) 100%)"></div>`;
}
