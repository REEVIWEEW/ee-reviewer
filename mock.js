/* Assessments: per-subject Mock Boards, per-book Pretest / Post-test, hard-easy tags, progress dashboard. */
const MB_PASS=70;
const MB_KEYS={cur:"mb_cur",hist:"mb_hist",tags:"mb_tags"};
let MB_BANK=null,MB_IMG={},MB_CH={},MB_IDX={},MB_TOK=0,MB_TIMER=0;
const mbJ=(k,d)=>{try{return JSON.parse(ls.get(k))||d}catch(e){return d}};
const mbSet=(k,v)=>ls.set(k,JSON.stringify(v));
const mbName=b=>(b[0]==="m"?"MATH ":"ESAS ")+b.slice(1);
const mbTitle=b=>(b[0]==="m"?TITLES:ETITLES)[+b.slice(1)];
const mbSubj=s=>s==="m"?"MATH":"ESAS";
const mbDiff=["","Easy","Medium","Hard"];
const mbShuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mbPct=(c,n)=>n?Math.round(c*100/n):0;
const mbCol=p=>p>=70?"#1a9c5b":p>=50?"#d99a1b":"#d3453d";
const mbDate=t=>{const d=new Date(t);return d.toLocaleDateString(undefined,{month:"short",day:"numeric"})+" "+d.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"})};
const mbTime=s=>{s=Math.round(s);const h=Math.floor(s/3600),mi=Math.floor(s%3600/60);return(h?h+"h ":"")+mi+"m "+String(s%60).padStart(2,"0")+"s"};
const mbClockText=k=>k.limit?"⏳ "+mbTime(Math.max(0,k.limit-k.sec))+" left":"⏱ "+mbTime(k.sec);
const mbIsBoard=r=>r.kind==="mock"||r.kind==="wk";
const mbKind=r=>r.kind==="wk"?r.name:r.kind==="mock"?mbSubj(r.subj)+" Mock Board":r.kind==="pre"?"Pretest "+mbName(r.book):"Post-test "+mbName(r.book);
const mbScope=r=>r.kind==="wk"?"wk:"+r.wid:r.kind==="mock"?"mock:"+r.subj:r.kind+":"+r.book;
const mbH=t=>{const e=el("b",t);e.style.cssText="display:block;margin:18px 0 6px;font-size:17px";return e};
const mbBox=(par,html,border)=>{const d=el("div",null,"c",par);d.style.whiteSpace="normal";if(border)d.style.border="3px solid "+border;d.innerHTML=html;return d};

function mbGrade(p){
  if(p>=90)return["A","Excellent: top-notcher level 🏆","You are scoring like a board topnotcher. Keep this up and keep your speed."];
  if(p>=85)return["B+","Very good","Strong result. A few careless misses are all that separates you from the top. Review every wrong item once."];
  if(p>=80)return["B","Good","You are comfortably above the passing line. Fix your weakest topics to build a safer margin."];
  if(p>=75)return["C+","Solid pass","You passed with a decent margin. One more round on your weak topics will make it safe."];
  if(p>=70)return["C","Just passed","You are right on the line. A bad day could flip this, so review the wrong items and your weakest topics."];
  if(p>=60)return["D","Almost there","You need about "+(70-p)+" more points. Focus on the weakest topics below, then retake."];
  if(p>=50)return["E","Needs more review","Go back to the handbooks and index cards of your weak topics, then try the topic tests before another mock."];
  return["F","Start from the basics","Use the handbooks and formula cards first, then topic tests, then come back. Every attempt you review is real progress."]}
const mbLevel=p=>p>=80?["⭐ Strong","You already know most of this book."]:p>=60?["🟢 Proficient","You know a good part of it. Fill the gaps below."]:p>=40?["🟠 Developing","You know some basics. Work on the topics below first."]:["🔴 Just starting","This book is mostly new to you. Start with the handbook and index cards."];
const mbStat=p=>p>=80?"✅ Strong":p>=50?"⚠ Getting there":"❌ Needs focus";

function mbBar(par,p,col){const o=el("div",null,null,par);o.style.cssText="height:9px;border-radius:5px;background:var(--line);overflow:hidden;margin:4px 0 8px";const i=el("div",null,null,o);i.style.cssText="height:100%;width:"+Math.max(2,p)+"%;background:"+(col||mbCol(p));return o}
function mbRow(par,label,c,n,prev,small){const w=el("div",null,null,par);const p=mbPct(c,n);const t=el("div",null,null,w);t.style.cssText="display:flex;justify-content:space-between;gap:8px;font-size:"+(small?14:15)+"px";el("span",label,null,t);let d="";if(prev&&prev[1]){const dp=p-mbPct(prev[0],prev[1]);d=dp>0?"  ▲ +"+dp:dp<0?"  ▼ "+dp:"  ＝"}const r=el("b",c+"/"+n+" · "+p+"%"+d,null,t);r.style.cssText="white-space:nowrap;color:"+mbCol(p);mbBar(w,p);return w}

/* ---------- data helpers ---------- */
async function mbBank(){if(!MB_BANK){MB_BANK=await get("mock/bank.json");for(const b in MB_BANK)MB_BANK[b].forEach(x=>{MB_IMG[b+"."+x[0]+"."+x[1]]=x[4]})}return MB_BANK}
const mbChap=(b,c)=>MB_CH[b+"."+c]||(MB_CH[b+"."+c]=get(b+"/c"+c+".json").catch(e=>{delete MB_CH[b+"."+c];throw e}));
const mbIdx=b=>MB_IDX[b]||(MB_IDX[b]=get(b+"/index.json").then(a=>a.map(x=>x.name)).catch(e=>{delete MB_IDX[b];return[]}));
async function mbEnsure(c){if(c.kind==="mock"){await mbBank();return}if(c.kind==="wk"){await wkLoad(c);return}
  const need=[...new Set(c.qs.map(q=>q.b+"|"+q.c))];await Promise.all(need.map(async k=>{const[b,ci]=k.split("|");const d=await mbChap(b,+ci);c.qs.forEach(q=>{if(q.b===b&&q.c==+ci)MB_IMG[b+"."+q.c+"."+q.i]=d.qs[q.i].img})}))}
const mbCur=()=>{const c=mbJ(MB_KEYS.cur,null);return c&&c.kind?c:null};
const mbSave=c=>mbSet(MB_KEYS.cur,c);
const mbPark=()=>{const c=mbCur();if(c&&!c.done){const P=mbJ("mb_paused",[]).filter(x=>x.t0!==c.t0||!c.t0);P.unshift(c);mbSet("mb_paused",P.slice(0,5))}};
const mbPausedN=()=>mbJ("mb_paused",[]).length;
function mbPaused(back){page("⏸ Paused exams",back||(()=>greet()));const P=mbJ("mb_paused",[]);if(!P.length){el("p","No paused exams.","m");return}el("p","Exams you started earlier are kept safe here. Nothing is lost.","m");
  P.forEach((c,k)=>{const nm=c.kind==="wk"?c.name:c.kind==="mock"?mbSubj(c.subj)+" Mock Board":(c.kind==="pre"?"Pretest · ":"Post-test · ")+mbName(c.qs[0].b);btn("▶ "+nm+" · "+mbDone(c)+" / "+c.qs.length+" answered · "+mbClockText(c),async()=>{try{await mbEnsure(c);const L=mbJ("mb_paused",[]).filter((x,j)=>j!==k);mbPark();mbSet("mb_paused",L.filter(x=>x!==c).slice(0,5));mbSave(c);mbQ(c.at||0)}catch(e){alert_("Could not load. Try again.")}},"p");btn("🗑 Delete this paused exam",()=>{if(confirm("Delete this paused exam for good?")){const L=mbJ("mb_paused",[]);L.splice(k,1);mbSet("mb_paused",L);mbPaused(back)}},"")})}
const mbDone=c=>c.ans.filter(x=>x>=0).length;
const mbHist=()=>mbJ(MB_KEYS.hist,[]).filter(h=>h&&h.kind);
const mbLastKey=r=>"mb_last_"+(r.kind==="wk"?"wk_"+r.wid:r.kind==="mock"?r.subj:r.book);

/* ---------- builders ---------- */
function mbBuildMock(B,subj){
  const books=mbShuffle([1,2,3,4,5,6,7,8,9].map(n=>subj+n)),slots=[];
  books.forEach((b,k)=>{const n=11+(k===0?1:0);for(let j=0;j<n;j++)slots.push(b)});
  const used=new Set(),chap={},out=[];
  slots.forEach((b,idx)=>{
    const d=1+idx%3;let pool=B[b].filter(x=>x[2]===d&&!used.has(b+"."+x[0]+"."+x[1]));
    if(!pool.length)pool=B[b].filter(x=>!used.has(b+"."+x[0]+"."+x[1]));
    const least=Math.min(...pool.map(x=>chap[b+"."+x[0]]||0));pool=pool.filter(x=>(chap[b+"."+x[0]]||0)===least);const pf=pool.filter(x=>x[5]);if(pf.length&&Math.random()<.5)pool=pf;
    const x=pool[Math.floor(Math.random()*pool.length)];used.add(b+"."+x[0]+"."+x[1]);chap[b+"."+x[0]]=(chap[b+"."+x[0]]||0)+1;
    out.push({b,c:x[0],i:x[1],d:x[2],a:x[3]})});
  return mbShuffle(out)}
async function mbBuildPre(b,avoid){
  const names=await mbIdx(b);let chs=names.map((n,i)=>i);
  const data=await Promise.all(chs.map(async ci=>({ci,d:await mbChap(b,ci)})));
  const pools=data.map(x=>({ci:x.ci,qs:x.d.qs.map((q,i)=>({i,a:q.ans,k:(q.cg?0:1)+Math.random()*1.4})).filter(q=>q.a>=0&&q.a<=3&&x.d.qs[q.i].img).sort((p,q)=>p.k-q.k)}));
  pools.forEach(p=>{const fresh=p.qs.filter(q=>!avoid.has(b+"."+p.ci+"."+q.i));p.qs=fresh.concat(p.qs.filter(q=>!fresh.includes(q)))});
  const out=[];let r=0;while(out.length<30&&pools.some(p=>p.qs.length>r)){for(const p of mbShuffle(pools)){if(out.length<30&&p.qs[r])out.push({b,c:p.ci,i:p.qs[r].i,d:0,a:p.qs[r].a})}r++}
  return mbShuffle(out)}

/* ---------- menus ---------- */
function mockMenu(subj){
  subj=subj||"m";clearInterval(MB_TIMER);page("🎯 "+mbSubj(subj)+" Mock Board",subj==="m"?math:esas);
  const hist=mbHist().filter(h=>h.kind==="mock"&&h.subj===subj),cur=mbCur(),mine=cur&&!cur.done&&cur.kind==="mock"&&cur.subj===subj;
  mbBox(m,"<b>100 items from your "+(subj==="m"?"MATH 1–9":"ESAS 1–9")+" workbooks</b><br>All 9 books are covered. Easy, medium and hard are mixed evenly.<br>You choose how many hours you get. The clock runs only while you are on the exam.<br><br>No answers or AI help during the exam. Solutions, AI, and a mark for how hard each problem felt open after you submit.<br><br><b>Passing:</b> "+MB_PASS+"% or higher.");
  if(mine)btn("▶ Continue your mock board ("+mbDone(cur)+" / 100 answered · "+mbClockText(cur)+")",async()=>{try{await mbEnsure(cur);mbQ(cur.at||0)}catch(e){alert_("Could not load the questions. Try again.")}},"p");
  if(cur&&!cur.done&&!mine)el("p","You have an unfinished "+(cur.kind==="mock"?mbSubj(cur.subj)+" mock board":"test")+". Starting a new one pauses it. You can resume it later from Paused exams.","m");
  const box=el("div");
  btn(mine?"🆕 Start a new mock board (the saved one is paused, not lost)":"🆕 Start a new mock board",()=>{box.textContent="";const w=mbBox(box,"<b>How much time do you want?</b><br><span class='m'>Real board exams run for hours. Pick a limit to train with the clock, or practice with no limit.</span>");
    const g=el("div",null,null,w);g.style.cssText="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px";
    const go=async hrs=>{w.textContent="Preparing 100 items…";try{const B=await mbBank();mbPark();mbSave({kind:"mock",subj,qs:mbBuildMock(B,subj),ans:Array(100).fill(-1),flag:Array(100).fill(0),at:0,sec:0,limit:Math.round(hrs*3600),done:false,t0:Date.now()});mbQ(0)}catch(e){w.textContent="Could not load. Try again."}};
    [1,2,3,4,5].forEach(h=>{const b=btn(h+" hour"+(h>1?"s":""),()=>go(h),h===3?"p":"",g);b.style.textAlign="center"});
    const nb=btn("No limit",()=>go(0),"",g);nb.style.textAlign="center";
    const row=el("div",null,null,w);row.style.cssText="display:flex;gap:6px;align-items:center";const inp=el("input",null,null,row);inp.type="number";inp.min="0.5";inp.max="12";inp.step="0.5";inp.placeholder="Custom hours (e.g. 2.5)";const ok=btn("Start",()=>{const v=parseFloat(inp.value);if(!(v>=0.25&&v<=12)){alert_("Type a number of hours from 0.25 to 12.");return}go(v)},"p",row);ok.style.width="auto";ok.style.padding="11px 20px"},mine?"":"p");
  m.appendChild(box);
  if(hist.length){const h=hist[hist.length-1],prev=hist[hist.length-2];mbBox(m,"<b>Last "+mbSubj(subj)+" mock board:</b> "+h.pct+"% · "+(h.pass?"PASSED ✅":"NOT YET ❌")+"<br><span class='m'>"+mbDate(h.t)+(prev?" · "+(h.pct>prev.pct?"▲ improved by "+(h.pct-prev.pct):h.pct<prev.pct?"▼ down by "+(prev.pct-h.pct):"＝ same as before")+" points":"")+"</span>");
    btn("📋 See the last result and suggestions",()=>mbResult(h));
    btn("🔍 Review last mock (solutions, AI, mark hard/easy)",async()=>{const L=mbJ("mb_last_"+subj,null);if(!L){alert_("Nothing saved to review yet.");return}try{await mbEnsure(L);mbReview(L,0,"all")}catch(e){alert_("Could not load. Try again.")}})}
  if(mbPausedN())btn("⏸ Paused exams ("+mbPausedN()+")",()=>mbPaused(()=>mockMenu(subj)));
  btn("📈 My learning progress",()=>mbDash(subj));
  el("p","Difficulty is estimated from the length of each worked solution in your workbook: short solutions count as easy, long ones as hard.","m")}

/* ---------- taking the exam ---------- */
function mbClock(){clearInterval(MB_TIMER);MB_TIMER=setInterval(()=>{const t=document.getElementById("mbt"),k=mbCur();if(!t||!k||k.done){clearInterval(MB_TIMER);return}k.sec++;mbSave(k);t.textContent=mbClockText(k);
  if(k.limit&&k.sec>=k.limit){clearInterval(MB_TIMER);alert_("Time is up! Submitting your answers.");mbSubmit(true)}else if(k.limit&&k.limit-k.sec===600)alert_("⏳ 10 minutes left.");else if(k.limit&&k.limit-k.sec===60)alert_("⏳ 1 minute left!")},1000)}
const mbBackFor=c=>c.kind==="wk"?()=>weeklyHome():c.kind==="mock"?()=>mockMenu(c.subj):()=>mbBookMenu(c.qs[0].b);

function mbQ(i){
  const c=mbCur();if(!c){intro();return}
  c.at=i;mbSave(c);const q=c.qs[i],N=c.qs.length;
  page("Item "+(i+1)+" of "+N,mbBackFor(c));
  const top=el("div",null,"m");top.style.cssText="display:flex;justify-content:space-between;gap:8px";
  el("span",c.kind==="wk"?c.name:c.kind==="mock"?mbSubj(c.subj)+" Mock Board":(c.kind==="pre"?"Pretest · ":"Post-test · ")+mbName(q.b),null,top);const tm=el("span",mbClockText(c),null,top);tm.id="mbt";mbClock();
  mbBar(m,mbPct(mbDone(c),N),"var(--acc)");
  pic(MB_IMG[q.b+"."+q.c+"."+q.i]);
  const row=el("div",null,"abcd");row.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px";
  const B=["A","B","C","D"].map((x,j)=>btn(x,()=>{const k=mbCur();k.ans[i]=k.ans[i]===j?-1:j;mbSave(k);paint(k.ans[i]);bar()},"",row));
  const paint=a=>B.forEach((b,j)=>{b.className=j===a?"p":"";b.style.fontWeight="700"});paint(c.ans[i]);
  const bar=()=>{const k=mbCur();info.textContent=mbDone(k)+" answered · "+k.flag.filter(x=>x).length+" flagged"};
  const nav=el("div",null,"two");btn("← Previous",()=>mbQ(i-1),"",nav).disabled=i===0;
  btn(i===N-1?"Finish →":"Next →",()=>i===N-1?mbMap():mbQ(i+1),"p",nav);
  const fl=btn(c.flag[i]?"🚩 Flagged (tap to unflag)":"🏳 Flag for review",()=>{const k=mbCur();k.flag[i]=k.flag[i]?0:1;mbSave(k);fl.textContent=k.flag[i]?"🚩 Flagged (tap to unflag)":"🏳 Flag for review";bar()});const nsl=()=>(mbCur().uns||[])[i]?"🤔 Not sure (tap to clear)":"🤔 Mark as not sure";const ns=btn(nsl(),()=>{const k=mbCur();k.uns=k.uns||Array(k.qs.length).fill(0);k.uns[i]=k.uns[i]?0:1;mbSave(k);ns.textContent=nsl();ns.className=k.uns[i]?"on":""},(c.uns||[])[i]?"on":"");
  const info=el("p",null,"m");bar();
  btn("📝 Scratch paper (pen) · your exam stays safe",()=>{const k=mbCur();if(!k.t0){k.t0=Date.now();mbSave(k)}penPad(null,()=>mbQ(i),null,{sid:"ex"+k.t0+"_"+i})});
  btn("☰ Overview of all "+N+" items and submit",mbMap)}

function mbMap(){
  const c=mbCur();if(!c){intro();return}const N=c.qs.length;
  page("Overview",()=>mbQ(c.at||0));
  const un=c.ans.filter(x=>x<0).length,fl=c.flag.filter(x=>x).length;
  const hd=el("p",null,"m");const tm=el("span",mbClockText(c));tm.id="mbt";hd.append(mbDone(c)+" answered · "+un+" not answered · "+fl+" flagged · ",tm);mbClock();
  const g=el("div",null,"ovg");
  for(let k=0;k<N;k++){const b=btn(String(k+1),()=>mbQ(k),"",g);b.style.cssText="padding:7px 0;text-align:center;font-size:13px;margin:0;border-radius:8px;"+(c.ans[k]>=0?"background:var(--acc);color:#fff;border:0;":"")+(c.flag[k]?"outline:3px solid #d99a1b;":"")}
  el("p","Blue = answered · orange outline = flagged · grey = not answered","m");
  const box=el("div");
  btn("✅ Submit",()=>{box.textContent="";const w=mbBox(box,un?"You still have "+un+" item"+(un>1?"s":"")+" not answered. They count as wrong. Submit now?":"All items are answered. Submit now? You cannot change answers after this.");btn("Yes, submit and see my score",()=>mbSubmit(false),"p",w);btn("No, keep answering",()=>box.textContent="","",w)},"p")}

function mbSubmit(timeUp){
  const c=mbCur();if(!c)return;clearInterval(MB_TIMER);c.done=true;mbSave(c);try{if(c.t0)Object.keys(localStorage).filter(k=>k.indexOf("pad_ex"+c.t0+"_")===0).forEach(k=>localStorage.removeItem(k))}catch(e){}const N=c.qs.length;
  const rec={t:Date.now(),kind:c.kind,subj:c.subj||c.qs[0].b[0],book:mbIsBoard(c)?null:c.qs[0].b,name:c.name,wid:c.wid,notes:c.notes,rows:{},sec:c.sec,limit:c.limit||0,timeUp:!!timeUp,n:N,books:{},chaps:{},diff:{1:[0,0],2:[0,0],3:[0,0]},skipped:0,c:0};
  const U=c.uns||[];rec.unsure=U.filter(x=>x).length;
  c.qs.forEach((q,i)=>{const ok=c.ans[i]===q.a;const bk=rec.books[q.b]=rec.books[q.b]||[0,0],ck=rec.chaps[q.b+"."+q.c]=rec.chaps[q.b+"."+q.c]||[0,0];bk[1]++;ck[1]++;if(ok){bk[0]++;ck[0]+=U[i]?.5:1;rec.c++}if(U[i]&&window.addGuess)addGuess(q.b+"."+q.c+"."+q.i,ok);if(q.d){rec.diff[q.d][1]++;if(ok)rec.diff[q.d][0]++}if(c.ans[i]<0)rec.skipped++;if(q.g){const g=rec.rows[q.g]=rec.rows[q.g]||[0,0];g[1]++;if(ok)g[0]++}});
  rec.pct=mbPct(rec.c,N);rec.pass=mbIsBoard(c)?rec.pct>=MB_PASS:null;
  const hist=mbHist();hist.push(rec);mbSet(MB_KEYS.hist,hist.slice(-60));
  mbSet(mbLastKey(rec),{qs:c.qs,ans:c.ans,flag:c.flag,uns:c.uns||[],rec,kind:c.kind});ls.del(MB_KEYS.cur);
  mbResult(rec)}
function mbPrev(rec){const h=mbHist().filter(x=>x.t<rec.t);if(rec.kind==="post"){const p=h.filter(x=>x.kind==="pre"&&x.book===rec.book);return p[p.length-1]||null}const s=mbScope(rec),p=h.filter(x=>mbScope(x)===s);return p[p.length-1]||null}

/* ---------- results ---------- */
async function mbResult(rec){
  page(mbKind(rec)+" result",rec.kind==="wk"?()=>weeklyOpen(rec.wid):rec.kind==="mock"?()=>mockMenu(rec.subj):()=>mbBookMenu(rec.book));const prev=mbPrev(rec);
  const names={};await Promise.all(Object.keys(rec.books).map(async b=>names[b]=await mbIdx(b)));
  const g=mbGrade(rec.pct);
  if(mbIsBoard(rec)){
    mbBox(m,"<div style='text-align:center'><div style='font-size:15px;font-weight:700;color:"+(rec.pass?"#1a9c5b":"#d3453d")+"'>"+(rec.pass?"PASSED 🎉":"NOT YET ❌")+"</div><div style='font-size:54px;font-weight:800;line-height:1.1'>"+rec.pct+"%</div><div>"+rec.c+" correct out of "+rec.n+"</div><div style='margin-top:8px;font-size:17px'><b>Grade "+g[0]+"</b> · "+g[1]+"</div></div>",rec.pass?"#1a9c5b":"#d3453d");
    const fb=el("p",g[2]);fb.style.whiteSpace="normal";
    mbBox(m,"<b>Passing check</b><br>"+(rec.pct>=MB_PASS?"✅ ":"❌ ")+"At least "+MB_PASS+"%: you got "+rec.pct+"%<br><span class='m'>⏱ "+mbTime(rec.sec)+(rec.limit?" of "+mbTime(rec.limit):"")+(rec.timeUp?" · time ran out":"")+" · "+rec.skipped+" not answered</span>");
    mbBox(m,"<b>Progress</b><br>"+(prev?(rec.pct>prev.pct?"▲ <span style='color:#1a9c5b'><b>Improved by "+(rec.pct-prev.pct)+" points</b></span>":rec.pct<prev.pct?"▼ <span style='color:#d3453d'><b>Down by "+(prev.pct-rec.pct)+" points</b></span>":"＝ <b>Same score</b>")+" compared with your last "+(rec.kind==="wk"?"try":mbSubj(rec.subj)+" mock")+" ("+prev.pct+"%).":"This is your first "+(rec.kind==="wk"?"try at this exam":mbSubj(rec.subj)+" mock board")+". Your next one will show whether you improved."));
    mbH("By difficulty");[1,2,3].forEach(d=>mbRow(m,mbDiff[d],...rec.diff[d],prev&&prev.diff&&prev.diff[d]));
    if(rec.kind==="wk"&&rec.rows){mbH("By topic (coach's table)");Object.keys(rec.rows).forEach(k=>mbRow(m,k,...rec.rows[k],prev&&prev.rows&&prev.rows[k],true));if(rec.notes&&rec.notes.length)el("p","Note: "+rec.notes.join("; ")+".","m")}mbH("By book");Object.keys(rec.books).sort((a,b)=>+a.slice(1)-+b.slice(1)).forEach(b=>mbRow(m,mbName(b)+" · "+mbTitle(b),...rec.books[b],prev&&prev.books&&prev.books[b],true))}
  else if(rec.kind==="pre"){
    const lv=mbLevel(rec.pct);mbBox(m,"<div style='text-align:center'><div style='font-size:15px;font-weight:700'>"+lv[0]+"</div><div style='font-size:54px;font-weight:800;line-height:1.1'>"+rec.pct+"%</div><div>"+rec.c+" correct out of "+rec.n+" · "+mbName(rec.book)+"</div><div style='margin-top:6px'>"+lv[1]+"</div></div>");
    el("p","This pretest shows what you already know. Study the topics marked ❌ and ⚠, then take the post-test to see what you learned.","m")}
  else{
    const d=prev?rec.pct-prev.pct:null;mbBox(m,"<div style='text-align:center'><div style='font-size:15px;font-weight:700'>Post-test · "+mbName(rec.book)+"</div><div style='font-size:54px;font-weight:800;line-height:1.1'>"+rec.pct+"%</div><div>"+rec.c+" correct out of "+rec.n+"</div>"+(prev?"<div style='margin-top:8px;font-size:17px'>"+(d>0?"▲ <b style='color:#1a9c5b'>+"+d+" points</b>":d<0?"▼ <b style='color:#d3453d'>"+d+" points</b>":"＝ <b>no change</b>")+" since your pretest ("+prev.pct+"%)</div>":"")+"</div>")}
  const topic=k=>{const[b,c]=k.split(".");return(names[b]&&names[b][+c])||("Topic "+(+c+1))};
  const keys=Object.keys(rec.chaps).sort((a,b)=>mbPct(...rec.chaps[a])-mbPct(...rec.chaps[b])||(a<b?-1:1));
  mbH(rec.kind==="post"?"What you learned, topic by topic":"Topic by topic (weakest first)");
  keys.forEach(k=>{const[c,n]=rec.chaps[k],p=mbPct(c,n),pc=prev&&prev.chaps&&prev.chaps[k];let tag=mbStat(p);
    if(rec.kind==="post"&&pc){const pp=mbPct(...pc);tag=p>=80&&pp<80?"🎓 Learned":p>pp?"▲ Improved":p<pp?"▼ Slipped, review again":pp>=80?"⭐ Still strong":"＝ No change yet"}
    const w=mbRow(m,(mbIsBoard(rec)?mbName(k.split(".")[0])+" · ":"")+topic(k),c,n,rec.kind==="mock"?pc:null,true);const t=el("div",tag+(rec.kind==="post"&&pc?"  (pretest "+mbPct(...pc)+"%)":""),"m",w);t.style.marginTop="-4px"});
  const weak=keys.filter(k=>mbPct(...rec.chaps[k])<80).slice(0,mbIsBoard(rec)?4:5);
  if(weak.length){mbH(rec.kind==="post"?"Still needs work":"Focus on these first");weak.forEach(k=>{const[b,c]=k.split(".");btn("📖 "+mbName(b)+" · "+topic(k)+" ("+mbPct(...rec.chaps[k])+"%)",()=>mbStudyTopic(b,+c))})}
  else el("p","Nothing weak here. Great work!","m");
  btn("🔍 Review answers with solutions, AI and hard/easy marks",async()=>{const L=mbJ(mbLastKey(rec),null);if(!L||L.rec.t!==rec.t){alert_("Only your most recent attempt for this test can be reviewed.");return}try{await mbEnsure(L);mbReview(L,0,"all")}catch(e){alert_("Could not load. Try again.")}},"p");
  const plan=el("div");btn("🤖 AI study plan from this result",async()=>{if(!store.get()){alert_("AI is not activated on this phone. Ask the admin to turn it on.");return}plan.textContent="Thinking…";
    const lines=keys.map(k=>mbName(k.split(".")[0])+" · "+topic(k)+": "+rec.chaps[k][0]+"/"+rec.chaps[k][1]).join("\n");
    try{const a=await gemini([{role:"user",parts:[{text:"A student took a "+mbKind(rec)+" (Philippine electrical engineering board exam review). Score "+rec.pct+"%. Results per topic:\n"+lines+"\n\nMake a short, encouraging study plan. Weakest topics first. For each weak topic say what type of problems to practise and what to remember. End with a simple 7-day schedule"+(rec.kind==="pre"?" and tell them to take the post-test afterwards":"")+". Use '## Step N: title' slides."}]}]);const r=split(a);slides(plan,r.board,null,null,getLang()==="ceb"?"":r.talk)}catch(e){plan.textContent=e.message}},"",m);m.appendChild(plan);
  if(rec.kind==="pre")btn("🔁 I studied. Take the post-test",()=>mbStart("post",rec.book),"p");
  if(rec.kind==="post")btn("🔁 Take another post-test (new questions)",()=>mbStart("post",rec.book));
  btn("📈 My learning progress",()=>mbDash(mbIsBoard(rec)?rec.subj:rec.book[0]));
  if(rec.kind==="wk")btn("🆕 Take "+rec.name+" again (new questions)",()=>weeklyOpen(rec.wid),"p");else if(rec.kind==="mock")btn("🆕 Take another mock board",()=>mockMenu(rec.subj),"p");else btn("← Back to "+mbName(rec.book),()=>mbBookMenu(rec.book));
  btn("← Back to home",intro)}

async function mbStudyTopic(b,c){PFX=b[0];LAB=PFX==="e"?"ESAS":"MATH";MN=+b.slice(1);try{M9=await get(b+"/index.json");m9topic(await chap(c))}catch(e){alert_("Could not load. Try again.")}}

/* ---------- pretest / post-test ---------- */
async function mbStart(kind,b){
  const hist=mbHist();if(kind==="post"&&!hist.some(h=>h.kind==="pre"&&h.book===b)){alert_("Take the pretest first, then study, then the post-test.");return}
  page(kind==="pre"?"Pretest":"Post-test",()=>mbBookMenu(b));const p=el("p","Preparing 30 questions…","m");
  try{const used=new Set(),L=mbJ("mb_last_"+b,null);if(L)L.qs.forEach(q=>used.add(q.b+"."+q.c+"."+q.i));
    const qs=await mbBuildPre(b,used);const c={kind,subj:b[0],qs,ans:Array(qs.length).fill(-1),flag:Array(qs.length).fill(0),at:0,sec:0,limit:0,done:false,t0:Date.now()};await mbEnsure(c);mbPark();mbSave(c);mbQ(0)}
  catch(e){p.textContent="Could not load this book. Try again."}}

function mbBookMenu(b){
  PFX=b[0];LAB=PFX==="e"?"ESAS":"MATH";MN=+b.slice(1);page("🧭 "+mbName(b)+" pretest",()=>{M9=null;m9()});
  const h=mbHist().filter(x=>x.book===b),pre=h.filter(x=>x.kind==="pre"),post=h.filter(x=>x.kind==="post"),cur=mbCur(),mine=cur&&!cur.done&&cur.kind!=="mock"&&cur.qs[0].b===b;
  mbBox(m,"<b>"+mbName(b)+" · "+mbTitle(b)+"</b><br>1. Take the <b>pretest</b> (30 questions across all topics) to see what you already know.<br>2. Get suggestions for the topics to focus on, and study them.<br>3. Take the <b>post-test</b> (new questions) to see what you learned.");
  if(mine)btn("▶ Continue your "+(cur.kind==="pre"?"pretest":"post-test")+" ("+mbDone(cur)+" / "+cur.qs.length+" answered)",async()=>{try{await mbEnsure(cur);mbQ(cur.at||0)}catch(e){alert_("Could not load. Try again.")}},"p");
  btn(pre.length?"🧭 Take the pretest again":"🧭 Start the pretest",()=>mbStart("pre",b),pre.length?"":"p");
  if(pre.length)btn("🔁 Post-test: what did I learn?",()=>mbStart("post",b),"p");
  if(h.length){const last=h[h.length-1];mbBox(m,"<b>Latest:</b> "+mbKind(last)+" · "+last.pct+"%<br><span class='m'>"+mbDate(last.t)+(pre.length&&post.length?" · pretest "+pre[pre.length-1].pct+"% → post-test "+post[post.length-1].pct+"%":"")+"</span>");
    btn("📋 See the latest results and suggestions",()=>mbResult(last));
    btn("🔍 Review the latest answers",async()=>{const L=mbJ("mb_last_"+b,null);if(!L)return;try{await mbEnsure(L);mbReview(L,0,"all")}catch(e){alert_("Could not load.")}})}
  if(mbPausedN())btn("⏸ Paused exams ("+mbPausedN()+")",()=>mbPaused(()=>mbBookMenu(b)));
  btn("📈 My learning progress",()=>mbDash(b[0]))}

/* ---------- review, with hard / easy marks ---------- */
function mbReview(L,pos,filter){
  if(!L){intro();return}
  const tok=++MB_TOK,T=mbJ(MB_KEYS.tags,{});
  const idx=L.qs.map((q,i)=>i).filter(i=>{const a=L.ans[i],q=L.qs[i];return filter==="all"||(filter==="wrong"&&a>=0&&a!==q.a)||(filter==="skip"&&a<0)||(filter==="flag"&&L.flag[i])||(filter==="unsure"&&(L.uns||[])[i])||(filter==="hard"&&T[q.b+"."+q.c+"."+q.i]===1)});
  if(pos>=idx.length)pos=Math.max(0,idx.length-1);
  page("Review",()=>mbResult(L.rec));
  const chips=el("div");chips.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:5px";
  [["all","All"],["wrong","❌ Wrong"],["skip","⏭ Skipped"],["flag","🚩 Flag"],["unsure","🤔 Unsure"],["hard","😣 Hard"]].forEach(([k,t])=>{const b=btn(t,()=>mbReview(L,0,k),k===filter?"p":"",chips);b.style.cssText="padding:7px 1px;text-align:center;font-size:12px;margin:0"});
  if(!idx.length){el("p","Nothing in this list.","m");return}
  const i=idx[pos],q=L.qs[i],a=L.ans[i],okk=a===q.a,key=q.b+"."+q.c+"."+q.i;
  el("p","Item "+(i+1)+" · "+mbName(q.b)+(q.d?" · "+mbDiff[q.d]:"")+"  ("+(pos+1)+" of "+idx.length+")","m");
  pic(MB_IMG[key]);
  const row=el("div");row.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px";
  ["A","B","C","D"].forEach((x,j)=>{const b=btn(x+(j===q.a?"  ✓ correct":j===a?"  ✗ your answer":""),()=>{},"",row);if(j===q.a)b.className="ok";else if(j===a)b.className="no";b.style.fontWeight="700"});
  const v=el("p",a<0?"⏭ You did not answer this one. Correct answer: "+"ABCD"[q.a]:okk?"✅ Correct!":"❌ You chose "+"ABCD"[a]+". The correct answer is "+"ABCD"[q.a]+".");v.style.fontWeight="700";v.style.color=okk?"#1a9c5b":"#d3453d";
  el("b","How did this problem feel? (saved to your progress data)");const tg=el("div");tg.style.cssText="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:6px 0";
  const tb=[[1,"😣 Hard for me"],[2,"😐 Medium"],[3,"😎 Easy for me"]].map(([val,t])=>{const b=btn(t,()=>{const X=mbJ(MB_KEYS.tags,{});X[key]=X[key]===val?0:val;mbSet(MB_KEYS.tags,X);paint(X[key])},"",tg);b.style.cssText="padding:9px 2px;text-align:center;font-size:13px;margin:0";return b});
  const paint=cur=>tb.forEach((b,k)=>{b.className=cur===k+1?"p":""});paint(T[key]);
  mySol(key,null,()=>mbReview(L,pos,filter));
  const nav=el("div",null,"two");btn("← Previous",()=>mbReview(L,pos-1,filter),"",nav).disabled=pos===0;btn("Next →",()=>mbReview(L,pos+1,filter),"p",nav).disabled=pos>=idx.length-1;
  const box=el("div"),sb=btn("⏳ Loading solution…",()=>{});m.insertBefore(sb,box);sb.disabled=true;
  mbChap(q.b,q.c).then(d=>{if(tok!==MB_TOK)return;const sol=d.qs[q.i].sol,cg=d.qs[q.i].cg;sb.disabled=false;sb.textContent="🖼 Show solution";sb.onclick=()=>{if(!box.firstChild)pic(sol,box);else box.textContent=""};if(cg){const cbox=el("div"),cb=btn("🧑‍🏫 Coach G original solution",()=>{if(!cbox.firstChild)pic(cg,cbox);else cbox.textContent=""},"p");m.insertBefore(cb,sb);m.insertBefore(cbox,box)}tutor(cg?[MB_IMG[key],sol,cg]:[MB_IMG[key],sol],"First picture: the question. Second picture: the worked solution from the workbook."+(cg?" Third picture: Coach G's original solution. Follow its method and numbers first, then explain it step by step in simple words. If it differs from the workbook solution, say so.":"")+" The student chose "+(a<0?"nothing":"ABCD"[a])+" and the correct answer is "+"ABCD"[q.a]+".")}).catch(()=>{sb.textContent="Solution could not be loaded"})}

/* ---------- dashboard / spreadsheet ---------- */
function mbLine(par,pts,line){
  const W=340,H=150,P=26;const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.style.cssText="width:100%;background:var(--card);border:1px solid var(--line);border-radius:12px";par.appendChild(svg);
  const mk=(t,a,x)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;svg.appendChild(e);return e};
  const y=v=>H-P-(v/100)*(H-2*P),x=i=>pts.length<2?W/2:P+i*(W-2*P)/(pts.length-1);
  [0,50,100].forEach(v=>{mk("line",{x1:P,x2:W-P,y1:y(v),y2:y(v),stroke:"#8886","stroke-width":.7});mk("text",{x:4,y:y(v)+4,"font-size":10,fill:"#889"},v)});
  if(line!=null){mk("line",{x1:P,x2:W-P,y1:y(line),y2:y(line),stroke:"#1a9c5b","stroke-width":1.2,"stroke-dasharray":"5 4"});mk("text",{x:W-P-2,y:y(line)-4,"font-size":10,fill:"#1a9c5b","text-anchor":"end"},"pass "+line)}
  if(pts.length>1)mk("polyline",{points:pts.map((p,i)=>x(i)+","+y(p)).join(" "),fill:"none",stroke:"#2f6fed","stroke-width":2.5});
  pts.forEach((p,i)=>{mk("circle",{cx:x(i),cy:y(p),r:4.5,fill:mbCol(p)});mk("text",{x:x(i),y:y(p)-8,"font-size":10,"text-anchor":"middle",fill:"#889"},p)})}
