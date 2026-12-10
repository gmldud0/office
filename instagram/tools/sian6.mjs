// 시안 v6: 디자인 10종 비교용 (2026-12-10 사용자 "디자인이 너무 지루해, 다른 시안 10개 가져와봐").
// 같은 예시 내용(난방비 게시물)으로 표지 + 내용 카드 1장씩. 대기열에 넣지 않음.
// node sian6.mjs → instagram/시안/v6/NN-이름-표지.jpg, NN-이름-내용.jpg
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..', '시안', 'v6');
fs.mkdirSync(out, { recursive: true });
const f = (n) => pathToFileURL(path.join(here, 'fonts', n)).href;
const fs_ = (pkg, w) => pathToFileURL(path.join(here, 'node_modules/@fontsource', pkg, `${w}.css`)).href;

const HEAD = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${fs_('noto-serif-kr', 500)}"><link rel="stylesheet" href="${fs_('noto-serif-kr', 900)}">
<link rel="stylesheet" href="${fs_('nanum-gothic-coding', 400)}"><link rel="stylesheet" href="${fs_('nanum-gothic-coding', 700)}">
<style>
@font-face{font-family:Noto;src:url(${f('NotoSansKR.woff2')});font-weight:100 900}
@font-face{font-family:BH;src:url(${f('BlackHanSans.woff2')})}
@font-face{font-family:DH;src:url(${f('DoHyeon.woff2')})}
@font-face{font-family:Gaegu;src:url(${f('Gaegu.woff2')})}
@font-face{font-family:Jua;src:url(${f('Jua.woff2')})}
@font-face{font-family:Pen;src:url(${f('NanumPen.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{position:relative;font-family:Noto,sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased}
.e{font-family:'Noto Color Emoji'}
.serif{font-family:'Noto Serif KR',serif}
.mono{font-family:'Nanum Gothic Coding',monospace}
.abs{position:absolute}
`;
const page = (css, body) => `${HEAD}${css}</style></head><body>${body}</body></html>`;

// 예시 내용 (12/11 난방비 게시물에서 확인된 내용만)
const C = {
  kick: '한파 전 필수 저장',
  t1: '외출모드 켜고 나가면', t2: '오히려 손해?',
  sub: '난방비 아끼는 법 5가지',
  n: '2', meta: '제일 많이 틀리는 것',
  it: '짧은 외출은', it2: '2~3도만 낮추기',
  rows: [['몇 시간 외출', '2~3도 낮추기'], ['3일 이상 비움', '외출모드']],
  why: '껐다 켜면 다시 데우는 데\n에너지가 더 들어요.',
};
const br = (s) => s.replace(/\n/g, '<br>');

const D = [];

// 1. 신문 1면
D.push({ name: '신문1면', label: '1 · 신문 1면', css: `
body{background:#f2ede1;color:#1a1a1a}
body:after{content:'';position:absolute;inset:0;background:repeating-radial-gradient(circle at 30% 20%,rgba(0,0,0,.018) 0 1px,transparent 1px 3px);pointer-events:none}
.mast{position:absolute;left:60px;right:60px;top:56px;text-align:center;border-bottom:6px double #1a1a1a;padding-bottom:16px}
.mast h1{font:900 104px/1 'Noto Serif KR';letter-spacing:-2px}
.mast .d{display:flex;justify-content:space-between;font:500 24px 'Noto Serif KR';margin-top:16px;border-top:2px solid #1a1a1a;padding-top:10px}
.red{color:#c8102e}
.hl{position:absolute;left:60px;right:60px;top:310px}
.tag{display:inline-block;background:#c8102e;color:#fff;font:900 34px Noto;padding:6px 18px;margin-bottom:22px}
.h{font:900 94px/1.15 'Noto Serif KR';letter-spacing:-4px}
.deck{font:500 40px/1.5 'Noto Serif KR';margin-top:26px;padding:18px 0;border-top:2px solid #1a1a1a;border-bottom:2px solid #1a1a1a}
.cols{position:absolute;left:60px;right:60px;bottom:70px;columns:3;column-gap:34px;column-rule:1px solid #999;font:500 25px/1.6 'Noto Serif KR';color:#333}
.cols b{font-weight:900;color:#1a1a1a}
table{width:100%;border-collapse:collapse;margin-top:40px;font:500 40px 'Noto Serif KR'}
td{padding:26px 10px;border-bottom:2px solid #1a1a1a}
td:last-child{text-align:right;font-weight:900}
tr:first-child td{border-top:4px solid #1a1a1a}
.quote{margin-top:46px;font:500 38px/1.6 'Noto Serif KR';padding-left:28px;border-left:10px solid #c8102e}
`, cover: () => `
<div class="mast"><h1>요즘봄 생활일보</h1><div class="d"><span>2026년 12월 11일 목요일</span><span>생활면 · 제1호</span></div></div>
<div class="hl"><span class="tag">단독</span><div class="h">${C.t1}<br><span class="red">${C.t2}</span></div>
<div class="deck">한파 앞두고 다시 보는 ‘${C.sub}’ … 짧은 외출엔 외출모드 대신 온도만 낮춰야</div></div>
<div class="cols"><b>[요즘봄]</b> 겨울철 난방비 고지서가 무서운 계절이다. 정부 겨울철 에너지절약 캠페인이 권하는 실내 적정온도는 20도. 서울시는 20도에서 1도 올릴 때마다 난방비가 15% 이상 오른다고 안내한다. 보일러를 껐다 켜는 습관, 짧은 외출에 외출모드를 누르는 습관이 오히려 손해일 수 있다는 것. 다음 장에서 하나씩 정리했다.</div>`,
item: () => `
<div class="mast"><h1 style="font-size:64px">요즘봄 생활일보</h1><div class="d"><span>생활 2면</span><span>${C.meta}</span></div></div>
<div class="hl" style="top:250px"><div class="h" style="font-size:96px">${C.it}<br><span class="red">${C.it2}</span></div>
<table>${C.rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
<div class="quote">“${br(C.why)}”</div></div>
<div class="cols" style="columns:1;font-size:24px">※ 외출모드는 3일 이상 집을 비울 때. 출처: 서울시 환경 누리집, 정책브리핑. 집 구조·보일러 종류에 따라 효과는 다를 수 있음.</div>` });

// 2. 메모 앱
D.push({ name: '메모앱', label: '2 · 메모 앱', css: `
body{background:#fbfaf7;color:#1c1c1e}
.bar{position:absolute;left:0;right:0;top:0;height:150px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 50px 26px;font:500 40px Noto;color:#e0a100}
.time{position:absolute;left:60px;top:30px;font:700 30px Noto;color:#1c1c1e}
.wrap{position:absolute;left:70px;right:70px;top:200px}
.date{text-align:center;font:500 28px Noto;color:#9a9a9f;margin-bottom:46px}
.ti{font:800 88px/1.22 Noto;letter-spacing:-3px}
.ti mark{background:linear-gradient(transparent 55%,#ffe27a 55%);color:inherit}
.sub{font:500 44px/1.5 Noto;color:#3a3a3c;margin-top:30px}
.ck{display:flex;align-items:center;gap:28px;font:500 44px Noto;padding:22px 0;border-bottom:2px solid #eee}
.ck i{width:56px;height:56px;border-radius:50%;border:4px solid #c7c7cc;flex:none;display:flex;align-items:center;justify-content:center;font-style:normal;color:#fff;font-size:34px}
.ck.on i{background:#e0a100;border-color:#e0a100}
.ck.on span{color:#8e8e93;text-decoration:line-through}
.note{margin-top:46px;background:#fff6d6;border-radius:24px;padding:30px 36px;font:500 40px/1.55 Noto;color:#5a4a00}
.foot{position:absolute;left:0;right:0;bottom:0;height:120px;border-top:2px solid #eee;display:flex;justify-content:space-around;align-items:center;font-size:44px;color:#e0a100;background:#fbfaf7}
`, cover: () => `
<div class="time">11:00</div><div class="bar"><span>〈 메모</span><span>공유 · 완료</span></div>
<div class="wrap"><div class="date">2026년 12월 11일 오전 11:00</div>
<div class="ti">${C.t1}<br><mark>${C.t2}</mark> 🤔</div>
<div class="sub">${C.sub} 정리해 둠<br>(한파 오기 전에 꼭 보기)</div>
<div style="margin-top:36px">
${['실내온도 20도', '짧은 외출엔 2~3도만 ↓', '습도 40~60%', '뽁뽁이·문풍지', '내복·수면양말'].map((x) => `<div class="ck"><i></i><span>${x}</span></div>`).join('')}
</div></div><div class="foot"><span>☑</span><span>📷</span><span>✎</span></div>`,
item: () => `
<div class="time">11:00</div><div class="bar"><span>〈 메모</span><span>완료</span></div>
<div class="wrap"><div class="date">${C.n} / 5 · ${C.meta}</div>
<div class="ti">${C.it}<br><mark>${C.it2}</mark></div>
<div style="margin-top:50px">
<div class="ck on"><i>✓</i><span>몇 시간 외출 → 외출모드</span></div>
<div class="ck"><i></i><span><b>몇 시간 외출 → 2~3도 낮추기</b></span></div>
<div class="ck"><i></i><span><b>3일 이상 비움 → 외출모드</b></span></div>
</div>
<div class="note">💡 ${br(C.why)}</div></div><div class="foot"><span>☑</span><span>📷</span><span>✎</span></div>` });

// 3. 단톡방 채팅
D.push({ name: '채팅', label: '3 · 단톡방 채팅', css: `
body{background:#b9cde0;color:#111}
.top{position:absolute;left:0;right:0;top:0;height:140px;background:rgba(185,205,224,.95);display:flex;align-items:center;padding:30px 44px 0;font:700 40px Noto;gap:20px}
.top small{font:500 30px Noto;color:#555}
.list{position:absolute;left:40px;right:40px;top:170px;display:flex;flex-direction:column;gap:26px}
.m{display:flex;gap:18px;align-items:flex-start}
.av{width:96px;height:96px;border-radius:36px;flex:none;display:flex;align-items:center;justify-content:center;font-size:56px}
.nm{font:500 28px Noto;color:#333;margin-bottom:8px}
.b{background:#fff;border-radius:6px 30px 30px 30px;padding:22px 30px;font:500 42px/1.45 Noto;max-width:720px;box-shadow:0 2px 0 rgba(0,0,0,.05)}
.me{justify-content:flex-end}
.me .b{background:#ffe36e;border-radius:30px 6px 30px 30px}
.t{font:400 24px Noto;color:#445;align-self:flex-end;margin:0 4px}
.big .b{font:900 64px/1.25 Noto;letter-spacing:-2px}
.red{color:#e0261b}
.day{align-self:center;background:rgba(0,0,0,.18);color:#fff;font:500 28px Noto;padding:8px 26px;border-radius:999px}
.input{position:absolute;left:0;right:0;bottom:0;height:120px;background:#fff;display:flex;align-items:center;padding:0 40px;font:500 34px Noto;color:#aaa;gap:24px}
.card{background:#fff;border-radius:24px;overflow:hidden;width:760px}
.card .h{background:#3a4a5c;color:#fff;font:800 40px Noto;padding:24px 30px}
.card .r{display:flex;justify-content:space-between;padding:24px 30px;font:500 38px Noto;border-top:2px solid #eee}
.card .r b{color:#e0261b}
`, cover: () => `
<div class="top">자취러 모임 <small>4</small></div>
<div class="list">
<div class="day">2026년 12월 11일 목요일</div>
<div class="m"><div class="av" style="background:#ffd0b5">🐻</div><div><div class="nm">곰돌</div><div class="b">나 오늘 하루 종일 나가 있는데<br>보일러 <b>외출모드</b> 눌러놓고 감 ㅎㅎ</div></div><span class="t">오전 10:58</span></div>
<div class="m"><div class="av" style="background:#d6f0c2">🐸</div><div><div class="nm">개굴</div><div class="b">헐 그거…</div></div></div>
<div class="m big"><div class="av" style="background:#d6f0c2">🐸</div><div><div class="b">${C.t1}<br><span class="red">${C.t2}</span> 😱</div></div></div>
<div class="m me"><span class="t">오전 11:00</span><div class="b">뭐? 왜?? 나도 맨날 그러는데<br>${C.sub} 알려줘 🙏</div></div>
</div><div class="input">＋ <span>메시지 입력</span></div>`,
item: () => `
<div class="top">자취러 모임 <small>4</small></div>
<div class="list">
<div class="m"><div class="av" style="background:#d6f0c2">🐸</div><div><div class="nm">개굴</div><div class="b">${C.n}번. <b>${C.meta}</b> 👇</div></div></div>
<div class="m big"><div class="av" style="background:#d6f0c2">🐸</div><div><div class="b">${C.it}<br><span class="red">${C.it2}</span></div></div></div>
<div class="m"><div class="av" style="background:#d6f0c2">🐸</div><div class="card"><div class="h">📋 이렇게 기억하기</div>${C.rows.map(([a, b]) => `<div class="r"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>
<div class="m"><div class="av" style="background:#d6f0c2">🐸</div><div class="b">${br(C.why)}</div></div>
<div class="m me"><span class="t">오전 11:01</span><div class="b">오 몰랐다 저장 ㅋㅋ 📌</div></div>
</div><div class="input">＋ <span>메시지 입력</span></div>` });

// 4. 포스트잇 코르크보드
D.push({ name: '포스트잇', label: '4 · 포스트잇 보드', css: `
body{background:#c49a6c;background-image:radial-gradient(rgba(90,55,20,.35) 1.5px,transparent 2px),radial-gradient(rgba(255,235,200,.25) 1px,transparent 1.5px);background-size:22px 22px,17px 17px;background-position:0 0,8px 11px;color:#2a2a2a}
.frame{position:absolute;inset:0;border:28px solid #7a4e28;box-shadow:inset 0 0 40px rgba(0,0,0,.4)}
.n{position:absolute;padding:56px 50px 44px;font-family:Gaegu;box-shadow:4px 14px 22px rgba(0,0,0,.28)}
.n:before{content:'';position:absolute;left:50%;top:16px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a8a,#c4161c 70%);box-shadow:2px 4px 4px rgba(0,0,0,.35)}
.y{background:#fff27a}.p{background:#ffb3d1}.g{background:#b6f0a8}.b{background:#a8dcff}.w{background:#fffdf5}
.big{font:700 96px/1.15 Gaegu;letter-spacing:-2px}
.mid{font:700 58px/1.3 Gaegu}
.sm{font:700 44px/1.4 Gaegu}
.u{background:linear-gradient(transparent 60%,rgba(255,60,60,.45) 60%)}
.pen{font-family:Pen}
`, cover: () => `<div class="frame"></div>
<div class="n p sm" style="left:80px;top:90px;width:430px;transform:rotate(-5deg)">📌 ${C.kick}!!</div>
<div class="n y" style="left:110px;top:300px;width:860px;transform:rotate(1.5deg)"><div class="big">${C.t1}<br><span class="u">${C.t2}</span></div></div>
<div class="n g mid" style="left:90px;top:860px;width:520px;transform:rotate(-3deg)">${C.sub} 🔥</div>
<div class="n b sm" style="right:80px;top:820px;width:350px;transform:rotate(6deg)">넘겨서<br>확인 →</div>
<div class="abs pen" style="right:110px;top:150px;font-size:64px;color:#fff;transform:rotate(8deg);text-shadow:2px 2px 0 rgba(0,0,0,.3)">나만 몰랐어?</div>`,
item: () => `<div class="frame"></div>
<div class="n p sm" style="left:80px;top:80px;width:360px;transform:rotate(-4deg)">${C.n}. ${C.meta}</div>
<div class="n y" style="left:100px;top:260px;width:880px;transform:rotate(-1deg)"><div class="big" style="font-size:84px">${C.it}<br><span class="u">${C.it2}</span></div></div>
<div class="n g mid" style="left:80px;top:700px;width:450px;transform:rotate(-4deg)">몇 시간 외출<br>→ <b>2~3도 ↓</b></div>
<div class="n b mid" style="right:80px;top:720px;width:430px;transform:rotate(4deg)">3일 이상<br>→ <b>외출모드</b></div>
<div class="n w sm" style="left:220px;top:1050px;width:640px;transform:rotate(1.5deg)">💡 ${br(C.why)}</div>` });

// 5. 영수증
D.push({ name: '영수증', label: '5 · 영수증', css: `
body{background:#2b2b2b;color:#222}
.r{position:absolute;left:150px;right:150px;top:70px;bottom:70px;background:#fbfbf6;padding:60px 56px;font-family:'Nanum Gothic Coding',monospace;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.r:before,.r:after{content:'';position:absolute;left:0;right:0;height:22px;background:linear-gradient(-45deg,transparent 11px,#fbfbf6 0),linear-gradient(45deg,transparent 11px,#fbfbf6 0);background-size:22px 22px;background-repeat:repeat-x}
.r:before{top:-22px;transform:rotate(180deg)}.r:after{bottom:-22px}
.c{text-align:center}
.hd{font:700 52px 'Nanum Gothic Coding';letter-spacing:4px}
.s{font:400 28px/1.6 'Nanum Gothic Coding';color:#555}
.hr{border-top:4px dashed #999;margin:28px 0}
.big{font:900 72px/1.25 Noto;letter-spacing:-3px;text-align:center}
.red{color:#d11}
.ln{display:flex;font:400 34px/1.9 'Nanum Gothic Coding'}
.ln span:nth-child(2){flex:1;border-bottom:3px dotted #aaa;margin:0 12px 18px}
.tot{display:flex;justify-content:space-between;font:700 46px 'Nanum Gothic Coding'}
.bc{height:110px;margin:30px 20px 10px;background:repeating-linear-gradient(90deg,#222 0 4px,transparent 4px 7px,#222 7px 9px,transparent 9px 14px,#222 14px 20px,transparent 20px 23px)}
.st{position:absolute;right:30px;top:120px;border:8px solid #d11;color:#d11;font:900 56px Noto;padding:8px 24px;transform:rotate(-14deg);opacity:.85;border-radius:12px}
`, cover: () => `<div class="r">
<div class="c hd">YOZMBOM MART</div><div class="c s">겨울 난방비 정산서<br>2026-12-11 11:00 · No.0001</div><div class="hr"></div>
<div class="big">${C.t1}<br><span class="red">${C.t2}</span></div><div class="hr"></div>
<div class="ln"><span>실내온도 20도</span><span></span><span>01</span></div>
<div class="ln"><span>짧은 외출 2~3도↓</span><span></span><span>02</span></div>
<div class="ln"><span>습도 40~60%</span><span></span><span>03</span></div>
<div class="ln"><span>뽁뽁이·문풍지</span><span></span><span>04</span></div>
<div class="ln"><span>내복·수면양말</span><span></span><span>05</span></div>
<div class="hr"></div><div class="tot"><span>합계</span><span>5가지</span></div>
<div class="bc"></div><div class="c s">* 한파 전에 저장하세요 *</div>
<div class="st">필수</div></div>`,
item: () => `<div class="r">
<div class="c hd">ITEM 02</div><div class="c s">${C.meta}</div><div class="hr"></div>
<div class="big">${C.it}<br><span class="red">${C.it2}</span></div><div class="hr"></div>
${C.rows.map(([a, b]) => `<div class="ln"><span>${a}</span><span></span><span><b>${b}</b></span></div>`).join('')}
<div class="ln" style="color:#999;text-decoration:line-through"><span>몇 시간 외출 → 외출모드</span><span></span><span>✕</span></div>
<div class="hr"></div>
<div class="s" style="font-size:34px;color:#333">메모: ${br(C.why)}</div>
<div class="hr"></div><div class="c s">출처: 서울시 환경 누리집 · 정책브리핑</div>
<div class="bc"></div></div>` });

// 6. 레트로 컴퓨터 창
D.push({ name: '레트로창', label: '6 · 레트로 컴퓨터 창', css: `
body{background:#3a8f8f;background-image:linear-gradient(rgba(255,255,255,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.06) 2px,transparent 2px);background-size:40px 40px;color:#000;font-family:DH}
.w{position:absolute;background:#c3c3c3;border:4px solid;border-color:#fff #444 #444 #fff;box-shadow:8px 8px 0 rgba(0,0,0,.35)}
.tb{background:linear-gradient(90deg,#0a1f8f,#3d7cd6);color:#fff;font:400 34px DH;padding:10px 16px;display:flex;justify-content:space-between;align-items:center}
.tb .x{display:flex;gap:8px}.tb .x i{width:36px;height:32px;background:#c3c3c3;border:3px solid;border-color:#fff #444 #444 #fff;color:#000;font:400 26px/26px DH;text-align:center;font-style:normal}
.bd{padding:40px 44px;font:400 46px/1.4 DH}
.btn{display:inline-block;min-width:200px;text-align:center;padding:14px 30px;font:400 40px DH;border:4px solid;border-color:#fff #444 #444 #fff;background:#c3c3c3;margin-right:18px}
.btn.f{outline:3px dotted #000;outline-offset:-10px}
.huge{font:400 100px/1.15 DH;letter-spacing:-2px}
.red{color:#d10000}
.task{position:absolute;left:0;right:0;bottom:0;height:80px;background:#c3c3c3;border-top:4px solid #fff;display:flex;align-items:center;padding:0 16px;gap:14px;font:400 32px DH}
.ld{height:46px;border:3px solid;border-color:#444 #fff #fff #444;background:#fff;padding:4px}
.ld i{display:block;height:100%;width:72%;background:repeating-linear-gradient(90deg,#0a1f8f 0 26px,transparent 26px 32px)}
table{border-collapse:collapse;width:100%;background:#fff;border:3px solid;border-color:#444 #fff #fff #444;font:400 42px DH}
th{background:#c3c3c3;border:2px solid #888;padding:12px;font-weight:400}
td{border:2px solid #ccc;padding:20px 16px}
`, cover: () => `
<div class="w" style="left:60px;top:70px;width:720px"><div class="tb"><span>📁 난방비.zip</span><span class="x"><i>_</i><i>✕</i></span></div><div class="bd" style="font-size:38px">압축 푸는 중… ${C.sub}<div class="ld" style="margin-top:20px"><i></i></div></div></div>
<div class="w" style="left:110px;top:380px;width:880px"><div class="tb"><span>⚠ 경고</span><span class="x"><i>✕</i></span></div>
<div class="bd"><div style="display:flex;gap:30px;align-items:flex-start"><span class="e" style="font-size:110px">⚠️</span><div class="huge">${C.t1}<br><span class="red">${C.t2}</span></div></div>
<div style="margin-top:40px;text-align:center"><span class="btn f">확인</span><span class="btn">넘겨 보기 ▶</span></div></div></div>
<div class="w" style="right:60px;top:1000px;width:420px;transform:rotate(2deg)"><div class="tb"><span>📌 알림</span></div><div class="bd" style="font-size:38px">${C.kick}!</div></div>
<div class="task"><span class="btn" style="min-width:0;padding:4px 18px;font-size:32px">⊞ 시작</span><span>yozmbom</span><span style="margin-left:auto">오전 11:00</span></div>`,
item: () => `
<div class="w" style="left:60px;top:80px;right:60px"><div class="tb"><span>📄 ${C.n}_${C.meta}.txt</span><span class="x"><i>_</i><i>✕</i></span></div>
<div class="bd"><div class="huge" style="font-size:92px">${C.it}<br><span class="red">${C.it2}</span></div>
<table style="margin-top:40px"><tr><th>상황</th><th>이렇게</th></tr>${C.rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div></div>
<div class="w" style="left:140px;top:930px;width:800px;transform:rotate(-1.5deg)"><div class="tb"><span>💡 도움말</span><span class="x"><i>✕</i></span></div><div class="bd">${br(C.why)}</div></div>
<div class="task"><span class="btn" style="min-width:0;padding:4px 18px;font-size:32px">⊞ 시작</span><span>yozmbom</span><span style="margin-left:auto">${C.n} / 5</span></div>` });

// 7. 스위스 그리드 (큰 숫자 · 빨강 검정)
D.push({ name: '스위스', label: '7 · 큰 숫자 그리드', css: `
body{background:#f4f1ea;color:#111}
.g{position:absolute;inset:0;background-image:linear-gradient(90deg,rgba(0,0,0,.07) 2px,transparent 2px);background-size:180px 100%}
.top{position:absolute;left:60px;right:60px;top:56px;display:flex;justify-content:space-between;font:700 28px Noto;border-bottom:6px solid #111;padding-bottom:16px;letter-spacing:1px}
.num{position:absolute;left:40px;top:120px;font:400 560px/1 BH;color:#e3262f;letter-spacing:-30px}
.t{position:absolute;left:60px;right:60px;font:400 120px/1.08 BH;letter-spacing:-3px}
.s{position:absolute;left:60px;font:700 40px/1.45 Noto}
.blk{position:absolute;left:0;right:0;bottom:0;height:170px;background:#111;color:#f4f1ea;display:flex;align-items:center;justify-content:space-between;padding:0 60px;font:700 40px Noto}
.blk b{color:#e3262f}
.row{display:flex;border-top:6px solid #111}
.row div{flex:1;padding:24px 0;font:700 42px/1.3 Noto}
.row div+div{border-left:2px solid #111;padding-left:30px}
.row .r{font:400 76px/1.1 BH;color:#e3262f}
`, cover: () => `<div class="g"></div>
<div class="top"><span>YOZMBOM / 생활</span><span>2026.12.11</span></div>
<div class="num">?!</div>
<div class="t" style="top:720px">${C.t1}<br><span style="color:#e3262f">${C.t2}</span></div>
<div class="s" style="top:1020px">${C.sub} →</div>
<div class="blk"><span>${C.kick}</span><b>01—05</b></div>`,
item: () => `<div class="g"></div>
<div class="top"><span>${C.meta}</span><span>${C.n} / 5</span></div>
<div class="num" style="font-size:300px;top:170px;letter-spacing:-14px">−2~3°</div>
<div class="t" style="top:600px;font-size:100px">${C.it}<br>${C.it2}</div>
<div style="position:absolute;left:60px;right:60px;top:860px">
<div class="row"><div>몇 시간 외출<div class="r">2~3도↓</div></div><div>3일 이상 비움<div class="r" style="color:#111">외출모드</div></div></div></div>
<div class="blk" style="font-size:34px;font-weight:500"><span>${C.why.replace('\n', ' ')}</span></div>` });

// 8. 잡지 오려 붙이기 (콜라주)
const RANSOM = [['#111', '#fff', 'BH', -4], ['#ff4f7b', '#fff', 'Jua', 3], ['#fff', '#111', 'Serif', -2], ['#ffd400', '#111', 'BH', 5], ['#2a62ff', '#fff', 'DH', -3], ['#fff', '#e3262f', 'BH', 2], ['#3ac47d', '#111', 'Jua', -5]];
const ransom = (s, size) => [...s].map((ch, i) => {
  if (ch === ' ') return '<span style="display:inline-block;width:30px"></span>';
  const [bg, fg, ff, r] = RANSOM[(i * 3 + s.length) % RANSOM.length];
  const fam = ff === 'Serif' ? "'Noto Serif KR'" : ff;
  return `<span class="cut" style="background:${bg};color:${fg};font-family:${fam};font-size:${size}px;transform:rotate(${r}deg)">${ch}</span>`;
}).join('');
D.push({ name: '콜라주', label: '8 · 오려 붙인 콜라주', css: `
body{background:#e9dcc4;background-image:radial-gradient(rgba(120,90,50,.12) 1px,transparent 1.5px);background-size:9px 9px;color:#111}
.cut{display:inline-block;padding:6px 14px;margin:6px 4px;line-height:1.05;box-shadow:3px 4px 0 rgba(0,0,0,.18)}
.line{text-align:center}
.paper{position:absolute;background:#fffdf6;box-shadow:0 10px 22px rgba(0,0,0,.2);clip-path:polygon(0 3%,4% 0,12% 2%,22% 0,35% 2%,48% 0,60% 2%,72% 0,85% 2%,96% 0,100% 4%,99% 30%,100% 60%,99% 96%,92% 100%,80% 98%,66% 100%,50% 98%,36% 100%,20% 98%,8% 100%,0 97%,1% 60%,0 30%)}
.tape{position:absolute;width:200px;height:56px;background:rgba(255,240,170,.75);box-shadow:0 2px 4px rgba(0,0,0,.1)}
.hand{font-family:Pen;color:#2a62ff}
`, cover: () => `
<div class="tape" style="left:90px;top:70px;transform:rotate(-12deg)"></div><div class="tape" style="right:90px;top:80px;transform:rotate(10deg);background:rgba(255,180,200,.7)"></div>
<div class="paper" style="left:80px;right:80px;top:110px;height:250px;transform:rotate(-1.5deg);padding:50px;text-align:center;font:900 54px 'Noto Serif KR'">📌 ${C.kick} 📌</div>
<div class="abs" style="left:40px;right:40px;top:420px"><div class="line">${ransom('외출모드 켜고', 96)}</div><div class="line">${ransom('나가면', 96)}</div><div class="line" style="margin-top:14px">${ransom('오히려 손해?', 120)}</div></div>
<div class="paper" style="left:130px;right:130px;top:1020px;height:180px;transform:rotate(2deg);padding:46px;text-align:center;font:800 52px Noto">${C.sub} 🔥</div>
<div class="abs hand" style="right:70px;top:1220px;font-size:60px;transform:rotate(-6deg)">넘겨봐 →</div>`,
item: () => `
<div class="abs" style="left:70px;top:80px">${ransom(`${C.n}번`, 84)}</div>
<div class="abs hand" style="left:300px;top:110px;font-size:64px;transform:rotate(-4deg)">${C.meta}!</div>
<div class="paper" style="left:70px;right:70px;top:280px;height:400px;transform:rotate(-1deg);padding:66px 60px"><div style="font:900 92px/1.2 'Noto Serif KR';letter-spacing:-3px">${C.it}<br><span style="background:#ffd400">${C.it2}</span></div></div>
<div class="tape" style="left:460px;top:250px;transform:rotate(4deg)"></div>
<div class="paper" style="left:80px;width:440px;top:740px;height:300px;transform:rotate(-3deg);padding:60px 44px;font:700 50px/1.4 Noto;background:#ffd6e2">몇 시간 외출<br>→ <b>2~3도↓</b></div>
<div class="paper" style="right:80px;width:440px;top:760px;height:300px;transform:rotate(3deg);padding:60px 44px;font:700 50px/1.4 Noto;background:#d6ecff">3일 이상<br>→ <b>외출모드</b></div>
<div class="abs hand" style="left:100px;right:100px;top:1110px;font-size:60px;text-align:center;line-height:1.3">${br(C.why)}</div>` });

// 9. 오로라 유리 카드
D.push({ name: '오로라유리', label: '9 · 오로라 유리', css: `
body{background:#0b0f2a;color:#fff;overflow:hidden}
.blob{position:absolute;border-radius:50%;filter:blur(90px);opacity:.85}
.glass{position:absolute;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.28);border-radius:48px;backdrop-filter:blur(30px);box-shadow:0 20px 60px rgba(0,0,0,.25)}
.pill{display:inline-block;padding:12px 28px;border-radius:999px;background:rgba(255,255,255,.18);border:2px solid rgba(255,255,255,.35);font:600 32px Noto}
.t{font:900 100px/1.15 Noto;letter-spacing:-4px}
.gr{background:linear-gradient(90deg,#ffd36e,#ff7ab6);-webkit-background-clip:text;color:transparent}
.s{font:500 42px/1.5 Noto;color:rgba(255,255,255,.85)}
.r{display:flex;justify-content:space-between;align-items:center;padding:34px 44px;font:600 42px Noto}
.r+.r{border-top:2px solid rgba(255,255,255,.2)}
.r b{font-weight:900;color:#ffd36e}
`, cover: () => `
<div class="blob" style="width:700px;height:700px;left:-150px;top:-100px;background:#ff5fa2"></div>
<div class="blob" style="width:640px;height:640px;right:-200px;top:300px;background:#4e7bff"></div>
<div class="blob" style="width:600px;height:600px;left:100px;bottom:-200px;background:#ffb84d"></div>
<div class="abs" style="left:70px;top:90px"><span class="pill">🔥 ${C.kick}</span></div>
<div class="glass" style="left:60px;right:60px;top:300px;padding:70px 60px"><div class="t">${C.t1}<br><span class="gr">${C.t2}</span></div><div class="s" style="margin-top:36px">${C.sub}</div></div>
<div class="glass" style="right:60px;bottom:90px;padding:30px 44px;font:700 40px Noto;border-radius:999px">넘겨서 보기 →</div>`,
item: () => `
<div class="blob" style="width:700px;height:700px;right:-150px;top:-150px;background:#ff5fa2"></div>
<div class="blob" style="width:640px;height:640px;left:-220px;top:500px;background:#4e7bff"></div>
<div class="blob" style="width:500px;height:500px;right:0;bottom:-150px;background:#ffb84d"></div>
<div class="abs" style="left:70px;top:90px;display:flex;gap:16px"><span class="pill">${C.n} / 5</span><span class="pill">${C.meta}</span></div>
<div class="abs" style="left:70px;right:70px;top:230px"><div class="t" style="font-size:92px">${C.it}<br><span class="gr">${C.it2}</span></div></div>
<div class="glass" style="left:60px;right:60px;top:580px">${C.rows.map(([a, b]) => `<div class="r"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="glass" style="left:60px;right:60px;top:920px;padding:44px;font:500 42px/1.5 Noto">💡 ${br(C.why)}</div>` });

// 10. 칠판 손글씨
D.push({ name: '칠판', label: '10 · 칠판 손글씨', css: `
body{background:#2f4a3a;color:#f4f4ee}
.board{position:absolute;inset:0;border:34px solid #8a5a32;box-shadow:inset 0 0 120px rgba(0,0,0,.45);background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.07),transparent 60%),radial-gradient(ellipse at 70% 80%,rgba(255,255,255,.05),transparent 50%)}
.ch{font-family:Pen;text-shadow:0 0 2px rgba(255,255,255,.4)}
.y{color:#ffe46b}.p{color:#ff9fc2}.b{color:#9fd8ff}
.tray{position:absolute;left:0;right:0;bottom:0;height:34px;background:#6b4423}
.chalk{position:absolute;bottom:10px;height:18px;width:90px;border-radius:6px}
svg{position:absolute}
`, cover: () => `<div class="board"></div>
<div class="abs ch y" style="left:90px;top:90px;font-size:62px">오늘의 생활 수업 ✎ 12/11</div>
<div class="abs ch" style="left:90px;right:90px;top:260px;font-size:150px;line-height:1.05">${C.t1}<br><span class="p">${C.t2}</span></div>
<svg style="left:110px;top:590px" width="760" height="60"><path d="M5 35 C 150 10, 300 55, 450 28 S 700 20, 755 40" stroke="#ff9fc2" stroke-width="8" fill="none" stroke-linecap="round"/></svg>
<div class="abs ch b" style="left:90px;top:720px;font-size:84px">→ ${C.sub}</div>
<div class="abs ch" style="right:110px;top:930px;font-size:70px;transform:rotate(-6deg);border:6px solid #f4f4ee;border-radius:50%;padding:30px 50px">필기 필수!</div>
<div class="abs e" style="left:120px;top:960px;font-size:120px;opacity:.9">🔥</div>
<div class="tray"></div><div class="chalk" style="left:200px;background:#fff"></div><div class="chalk" style="left:320px;background:#ffe46b;width:70px"></div>`,
item: () => `<div class="board"></div>
<div class="abs ch y" style="left:90px;top:90px;font-size:64px">${C.n}교시 · ${C.meta}</div>
<div class="abs ch" style="left:90px;right:90px;top:230px;font-size:120px;line-height:1.1">${C.it}<br><span class="y">${C.it2}</span></div>
<svg style="left:90px;top:500px" width="900" height="420"><line x1="450" y1="20" x2="450" y2="400" stroke="#f4f4ee" stroke-width="5" stroke-dasharray="14 12"/></svg>
<div class="abs ch b" style="left:110px;top:540px;width:380px;font-size:72px;line-height:1.3">몇 시간 외출<br><span class="y">2~3도 ↓</span> ⭕</div>
<div class="abs ch p" style="left:580px;top:540px;width:400px;font-size:72px;line-height:1.3">3일 이상<br><span class="y">외출모드</span> ⭕</div>
<div class="abs ch" style="left:110px;right:90px;top:960px;font-size:66px;line-height:1.35">왜? ${br(C.why)}</div>
<div class="tray"></div><div class="chalk" style="left:700px;background:#fff"></div>` });

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try { return req('playwright'); } catch {}
  return createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright');
}
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const tmp = path.join(here, '.sian6.html');
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
for (const [i, d] of D.entries()) {
  if (only && !only.includes(i + 1)) continue;
  for (const kind of ['cover', 'item']) {
    fs.writeFileSync(tmp, page(d.css, d[kind]()));
    await pg.goto(pathToFileURL(tmp).href);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(150);
    const nn = String(i + 1).padStart(2, '0');
    await pg.screenshot({ path: path.join(out, `${nn}-${d.name}-${kind === 'cover' ? '1표지' : '2내용'}.jpg`), type: 'jpeg', quality: 88 });
  }
}
fs.rmSync(tmp);
await browser.close();
fs.writeFileSync(path.join(out, 'labels.json'), JSON.stringify(D.map((d) => d.label)));
console.log('✓', out);
