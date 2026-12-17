// 디자인 "real" (2026-12-16 사용자 요청: "너무 AI 쓴 거 같잖아, 안 쓴 티를 내봐")
//  원리: 사람이 폰으로 직접 만든 것처럼 — 실제 사진 + 인스타 스토리식 글씨 상자, 휴대폰 메모 앱 화면, 손글씨 메모·형광펜.
//  금지: 큰 이모지 그림, 집중선·그라데이션 배경, 테두리 스티커 글씨, 완벽한 대칭. 살짝 삐뚤게, 여백은 자연스럽게.
//  사진: Openverse CC0·PDM·CC BY만, 사람·가게·브랜드·캐릭터 금지. credit은 사진 구석에 작게.
// 슬라이드
//  {type:"cover", src, credit?, pos?, lines:["한 줄","**형광**"], note?}   lines = 스토리식 흰 상자 글씨, note = 손글씨 한 줄
//  {type:"memo", title, date?, items:[...], check?:true, foot?}          items 안 **x** = 형광펜, ~~x~~ = 줄긋기
//  {type:"shot", src, lines:[...], note?, source}  할인형: 공식 사이트 화면 잘라 넣기(사람 부분 잘라내기)
//  {type:"photo", src, credit?, pos?, note, note2?, arrow?:true}          사진 위 손글씨 메모(+화살표)
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const REAL_DESIGNS = ['real'];
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s = '') => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>')
  .replace(/~~(.+?)~~/g, '<span class="st">$1</span>')
  .replace(/\n/g, '<br>');

