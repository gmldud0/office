// 디자인 "pop" (2026-12-11 사용자 요청: 보내 준 꿀팁 계정 화면과 비슷하게, 페이지는 적고 간단명료하게 — 복사 아님, 원리만)
//  원리: 표지는 집중선/어두운 배경 위 두꺼운 테두리 글씨(스티커), 위에 작은 "@@" 한 줄
//        내용은 ① 검은 틀 안 장면 + 자막 + "#1" + 손글씨 한 줄(밈 카드) ② 모눈종이 위 점선 상자 목록 ③ 번호 고르기 판
//  사람·가게·연예인 사진 대신 큰 이모지로 장면을 만든다.
// 슬라이드:
//  {type:"cover", style:"burst"|"dark", color?, tag?, title, sub?, emoji?, emojis?[]}   title 안 **x** = 노랑(또는 연두)
//  {type:"meme", n:"#1", scene:"🔥", sceneBg?, cap:"자막 **강조**", text:"손글씨 한 줄"}
//  {type:"list", title, items:[...], note?, grid?:true}   items 안 **x** = 빨강 굵게
//  {type:"pick", title, sub?, options:[[emoji,label],...]}
//  {type:"end", title, ask}
//  {type:"shot", src, title, sub?, source}   할인·이벤트 게시물: 공식 사이트 화면을 할인 부분만 잘라 넣는다(사람 나오는 부분은 자르기)
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const POP_DESIGNS = ['pop'];
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s = '', cls = 'k') => esc(s).replace(/\*\*(.+?)\*\*/g, `<span class="${cls}">$1</span>`).replace(/\n/g, '<br>');

