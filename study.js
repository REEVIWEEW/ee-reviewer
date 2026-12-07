/* Study mode: one mixed session over every topic of a subject */
(function(){
const css=document.createElement("style");css.textContent=`.chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.chips button{width:auto!important;margin:0!important;padding:8px 12px!important;font-size:14px}.chips .on{background:var(--acc)!important;color:#fff!important}.tag{display:inline-block;padding:4px 10px;border-radius:99px;background:var(--y);color:#222;font-weight:700;font-size:13px;margin:2px 4px 2px 0}`;document.head.appendChild(css);
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let CFG=null,RB=null,OPT={};window.studySetup=(rb,opt)=>{RB=rb;OPT=opt||{}};
window.studyHome=function(){
 RB=null;OPT={};const T=topics();const lvN={0:"All",1:"🟢 Easy",2:"🟡 Medium",3:"🔴 Hard"};
 CFG=CFG&&CFG.key===PFX+MN?CFG:{key:PFX+MN,tops:new Set(T.map((t,i)=>/key terms/i.test(t.name)?-1:i).filter(i=>i>=0)),lv:0,n:20,ord:"mix"};
 page("🧩 Study mode · "+LAB+" "+MN,m9);m.classList.remove("sp2");
 el("p","One session that mixes every topic of this subject. For each problem: try it, write on the paper, check the answer and solutions, and look up the formula without leaving the screen.","m");
 const chip=(par,label,on,f)=>{const b=btn(label,f,on?"on":"",par);return b};
 const draw=()=>{const h=m.querySelector(".cfg");if(h)h.remove();const w=el("div",null,"cfg");
  el("b","Topics to mix",null,w).style.display="block";const c1=el("div",null,"chips",w);
  chip(c1,"All",T.every((t,i)=>/key terms/i.test(t.name)||CFG.tops.has(i)),()=>{T.forEach((t,i)=>{if(!/key terms/i.test(t.name))CFG.tops.add(i)});draw()});
  T.forEach((t,i)=>{if(/key terms/i.test(t.name))return;chip(c1,(i+1)+". "+t.name,CFG.tops.has(i),()=>{CFG.tops.has(i)?CFG.tops.delete(i):CFG.tops.add(i);draw()})});
  el("b","Level",null,w).style.display="block";const c2=el("div",null,"chips",w);[0,1,2,3].forEach(v=>chip(c2,lvN[v],CFG.lv===v,()=>{CFG.lv=v;draw()}));
  el("b","How many problems",null,w).style.display="block";const c3=el("div",null,"chips",w);[10,20,30,50].forEach(v=>chip(c3,String(v),CFG.n===v,()=>{CFG.n=v;draw()}));
  el("b","Handout first",null,w).style.display="block";const c5=el("div",null,"chips",w);[["1","📖 Show a handout sample before each new topic"],["0","Off"]].forEach(([v,n])=>chip(c5,n,(ls.get("hofirst")||"1")===v,()=>{ls.set("hofirst",v);draw()}));el("b","Order",null,w).style.display="block";const c4=el("div",null,"chips",w);[["mix","🎲 Mixed up"],["up","📈 Easy → Hard"]].forEach(([v,n])=>chip(c4,n,CFG.ord===v,()=>{CFG.ord=v;draw()}));
  const go=btn("▶ Start studying",start,"p",w);if(!CFG.tops.size)go.disabled=true;
  const last=J("study_last_"+CFG.key,null);if(last)el("p","Last session: "+last.s+" / "+last.n+" correct ("+new Date(last.t).toLocaleDateString()+")","m",w)};
 async function start(){const msg=el("p","Preparing your mix…","c");try{let pool=[];for(const i of CFG.tops){const L=await topicQs(i);L.forEach(q=>{q._t=i;q._tn=T[i].name});pool.push(...L)}
  const seen=new Set();pool=pool.filter(q=>q._k&&!seen.has(q._k)&&seen.add(q._k));if(CFG.lv)pool=pool.filter(q=>q.lv===CFG.lv);
  if(!pool.length){msg.textContent="No problems match. Pick more topics or another level.";return}
  const by={};shuf(pool).forEach(q=>(by[q._t]=by[q._t]||[]).push(q));const ks=shuf(Object.keys(by)),Q=[];while(Q.length<CFG.n&&ks.some(k=>by[k].length))ks.forEach(k=>{if(by[k].length&&Q.length<CFG.n)Q.push(by[k].shift())});
  if(CFG.ord==="up")Q.sort((a,b)=>(a.lv||2)-(b.lv||2));window.__hoSeen=new Set();run(Q,0,[])}catch(e){msg.textContent="Could not load. Try again."}}
 draw()};
const SES="study_ses";
window.studyHasSes=()=>{try{const x=JSON.parse(localStorage.getItem(SES));return !!(x&&x.k&&x.k.length)}catch(e){return false}};
function saveSes(Q,i,A){try{localStorage.setItem(SES,JSON.stringify({k:Q.map(q=>[q._k,q._t,q._tn,q._sub||"",q._items||(()=>{try{return topics()[q._t].items}catch(e){return null}})(),q.lv||2]),i,A,o:OPT,hub:!!RB&&RB!==studyHome}))}catch(e){}}
window.studyRestore=async function(){let x;try{x=JSON.parse(localStorage.getItem(SES))}catch(e){return}if(!x||!x.k)return;page("Loading your session…",()=>greet());const msg=el("p","Loading…","c");
 try{const cache={};const Q=[];for(const [k,t,tn,sub,items,lv] of x.k){const p=k.split("."),b=p[0],c=+p[1],i=+p[2],ck=b+"."+c;cache[ck]=cache[ck]||get(b+"/c"+c+".json");const d=await cache[ck],q=d.qs[i];q._k=k;q._t=t;q._tn=tn;if(sub)q._sub=sub;if(items)q._items=items;q.lv=lv||2;Q.push(q)}
  studySetup(x.hub?(()=>hubHome()):(()=>greet()),x.o||{});run(Q,Math.min(x.i||0,Q.length-1),x.A||[])}catch(e){msg.textContent="Could not restore the session.";try{localStorage.removeItem(SES)}catch(_){}}};
window.studyRun=Q=>{try{localStorage.removeItem(SES)}catch(e){}run(Q,0,[])};
function run(Q,i,A){
 if(i>=Q.length)return done(Q,A);saveSes(Q,i,A);if(window.hoGate&&window.hoGate(Q[i],()=>run(Q,i,A)))return;const q=Q[i],T=topics();page("🧩 Problem "+(i+1)+" of "+Q.length,()=>{if(A.some(x=>x!=null)&&!confirm("Leave this study session?"))return;(RB||studyHome)()});m.classList.toggle("sp2",splitOn());
 {const pb=el("div",null,"pbar");el("i",null,null,pb).style.width=Math.round(i/Q.length*100)+"%"}
 if(splitOn()){const L=el("div",null,"pl2");pic(q.img,L);learnPanel(L,async()=>({tn:q._tn,items:q._items||T[q._t].items,sol:q.sol,cg:q.cg}))}else pic(q.img);
 const hd=el("div");el("span","📚 "+(q._sub?q._sub+" · ":"")+q._tn,"tag",hd);if(q.lv)el("span",LVN[q.lv][0]+" "+LVN[q.lv][1],"tag",hd);if(q.cg)el("span","🧑‍🏫 Coach G","tag",hd);
 const fb=btn("📌 Show formulas of this topic",()=>{if(fx.firstChild){fx.textContent="";fb.textContent="📌 Show formulas of this topic";return}fb.textContent="🙈 Hide formulas";(q._items||T[q._t].items).forEach(raw=>{const c=el("div",null,"card",fx),hm=/^([^:$]{2,48}):\s+(.+)$/.exec(raw);el("b",hm?hm[1]:"Formula",null,c);faceTo(c,hm?hm[2]:raw)})},"");const fx=el("div");m.insertBefore(fx,null);
 const row=el("div",null,"abcd");row.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px";let got=A[i]!=null;
 const B=["A","B","C","D"].map((x,j)=>btn(x,()=>{if(got)return;got=true;A[i]=j;B[q.ans].className="ok";if(j!==q.ans)B[j].className="no";res.textContent=j===q.ans?"✅ Correct!":"❌ The answer is "+"ABCD"[q.ans];res.style.color=j===q.ans?"#1a9c5b":"#d3453d"},"",row));
 const res=el("p","","m");res.style.fontWeight="700";
 if(OPT.t&&!got){const tm=el("p","⏱ "+OPT.t+" s","m");tm.style.fontWeight="800";let left=OPT.t;const iv=setInterval(()=>{if(!tm.isConnected||got){clearInterval(iv);if(got&&tm.isConnected)tm.textContent="";return}left--;tm.textContent="⏱ "+left+" s";if(left<=0){clearInterval(iv);got=true;A[i]=-1;B[q.ans].className="ok";res.textContent="⌛ Time is up. The answer is "+"ABCD"[q.ans];res.style.color="#d3453d"}},1000)}
 if(got){B[q.ans].className="ok";if(A[i]!==q.ans)B[A[i]].className="no"}
 const sbx=el("div"),sb=btn("🖼 Show solution",()=>{if(sbx.firstChild){sbx.textContent="";return}if(q.cg){el("b","🧑‍🏫 Coach G original solution",null,sbx).style.display="block";pic(q.cg,sbx);el("b","📘 Workbook solution",null,sbx).style.display="block"}if(q.sol)pic(q.sol,sbx)});m.insertBefore(sb,sbx);
 const padH=el("div"),pbn=btn("📝 Write my solution here (pen paper)",()=>{if(padH.firstChild){padH.textContent="";pbn.textContent="📝 Write my solution here (pen paper)";return}pbn.textContent="✖ Close paper";penPad(q._k,null,padH)},"p");m.insertBefore(pbn,padH);
 mySol(q._k,null,()=>run(Q,i,A));
 const nav=el("div",null,"two");btn("← Previous",()=>run(Q,i-1,A),"",nav).disabled=i===0;btn(i<Q.length-1?"Next →":"🏁 Finish",()=>run(Q,i+1,A),"p",nav);
 const pics=[q.img];if(q.sol)pics.push(q.sol);if(q.cg)pics.push(q.cg);tutor(pics,"First picture: the question."+(q.sol?" Second picture: the worked solution from the workbook.":"")+(q.cg?" Last picture: Coach G's original solution. Follow its method first.":"")+" Topic: "+q._tn+".")}
function done(Q,A){try{localStorage.removeItem(SES)}catch(e){}let s=0;Q.forEach((q,i)=>{if(A[i]===q.ans)s++});try{localStorage.setItem("study_last_"+PFX+MN,JSON.stringify({s,n:Q.length,t:Date.now()}))}catch(e){}
 page("🧩 Session done: "+s+" / "+Q.length,studyHome);m.classList.remove("sp2");const by={};Q.forEach((q,i)=>{const b=by[q._tn]=by[q._tn]||{r:0,n:0};b.n++;if(A[i]===q.ans)b.r++});
 el("p","By topic (weakest first):","m");Object.entries(by).sort((a,b)=>a[1].r/a[1].n-b[1].r/b[1].n).forEach(([n,b])=>{const d=el("div",null,"card");el("b",n+": "+b.r+" / "+b.n,null,d)});
 const miss=Q.filter((q,i)=>A[i]!==q.ans);if(miss.length)btn("🔁 Redo the "+miss.length+" I missed or skipped",()=>run(miss,0,[]),"p");btn("🧩 New mix",RB||studyHome,"p");if(!RB)btn("← Subject menu",m9,"")}
})();
