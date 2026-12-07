/* weekly.js: coach weekly exams. Build an exam from a coach's table (rows x Easy/Average/Difficult/Terms) using the app's own question bank. */
const wkR=(a,b)=>Array.from({length:b-a+1},(_,k)=>a+k);
const WK_ROWS={
 m:{ALG:["Algebra",[["m1",wkR(1,6)]]],TRIG:["Trigonometry",[["m1",[7,8]]]],GEOM:["Geometry",[["m1",[9,10]]]],AG:["Analytic geometry",[["m2","*"]]],GAG:["Geometry & analytic geometry",[["m1",[9,10]],["m2","*"]]],
  DC:["Differential calculus",[["m3","*"]]],IC:["Integral calculus",[["m4","*"],["m5","*"]]],DE:["Differential equations",[["m6","*"]]],ADV:["Advanced math",[["m7","*"],["m8","*"]]],EDA:["Engineering data analysis",[["m9","*"]]]},
 e:{ECO:["Economics",[["e1",wkR(0,9)]],[["e1",[10]]]],M1:["Mechanics 1 (statics)",[["e2",wkR(0,7)]],[["e2",[8]]]],M2:["Mechanics 2 (dynamics)",[["e3","*"]],[]],CHEM:["Chemistry",[["e6",wkR(0,3)]],[["e6",[4]]]],
  COMP:["Computer",[["e6",[5]]],[["e6",[6]]]],PEC:["PEC",[["e6",[7]]],[]],LAW:["EE laws",[],[]],P1:["Physics 1",[["e4",wkR(0,7)]],[["e4",[8]]]],P2:["Physics 2",[["e5",wkR(0,6)]],[["e5",[7]]]],
  SOM:["Strength of materials",[["e7",wkR(0,5)]],[["e7",[6]]]],MAT:["Engineering materials",[],[]],PM:["Project management",[],[]],FLU:["Fluid mechanics",[["e8","*"]],[]],TH:["Thermodynamics",[["e9",wkR(0,6)]],[["e9",[7]]]],COM:["Communications",[],[]]}};
const WK_TERMS_ALL=[["e1",[10]],["e2",[8]],["e4",[8]],["e5",[7]],["e7",[6]],["e9",[7]],["e6",[4,6]]];
const WK_BUILTIN=[
 {id:"m1",name:"MATH Weekly Exam #1",subj:"m",rows:[["ALG",3,5,2],["TRIG",3,5,2],["GEOM",4,5,1],["AG",10,10,10],["DC",10,20,10]]},
 {id:"m2",name:"MATH Weekly Exam #2",subj:"m",rows:[["ALG",1,2,2],["TRIG",1,2,2],["GEOM",1,2,0],["AG",2,4,1],["DC",5,10,5],["IC",10,15,5],["DE",10,15,5]]},
 {id:"m3",name:"MATH Weekly Exam #3",subj:"m",rows:[["ALG",2,3,0],["TRIG",2,3,0],["GAG",1,3,1],["DC",5,3,2],["IC",5,3,2],["DE",5,3,2],["ADV",5,15,5],["EDA",5,17,8]]},
 {id:"e3",name:"ESAS Weekly Exam #3",subj:"e",rows:[["ECO",5,7,2,1],["M1",1,2,1,1],["M2",1,2,2,2],["CHEM",2,2,1,2],["COMP",1,1,0,15],["PEC",1,1,1,7],["LAW",0,0,0,15],["P1",2,1,1,1],["P2",2,1,1,1],["SOM",4,5,3,3],["MAT",0,0,0,10],["PM",0,0,0,7],["FLU",3,4,4,4],["TH",3,4,4,4],["COM",0,0,0,2]]}];
