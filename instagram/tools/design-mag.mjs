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
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s = '', cls = 'hl') => esc(s).replace(/\*\*(.+?)\*\*/g, `<span class="${cls}">$1</span>`).replace(/\n/g, '<br>');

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
  .t{font:900 88px/1.12 Noto;letter-spacing:-3px;margin-top:14px}
  .t .tag{font:800 44px Noto;color:${Y};letter-spacing:-1px;margin-left:8px;vertical-align:6px}
  .b{font:500 33px/1.58 Noto;color:#eef0f4;margin-top:30px;letter-spacing:-.5px}
  .brand{display:inline-flex;align-items:center;gap:10px;font:700 26px Noto;color:#fff;opacity:.92}
  .brand i{width:12px;height:12px;border-radius:50%;background:${Y};display:inline-block}
  .ct{font:900 100px/1.16 Noto;letter-spacing:-4px;margin-top:22px;text-shadow:0 4px 24px rgba(0,0,0,.45)}
  .hl{background:${Y};color:#111;padding:0 14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;text-shadow:none}
  .y{color:${Y}}
  .sub{font:600 36px Noto;color:#e6e6e6;margin-top:26px}
  </style></head><body>`;
}

const photoUrl = (p, here) => pathToFileURL(path.resolve(here, '..', p)).href;

export function slideMag(slide, i, total, brand, here, font) {
  const cnt = `<div class="cnt">${i + 1}/${total}</div>`;
  const credit = slide.credit ? `<div class="credit">사진 · ${esc(slide.credit)}</div>` : '';
  const bg = slide.photo ? `<div class="bg" style="background-image:url(${photoUrl(slide.photo, here)});background-position:${slide.photoPos || "center"}"></div><div class="shade"></div>` : '';
  let body = '';
  if (slide.type === 'cover') {
    body = `${bg}${credit}
      <div class="box" style="bottom:96px">
        <div class="brand"><i></i>${esc(brand.name.toLowerCase())} tip</div>
        <div class="ct">${rich(slide.title)}</div>
        ${slide.sub ? `<div class="sub">${esc(slide.sub)}</div>` : ''}
      </div>`;
  } else if (slide.type === 'item') {
    body = `${bg}${credit}${cnt}
      <div class="box">
        ${slide.meta ? `<div class="meta">${esc(slide.meta)}</div>` : ''}
        <div class="t">${rich(slide.title, 'y')}${slide.tag ? `<span class="tag">(${esc(slide.tag)})</span>` : ''}</div>
        ${slide.body ? `<div class="b">${rich(slide.body, 'y')}</div>` : ''}
      </div>`;
  } else if (slide.type === 'end') {
    body = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 20%,#1e2a4a,#0d1424 70%)"></div>${cnt}
      <div class="box" style="top:300px;bottom:auto">
        <div class="brand"><i></i>${esc(brand.name.toLowerCase())} tip</div>
        <div class="ct" style="font-size:88px">${rich(slide.title)}</div>
        ${slide.sub ? `<div class="sub">${esc(slide.sub)}</div>` : ''}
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