function head(font, fontCss) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:Noto;src:url(${font('NotoSansKR.woff2')});font-weight:100 900}
  @font-face{font-family:BH;src:url(${font('BlackHanSans.woff2')})}
  @font-face{font-family:Jua;src:url(${font('Jua.woff2')})}
  @font-face{font-family:Pen;src:url(${font('NanumPen.woff2')})}
  @font-face{font-family:Gaegu;src:url(${font('Gaegu.woff2')})}
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased;background:#fff;color:#111}
  .e{font-family:'Noto Color Emoji'}
  .abs{position:absolute}
  .cnt{position:absolute;right:36px;top:34px;font:600 28px Noto;background:rgba(40,40,40,.72);color:#fff;padding:8px 22px;border-radius:999px;z-index:20}
  .stk{font-family:BH;color:#fff;-webkit-text-stroke:16px #111;paint-order:stroke fill;letter-spacing:3px;filter:drop-shadow(0 10px 0 rgba(0,0,0,.25))}
  .stk .k{color:#ffe02e}
  .tag{font:900 46px Noto;color:#fff;-webkit-text-stroke:10px #111;paint-order:stroke fill;letter-spacing:-1px}
  .tag:before{content:'';display:inline-block;width:0}
  .burst{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 40%,rgba(0,0,0,.09) 0 1.2deg,transparent 1.2deg 4.5deg),radial-gradient(circle at 50% 40%,#fffbe8 0,#ffe9a8 35%,#ffcf5c 100%)}
  .dark{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,#4a5468 0,#262c38 45%,#0c0e13 100%)}
  .grain:after{content:'';position:absolute;inset:0;background:repeating-radial-gradient(circle at 20% 30%,rgba(255,255,255,.025) 0 1px,transparent 1px 3px)}
  .grid{position:absolute;inset:0;background-color:#fbfbf8;background-image:linear-gradient(#e4e8f0 2px,transparent 2px),linear-gradient(90deg,#e4e8f0 2px,transparent 2px);background-size:44px 44px}
  .lt{font-family:BH;color:#fff;-webkit-text-stroke:14px #3d5afe;paint-order:stroke fill;letter-spacing:-1px}
  .lt .k{color:#ffe02e}
  .row{position:relative;border:4px dashed #555;border-radius:999px;background:#fff;padding:24px 40px;font:700 46px/1.3 Noto;text-align:center;letter-spacing:-1px}
  .row .n{position:absolute;left:-14px;top:-40px;font:400 58px BH;color:#111;-webkit-text-stroke:8px #fff;paint-order:stroke fill;transform:rotate(-6deg)}
  .row .k{color:#e8201f}
  .hand{font-family:Pen;color:#111}
  .lime{color:#d4f75a}
  </style></head><body>`;
}

export function slidePop(s, i, total, brand, here, font) {
  const cnt = i > 0 ? `<div class="cnt">${i + 1}/${total}</div>` : '';
  let b = '';
  if (s.type === 'cover' && (s.style || 'burst') === 'burst') {
    const em = s.emojis || (s.emoji ? [s.emoji] : []);
    const spots = em.length === 1 ? ['left:0;right:0;top:150px;text-align:center;font-size:400px']
      : ['left:110px;top:170px;font-size:300px;transform:rotate(-10deg)', 'right:110px;top:190px;font-size:300px;transform:rotate(10deg)', 'left:0;right:0;top:120px;text-align:center;font-size:200px'];
    b = `<div class="burst"></div>
      ${em.map((x, k) => `<div class="abs e" style="${spots[k] || spots[0]};filter:drop-shadow(0 18px 20px rgba(0,0,0,.25))">${esc(x)}</div>`).join('')}
      <div class="abs" style="left:40px;right:40px;bottom:${s.sub ? 150 : 110}px;text-align:center">
        ${s.tag ? `<div class="tag" style="margin-bottom:20px">${esc(s.tag)}</div>` : ''}
        <div class="stk" style="font-size:${s.size || 150}px;line-height:1.12">${rich(s.title)}</div>
      </div>
      ${s.sub ? `<div class="abs" style="left:0;right:0;bottom:60px;text-align:center;font:800 40px Noto;color:#111">${rich(s.sub)}</div>` : ''}`;
  } else if (s.type === 'cover') {
    const em = s.emojis || (s.emoji ? [s.emoji] : []);
    b = `<div class="dark grain"></div>
      ${em.length ? `<div class="abs e" style="left:0;right:0;top:170px;text-align:center;font-size:${em.length > 1 ? 240 : 380}px;letter-spacing:10px;filter:drop-shadow(0 0 60px rgba(255,255,255,.18))">${em.map(esc).join('')}</div>` : ''}
      <div class="abs" style="left:0;right:0;bottom:0;height:640px;background:linear-gradient(transparent,rgba(0,0,0,.85) 55%)"></div>
      <div class="abs" style="left:66px;right:60px;bottom:120px;color:#fff">
        ${s.tag ? `<div style="font:700 44px Noto;color:#e9e9e9;letter-spacing:-1px;margin-bottom:22px">${esc(s.tag)}</div>` : ''}
        <div style="font:900 ${s.size || 112}px/1.16 Noto;letter-spacing:-5px">${rich(s.title, 'lime')}</div>
        ${s.sub ? `<div style="font:600 38px Noto;color:#cfd3da;margin-top:26px">${rich(s.sub)}</div>` : ''}
      </div>`;
  } else if (s.type === 'meme') {
    b = `<div class="abs" style="left:0;right:0;top:0;height:880px;background:#000"></div>
      <div class="abs" style="left:66px;right:66px;top:80px;height:720px;overflow:hidden;background:${s.sceneBg || 'radial-gradient(circle at 50% 45%,#fff4d6,#ffc46b)'}">
        <div class="abs e" style="left:0;right:0;top:90px;text-align:center;font-size:${s.sceneSize || 340}px">${esc(s.scene || '')}</div>
        ${s.cap ? `<div class="abs" style="left:20px;right:20px;bottom:40px;text-align:center;font:900 70px/1.2 Noto;color:#fff;-webkit-text-stroke:12px #111;paint-order:stroke fill;letter-spacing:-2px">${rich(s.cap, 'y')}</div>` : ''}
      </div>
      <style>.y{color:#ffe02e}</style>
      <div class="abs" style="left:44px;top:830px;font:400 120px BH;color:#111;-webkit-text-stroke:14px #fff;paint-order:stroke fill">${esc(s.n || '')}</div>
      <div class="abs hand" style="left:50px;right:50px;top:${s.text2 ? 990 : 1030}px;text-align:center;font-size:${s.textSize || 104}px;line-height:1.15">${rich(s.text, 'r')}</div>
      ${s.text2 ? `<div class="abs" style="left:60px;right:60px;top:1230px;text-align:center;font:600 34px Noto;color:#555">${esc(s.text2)}</div>` : ''}
      <style>.hand .r{color:#e8201f}</style>`;
  } else if (s.type === 'list') {
    const items = s.items || [];
    const rows = s.grid
      ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:44px 40px;margin-top:70px">${items.map((x, k) => `<div class="row" style="font-size:38px;padding:20px 20px"><span class="n" style="font-size:46px;top:-32px">#${k + 1}</span>${rich(x)}</div>`).join('')}</div>`
      : `<div style="display:flex;flex-direction:column;gap:${items.length > 5 ? 50 : 62}px;margin-top:80px">${items.map((x, k) => `<div class="row"><span class="n">#${k + 1}</span>${rich(x)}</div>`).join('')}</div>`;
    b = `<div class="grid"></div>${cnt}
      <div class="abs" style="left:56px;right:56px;top:86px">
        <div class="lt" style="font-size:${s.size || 92}px;line-height:1.15;text-align:center">${rich(s.title)}</div>
        ${rows}
        ${s.note ? `<div style="margin-top:46px;text-align:center;font:600 32px/1.5 Noto;color:#666">${rich(s.note)}</div>` : ''}
      </div>`;
  } else if (s.type === 'shot') {
    const src = pathToFileURL(path.resolve(here, '..', s.src)).href;
    b = `<div class="grid"></div>${cnt}
      <div class="abs" style="left:56px;right:56px;top:80px;text-align:center">
        <div class="lt" style="font-size:${s.size || 84}px;line-height:1.15">${rich(s.title)}</div>
        ${s.sub ? `<div style="margin-top:20px;font:800 42px/1.35 Noto;letter-spacing:-1px">${rich(s.sub).replace(/class="k"/g, 'style="color:#e8201f"')}</div>` : ''}
      </div>
      <div class="abs" style="left:90px;right:90px;top:${s.sub ? 400 : 330}px;bottom:150px;display:flex;align-items:center;justify-content:center">
        <img src="${src}" style="height:100%;width:auto;max-width:100%;object-fit:contain;border-radius:28px;border:6px solid #111;box-shadow:0 18px 40px rgba(0,0,0,.25)">
      </div>
      ${s.source ? `<div class="abs" style="left:0;right:0;bottom:70px;text-align:center;font:600 30px Noto;color:#666">화면 출처: ${esc(s.source)}</div>` : ''}`;
  } else if (s.type === 'pick') {
    const o = s.options || [];
    b = `<div class="abs" style="inset:0;background:linear-gradient(#eef6e2,#ffffff 40%)"></div>${cnt}
      <div class="abs" style="left:50px;right:50px;top:80px;text-align:center">
        <div style="font:900 56px/1.3 Noto;letter-spacing:-2px">${rich(s.title)}</div>
        ${s.sub ? `<div style="display:inline-block;margin-top:18px;background:#dcefc4;border-radius:999px;padding:14px 40px;font:900 52px Noto;letter-spacing:-2px">${rich(s.sub, 'g')}</div>` : ''}
      </div>
      <style>.g{color:#5aa31a}</style>
      <div class="abs" style="left:60px;right:60px;top:${s.sub ? 360 : 300}px;display:grid;grid-template-columns:repeat(${o.length > 4 ? 3 : 2},1fr);gap:34px">
        ${o.map(([e, l], k) => `<div style="position:relative;background:#fff;border-radius:36px;box-shadow:0 10px 30px rgba(0,0,0,.12);padding:40px 10px 30px;text-align:center">
          <div style="position:absolute;left:18px;top:16px;width:72px;height:72px;border-radius:50%;background:#5aa31a;color:#fff;border:6px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.2);font:900 40px/60px Noto">${k + 1}</div>
          <div class="e" style="font-size:170px;line-height:1.15">${esc(e)}</div>
          <div style="font:800 40px Noto;margin-top:8px;letter-spacing:-1px">${esc(l)}</div></div>`).join('')}
      </div>`;
  } else {
    b = `<div class="burst"></div>${cnt}
      <div class="abs" style="left:40px;right:40px;top:380px;text-align:center">
        <div class="stk" style="font-size:120px;line-height:1.15">${rich(s.title)}</div>
        ${s.ask ? `<div style="display:inline-block;margin-top:60px;background:#111;color:#fff;font:800 44px Noto;padding:24px 50px;border-radius:999px">💬 ${esc(s.ask)}</div>` : ''}
      </div>
      <div class="abs" style="left:0;right:0;bottom:70px;text-align:center;font:800 34px Noto;color:#111;opacity:.75">@${esc(brand.handle || 'yozmbom')} · 매일 생활 꿀팁</div>`;
  }
  return head(font) + b + '</body></html>';
}