const wkAll=()=>WK_BUILTIN.concat(FJ("wk_custom",[]));
const wkGet=id=>wkAll().find(x=>x.id===id);
const wkTot=bp=>bp.rows.reduce((a,r)=>a+r[1]+r[2]+r[3]+(r[4]||0),0);
const wkLast=id=>mbHist().filter(h=>h.kind==="wk"&&h.wid===id).pop();
let WK_LV={};const wkLv=async b=>{if(WK_LV[b])return WK_LV[b];const L={};try{const tx=await get("tx/"+b+".json");tx.forEach(t=>t.forEach(([c,q,l])=>L[c+"."+q]=l))}catch(e){}const N=await get(b+"/index.json");return WK_LV[b]={L,N:N.map(x=>x.n)}};
async function wkPool(src){const out=[];for(const[b,cs]of src){const{L,N}=await wkLv(b);(cs==="*"?N.map((_,k)=>k):cs).forEach(c=>{for(let i=0;i<(N[c]||0);i++)out.push({b,c,i,d:L[c+"."+i]||2})})}return out}
/* pick: exact level first, then the nearest level; report what had to change */
async function wkBuild(bp,scale){const used=new Set(),qs=[],notes=[];const take=(pool,n,d,g,isT)=>{let got=0;const order=isT?[0]:d===2?[2,1,3]:d===1?[1,2,3]:[3,2,1];
  for(const lv of order){if(got>=n)break;const P=mbShuffle(pool.filter(x=>!used.has(x.b+"."+x.c+"."+x.i)&&(isT||x.d===lv)));for(const x of P){if(got>=n)break;used.add(x.b+"."+x.c+"."+x.i);qs.push({b:x.b,c:x.c,i:x.i,d:isT?0:d,g,t:isT?1:0,f:isT||lv===d?0:1});got++}}return got};
 for(const r of bp.rows){const def=WK_ROWS[bp.subj][r[0]];if(!def)continue;const[name,P,T]=def;const pp=P.length?await wkPool(P):[];
  for(const d of[1,2,3]){const n=Math.round(r[d]*scale);if(!n)continue;const got=pp.length?take(pp,n,d,name):0;if(got<n)notes.push(name+": "+(n-got)+" "+["","easy","average","difficult"][d]+" not in the bank")}
  const nt=Math.round((r[4]||0)*scale);if(nt){const tp=T&&T.length?await wkPool(T):[];let got=tp.length?take(tp,nt,0,name,true):0;
   if(got<nt){const fill=await wkPool(WK_TERMS_ALL);const g2=take(fill,nt-got,0,name+" (filled with other ESAS terms)",true);notes.push(name+": "+(nt-got)+" terms not in the bank, "+(g2?"filled with other ESAS terms":"left out"));got+=g2}}}
 return{qs,notes}}
async function wkLoad(c,prog){const need=[...new Set(c.qs.map(q=>q.b+"|"+q.c))];let k=0;for(const key of need){const[b,ci]=key.split("|");const d=await mbChap(b,+ci);c.qs.forEach(q=>{if(q.b===b&&q.c==+ci){const x=d.qs[q.i];MB_IMG[b+"."+q.c+"."+q.i]=x&&x.img;if(q.a==null)q.a=x?x.ans:-1}});delete MB_CH[b+"."+ci];if(prog)prog(++k,need.length)}}
async function weeklyStart(id,scale,hrs,shuffle){const bp=wkGet(id);if(!bp){alert_("This weekly exam was removed.");return}scale=scale||1;page(bp.name,()=>weeklyOpen(id));const p=el("p","Picking questions from the bank…","m");
 try{const{qs,notes}=await wkBuild(bp,scale);if(!qs.length){p.textContent="No questions matched this table.";return}
  const c={kind:"wk",wid:id,name:bp.name+(scale<1?" (quick)":""),subj:bp.subj,qs:shuffle?mbShuffle(qs):qs,ans:Array(qs.length).fill(-1),flag:Array(qs.length).fill(0),at:0,sec:0,limit:Math.round((hrs||0)*3600),done:false,t0:Date.now(),notes};
  await wkLoad(c,(a,b)=>p.textContent="Loading questions… "+Math.round(a/b*100)+"%");c.qs=c.qs.filter(q=>q.a>=0&&MB_IMG[q.b+"."+q.c+"."+q.i]);c.ans=Array(c.qs.length).fill(-1);c.flag=Array(c.qs.length).fill(0);
  mbPark();mbSave(c);mbQ(0)}catch(e){p.textContent="Could not load. Try again."}}
