/* timer.js: study clock in the top-right corner. Countdown presets, stopwatch, daily study goal. Survives page changes and restarts. */
(function(){
const T=()=>FJ("tmr",{}),TS=x=>FS("tmr",x),day=()=>fDay(),LOG=()=>FJ("stlog",{});
const goal=()=>+(ls.get("stgoal")||60);
const fmt=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0")};
function left(t){if(t.mode==="up")return t.run?(Date.now()-t.start)/1e3+(t.acc||0):(t.acc||0);return t.run?(t.end-Date.now())/1e3:(t.rem||0)}
const css=el("style",`.tm-pill{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;z-index:80;margin:0;width:auto;display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:22px;font-weight:700;font-variant-numeric:tabular-nums;background:var(--card);color:var(--ink);border:1.5px solid color-mix(in srgb,var(--cA) 45%,var(--line));box-shadow:0 6px 18px #0002;font-size:15px}
.tm-pill.on{background:linear-gradient(135deg,var(--cA),color-mix(in srgb,var(--cA) 60%,var(--cE)));color:#fff;border-color:transparent}.tm-pill.warn{background:linear-gradient(135deg,var(--cB),var(--cC));color:#fff}.tm-pill.idle{padding:7px 10px}
.tm-ov{position:fixed;inset:0;z-index:90;background:#0007;display:flex;align-items:flex-start;justify-content:center;padding:60px 12px 12px;overflow:auto}
.tm-box{width:100%;max-width:440px;background:var(--bg);color:var(--ink);border-radius:24px;padding:16px;box-shadow:0 20px 50px #0005}
.tm-big{font-size:clamp(44px,15vw,64px);font-weight:800;text-align:center;font-variant-numeric:tabular-nums;letter-spacing:-.02em;margin:4px 0}
.tm-pre{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.tm-pre button{margin:0;padding:10px 4px;text-align:center;font-weight:700}
.f-top{padding-right:62px}.padbar{padding-right:70px!important}`,null,document.head);
let pill=null,lastTick=Date.now(),ring=false;
function draw(){if(!document.getElementById("m")||document.querySelector(".lockhero"))return;if(!pill){pill=document.createElement("button");pill.className="tm-pill";pill.onclick=openPanel;document.body.appendChild(pill)}
 const t=T();if(!t.mode){pill.className="tm-pill idle";pill.textContent="⏱";pill.title="Study timer";return}
 const v=left(t);pill.textContent=(t.run?"⏱ ":"⏸ ")+fmt(v);pill.className="tm-pill"+(t.run?(t.mode==="down"&&v<=60?" warn":" on"):"")}
function tick(){const now=Date.now(),t=T();if(t.mode&&t.run){const L=LOG(),d=day();L[d]=(L[d]||0)+Math.min(5,(now-lastTick)/1e3);const ks=Object.keys(L).sort();if(ks.length>90)delete L[ks[0]];FS("stlog",L);
  if(t.mode==="down"&&now>=t.end){TS({});done(t)}}lastTick=now;draw();if(window.__tmPanel)window.__tmPanel()}
function done(t){draw();try{navigator.vibrate&&navigator.vibrate([300,150,300,150,500])}catch(e){}chime();
 try{if(window.Native&&Native.speak)phoneSay("Time's up! Great focus. Take a short break.")}catch(e){}
 fToast("⏰ Time's up! "+fmt(t.dur)+" of focused study. Nice work!");const L=LOG()[day()]||0;if(L/60>=goal()&&ls.get("stgoalhit")!==day()){ls.set("stgoalhit",day());setTimeout(()=>fToast("🎯 Daily study goal reached: "+goal()+" min!"),2600)}}
function chime(){try{const A=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach((d,k)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=[784,988,1175][k];o.connect(g);g.connect(A.destination);g.gain.setValueAtTime(.0001,A.currentTime+d);g.gain.exponentialRampToValueAtTime(.3,A.currentTime+d+.02);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+d+.3);o.start(A.currentTime+d);o.stop(A.currentTime+d+.32)})}catch(e){}}
function startDown(sec,label){TS({mode:"down",run:true,dur:sec,end:Date.now()+sec*1e3,label:label||""});lastTick=Date.now();draw()}
function startUp(){TS({mode:"up",run:true,start:Date.now(),acc:0});lastTick=Date.now();draw()}
function pause(){const t=T();if(!t.run)return;if(t.mode==="down")TS({...t,run:false,rem:(t.end-Date.now())/1e3});else TS({...t,run:false,acc:left(t)});draw()}
function resume(){const t=T();if(t.run||!t.mode)return;lastTick=Date.now();if(t.mode==="down")TS({...t,run:true,end:Date.now()+(t.rem||0)*1e3});else TS({...t,run:true,start:Date.now()});draw()}
function stop(){TS({});draw()}
function openPanel(){const ov=document.createElement("div");ov.className="tm-ov";ov.onclick=e=>{if(e.target===ov)close()};const bx=el("div",null,"tm-box",ov);document.body.appendChild(ov);
 const close=()=>{window.__tmPanel=null;ov.remove()};
 const render=()=>{bx.textContent="";const t=T(),hd=el("div",null,"f-row",bx);el("b","⏱ Study timer",null,hd).style.fontSize="18px";btn("✕",close,"f-ic",hd);
  const big=el("div",t.mode?fmt(left(t)):"0:00","tm-big",bx);el("p",t.mode?(t.mode==="up"?"Stopwatch":"Countdown")+(t.run?" · running":" · paused"):"Pick a time and start. The clock stays in the corner while you study.","m",bx).style.textAlign="center";
  window.__tmPanel=()=>{const x=T();big.textContent=x.mode?fmt(left(x)):"0:00";if(!x.mode&&t.mode)render()};
  if(t.mode){const r=el("div",null,"two",bx);if(t.run)btn("⏸ Pause",()=>{pause();render()},"p",r);else btn("▶ Resume",()=>{resume();render()},"p",r);btn("⏹ Stop",()=>{stop();render()},"",r);
   if(t.mode==="down"){const r2=el("div",null,"two",bx);btn("+5 min",()=>{const x=T();if(x.run)TS({...x,end:x.end+3e5,dur:x.dur+300});else TS({...x,rem:(x.rem||0)+300,dur:x.dur+300});render()},"",r2);btn("+15 min",()=>{const x=T();if(x.run)TS({...x,end:x.end+9e5,dur:x.dur+900});else TS({...x,rem:(x.rem||0)+900,dur:x.dur+900});render()},"",r2)}}
  el("div","Quick start","f-sec",bx);const pg=el("div",null,"tm-pre",bx);[[10,"10m"],[15,"15m"],[25,"25m"],[30,"30m"],[45,"45m"],[60,"1h"],[90,"1.5h"],[120,"2h"]].forEach(([mn,n])=>btn(n,()=>{startDown(mn*60);render()},"",pg));
  const cr=el("div",null,"two",bx);cr.style.gridTemplateColumns="1fr 1fr 1fr";const hh=el("input",null,null,cr);hh.type="number";hh.min=0;hh.max=12;hh.placeholder="Hours";const mm=el("input",null,null,cr);mm.type="number";mm.min=0;mm.max=59;mm.placeholder="Minutes";
  btn("Start",()=>{const sec=(+hh.value||0)*3600+(+mm.value||0)*60;if(sec<60){fToast("Set at least 1 minute.");return}startDown(sec);render()},"p",cr);
  btn("⏲ Stopwatch: count up with no limit",()=>{startUp();render()},"",bx);
  el("div","Daily study goal","f-sec",bx);const today=(LOG()[day()]||0)/60,g=goal();const gc=el("div",null,"f-card",bx);el("div",Math.floor(today)+" / "+g+" min today","f-t",gc);
  const mt=el("div",null,"f-meter",gc);el("i",null,null,mt).style.width=Math.min(100,today/g*100)+"%";el("p",today>=g?"🎯 Goal reached. Proud of you!":"Time counts while the timer runs.","m",gc);
  const wk=[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return(LOG()[fDay(d)]||0)/60});el("p","Last 7 days: "+wk.map(x=>Math.round(x)).join(" · ")+" min","m",gc);
  const gr=el("div",null,"tm-pre",bx);[30,60,90,120,180,240].forEach(v=>btn((v<60?v+"m":v/60+"h")+(v===g?" ✓":""),()=>{ls.set("stgoal",String(v));render()},v===g?"p":"",gr))};
 render()}
window.studyTimer=openPanel;
setInterval(tick,1000);draw();
})();
