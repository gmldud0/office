// 디자인 "photo" (2026-12-16 사용자 요청: "디자인을 다른걸로 바꾸자, 실제 사진을 이용해서 만들어봐")
//  원리(12/14 트렌드 정리): 장마다 메시지 하나, 색은 흰색·검정 + 포인트 1색, 표지는 꽉 찬 사진 + 한 줄 제목,
//        저장용 체크리스트, 공감용 짧은 대화(상황극), 끝 장에 요청 하나.
//  사진: Openverse CC0·PDM·CC BY만. 사람·가게·브랜드·캐릭터가 보이는 사진 금지. CC BY는 카드 구석 + 캡션에 출처.
// 슬라이드 (src = instagram/ 기준 경로, credit = "Photo: 이름 · CC BY 2.0")
//  {type:"cover", src, credit?, label?, title, sub?, pos?}            title 안 **x** = 포인트색
//  {type:"list", src, credit?, pos?, title, items:[...], note?}        items 안 **x** = 포인트색 굵게
//  {type:"chat", src?, credit?, pos?, title?, lines:[["me"|"you", "말"],...], note?}
//  {type:"pick", src?, credit?, title, sub?, options:[[emoji,label],...]}
//  {type:"end", src, credit?, pos?, title, ask}
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const PHOTO_DESIGNS = ['photo'];
const ACC = '#ff6a3d';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s = '') => esc(s).replace(/\*\*(.+?)\*\*/g, '<span class="k">$1</span>').replace(/\n/g, '<br>');