function weeklyHome(subj){page("🗓 Weekly exams",greet);el("p","Built from your coaches' tables: the same subjects, the same count of easy, average and difficult items, picked fresh from the app's question bank every time.","m");
 const cur=mbCur();if(cur&&!cur.done&&cur.kind==="wk")btn("▶ Continue "+cur.name+" ("+mbDone(cur)+" / "+cur.qs.length+" · "+mbClockText(cur)+")",async()=>{try{await mbEnsure(cur);mbQ(cur.at||0)}catch(e){alert_("Could not load. Try again.")}},"p");
 [["m","📐 MATH"],["e","🧪 ESAS"]].forEach(([s,t])=>{const L=wkAll().filter(x=>x.subj===s);if(!L.length)return;el("div",t,"f-sec");const g=el("div",null,"f-grid");L.forEach(bp=>{const h=wkLast(bp.id),b=btn("",()=>weeklyOpen(bp.id),"w",g);el("b",bp.name,null,b);el("span",wkTot(bp)+" items"+(h?" · last "+h.pct+"% "+(h.pct>=70?"✅":"❌"):" · not taken yet"),null,b)})});
 el("div","Your own","f-sec");btn("➕ New weekly exam from a coach's table",()=>wkEdit());if(mbPausedN())btn("⏸ Paused exams ("+mbPausedN()+")",()=>mbPaused(()=>weeklyHome()))}
function weeklyOpen(id){const bp=wkGet(id);page(bp.name,()=>weeklyHome());const T=el("table",null,null);T.style.cssText="width:100%;border-collapse:collapse;font-size:14px;margin:6px 0 10px";const es=bp.subj==="e";
 const tr=(cells,b)=>{const r=el("tr",null,null,T);cells.forEach((x,k)=>{const td=el(b?"th":"td",String(x),null,r);td.style.cssText="padding:6px 4px;border-bottom:1px solid var(--line);text-align:"+(k?"center":"left")})};
 tr(["Topic","Easy","Avg","Diff"].concat(es?["Terms"]:[]).concat(["Total"]),1);const sum=[0,0,0,0];
 bp.rows.forEach(r=>{const t=r[1]+r[2]+r[3]+(r[4]||0);[1,2,3,4].forEach(k=>sum[k-1]+=r[k]||0);tr([(WK_ROWS[bp.subj][r[0]]||["?"])[0],r[1],r[2],r[3]].concat(es?[r[4]||0]:[]).concat([t]))});tr(["Total"].concat(sum.slice(0,es?4:3)).concat([wkTot(bp)]),1);
 const miss=bp.rows.filter(r=>{const d=WK_ROWS[bp.subj][r[0]];return d&&((r[1]+r[2]+r[3]&&!d[1].length)||(r[4]&&!(d[2]||[]).length))}).map(r=>WK_ROWS[bp.subj][r[0]][0]);
 if(miss.length)el("p","⚠ Not in the app's bank yet: "+miss.join(", ")+". Those slots are filled with other ESAS terms (marked in your results).","m");
 const n=wkTot(bp),pace=Math.max(.5,Math.round(n*2.4/30)/2);let sh=false;
 el("div","Start","f-sec");btn("▶ Full exam · "+n+" items · "+pace+" h timer",()=>weeklyStart(id,1,pace,sh),"p");btn("▶ Full exam · no timer",()=>weeklyStart(id,1,0,sh));
 btn("⚡ Quick version · about "+Math.round(n/4)+" items, same mix · "+Math.max(.25,pace/4)+" h",()=>weeklyStart(id,.25,Math.max(.25,pace/4),sh));
 const s=btn("",()=>{sh=!sh;s.textContent=(sh?"☑":"☐")+" Shuffle items (off = coach's order: topic by topic, easy to hard)"});s.onclick();s.onclick();
 const h=wkLast(id);if(h){el("div","Last result","f-sec");btn("📋 "+h.pct+"% · "+mbDate(h.t)+" · see results",()=>mbResult(h));btn("🔍 Review last exam (solutions, AI)",async()=>{const L=mbJ("mb_last_wk_"+id,null);if(!L){alert_("Nothing saved to review yet.");return}try{await wkLoad(L);mbReview(L,0,"all")}catch(e){alert_("Could not load. Try again.")}})}
 if(!WK_BUILTIN.some(x=>x.id===id)){btn("✏️ Edit this table",()=>wkEdit(id));btn("🗑 Delete",()=>{if(confirm("Delete "+bp.name+"?")){FS("wk_custom",FJ("wk_custom",[]).filter(x=>x.id!==id));weeklyHome()}})}}
