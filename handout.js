/* handout.js: learn from the original handout first. Concept, then each sample problem (try it, then its worked solution), then practice, then similar workbook problems. */
const HO={},HOC={};
const hoData=async b=>HO[b]||(HO[b]=get("ho/"+b+".json").catch(()=>{delete HO[b];return null}));
const hoChap=(b,c)=>mbChap(b,c);
function hoImg(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
/* cut the rectangles out of the handout pages and stack them into one picture */
async function hoCrop(pages,R,key){if(key&&HOC[key])return HOC[key];const ims=await Promise.all([...new Set(R.map(r=>r[0]))].map(async p=>[p,await hoImg(pages[p])]));const I=Object.fromEntries(ims);
 const w=Math.max(...R.map(r=>r[3]-r[1])),gap=10,h=R.reduce((a,r)=>a+(r[4]-r[2]),0)+gap*(R.length-1),S=2;const cv=document.createElement("canvas");cv.width=w*S;cv.height=h*S;const x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,cv.width,cv.height);
 let y=0;R.forEach(([p,x0,y0,x1,y1])=>{x.drawImage(I[p],x0,y0,x1-x0,y1-y0,0,y*S,(x1-x0)*S,(y1-y0)*S);y+=y1-y0+gap});const u=cv.toDataURL("image/webp",.92);if(key)HOC[key]=u;return u}
const HOK={c:["📘","Concept and formulas","hc"],s:["🧩","Sample problem","hs"],p:["✍️","Practice solving","hp"],w:["🧠","Key formulas (worked handout)","hw"]};
function hoCss(){if(document.getElementById("hocss"))return;const s=el("style",`.ho-card{border-radius:22px;padding:12px;margin:12px 0;background:linear-gradient(160deg,color-mix(in srgb,var(--hc) 14%,var(--card)),var(--card));border:1px solid color-mix(in srgb,var(--hc) 30%,var(--line));box-shadow:var(--sh)}
.ho-card>.ho-h{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--hc);font-size:14px;letter-spacing:.03em;text-transform:uppercase;margin:2px 2px 8px}.ho-card img{width:100%;max-width:640px;display:block;margin:0 auto;border-radius:12px;background:#fff;border:1px solid var(--line)}
.hc{--hc:var(--cA)}.hs{--hc:var(--cC)}.hp{--hc:var(--cB)}.hw{--hc:var(--cD)}.ho-sol{margin-top:10px;border-radius:16px;padding:8px;background:color-mix(in srgb,var(--cD) 10%,var(--card));border:1px solid color-mix(in srgb,var(--cD) 30%,var(--line))}
.ho-dots{display:flex;gap:4px;margin:6px 0 2px;flex-wrap:wrap}.ho-dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}.ho-dots i.on{background:var(--cA)}.ho-dots i.s{border-radius:3px}.ho-dots i.s.on{background:var(--cC)}`,null,document.head);s.id="hocss"}
/* render one handout item; o.done is called when the learner moves on */
async function hoItem(par,b,c,it,d,o){o=o||{};const K=HOK[it.t]||HOK.c,card=el("div",null,"ho-card "+K[2],par),h=el("div",null,"ho-h",card);el("span",K[0],null,h);el("span",it.t==="s"&&it.n?"Sample problem #"+it.n:K[1],null,h);
 const img=el("img",null,null,card);img.alt=K[1];const src=await hoCrop(d.handout,it.r,b+c+JSON.stringify(it.r));img.src=src;
 if(it.t==="p")el("p","Cover the answers after \"Ans.\" and solve these on paper first. They use the same formulas as the samples above.","m",card);
 if(it.t!=="s")return card;
 let sol=it.sol&&it.sol.length?await hoCrop(d.handout,it.sol,b+c+"s"+JSON.stringify(it.sol)):null;
 if(!sol&&it.solw&&o.all){const W=o.all.filter(x=>x.t==="w").flatMap(x=>x.r);if(W.length)sol=await hoCrop(d.handout,W,b+c+"w")}
 const q={img:src,sol:sol,ans:it.a>=0?it.a:-1,_ho:1};const st=(window.__hoSt=window.__hoSt||{})[b+c+it.n]||(window.__hoSt[b+c+it.n]={tries:[]});
 if(q.ans>=0)ansBox(q,st,{par:card,keys:false});
 else{const r=el("div",null,"f-bar",card);el("p","Solve it on paper first, then open the worked solution.","m",card).style.margin="6px 2px"}
 if(sol&&q.ans<0){const sb=btn(it.solw?"📘 Coach's handwritten solutions (find #"+it.n+")":"📘 Show the worked solution",()=>{sb.remove();const w=el("div",null,"ho-sol",card);el("span",it.solw?"Coach's handwritten solutions · look for #"+it.n:"Worked solution from the handout","f-k",w);pic(sol,w);btn("🤖 Explain it step by step (AI)",()=>aiQuickHo(q,w),"",w)},"p",card)}
 if(!sol){const w=el("div",null,"ho-sol",card);el("p","The handout has no worked solution for this one.","m",w);btn("🤖 Solve it step by step (AI)",()=>aiQuickHo(q,w),"",w)}
 if(it.refs&&it.refs.length){const L=d.qs.filter(x=>x&&x.img&&it.refs.includes(+x.no));if(L.length){const w=el("div",null,"f-bar",card);btn("🔁 Try "+Math.min(3,L.length)+" similar workbook problems (#"+L.slice(0,3).map(x=>x.no).join(", #")+")",()=>m9quiz(L.slice(0,3),0,0,o.back||greet,"Similar to sample #"+it.n),"",w)}}
 return card}