function head(font) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased;background:#f6f3ee;color:#161616}
  .e{font-family:'Noto Color Emoji'}
  .abs{position:absolute}
  .k{color:${ACC}}
  .ph{position:absolute;background-size:cover;background-position:center}
  .cnt{position:absolute;right:40px;top:40px;font:600 26px Noto;color:#fff;background:rgba(0,0,0,.38);padding:8px 20px;border-radius:999px;z-index:20;backdrop-filter:blur(6px)}
  .cr{position:absolute;font:500 20px Noto;color:rgba(255,255,255,.78);letter-spacing:0;z-index:15;text-shadow:0 1px 3px rgba(0,0,0,.5)}
  .brand{font:800 28px Noto;letter-spacing:1px;color:#fff;opacity:.92}
  .label{display:inline-block;font:800 32px Noto;color:#fff;background:${ACC};padding:10px 26px;border-radius:999px;letter-spacing:-.5px}
  .row{display:flex;align-items:center;gap:30px;padding:30px 0;border-bottom:2px solid #e6e1d8;font:700 48px/1.3 Noto;letter-spacing:-1.5px}
  .row:last-child{border-bottom:0}
  .num{flex:0 0 74px;height:74px;border-radius:50%;background:#161616;color:#fff;font:800 36px/74px Noto;text-align:center}
  .b{max-width:760px;padding:30px 40px;font:600 46px/1.38 Noto;letter-spacing:-1.2px;border-radius:44px;margin-bottom:26px}
  .me{margin-left:auto;background:${ACC};color:#fff;border-bottom-right-radius:12px}
  .you{background:#fff;color:#161616;border-bottom-left-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.06)}
  .who{font:700 28px Noto;color:#8a857c;margin:0 12px 10px}
  </style></head><body>`;
}

export function slidePhoto(s, i, total, brand, here, font) {
  const img = (p) => p ? pathToFileURL(path.resolve(here, '..', p)).href : '';
  const cnt = i > 0 ? `<div class="cnt">${i + 1}/${total}</div>` : '';
  const pos = s.pos || 'center';
  let b = '';
  if (s.type === 'cover') {
    b = `<div class="ph" style="inset:0;background-image:url(${img(s.src)});background-position:${pos}"></div>
      <div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 42%,rgba(0,0,0,.82) 78%,rgba(0,0,0,.9))"></div>
      <div class="abs brand" style="left:64px;top:58px">@${esc(brand.handle || 'yozmbom')}</div>
      <div class="abs" style="left:64px;right:64px;bottom:${s.credit ? 120 : 100}px;color:#fff">
        ${s.label ? `<div class="label" style="margin-bottom:34px">${esc(s.label)}</div>` : ''}
        <div style="font:900 ${s.size || 118}px/1.14 Noto;letter-spacing:-5px">${rich(s.title)}</div>
        ${s.sub ? `<div style="font:500 40px/1.4 Noto;color:rgba(255,255,255,.86);margin-top:30px;letter-spacing:-1px">${rich(s.sub)}</div>` : ''}
      </div>
      ${s.credit ? `<div class="cr" style="left:64px;bottom:50px">${esc(s.credit)}</div>` : ''}`;
  } else if (s.type === 'list') {
    b = `<div class="ph" style="left:0;right:0;top:0;height:430px;background-image:url(${img(s.src)});background-position:${pos}"></div>
      ${s.credit ? `<div class="cr" style="left:40px;top:44px">${esc(s.credit)}</div>` : ''}
      <div class="abs" style="left:0;right:0;top:380px;bottom:0;background:#f6f3ee;border-radius:48px 48px 0 0;padding:66px 76px 0">
        <div style="font:900 ${s.size || 76}px/1.2 Noto;letter-spacing:-3px;margin-bottom:22px">${rich(s.title)}</div>
        ${(s.items || []).map((t, k) => `<div class="row" style="${(s.items || []).length > 4 ? 'padding:20px 0;font-size:44px' : ''}"><div class="num">${k + 1}</div><div>${rich(t)}</div></div>`).join('')}
        ${s.note ? `<div style="margin-top:26px;font:600 34px/1.4 Noto;color:#8a857c;letter-spacing:-1px">${rich(s.note)}</div>` : ''}
      </div>`;
  } else if (s.type === 'chat') {
    const top = s.src ? 360 : 0;
    b = `${s.src ? `<div class="ph" style="left:0;right:0;top:0;height:400px;background-image:url(${img(s.src)});background-position:${pos}"></div>
      <div class="abs" style="left:0;right:0;top:0;height:400px;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,.45))"></div>
      ${s.title ? `<div class="abs" style="left:64px;right:64px;top:270px;font:900 64px Noto;color:#fff;letter-spacing:-2.5px">${rich(s.title)}</div>` : ''}
      ${s.credit ? `<div class="cr" style="left:40px;top:44px">${esc(s.credit)}</div>` : ''}` : ''}
      <div class="abs" style="left:0;right:0;top:${top}px;bottom:0;background:#f6f3ee;border-radius:${s.src ? '48px 48px 0 0' : 0};padding:${s.src ? 70 : 120}px 64px 0">
        ${!s.src && s.title ? `<div style="font:900 70px Noto;letter-spacing:-3px;margin-bottom:50px">${rich(s.title)}</div>` : ''}
        ${(s.lines || []).map(([w, t]) => `<div style="display:flex;flex-direction:column;${w === 'me' ? 'align-items:flex-end' : ''}">
          <div class="b ${w === 'me' ? 'me' : 'you'}">${rich(t).replace(/class="k"/g, w === 'me' ? 'style="color:#fff;text-decoration:underline;text-underline-offset:8px"' : 'class="k"')}</div></div>`).join('')}
        ${s.note ? `<div style="margin-top:20px;font:600 34px/1.4 Noto;color:#8a857c;text-align:center;letter-spacing:-1px">${rich(s.note)}</div>` : ''}
      </div>`;
  } else if (s.type === 'shot') {
    b = `<div class="abs" style="left:64px;right:64px;top:100px">
        <div style="font:900 ${s.size || 74}px/1.2 Noto;letter-spacing:-3px">${rich(s.title)}</div>
        ${s.sub ? `<div style="font:600 40px/1.4 Noto;color:#6d685f;margin-top:16px;letter-spacing:-1px">${rich(s.sub)}</div>` : ''}
      </div>
      <div class="abs" style="left:90px;right:90px;top:${s.sub ? 420 : 340}px;bottom:150px;display:flex;align-items:center;justify-content:center">
        <img src="${img(s.src)}" style="height:100%;width:auto;max-width:100%;object-fit:contain;border-radius:32px;box-shadow:0 20px 50px rgba(0,0,0,.18)">
      </div>
      ${s.source ? `<div class="abs" style="left:0;right:0;bottom:70px;text-align:center;font:600 30px Noto;color:#8a857c">화면 출처: ${esc(s.source)}</div>` : ''}`;
  } else if (s.type === 'pick') {
    b = `<div class="abs" style="left:0;right:0;top:0;bottom:0;padding:120px 64px 0">
        <div style="font:900 74px/1.2 Noto;letter-spacing:-3px;text-align:center">${rich(s.title)}</div>
        ${s.sub ? `<div style="font:600 40px Noto;color:#8a857c;text-align:center;margin-top:18px">${rich(s.sub)}</div>` : ''}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:80px">
        ${(s.options || []).map(([e, t], k) => `<div style="background:#fff;border-radius:40px;padding:50px 34px;display:flex;align-items:center;gap:24px;box-shadow:0 6px 18px rgba(0,0,0,.06)">
          <div style="flex:0 0 60px;height:60px;border-radius:50%;background:#161616;color:#fff;font:800 32px/60px Noto;text-align:center">${k + 1}</div>
          <div class="e" style="font-size:84px">${esc(e)}</div><div style="font:800 48px Noto;letter-spacing:-1.5px">${esc(t)}</div></div>`).join('')}
        </div></div>`;
  } else if (s.type === 'end') {
    b = `<div class="ph" style="inset:0;background-image:url(${img(s.src)});background-position:${pos}"></div>
      <div class="abs" style="inset:0;background:rgba(0,0,0,.5)"></div>
      <div class="abs" style="left:64px;right:64px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#fff">
        <div style="font:900 ${s.size || 100}px/1.18 Noto;letter-spacing:-4px">${rich(s.title)}</div>
        ${s.ask ? `<div style="margin-top:60px;font:700 42px Noto;background:#fff;color:#161616;padding:26px 50px;border-radius:999px;letter-spacing:-1px">💬 ${esc(s.ask)}</div>` : ''}
        <div class="brand" style="margin-top:70px">@${esc(brand.handle || 'yozmbom')} · 매일 생활 꿀팁</div>
      </div>
      ${s.credit ? `<div class="cr" style="left:0;right:0;text-align:center;bottom:50px">${esc(s.credit)}</div>` : ''}`;
  }
  return head(font) + b + cnt + '</body></html>';
}