function wkEdit(id){const old=id&&wkGet(id);let subj=old?old.subj:"m";const draw=()=>{page(old?"Edit table":"New weekly exam",()=>old?weeklyOpen(id):weeklyHome());el("p","Copy the counts from your coach's table. Leave 0 where a topic has none.","m");
 const sw=el("div",null,"two");btn("📐 MATH",()=>{subj="m";draw()},subj==="m"?"p":"",sw);btn("🧪 ESAS",()=>{subj="e";draw()},subj==="e"?"p":"",sw);
 const nm=el("input");nm.placeholder="Name, e.g. MATH Weekly Exam #4";nm.value=old?old.name:"";const es=subj==="e",ins={};
 const hd=el("div");hd.style.cssText="display:grid;grid-template-columns:1.6fr repeat("+(es?4:3)+",1fr);gap:4px;font-size:12px;color:var(--mut);margin-top:8px";["Topic","Easy","Avg","Diff"].concat(es?["Terms"]:[]).forEach(t=>el("span",t,null,hd));
 Object.entries(WK_ROWS[subj]).filter(([k])=>!(subj==="m"&&k==="GAG")).forEach(([k,[name]])=>{const r=el("div");r.style.cssText="display:grid;grid-template-columns:1.6fr repeat("+(es?4:3)+",1fr);gap:4px;align-items:center";el("span",name,null,r).style.fontSize="14px";
  const prev=old&&old.subj===subj&&old.rows.find(x=>x[0]===k);ins[k]=[1,2,3].concat(es?[4]:[]).map(j=>{const x=el("input",null,null,r);x.type="number";x.min=0;x.max=100;x.value=prev?prev[j]||0:0;x.style.padding="8px 4px";x.style.textAlign="center";return x})});
 const tot=el("p","","m");const upd=()=>tot.textContent="Total: "+Object.values(ins).flat().reduce((a,x)=>a+(+x.value||0),0)+" items";m.addEventListener("input",upd);upd();
 btn("💾 Save",()=>{const rows=Object.entries(ins).map(([k,a])=>[k,...a.map(x=>Math.max(0,Math.min(100,Math.round(+x.value||0))))]).filter(r=>r.slice(1).some(v=>v>0));if(!rows.length){alert_("Type at least one count.");return}
  const L=FJ("wk_custom",[]).filter(x=>x.id!==(old&&old.id)),nid=old?old.id:"c"+Date.now();L.push({id:nid,name:nm.value.trim()||(subj==="m"?"MATH":"ESAS")+" Weekly Exam",subj,rows});FS("wk_custom",L);weeklyOpen(nid)},"p")};draw()}