async function aiQuickHo(q,out){out.querySelectorAll(".c").forEach(x=>x.remove());if(!aiReady()){el("p",navigator.onLine===false?"No internet right now. Use the concept card above and the tutor later.":"AI is not activated on this phone.","m",out);return}const o=el("div","Solving…","c",out);
 try{const a=await gemini([{role:"user",parts:[part(q.img),{text:"This is a sample problem from the student's handout. Solve it in at most 4 short steps: name the concept and the formula first, then substitute, then the answer with units and the letter if there are choices. Add one bullet '- Remember: ...' about when to use this formula."}]}],{team0:true});if(!o.isConnected)return;const r=split(a);slides(o,r.board,null,null,getLang()==="ceb"?"":r.talk);btn("🔊 Read aloud",()=>say(noQ(r.talk)),"",o)}catch(e){o.textContent=e.message}}
/* the full lesson: one step at a time */
async function hoLesson(b,c,back,at){hoCss();page("📖 Handout lesson",back);const msg=el("p","Opening your handout…","m");let D,d,N;try{[D,d,N]=await Promise.all([hoData(b),hoChap(b,c),mbIdx(b)])}catch(e){msg.textContent="Could not load. Try again.";return}
 const L=D&&D[c]&&D[c].s||[];if(!L.length){msg.textContent="";el("p","This topic's handout has no separate parts yet. Showing the full pages.","m");d.handout.forEach(h=>pic(h));return}
 const HA=FJ("ho_at",{}),hk=b+"."+c,resumed=at==null&&HA[hk]>0;if(at==null)at=HA[hk]||0;
 const i=Math.max(0,Math.min(at||0,L.length-1)),it=L[i];msg.remove();HA[hk]=i;FS("ho_at",HA);
 {let H=FJ("rec_ho",[]).filter(x=>!(x.b===b&&x.c===c));H.unshift({b,c,at:i,n:L.length,t:Date.now(),name:N[c]||""});FS("rec_ho",H.slice(0,12))}
 if(resumed){const r=el("div",null,"f-bar");el("span","↪ Continued from step "+(i+1),"f-chip",r);btn("↺ Start from the beginning",()=>{HA[hk]=0;FS("ho_at",HA);hoLesson(b,c,back,0)},"",r)}
 {const nr=el("div",null,"f-bar");el("span",(b[0]==="m"?"MATH ":"ESAS ")+b.slice(1)+" · "+(N[c]||""),"m",nr);if(window.notesHome){const nb=btn("📒 My notes",()=>notesHome({sub:b,ch:c,back:()=>hoLesson(b,c,back,i)}),"nt-mini",nr);window.notesCount&&notesCount(b,c).then(k=>{if(k)nb.textContent="📒 My notes ("+k+")"})}}const dots=el("div",null,"ho-dots");L.forEach((x,k)=>el("i",null,(x.t==="s"?"s":"")+(k<=i?" on":""),dots));
 el("p","Step "+(i+1)+" of "+L.length+" · concept first, then each sample problem with its solution.","m");
 await hoItem(m,b,c,it,d,{back:()=>hoLesson(b,c,back,i),all:L});
 const nav=el("div",null,"two");btn("← Back",()=>hoLesson(b,c,back,i-1),"",nav).disabled=!i;btn(i<L.length-1?"Next →":"✓ Finish",()=>i<L.length-1?hoLesson(b,c,back,i+1):hoDone(b,c,d,back),"p",nav);
 btn("📜 Show the whole handout on one page",()=>hoAll(b,c,back))}
async function hoAll(b,c,back){hoCss();page("📖 Whole handout",()=>hoLesson(b,c,back));const D=await hoData(b),d=await hoChap(b,c);const L=(D&&D[c]&&D[c].s)||[];for(const it of L)await hoItem(m,b,c,it,d,{back:()=>hoAll(b,c,back),all:L})}
function hoDone(b,c,d,back){page("✓ Handout done",back);el("p","You saw the concept and every sample problem. Now lock it in with workbook problems from the same chapter, easy first.","m");
 const L=d.qs.filter(q=>q&&q.img&&q.ans>=0);btn("🎯 Make a practice problem on this topic",async()=>{const N=await mbIdx(b);practiceGen({topic:N[c]||"",similar:L.slice(0,3)},()=>hoDone(b,c,d,back))},"p");btn("▶ 10 workbook problems from this chapter",()=>m9quiz(L.slice().sort(()=>Math.random()-.5).slice(0,10),0,0,back,"Practice"),"p");btn("← Back",back)}
/* study gate: before the first problem of a new chapter, show its handout sample first */
window.hoGate=function(q,go){if(ls.get("hofirst")==="0"||!q||!q._k)return false;const[b,c]=q._k.split("."),key=b+"."+c,S=window.__hoSeen=window.__hoSeen||new Set();if(S.has(key))return false;S.add(key);
 hoCss();(async()=>{page("📖 Before you solve: from your handout",go);const D=await hoData(b);const L=(D&&D[+c]&&D[+c].s)||[];const sm=L.filter(x=>x.t==="s");if(!sm.length){go();return}
  const pick=sm.find(x=>x.refs&&x.refs.includes(+q.no))||sm[0];const d=await hoChap(b,+c);el("p","A quick recall of how the formula is used, straight from your handout. Then the problem.","m");
  const cc=L.find(x=>x.t==="c");if(cc&&L.indexOf(cc)<L.indexOf(pick))await hoItem(m,b,+c,cc,d);await hoItem(m,b,+c,pick,d,{back:()=>window.hoGate(q,go),all:L});
  btn("Continue to the problem →",go,"p");btn("📖 Open the full handout lesson",()=>hoLesson(b,+c,go));const t=btn("",()=>{ls.set("hofirst","0");go()},"");t.textContent="Turn off handout-first in study sessions";t.style.cssText="font-size:13px;color:var(--mut);border:0;background:none"})();return true};