function mbStatus(c,n){if(!n)return"⚪ Not started";const p=mbPct(c,n);return p<50?"🔴 Needs work":p<70?"🟠 Building":p<85?"🟢 Good":"⭐ Strong"}
async function mbCopy(text,par){try{await navigator.clipboard.writeText(text);alert_("Copied. Paste it into Sheets or Excel.");return}catch(e){}
  const t=el("textarea",null,null,par);t.value=text;t.rows=6;t.readOnly=true;t.select();try{document.execCommand("copy");alert_("Copied. If it did not copy, touch and hold the text and choose Copy.")}catch(e){alert_("Touch and hold the text, then Copy.")}}

async function mbDash(scope){
  scope=(scope||"all")[0]==="a"?"all":scope[0];page("📈 My learning progress",intro);
  const hist=mbHist(),T=mbJ(MB_KEYS.tags,{});
  const bar=el("div");bar.style.cssText="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px";
  [["all","All"],["m","MATH"],["e","ESAS"]].forEach(([k,t])=>{const b=btn(t,()=>mbDash(k),scope===k?"p":"",bar);b.style.textAlign="center"});
  const inScope=b=>scope==="all"||b[0]===scope;
  const H=hist.filter(h=>mbIsBoard(h)?(scope==="all"||h.subj===scope):(scope==="all"||h.book[0]===scope));
  const hard=Object.keys(T).filter(k=>T[k]===1&&inScope(k)),easy=Object.keys(T).filter(k=>T[k]===3&&inScope(k));
  if(!H.length&&!hard.length&&!easy.length){el("p","No data yet for this view. Take a pretest in any book, or a MATH or ESAS mock board, and your progress will show up here.","m");btn("← Back to home",intro);return}
  const mocks=H.filter(h=>h.kind==="mock"),tot={},cht={};
  H.forEach(h=>{for(const b in h.books){const t=tot[b]=tot[b]||[0,0];t[0]+=h.books[b][0];t[1]+=h.books[b][1]}for(const k in h.chaps){const t=cht[k]=cht[k]||[0,0];t[0]+=h.chaps[k][0];t[1]+=h.chaps[k][1]}});
  const pre=[...new Set(H.filter(h=>h.kind==="pre").map(h=>h.book))],post=[...new Set(H.filter(h=>h.kind==="post").map(h=>h.book))];
  const sc=mocks.map(h=>h.pct);
  const cards=el("div",null,"cards");
  const card=(big,small)=>{const d=el("div",null,"c",cards);d.style.cssText+=";text-align:center;margin:0;white-space:normal";d.innerHTML="<div style='font-size:26px;font-weight:800'>"+big+"</div><div class='m'>"+small+"</div>"};
  card(mocks.length,"mock boards taken");card(sc.length?Math.max(...sc)+"%":"–","best mock score");
  card(sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length)+"%":"–","average mock score");card(pre.length+" / "+(scope==="all"?18:9),"books pretested");
  card(post.length,"books post-tested");card(hard.length+" 😣 / "+easy.length+" 😎","hard / easy problems marked");
  if(sc.length>1){const last=sc[sc.length-1],pa=sc.slice(0,-1).reduce((a,b)=>a+b,0)/(sc.length-1),d=Math.round(last-pa);mbBox(m,"<b>Trend:</b> "+(d>2?"▲ Improving. Your last mock is "+d+" points above your earlier average.":d<-2?"▼ Slipping. Your last mock is "+(-d)+" points below your earlier average.":"＝ Steady. Your last mock is close to your earlier average."))}
  if(sc.length){mbH("Mock board scores (oldest to newest)");mbLine(m,sc.slice(-12),MB_PASS)}
  mbH("Learning status per book");
  const all=[];for(const g of(scope==="all"?["m","e"]:[scope]))for(let n=1;n<=9;n++)all.push(g+n);
  all.forEach(b=>{const t=tot[b]||[0,0],w=el("div",null,null,m),top=el("div",null,null,w);top.style.cssText="display:flex;justify-content:space-between;gap:8px;font-size:14px";el("span",mbName(b)+" · "+mbTitle(b),null,top);
    const pr=H.filter(h=>h.book===b),pe=pr.filter(h=>h.kind==="pre"),po=pr.filter(h=>h.kind==="post");
    const pc=el("b",t[1]?mbPct(...t)+"%":"–",null,top);pc.style.color=t[1]?mbCol(mbPct(...t)):"var(--mut)";mbBar(w,t[1]?mbPct(...t):0);
    const sm=el("div",mbStatus(...t)+(t[1]?" · "+t[0]+"/"+t[1]+" right":"")+(pe.length&&po.length?" · pretest "+pe[pe.length-1].pct+"% → post-test "+po[po.length-1].pct+"% ("+(po[po.length-1].pct>=pe[pe.length-1].pct?"+":"")+(po[po.length-1].pct-pe[pe.length-1].pct)+")":pe.length?" · pretest "+pe[pe.length-1].pct+"%":""),"m",w);sm.style.marginTop="-4px";
    const bb=btn(pe.length?"🧭 Pretest and post-test":"🧭 Take the pretest",()=>mbBookMenu(b),"",w);bb.style.cssText="padding:6px;font-size:13px;margin:2px 0 12px"});
  /* spreadsheet: topics */
  const hardBy={};hard.forEach(k=>{const kk=k.split(".").slice(0,2).join(".");hardBy[kk]=(hardBy[kk]||0)+1});Object.keys(hardBy).forEach(k=>{if(!cht[k])cht[k]=[0,0]});
  const named=await Promise.all(Object.keys(cht).map(async k=>{const[b,c]=k.split(".");const nm=await mbIdx(b);return{k,b,topic:nm[+c]||"Topic "+(+c+1),r:cht[k][0],n:cht[k][1],hard:hardBy[k]||0}}));
  named.sort((a,b)=>(a.n?mbPct(a.r,a.n):101)-(b.n?mbPct(b.r,b.n):101));
  mbH("Spreadsheet: every topic you have tried");el("p","Weakest first. Scroll sideways on a small screen.","m");
  const wrap=el("div");wrap.style.cssText="overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--card)";
  const tb=el("table",null,null,wrap);tb.style.cssText="border-collapse:collapse;font-size:13px;min-width:560px;width:100%";
  const cell=(tr,t,hd,w)=>{const c=el(hd?"th":"td",t,null,tr);c.style.cssText="padding:6px 8px;border-bottom:1px solid var(--line);text-align:left;white-space:"+(w?"normal":"nowrap")+(hd?";background:var(--line)":"");return c};
  const h0=el("tr",null,null,tb);["Book","Topic","Right","Tried","Accuracy","😣 Hard","Status"].forEach(t=>cell(h0,t,1));
  named.forEach(x=>{const tr=el("tr",null,null,tb);cell(tr,mbName(x.b));cell(tr,x.topic,0,1);cell(tr,String(x.r));cell(tr,String(x.n));const a=cell(tr,x.n?mbPct(x.r,x.n)+"%":"–");a.style.color=x.n?mbCol(mbPct(x.r,x.n)):"";a.style.fontWeight="700";cell(tr,String(x.hard||""));cell(tr,mbStatus(x.r,x.n))});
  m.appendChild(wrap);
  mbH("Spreadsheet: all your attempts");const w2=el("div");w2.style.cssText=wrap.style.cssText;const t2=el("table",null,null,w2);t2.style.cssText=tb.style.cssText;
  const g0=el("tr",null,null,t2);["Date","Test","Right","Items","Score","Time","Result"].forEach(t=>cell(g0,t,1));
  H.slice().reverse().forEach(h=>{const tr=el("tr",null,null,t2);cell(tr,mbDate(h.t));cell(tr,mbKind(h));cell(tr,String(h.c));cell(tr,String(h.n));const a=cell(tr,h.pct+"%");a.style.fontWeight="700";a.style.color=mbCol(h.pct);cell(tr,mbTime(h.sec));cell(tr,h.kind==="mock"?(h.pass?"✅ Passed":"❌ Not yet"):h.kind==="pre"?"Baseline":"Post-test")});
  m.appendChild(w2);
  const csv=[["Book","Topic","Right","Tried","Accuracy %","Hard marked"].join(",")].concat(named.map(x=>[mbName(x.b),'"'+x.topic.replace(/"/g,"'")+'"',x.r,x.n,x.n?mbPct(x.r,x.n):"",x.hard].join(","))).concat(["",["Date","Test","Right","Items","Score %","Seconds"].join(",")]).concat(H.map(h=>[new Date(h.t).toISOString().slice(0,16).replace("T"," "),'"'+mbKind(h)+'"',h.c,h.n,h.pct,h.sec].join(","))).join("\n");
  const cp=el("div");btn("📋 Copy my data as a spreadsheet (CSV)",()=>mbCopy(csv,cp),"p");m.appendChild(cp);
  if(hard.length)btn("🔁 Practice my "+hard.length+" hard problem"+(hard.length>1?"s":""),()=>mbPractice(hard),"p");
  btn("← Back to home",intro)}

async function mbPractice(keys){
  page("Hard problems",()=>mbDash("all"));const p=el("p","Loading your hard problems…","m");
  try{const pick=mbShuffle(keys).slice(0,30),by={};pick.forEach(k=>{const[b,c,i]=k.split(".");(by[b+"."+c]=by[b+"."+c]||[]).push(+i)});
    const L=[];await Promise.all(Object.keys(by).map(async k=>{const[b,c]=k.split(".");const d=await mbChap(b,+c);by[k].forEach(i=>L.push(d.qs[i]))}));
    m9quiz(mbShuffle(L),0,0,()=>mbDash("all"))}catch(e){p.textContent="Could not load. Try again."}}