function head(font) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  @font-face{font-family:Pen;src:url(${font('NanumPen.woff2')})}
  @font-face{font-family:Gaegu;src:url(${font('Gaegu.woff2')})}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased;background:#fff;color:#1c1c1e}
  .abs{position:absolute}
  .ph{position:absolute;background-size:cover;background-position:center}
  .cr{position:absolute;font:400 19px Noto;color:rgba(255,255,255,.7);text-shadow:0 1px 2px rgba(0,0,0,.6)}
  .box{display:inline-block;background:#fff;color:#111;font:800 74px/1.32 Noto;letter-spacing:-3px;padding:2px 22px 6px;border-radius:14px;margin:0 0 -4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
  .box .hl{background:#ffe14d;border-radius:6px;padding:0 6px}
  .pen{font-family:Pen;color:#fff;text-shadow:0 0 3px rgba(0,0,0,.75),0 2px 10px rgba(0,0,0,.6)}
  .memo .hl{background:linear-gradient(transparent 52%,#ffe36b 52%,#ffe36b 92%,transparent 92%);padding:0 2px}
  .st{text-decoration:line-through;text-decoration-thickness:3px;color:#8e8e93}
  </style></head><body>`;
}

export function slideReal(s, i, total, brand, here, font) {
  const img = (p) => pathToFileURL(path.resolve(here, '..', p)).href;
  const pos = s.pos || 'center';
  let b = '';
  if (s.type === 'cover') {
    const rot = s.rot ?? -2;
    b = `<div class="ph" style="inset:0;background-image:url(${img(s.src)});background-position:${pos}"></div>
      <div class="abs" style="inset:0;background:rgba(0,0,0,.08)"></div>
      <div class="abs" style="left:58px;right:120px;top:${s.top ?? 170}px;transform:rotate(${rot}deg);transform-origin:left top;line-height:1.45">
        ${(s.lines || []).map(l => `<div class="box">${rich(l)}</div>`).join('<br>')}
      </div>
      ${s.note ? `<div class="abs pen" style="${s.dark ? 'color:#1c1c1e;text-shadow:0 0 4px rgba(255,255,255,.9),0 0 12px rgba(255,255,255,.8);' : ''}left:${s.noteLeft ?? 90}px;top:${s.noteTop ?? 640}px;font-size:96px;transform:rotate(-4deg)">${esc(s.note)}</div>` : ''}
      ${s.credit ? `<div class="cr" style="right:30px;bottom:24px">${esc(s.credit)}</div>` : ''}`;
  } else if (s.type === 'memo') {
    const items = s.items || [];
    const big = items.length <= 4;
    b = `<div class="abs memo" style="inset:0;background:#fff">
      <div class="abs" style="left:0;right:0;top:0;height:120px;display:flex;align-items:center;padding:0 40px;font:500 40px Noto;color:#e5a000">
        <span style="font-size:58px;margin-right:6px;line-height:1">‹</span> 메모
        <span style="margin-left:auto;font:500 38px Noto">완료</span></div>
      <div class="abs" style="left:70px;right:70px;top:150px">
        <div style="font:400 28px Noto;color:#8e8e93;text-align:center;margin-bottom:34px">${esc(s.date || '2026년 12월 16일 오후 9:12')}</div>
        <div style="font:700 ${s.size || 78}px/1.3 Noto;letter-spacing:-2px;margin-bottom:40px">${rich(s.title)}</div>
        ${items.map(t => `<div style="display:flex;gap:26px;align-items:flex-start;margin-bottom:${big ? 52 : 40}px;font:400 ${big ? 56 : 52}px/1.45 Noto;letter-spacing:-1.2px">
          ${s.check === false ? '' : `<span style="flex:0 0 46px;height:46px;margin-top:${big ? 12 : 9}px;border-radius:50%;border:3px solid #c7c7cc"></span>`}<span>${rich(t)}</span></div>`).join('')}
        ${s.foot ? `<div style="font:400 40px/1.5 Noto;color:#3a3a3c;margin-top:20px;letter-spacing:-1px">${rich(s.foot)}</div>` : ''}
      </div></div>`;
  } else if (s.type === 'photo') {
    b = `<div class="ph" style="inset:0;background-image:url(${img(s.src)});background-position:${pos}"></div>
      <div class="abs" style="inset:0;background:rgba(0,0,0,.18)"></div>
      <div class="abs pen" style="${s.dark ? 'color:#1c1c1e;text-shadow:0 0 4px rgba(255,255,255,.9),0 0 12px rgba(255,255,255,.8);' : ''}left:${s.noteLeft ?? 80}px;right:60px;top:${s.noteTop ?? 150}px;font-size:${s.noteSize || 104}px;line-height:1.05;transform:rotate(-3deg)">${esc(s.note).replace(/\n/g, '<br>')}</div>
      ${s.arrow ? `<svg class="abs" style="left:${s.arrowLeft ?? 380}px;top:${s.arrowTop ?? 440}px" width="260" height="300" viewBox="0 0 260 300"><path d="M40 20 C 140 40, 200 120, 170 250" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M128 220 L172 262 L205 210" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ''}
      ${s.note2 ? `<div class="abs" style="left:60px;right:60px;bottom:90px"><span class="box" style="font-size:50px;letter-spacing:-2px">${rich(s.note2)}</span></div>` : ''}
      ${s.credit ? `<div class="cr" style="right:30px;bottom:24px">${esc(s.credit)}</div>` : ''}`;
  } else if (s.type === 'shot') {
    b = `<div class="abs" style="inset:0;background:#f2f2f2"></div>
      <div class="abs" style="left:60px;right:60px;top:90px;transform:rotate(-1.5deg);transform-origin:left top;line-height:1.45">
        ${(s.lines || [s.title || '']).map(l => `<div class="box" style="box-shadow:0 2px 8px rgba(0,0,0,.08)">${rich(l)}</div>`).join('<br>')}</div>
      <div class="abs" style="left:80px;right:80px;top:${s.imgTop ?? 380}px;bottom:200px;display:flex;align-items:flex-start;justify-content:center">
        <img src="${img(s.src)}" style="height:100%;width:auto;max-width:100%;object-fit:contain;border-radius:24px;box-shadow:0 10px 30px rgba(0,0,0,.18);transform:rotate(1.5deg)"></div>
      ${s.note ? `<div class="abs" style="left:70px;right:70px;bottom:100px;font:400 76px Pen;color:#222;transform:rotate(-2deg)">${esc(s.note)}</div>` : ''}
      ${s.source ? `<div class="abs" style="right:40px;bottom:36px;font:400 26px Noto;color:#8e8e93">화면: ${esc(s.source)}</div>` : ''}`;
  }
  return head(font) + b + '</body></html>';
}
