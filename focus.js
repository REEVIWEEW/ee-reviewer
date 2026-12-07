/* focus.js (v54): goal home, try-first answers with feedback, mastery, voice answers, update packs */
const FJ=(k,d)=>{try{const v=JSON.parse(ls.get(k));return v==null?d:v}catch(e){return d}},FS=(k,v)=>ls.set(k,JSON.stringify(v));
const fDay=(d)=>(d||new Date()).toLocaleDateString("en-CA");
function fToast(t){let n=document.getElementById("ftoast");if(!n){n=el("div","","f-toast",document.body);n.id="ftoast"}n.textContent=t;n.hidden=false;clearTimeout(n._t);n._t=setTimeout(()=>n.hidden=true,2200)}

/* ---------- mastery: every answer counts ---------- */
function markQ(k,ok){if(!k)return;const ck=k.split(".").slice(0,2).join("."),M=FJ("mast",{});const v=M[ck]||[0,0,0];v[0]+=ok?1:0;v[1]++;v[2]=Date.now();M[ck]=v;FS("mast",M);
 const D=FJ("dq",{}),t=fDay();D[t]=(D[t]||0)+1;const ks=Object.keys(D).sort();if(ks.length>60)delete D[ks[0]];FS("dq",D);
 let R=FJ("rv",[]);R=R.filter(x=>x!==k);if(!ok)R.unshift(k);FS("rv",R.slice(0,300))}
function chapStats(){const S={};const add=(ck,a,n)=>{const v=S[ck]||(S[ck]=[0,0]);v[0]+=a;v[1]+=n};
 Object.entries(FJ("mast",{})).forEach(([k,v])=>add(k,v[0],v[1]));
 FJ("mb_hist",[]).forEach(h=>Object.entries(h.chaps||{}).forEach(([k,v])=>add(k,v[0],v[1])));return S}
function readiness(){const S=chapStats(),R={m:[0,0],e:[0,0]},book={};
 Object.entries(S).forEach(([k,v])=>{const b=k.split(".")[0];const x=book[b]||(book[b]=[0,0]);x[0]+=v[0];x[1]+=v[1]});
 const sub=p=>{let sum=0;for(let n=1;n<=9;n++){const x=book[p+n];if(x&&x[1])sum+=(x[0]/x[1])*Math.min(1,x[1]/25)}return Math.round(sum/9*100)};
 const answered=p=>Object.entries(book).filter(([b])=>b[0]===p).reduce((a,[,x])=>a+x[1],0);
 return{m:sub("m"),e:sub("e"),all:Math.round((sub("m")*25+sub("e")*30)/55),nm:answered("m"),ne:answered("e"),book}}
function streak(){const D=FJ("dq",{});let n=0,d=new Date();if(!D[fDay(d)])d.setDate(d.getDate()-1);while(D[fDay(d)]){n++;d.setDate(d.getDate()-1)}return n}
async function bookNames(b){try{return await get(b+"/index.json")}catch(e){return null}}
async function todayFocus(){const S=chapStats(),W=Object.entries(S).filter(([k,v])=>v[1]>=4).map(([k,v])=>({k,a:v[0]/v[1],n:v[1]})).sort((x,y)=>x.a-y.a);
 if(W.length&&W[0].a<.75){const[b,c]=W[0].k.split(".");const N=await bookNames(b);if(N&&N[+c])return{b,c:+c,name:N[+c].name,why:Math.round(W[0].a*100)+"% correct so far. Lift it to 70%.",pct:Math.round(W[0].a*100)}}
 const order=["m1","e1","m2","e4","m3","e2","m4","e3","m5","e5","m6","e6","m7","e7","m8","e8","m9","e9"];
 for(const b of order){const N=await bookNames(b);if(!N)continue;for(let c=/^Test Yourself/.test(N[0].name)?1:0;c<N.length;c++){const v=S[b+"."+c];if(!v||v[1]<10)return{b,c,name:N[c].name,why:v?"Keep going: "+v[1]+" answered here so far.":"New topic. Start with 10 questions.",pct:null}}}
 return{b:"m1",c:0,name:"Mixed review",why:"Keep everything fresh.",pct:null}}
async function openFocus(b,c){PFX=b[0];LAB=PFX==="m"?"MATH":"ESAS";MN=+b.slice(1);M9=await get(b+"/index.json");return chap(c)}
async function focusDrill(f,back){const t=fToast("Loading…");try{const d=await openFocus(f.b,f.c),R=new Set(FJ("rv",[])),seen=FJ("mast",{});
 const L=d.qs.filter(q=>q&&q.img&&q.ans>=0);const miss=L.filter(q=>R.has(q._k)),rest=L.filter(q=>!R.has(q._k)).sort(()=>Math.random()-.5);
 m9quiz(miss.slice(0,4).concat(rest).slice(0,10),0,0,back||greet,f.name)}catch(e){alert_("Could not load. Try again.")}}
async function fixMistakes(back){const R=FJ("rv",[]).slice(0,10);if(!R.length){fToast("No mistakes to fix. Nice!");return}fToast("Loading your mistakes…");
 try{const L=[];for(const k of R){const[b,c,i]=k.split(".");await openFocus(b,+c);const q=M9[+c].full.qs[+i];if(q&&q.img)L.push(q)}m9quiz(L,0,0,back||greet,"Fix my mistakes")}catch(e){alert_("Could not load. Try again.")}}

/* ---------- home: four big doors ---------- */
function greet(){page("");m.querySelector("h2").remove();BACK=null;const d=new Date(),h=d.getHours();
 const top=el("div",null,"f-top");const lg=el("span",null,null,top);lg.innerHTML=LOGO("sm");{const nm=el("b",null,"brand",top);el("span","REEVIEW",null,nm);el("small","Ohm My Gad ⚡",null,nm)}btn(document.documentElement.dataset.theme==="dark"?"☀️":"🌙",()=>{applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");greet()},"f-ic",top);btn("🎨",palPage,"f-ic",top);btn("⚙️",intro,"f-ic",top);
 el("p",(h<5?"Up late":h<12?"Good morning":h<18?"Good afternoon":"Good evening")+", future engineer 👋","f-hi");{const QT=["GRABEE ⚡ What are we reviewing today?","GRABEE ⚡ Isang problem pa, kaya mo 'yan!","Ohm my gad, ang sipag! GRABEE ⚡","Laban lang, future engineer! GRABEE ⚡","Konting kape, konting formula. GRABEE ☕⚡","Board exam? Kayang-kaya! GRABEE ⚡","One topic a day, one step closer. GRABEE ⚡","Mali today, tama sa board. GRABEE ⚡","Power through it! GRABEE ⚡","Small wins add up. GRABEE ⚡"];el("p",QT[Math.floor(Math.random()*QT.length)],"f-date f-quote")}
 {const c=window.mbCur&&mbCur();if(c&&!c.done){const b=btn("",async()=>{try{await mbEnsure(c);mbQ(c.at||0)}catch(e){alert_("Could not load. Try again.")}},"h-pill");b.textContent="▶ Resume "+(c.kind==="wk"?c.name:c.kind==="mock"?mbSubj(c.subj)+" mock board":c.kind==="pre"?"pretest":"post-test");el("span",mbDone(c)+" / "+c.qs.length,null,b)}}
 {const x=qsList().find(v=>!v.done);if(x){const b=btn("",()=>qsOpen(x.id),"h-pill");b.textContent="▶ Continue: "+x.title;el("span",x.n+" / "+x.total,null,b)}}
 const R=readiness(),D=el("div",null,"h-doors");
 const door=(cls,ic,chip,t,sub,f)=>{const b=btn("",f,"h-door "+cls,D);el("span",chip,"h-chip",b);el("span",ic,"h-ic",b);el("b",t,null,b);el("span",sub,null,b);return b};
 door("d-math","📐","MATH 1–9","Mathematics","Algebra to data analysis · "+R.m+"% ready",math);
 door("d-esas","🧪","ESAS 1–9","ESAS","Economics, mechanics, physics, fluids, thermo · "+R.e+"% ready",esas);
 door("d-ee soon","⚡","Coming soon","Electrical Engineering","Circuits, machines, power systems",()=>comingSoon("ee"));
 const rv=FJ("rv",[]).length;door("d-feat","✨","Tools & exams","Features","Weekly exams, today's focus, mock boards, study hub"+(rv?" · "+rv+" to fix":""),featuresHome)}
/* ---------- home: one goal, one focus ---------- */
function featuresHome(){page("✨ Features",greet);const d=new Date(),h=d.getHours();
 const two=el("div",null,"f-two");
 /* goal card */
 const R=readiness(),G=el("div",null,"f-card",two),ex=ls.get("exdate");
 const gr=el("div",null,"f-row",G);el("span","Board exam goal","f-k",gr);btn(ex?"Edit date":"Set date",()=>setExam(),"f-ic",gr);
 if(ex){const left=Math.ceil((new Date(ex+"T08:00")-d)/864e5);el("div",left>0?left+" days to go":left===0?"Exam day. You've got this.":"Exam date passed","f-t",G)}else el("div","Pass with 70% or higher","f-t",G);
 const rr=el("div",null,"f-row",G);el("span","Readiness","m",rr);el("span",R.all+"%","f-big",rr);
 const mt=el("div",null,"f-meter",G);el("i",null,null,mt).style.width=Math.min(100,R.all)+"%";el("u",null,null,mt).style.left="70%";
 el("p",R.all>=70?"On track. Keep the streak.":R.nm+R.ne<30?"Readiness grows as you answer more topics correctly.":"Gold line = 70% passing mark.","m",G);
 const sb=el("div",null,"f-sub",G);[["MATH",R.m,R.nm],["ESAS",R.e,R.ne]].forEach(([n,v,c])=>{const x=el("div",null,null,sb);el("b",v+"%",null,x);el("span",n+" · "+c+" answered",null,x)});
 /* focus card */
 const F=el("div",null,"f-card f-main",two);el("span","Today's focus","f-k",F);const ft=el("div","Finding your weakest topic…","f-t",F),fw=el("p","","m",F);
 const goal=+(ls.get("dgoal")||20),done=(FJ("dq",{})[fDay()]||0),st=streak();
 const gm=el("div",null,"f-meter",F);el("i",null,null,gm).style.width=Math.min(100,done/goal*100)+"%";
 const chips=el("div",null,"f-row",F);el("span",done+" / "+goal+" questions today","f-chip",chips);if(st)el("span","🔥 "+st+" day"+(st>1?"s":""),"f-chip",chips);
 const lf=btn("📖 Learn it first: handout lesson",()=>{},"",F);lf.disabled=true;const go=btn("▶ Start 10-question drill",()=>{},"",F);go.disabled=true;
 todayFocus().then(f=>{if(!ft.isConnected)return;ft.textContent=(f.b[0]==="m"?"MATH ":"ESAS ")+f.b.slice(1)+" · "+f.name;fw.textContent=f.why;go.disabled=false;go.onclick=()=>focusDrill(f);lf.disabled=false;lf.onclick=()=>hoLesson(f.b,f.c,featuresHome)}).catch(()=>{ft.textContent="Pick a subject below"});
 /* resume */
 const RS=[];{const c=window.mbCur&&mbCur();if(c&&!c.done)RS.push(["▶ Resume "+(c.kind==="mock"?mbSubj(c.subj)+" mock board":c.kind==="pre"?"pretest":"post-test"),mbDone(c)+" / "+c.qs.length+" answered · "+mbClockText(c),async()=>{try{await mbEnsure(c);mbQ(c.at||0)}catch(e){alert_("Could not load. Try again.")}}]);
 if(window.mbPausedN&&mbPausedN())RS.push(["⏸ Paused exams ("+mbPausedN()+")","Resume any exam you started",()=>mbPaused()]);if(window.studyHasSes&&studyHasSes())RS.push(["▶ Resume study session","Pick up where you stopped",()=>studyRestore()])}
 const rv=FJ("rv",[]).length;if(rv)RS.push(["🔁 Fix my mistakes ("+rv+")","Redo questions you missed until they stick",()=>fixMistakes()]);
 if(RS.length){el("div","Continue","f-sec");const g=el("div",null,"f-grid");RS.forEach(([t,s,f])=>{const b=btn("",f,"w",g);el("b",t,null,b);el("span",s,null,b)})}
 {const n=FJ("gq",[]).length;const b=btn("",guessHome,"w",el("div",null,"f-grid"));el("b","🧠 Learn again · my confidence",null,b);const cs=confStats();el("span",(cs[0]+cs[1]+cs[2]?"✅ "+cs[0]+" · 🤔 "+cs[1]+" · 📚 "+cs[2]+(n?" · "+n+" to learn again":""):n?n+" questions to learn again":"Your ✅ know it / 🤔 not sure / 📚 still learning stats"),null,b)}{const n=qsList().filter(v=>!v.done).length;const b=btn("",recentHome,"w",el("div",null,"f-grid"));el("b","🕘 Recent and saved sessions",null,b);el("span",n?n+" in progress: tap to continue or start over":"Continue, redo or reset anything you opened",null,b)}el("div","Exams","f-sec");const g0=el("div",null,"f-grid");[["🗓 Weekly exams","Coach tables: MATH #1–#3, ESAS #3",()=>weeklyHome()],["🎯 Mock board","100 items, timed",()=>{page("🎯 Mock board",featuresHome);btn("📐 MATH mock board",()=>mockMenu("m"),"p");btn("🧪 ESAS mock board",()=>mockMenu("e"),"p")}]].forEach(([t,s,f])=>{const b=btn("",f,"",g0);el("b",t,null,b);el("span",s,null,b)});el("div","Study","f-sec");const g1=el("div",null,"f-grid");
 [["📒 My notes","Your own tutorials, photos and whole PDFs, filed by chapter",()=>window.notesHome&&notesHome({back:featuresHome})],["🧮 Calculator techniques","Canon F-789SGA steps by topic",()=>window.calcHome&&calcHome()],["⏱ Study timer","Countdown, stopwatch, daily goal",()=>window.studyTimer&&studyTimer()],["🎓 Study hub","Recall, Feynman, games",()=>hubHome()],["🗂 Flashcards","Photo cards + AI",()=>window.cardsHome&&cardsHome()],["📴 Formulas","Offline library",()=>formulaLibHome()],["🎯 Exam goal","Date and daily target",setExam]].forEach(([t,s,f])=>{const b=btn("",f,"",g1);el("b",t,null,b);el("span",s,null,b)});
 el("div","Tools","f-sec");const g2=el("div",null,"f-grid");
 [["📈 Progress","Scores and weak spots",()=>mbDash("all")],["📝 Paper","Write with your pen",()=>penPad(null,()=>featuresHome())],["✍️ My solutions","Photo and paper bank",()=>solBank()],["⚙️ Settings","Theme, voice, admin",intro]].forEach(([t,s,f])=>{const b=btn("",f,"",g2);el("b",t,null,b);el("span",s,null,b)})}
function setExam(){page("Board exam goal",greet);el("p","Set your exam date and a daily target. The home screen counts down and tracks it.","m");
 const d=el("input");d.type="date";d.value=ls.get("exdate")||"";el("p","Questions per day","m");const g=el("input");g.type="number";g.min=5;g.max=200;g.value=ls.get("dgoal")||20;
 btn("Save",()=>{if(d.value)ls.set("exdate",d.value);else ls.del("exdate");ls.set("dgoal",String(Math.max(5,Math.min(200,+g.value||20))));greet()},"p")}
function intro(){page("⚙️ Settings and more",greet);m.className="menu";btn("📐 Mathematics",math);btn("🧪 ESAS",esas);btn("🎓 Study hub",()=>hubHome());btn("🗂 My flashcards",()=>window.cardsHome&&cardsHome());btn("📈 My progress",()=>mbDash("all"));btn("📝 Virtual paper",()=>penPad(null,()=>intro()));btn("✍️ My solution bank",()=>solBank());btn("📴 Offline formula library",()=>formulaLibHome());btn("🎯 Board exam goal and daily target",setExam);btn("🗓 Weekly exams (coach tables)",()=>weeklyHome());
 btn("🎨 Style and colors",palPage);const v=btn("",()=>{ls.set("coachv",ls.get("coachv")==="1"?"0":"1");intro()});v.textContent=(ls.get("coachv")==="1"?"🔊":"🔈")+" Coach voice after each answer: "+(ls.get("coachv")==="1"?"on":"off");
 btn("📦 Install an update (2-digit code)",updGate);btn("📋 What's in this version",featList);btn("⚡ Electrical engineering (coming soon)",()=>comingSoon("ee"));btn("🔒 Admin",admin);
 if(!idb)el("p","This browser can't save your work. It will be lost when you close the page.","m");
 if(FREE)el("p","🎁 Free edition: full access, no password needed.","m");else{const l=lockLeft();el("p","Unlocked until "+new Date(Date.now()+l).toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})+".","m");btn("🔒 Lock the app now",()=>{if(confirm("Lock the app now? You will need the admin password to open it."))doLock()})}
 el("p","Version "+APPV+(FREE?" Free":"")+(updV()?" · update "+updV():""),"m")}

/* ---------- voice: coach feedback and spoken answers ---------- */
function coach(t){if(ls.get("coachv")!=="1")return;try{hush();const v=voiceName();if((v==="offline")&&built()&&getLang()==="en")builtSay(t,sayId);else phoneSay(t)}catch(e){}}
function voiceIn(onText){if(!(window.Native&&Native.startLive)){fToast("Voice answers work in the Android app.");return}const prev=window.onLive;window.__vq=1;fToast("🎤 Listening… say A, B, C or D");
 window.onLive=(type,t)=>{if(type==="result"||type==="error"){window.onLive=prev;window.__vq=0;try{Native.stopLive()}catch(e){}if(type==="result")onText(String(t||""));else fToast("I didn't catch that. Tap 🎤 and try again.")}};
 try{Native.startLive(getLang()==="ceb"?"fil-PH":"en-PH")}catch(e){window.onLive=prev;window.__vq=0}}
function parseSpoken(t){t=" "+t.toLowerCase().replace(/[^a-z0-9 ]/g," ")+" ";if(/ (hint|clue|help) /.test(t))return"hint";if(/ (next|skip|continue) /.test(t))return"next";if(/ (answer|reveal|show) /.test(t))return"show";
 const map=[[/ (a|ay|eh|letter a|option a|choice a|one) /,0],[/ (b|bee|be|letter b|option b|choice b|two) /,1],[/ (c|see|sea|si|letter c|option c|choice c|three) /,2],[/ (d|dee|letter d|option d|choice d|four) /,3]];
 let best=null,pos=-1;map.forEach(([re,v])=>{const g=new RegExp(re.source,"g");let x;while((x=g.exec(t))){if(x.index>pos){pos=x.index;best=v}}});return best}

/* ---------- offline hint: which topic and formula ---------- */
async function hintFor(q,par){const box=el("div",null,"f-hint",par);el("b","💡 Hint",null,box).style.display="block";
 try{const fc=window.fcFor&&await fcFor(q);if(fc){fcCard(fc,box,"hint");return}}catch(e){}
 try{const[b,c,i]=(q._k||"").split(".");if(b===PFX+MN){const tx=await topicTx();if(tx){const ti=tx.findIndex(e=>e.some(x=>x[0]==+c&&x[1]==+i));const T=topics()[ti];if(T){el("p","This is a "+T.name+" problem. Start from:","m",box);{const it=T.items.find(x=>/\$/.test(x))||T.items[0];const h=/^([^:$]{2,48}):\s+/.exec(it);if(h)el("b",h[1],null,box);faceTo(box,it.replace(/^[^:$]{2,48}:\s+/,"").split(/\.\s+(?=[A-Z])/)[0])};return}}}}catch(e){}
 el("p","Write the given and the required first. Then pick the formula that links them, and estimate the size of the answer before you compute. Rule out choices with the wrong sign or unit.","m",box)}

/* ---------- try-first answer box with feedback ---------- */
function ansBox(q,st,o){o=o||{};st.tries=st.tries||[];const P=o.par||m,W=el("div",null,"f-ans",P),n=q.ans==4?5:4,L="ABCDE";
 const row=el("div",null,"abcd f-abcd",W),tools=el("div",null,"f-bar",W),fb=el("div",null,null,W);
 const B=[...Array(n)].map((_,j)=>{const b=btn("",()=>pick(j),"",row);b.setAttribute("aria-label","Choice "+L[j]);el("span",L[j],"f-l",b);return b});
 const vb=btn("🎤 Say it",()=>voiceIn(t=>{const r=parseSpoken(t);if(typeof r==="number")pick(r);else if(r==="hint"&&!st.done)showHint();else if(r==="show")reveal();else if(r==="next"&&o.next)o.next();else fToast("Heard \""+t+"\". Say A, B, C or D.")}),"",tools);
 const cv=btn(ls.get("coachv")==="1"?"🔊 Coach on":"🔈 Coach off",()=>{ls.set("coachv",ls.get("coachv")==="1"?"0":"1");cv.textContent=ls.get("coachv")==="1"?"🔊 Coach on":"🔈 Coach off";cv.classList.toggle("on")},ls.get("coachv")==="1"?"on":"",tools);
 const paint=()=>B.forEach((b,j)=>{b.className=st.done&&j==q.ans?"ok":st.tries.includes(j)&&j!=q.ans?"no":"";b.disabled=!!st.done&&j!=q.ans&&!st.tries.includes(j)});
 let hinted=false;const showHint=()=>{if(hinted)return;hinted=true;st.hint=1;hintFor(q,hb)};let hb;
 function pick(j){if(st.done||st.tries.includes(j))return;st.tries.push(j);const ok=j==q.ans;if(st.tries.length===1){st.ok=ok;markQ(q._k,ok)}
  if(ok){st.done=true;coach(st.tries.length===1?"Correct!":"Yes, that's it.")}else if(st.tries.length>=2){st.done=true;coach("The answer is "+L[q.ans]+".")}else coach("Not quite. Try once more.");
  paint();render();o.onChange&&o.onChange(st)}
 function reveal(){if(st.done)return;st.done=true;st.gave=1;if(!st.tries.length){st.ok=false;markQ(q._k,false)}paint();render();o.onChange&&o.onChange(st)}
 function render(){fb.textContent="";if(!st.tries.length&&!st.done){const r=el("div",null,"f-bar",fb);btn("💡 Hint",()=>{showHint()},"",r);btn("Show answer",reveal,"",r);hb=el("div",null,null,fb);if(st.hint)showHint();return}
  const c=el("div",null,"f-fb",fb);
  if(!st.done){c.classList.add("bad");el("h3","Not quite. "+L[st.tries[0]]+" isn't it.",null,c);el("p","One more try. A hint can help.","m",c);const r=el("div",null,"two",c);btn("💡 Hint",showHint,"",r);btn("Show answer",reveal,"",r);hb=el("div",null,null,c);hinted=false;if(st.hint)showHint();return}
  const first=st.ok&&st.tries.length===1;c.classList.add(first?"good":"bad");
  el("h3",first?"✓ Correct, "+L[q.ans]+"!":st.tries.includes(+q.ans)?"✓ Got it on the second try: "+L[q.ans]:"Answer: "+L[q.ans],null,c);
  if(!st.conf){const cf=el("div",null,"f-conf",c);el("b",first?"How well do you know this?":"How well do you know this now?",null,cf);const r=el("div",null,"f-conf-r",cf);
   [[1,"✅","I know it","k"],[2,"🤔","Not sure","u"],[3,"📚","Still learning","l"]].forEach(([v,e,t,cl])=>{const b=btn("",()=>{st.conf=v;confMark(q,v,first);render();o.onChange&&o.onChange(st)},"f-cf "+cl,r);el("i",e,null,b);el("span",t,null,b)});
   if(!first)el("p",q._ho?"Read the worked solution, then try the similar workbook problems below.":"Saved to Fix my mistakes. Read the solution once, then try it again later.","m",c)}
  else{const tag=el("div",null,"f-conf-done "+["","k","u","l"][st.conf],c);tag.textContent=["","✅ You know this one. Counted in your stats.","🤔 Not sure: saved to Learn again so we come back to it.","📚 Still learning: saved to Learn again. Here's the idea behind it."][st.conf]||"";
   if(st.conf>1&&q._k)conceptCard(q,c);if(st.conf>1){const lb=btn("🧠 Open Learn again",()=>guessHome(),"",c);lb.style.marginTop="6px"}}
  solView(q,c,!first)}
 paint();render();
 if(o.keys!==false)document.onkeydown=e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase(),j="abcd".indexOf(k)>=0?"abcd".indexOf(k):"1234".indexOf(k);if(j>=0&&j<n){pick(j);e.preventDefault()}else if(k==="h"&&!st.done)showHint();else if((k==="enter"||k==="n")&&o.next&&st.done)o.next()};
 return W}

/* ---------- solution: short first, more on tap ---------- */
function solView(q,par,open){const first=q.cg||q.sol,more=q.cg&&q.sol?q.sol:null;const box=el("div",null,"f-sol",par);box.hidden=!open;
 const sb=btn(open?"Hide solution":"📘 See the solution",()=>{if(box.firstChild){box.textContent="";box.hidden=true;sb.textContent="📘 See the solution";return}sb.textContent="Hide solution";box.hidden=false;draw()},"",par);par.insertBefore(sb,box);
 const draw=()=>{box.textContent="";if(window.fcFor){const fh=el("div",null,null,box);fcFor(q).then(fc=>{if(fc&&fh.isConnected)fcCard(fc,fh,"full")})}if(first){el("span",q.cg?"Coach G solution":"Worked solution","f-k",box);pic(first,box)}if(more){const mb=el("div");const b=btn("Another method (workbook)",()=>{if(mb.firstChild)mb.textContent="";else pic(more,mb)},"",box);box.appendChild(mb)}
  const r=el("div",null,"two",box);btn("⚡ Quick steps",()=>aiQuick(q,out),"",r);btn("🔍 Double-check",()=>aiCheck(q,out),"",r);const out=el("div",null,null,box);
  btn("🚩 Report a wrong answer key",()=>flagQ(q),"",box).style.cssText="font-size:13px;color:var(--mut);border:0;background:none;padding:6px 2px";
  el("p","Did that make sense? If not, ask the tutor below for one step at a time.","m",box)};
 if(open)draw()}
const aiReady=()=>store.get()&&navigator.onLine!==false;
async function aiQuick(q,out){out.textContent="";if(!aiReady()){el("p",navigator.onLine===false?"No internet. The worked solution above is the full answer.":"AI is not activated on this phone.","m",out);return}const o=el("div","Summarizing…","c",out);
 try{const pics=[q.img];if(q.cg)pics.push(q.cg);else if(q.sol)pics.push(q.sol);const fcx=window.fcPrompt?await fcPrompt(q):"";const a=await gemini([{role:"user",parts:[...pics.map(part),{text:"First picture: the board question. Second picture: its worked solution; the correct choice is "+"ABCDE"[q.ans]+"."+fcx+" Start with one line naming the concept and the exact formula for THIS problem\'s condition. Then summarize the solution in at most 3 steps, each step one short line plus at most one equation. Then '## Answer' with the value and letter, and one bullet '- Remember: ...' with the key idea to reuse on similar problems. No extra theory."}]}],{team0:true});if(!o.isConnected)return;const r=split(a);slides(o,r.board,null,null,getLang()==="ceb"?"":r.talk);btn("🔊 Read aloud",()=>say(noQ(r.talk)),"",o)}catch(e){o.textContent=e.message}}
async function aiCheck(q,out){out.textContent="";if(!aiReady()){el("p","Double-check needs internet and an AI key.","m",out);return}const o=el("div","Solving it independently…","c",out);
 try{const fcx=window.fcPrompt?await fcPrompt(q):"";const a=await gemini([{role:"user",parts:[part(q.img),{text:"Solve this board exam question yourself, carefully, without guessing."+fcx+" Check your result a second way. Reply in exactly this layout and nothing else.\nSAY: one sentence.\n===\n## Check\n- FINAL: <letter>\n- one line: the key step and value"}]}],{nocheck:true});if(!o.isConnected)return;
  const L=/FINAL:\s*\(?([A-E])\b/i.exec(a),g=L?L[1].toUpperCase():null,k="ABCDE"[q.ans];o.textContent="";
  if(!g){el("p","The AI could not settle on one answer. Trust the worked solution, or ask the tutor.","m",o);return}
  const line=(/FINAL:[^\n]*\n\s*-\s*([^\n]+)/i.exec(a)||[])[1]||"";
  if(g===k){el("b","✅ Confirmed: an independent AI solve also got "+k+".",null,o);if(line)el("p",line,"m",o)}
  else{el("b","⚠️ The AI got "+g+", the key says "+k+".",null,o);if(line)el("p",line,"m",o);el("p","AI can be wrong too. Compare with the worked solution. If the key looks wrong, tap Report.","m",o)}}catch(e){o.textContent=e.message}}
function flagQ(q){const F=FJ("flags",{});const note=prompt("What looks wrong? (optional)","");if(note===null)return;F[q._k||"?"]={t:Date.now(),n:note.slice(0,200),a:"ABCDE"[q.ans]};FS("flags",F);fToast("Reported. The admin sees it in Admin → Reported answers.")}

/* ---------- quiz with feedback and a clear finish ---------- */
function m9quiz(L,i,s,back,title){const _rd=window.__redo;window.__redo=0;const sid=L.length&&L.every(q=>q&&q._k)?qid(L,title):null;
 if(i===0&&!_rd&&sid&&!window.__qsSkip){const sv=QS()[sid];if(sv&&!sv.done&&sv.n>0){qsAsk(L,back,title,sv);return}}window.__qsSkip=0;
 if(i===0&&!_rd)window.__qp={};window.__qp=window.__qp||{};window.__qsCur={sid,L,back,title,i};
 if(i>=L.length){quizEnd(L,back,title);return}const q=L[i];page((title?title+" · ":"")+(i+1)+" / "+L.length,back);m.classList.toggle("sp2",splitOn());
 {const pb=el("div",null,"pbar");el("i",null,null,pb).style.width=Math.round(i/L.length*100)+"%"}pic(q.img);
 window.__pgBack=()=>{window.__redo=1;m9quiz(L,i,s,back,title)};window.__padNav={L,i,open:j=>{if(j>=L.length){window.__padNav=null;window.__redo=1;m9quiz(L,L.length,0,back,title);return}qsPersist(L,j,title);window.__padNav={...window.__padNav,i:j};penPad(L[j]._k,()=>{window.__redo=1;m9quiz(L,j,0,back,title)})},st:j=>{const k=L[j]._k+"#"+j;window.__qp=window.__qp||{};return window.__qp[k]||(window.__qp[k]={tries:[]})},save:j=>qsPersist(L,j,title)};const key=(q._k||"")+"#"+i,st=window.__qp[key]||(window.__qp[key]={tries:[]});const go=()=>m9quiz(L,i+1,0,back,title);
 ansBox(q,st,{next:go,onChange:()=>{next.textContent=st.done?"Next →":"Skip →";qsPersist(L,i,title)}});qsPersist(L,i,title);
 const nr=el("div",null,"two");nr.style.gridTemplateColumns=i?"1fr 2fr":"1fr";if(i)btn("← Previous",()=>{qsPersist(L,i-1,title);window.__redo=1;m9quiz(L,i-1,0,back,title)},"",nr);const next=btn(st.done?"Next →":"Skip →",go,"p",nr);if(sid){const pz=btn("⏸ Save and exit",()=>{qsPersist(L,i,title);fToast("Saved. Continue anytime from Home.");greet()},"");pz.style.cssText="font-size:14px;color:var(--mut)"}mySolMini(q._k,()=>{window.__redo=1;m9quiz(L,i,s,back,title)},window.__paperOpen);
 tutor(q.cg?[q.img,q.sol,q.cg]:[q.img,q.sol],topicLine(q)+"First picture: the question. Second picture: the worked solution from the workbook."+(q.cg?" Third picture: Coach G's original solution. Follow its method and numbers first. If it differs from the workbook solution, say so.":"")+" The correct choice is "+"ABCDE"[q.ans]+".")}
function quizEnd(L,back,title){const P=window.__qp||{};let ok=0;const miss=[];L.forEach((q,i)=>{const st=P[(q._k||"")+"#"+i];if(st&&st.ok&&st.tries.length===1)ok++;else miss.push(q)});
 const pct=Math.round(ok/Math.max(1,L.length)*100);{const id=L.every(q=>q&&q._k)?qid(L,title):null;if(id){const S=QS();const x=S[id]||{id,tt:title||"",title:qsTitle(L,title),keys:L.map(q=>q._k),total:L.length};x.done=true;x.score=pct;x.n=L.length;x.i=L.length;x.t=Date.now();x.st=qsPack(L);S[id]=x;FS("qsess",S)}}page(title||"Results",back);const r=el("div",null,"f-ring");r.style.setProperty("--v",pct);el("b",pct+"%",null,r);
 el("p",ok+" of "+L.length+" right on the first try.","c").style.textAlign="center";
 el("p",pct>=70?"🎯 Board level. Move to the next topic or try a harder set.":pct>=50?"Close to passing. Fix the misses below, then try again.":"Build the base first: read the formula cards for this topic, then redo the misses.","m");
 if(miss.length)btn("🔁 Redo the "+miss.length+" I missed",()=>m9quiz(miss.sort(()=>Math.random()-.5),0,0,back,"Redo"),"p");btn("🏠 Home",greet);if(back)btn("← Back to the topic",back)}

/* ---------- update packs: small updates without reinstalling ---------- */
const updV=()=>{try{return window.Native&&Native.updVer?+Native.updVer():0}catch(e){return 0}};
function updPanel(only){const c=el("div",null,"card");el("b","📦 Updates",null,c);el("p","Installed: version "+APPV+(updV()?" + update pack "+updV():"")+". Update packs (.eeu files) are small and change only what was fixed, so you don't reinstall the whole app.","m",c);
 const inp=el("input",null,null,c);inp.type="file";inp.accept=".eeu,application/json";const msg=el("p","","m",c);
 inp.onchange=async()=>{const f=inp.files[0];if(!f)return;msg.textContent="Reading…";try{const P=JSON.parse(await f.text());if(P.app!=="ee-reviewer"||!P.files||!P.v)throw new Error("This is not a REEVIEW update pack.");if(P.base&&P.base!==APPV)throw new Error("This pack is for version "+P.base+". Install that app version first.");if(P.v<=Math.max(APPV,updV()))throw new Error("This update ("+P.v+") is already installed or older.");
  if(!(window.Native&&Native.putUpd))throw new Error("Updates install only in the Android app.");const ks=Object.keys(P.files);if(!ks.every(k=>/^[a-z0-9_\-]+(\/[a-z0-9_\-]+)*\.(html|js|json|css)$/i.test(k)))throw new Error("The pack has a file that is not allowed.");
  ks.forEach(k=>{if(!Native.putUpd(k,P.files[k]))throw new Error("Could not write "+k)});Native.putUpd("VERSION",btoa(String(P.v)));msg.textContent="✅ Update "+P.v+" installed. Restarting…";setTimeout(()=>location.reload(),900)}catch(e){msg.textContent=e.message}};
 if(updV())btn("↩ Remove update pack (back to version "+APPV+")",()=>{if(confirm("Remove the update pack?")){Native.clearUpd();location.reload()}},"",c);
 if(only)return;btn("📋 What's in this version",featList,"",c);const F=FJ("flags",{}),ks=Object.keys(F);const d=el("div",null,"card");el("b","🚩 Reported answers ("+ks.length+")",null,d);if(!ks.length)el("p","None yet.","m",d);
 ks.forEach(k=>el("p",k+" · key "+F[k].a+(F[k].n?" · "+F[k].n:""),"m",d));if(ks.length){btn("📋 Copy the list",()=>{const t=ks.map(k=>k+" key="+F[k].a+" "+F[k].n).join("\n");try{navigator.clipboard.writeText(t);fToast("Copied")}catch(e){alert(t)}},"",d);btn("Clear the list",()=>{if(confirm("Clear all reports?")){FS("flags",{});panel()}},"",d)}}

/* my handwritten solution: one small button, opens on tap */
function mySolMini(k,redo,open,par){const P=par||m,box=el("div",null,null,P);const b=btn("✍️ My solution: paper or photo",()=>{if(box.firstChild){box.textContent="";return}mySol(k,box,()=>{window.__paperOpen=1;redo()})},"f-mine",P);P.insertBefore(b,box);window.__paperOpen=0;if(open)b.onclick()}

/* load add-ons */
["weekly.js","handout.js","practice.js","timer.js","pensig.js","coach.js","notes.js","clean.js"].forEach(f=>{const x=document.createElement("script");x.src=f;document.head.appendChild(x)})

/* color schemes */
const PALS=[["warm","Chill Warm","Default · terracotta, honey, sage"],["classic","Classic","The original red, orange and blue"],["sky","Sky","Light, airy blues"],["mint","Mint","Fresh mint green"],["steel","Steel","Calm slate and navy"],["volt","Volt","Graphite with electric yellow"],["blossom","Blossom","Soft pink and peach"],["lavender","Lavender","Lilac with a peach touch"]];
const UISTY=[["modern","Modern","Clean, soft shadows",""],["blueprint","Blueprint","Engineering grid, sharp lines",""],["bold","Bold","Thick outlines, punchy",""],["glass","Glass","Frosted, airy layers",""],["sakura","Sakura","Pink, round and bubbly","♀"],["matcha","Matcha","Calm green, paper feel","♀"],["sunny","Sunny","Bright yellow, playful","♀"],["journal","Journal","Elegant serif, lilac notebook","♀"]];

/* v72 My own colors: a color wheel for every color of the theme */
const PALC_DEF={A:"#c2683f",B:"#e0a44a",C:"#d4766a",D:"#5f8f7b",E:"#9a7356",bg:"#f6f1ea"};
function palC(){try{return Object.assign({},PALC_DEF,JSON.parse(localStorage.getItem("palc")||"{}"))}catch(e){return Object.assign({},PALC_DEF)}}
const hx2hsl=h=>{const n=parseInt(h.slice(1),16);let r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,ss=0;if(mx!==mn){const d=mx-mn;ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,ss,l]};
const hsl2hx=(h,s_,l)=>{h=((h%360)+360)%360;const k=n=>(n+h/30)%12,a=s_*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return"#"+[f(0),f(8),f(4)].map(x=>Math.round(Math.max(0,Math.min(1,x))*255).toString(16).padStart(2,"0")).join("")};
function palCustom(){const R=document.documentElement;page("🎨 My own colors",palPage);let c=palC(),slot="A";
 const save=()=>{localStorage.setItem("palc",JSON.stringify(c));ls.set("pal","custom");R.dataset.pal="custom";window.applyPalC&&applyPalC()};save();
 if(R.dataset.style&&UISTY.find(x=>x[0]===R.dataset.style)[3])el("p","Your current style uses its own colors. Switch the style to Modern, Blueprint, Bold or Glass to see these colors everywhere.","c");
 el("p","Tap a color below, then pick it on the wheel. The whole app changes as you go.","m");
 const prev=el("div",null,"pc-prev");const pv=el("div",null,"f-card f-main",prev);el("b","Preview",null,pv);el("span","Main color card","m",pv);const pr=el("div",null,"pc-prow",prev);["A","B","C","D","E"].forEach(k=>el("i",null,null,pr).style.background="var(--p"+k+")");
 const SL=[["A","Main"],["B","Accent"],["C","Highlight"],["D","Calm"],["E","Extra"],["bg","Background"]];
 const sr=el("div",null,"pc-slots");const paintSlots=()=>{sr.textContent="";SL.forEach(([k,n])=>{const b=btn("",()=>{slot=k;paintSlots();syncWheel()},slot===k?"on":"",sr);const d=el("i",null,null,b);d.style.background=c[k];el("span",n,null,b)})};
 const wr=el("div",null,"pc-wheel");const cv=el("canvas",null,null,wr);const S=260;cv.width=cv.height=S*2;cv.style.width=cv.style.height=S+"px";const knob=el("div",null,"pc-knob",wr);
 const ctx=cv.getContext("2d");let L=.5;
 const drawWheel=()=>{const img=ctx.createImageData(S*2,S*2),r0=S;for(let y=0;y<S*2;y++)for(let x=0;x<S*2;x++){const dx=x-r0,dy=y-r0,d=Math.hypot(dx,dy);const i=(y*S*2+x)*4;if(d>r0){img.data[i+3]=0;continue}
   const h=Math.atan2(dy,dx)*180/Math.PI,sat=d/r0;const hx=hsl2hx(h,sat,L);img.data[i]=parseInt(hx.slice(1,3),16);img.data[i+1]=parseInt(hx.slice(3,5),16);img.data[i+2]=parseInt(hx.slice(5,7),16);img.data[i+3]=255}ctx.putImageData(img,0,0)};
 const lr=el("div",null,"pc-lrow");el("span","Dark",null,lr);const ls_=el("input",null,null,lr);ls_.type="range";ls_.min=5;ls_.max=95;el("span","Light",null,lr);
 const hrow=el("div",null,"pc-hrow");const hxi=el("input",null,"nt-in",hrow);hxi.placeholder="#hex color";hxi.maxLength=7;
 const setColor=h=>{c[slot]=h;save();paintSlots();hxi.value=h};
 const placeKnob=(h,sat)=>{const a=h*Math.PI/180;knob.style.left=(S/2+Math.cos(a)*sat*S/2)+"px";knob.style.top=(S/2+Math.sin(a)*sat*S/2)+"px";knob.style.background=c[slot]};
 const syncWheel=()=>{const[h,sa,l]=hx2hsl(c[slot]);L=l;ls_.value=Math.round(l*100);drawWheel();placeKnob(h,sa);hxi.value=c[slot];ls_.style.background="linear-gradient(90deg,"+hsl2hx(h,sa,.05)+","+hsl2hx(h,sa,.5)+","+hsl2hx(h,sa,.95)+")"};
 const pick=e=>{const r=cv.getBoundingClientRect(),dx=e.clientX-r.left-S/2,dy=e.clientY-r.top-S/2;const d=Math.min(1,Math.hypot(dx,dy)/(S/2)),h=Math.atan2(dy,dx)*180/Math.PI;setColor(hsl2hx(h,d,L));placeKnob(h,d);ls_.style.background="linear-gradient(90deg,"+hsl2hx(h,d,.05)+","+hsl2hx(h,d,.5)+","+hsl2hx(h,d,.95)+")"};
 let down=false;wr.onpointerdown=e=>{down=true;wr.setPointerCapture(e.pointerId);pick(e)};wr.onpointermove=e=>{if(down)pick(e)};wr.onpointerup=()=>down=false;
 ls_.oninput=()=>{L=ls_.value/100;const[h,sa]=hx2hsl(c[slot]);setColor(hsl2hx(h,sa,L));drawWheel();placeKnob(h,sa)};
 hxi.onchange=()=>{let v=hxi.value.trim();if(!v.startsWith("#"))v="#"+v;if(/^#[0-9a-f]{6}$/i.test(v)){setColor(v.toLowerCase());syncWheel()}else hxi.value=c[slot]};
 el("div","Quick ideas from your main color","f-sec");const hg=el("div",null,"chips pc-harm");
 const build=fn=>{const[h,sa,l]=hx2hsl(c.A);fn(h,Math.max(.35,sa),Math.min(.6,Math.max(.35,l)));save();paintSlots();syncWheel()};
 [["Matching (analogous)",(h,s_,l)=>{c.B=hsl2hx(h+30,s_,l+.08);c.C=hsl2hx(h-30,s_,l);c.D=hsl2hx(h+150,s_*.6,l-.05);c.E=hsl2hx(h+60,s_*.8,l);c.bg=hsl2hx(h,.35,.96)}],
  ["Opposites (complementary)",(h,s_,l)=>{c.B=hsl2hx(h+180,s_,l+.05);c.C=hsl2hx(h+20,s_,l);c.D=hsl2hx(h+200,s_*.7,l-.08);c.E=hsl2hx(h+160,s_*.8,l);c.bg=hsl2hx(h,.3,.96)}],
  ["Three-way (triadic)",(h,s_,l)=>{c.B=hsl2hx(h+120,s_,l+.05);c.C=hsl2hx(h+240,s_,l);c.D=hsl2hx(h+150,s_*.6,l-.05);c.E=hsl2hx(h+60,s_*.8,l);c.bg=hsl2hx(h,.25,.97)}],
  ["Soft pastel",(h,s_,l)=>{c.A=hsl2hx(h,s_*.7,.6);c.B=hsl2hx(h+40,.7,.75);c.C=hsl2hx(h-40,.6,.72);c.D=hsl2hx(h+160,.4,.62);c.E=hsl2hx(h+80,.5,.7);c.bg=hsl2hx(h,.5,.97)}],
  ["Bold and bright",(h,s_,l)=>{c.A=hsl2hx(h,.85,.48);c.B=hsl2hx(h+45,.9,.52);c.C=hsl2hx(h-45,.85,.5);c.D=hsl2hx(h+170,.7,.4);c.E=hsl2hx(h+90,.8,.45);c.bg=hsl2hx(h,.2,.97)}],
  ["One color (mono)",(h,s_,l)=>{c.B=hsl2hx(h,s_,l+.15);c.C=hsl2hx(h,s_,l-.12);c.D=hsl2hx(h,s_*.5,l-.05);c.E=hsl2hx(h,s_*.7,l+.25);c.bg=hsl2hx(h,.3,.97)}],
  ["Dark background",(h,s_,l)=>{c.A=hsl2hx(h,s_,.62);c.B=hsl2hx(h+40,.75,.62);c.C=hsl2hx(h-40,.7,.65);c.D=hsl2hx(h+160,.5,.58);c.E=hsl2hx(h+80,.6,.62);c.bg=hsl2hx(h,.25,.1)}]
 ].forEach(([n,fn])=>btn(n,()=>build(fn),"",hg));
 btn("🎲 Surprise me",()=>{c.A=hsl2hx(Math.random()*360,.55+Math.random()*.3,.45);build((h,s_,l)=>{c.B=hsl2hx(h+35,s_,l+.08);c.C=hsl2hx(h-35,s_,l);c.D=hsl2hx(h+165,s_*.6,l-.05);c.E=hsl2hx(h+70,s_*.8,l);c.bg=hsl2hx(h,.3,.96)})},"",hg);
 const fr=el("div",null,"two");btn("↺ Start from Chill Warm",()=>{c=Object.assign({},PALC_DEF);save();paintSlots();syncWheel()},"",fr);btn("✓ Done",palPage,"p",fr);
 paintSlots();syncWheel()}
window.palCustom=palCustom;
function palPage(){page("🎨 Style and colors",greet);const R=document.documentElement,cs=ls.get("sty")||"modern";
 el("div","Style","f-sec");el("p","Changes the fonts, shapes, borders and background. Sakura, Matcha, Sunny and Journal come with their own colors.","m");const g=el("div",null,"sty-grid");
 UISTY.forEach(([id,n,d,w])=>{const c=el("div",null,"sty"+(id===cs?" on":""),g);c.dataset.style=id;if(w)c.dataset.palOwn=1;c.onclick=()=>{ls.set("sty",id);R.dataset.style=id;palPage()};el("div",n,"mini",c);const r=el("div",null,"mrow",c);for(let k=0;k<3;k++)el("i",null,null,r);el("b",(id===cs?"✓ ":"")+n,null,c);el("span",d,null,c)});
 const own=UISTY.find(x=>x[0]===cs)[3];el("div","Colors","f-sec");if(own)el("p","This style has its own colors. Pick Modern, Blueprint, Bold or Glass to use the color schemes below.","m");
 const cur=ls.get("pal")||"warm",pg=el("div",null,"pal-grid");if(own)pg.style.opacity=".45";
 {const pc=palC();const b=btn("",()=>palCustom(),cur==="custom"?"on":"",pg);b.dataset.pal="custom";const sw=el("div",null,"pal-sw",b);["A","B","C","D"].forEach(k=>{el("i",null,null,sw).style.background=pc[k]});b.style.background=pc.bg;el("b",(cur==="custom"?"✓ ":"")+"🎨 My own colors",null,b);el("span","Pick any colors with a color wheel",null,b)}
 PALS.forEach(([id,n,d])=>{const b=btn("",()=>{ls.set("pal",id);R.dataset.pal=id;palPage()},id===cur?"on":"",pg);b.dataset.pal=id;const sw=el("div",null,"pal-sw",b);for(let k=0;k<4;k++)el("i",null,null,sw);el("b",(id===cur?"✓ ":"")+n,null,b);el("span",d,null,b)});
 el("div","Practice screen","f-sec");el("p","Clean view removes borders, icons and bold outlines on the practice screen, for a calm, simple look.","m");{const cq=el("div",null,"two");const isC=window.cleanQ&&cleanQ.on();btn((isC?"":"✓ ")+"Standard",()=>{window.cleanQ&&cleanQ.set(false);palPage()},isC?"":"p",cq);btn((isC?"✓ ":"")+"Clean",()=>{window.cleanQ&&cleanQ.set(true);palPage()},isC?"p":"",cq)}
 el("div","Text size","f-sec");const tz=el("div",null,"two");tz.style.gridTemplateColumns="1fr 1fr 1fr";[["0.9","Small"],["1","Normal"],["1.1","Large"]].forEach(([v,n])=>btn(n,()=>{ls.set("tz",v);R.style.setProperty("--tz",v);palPage()},(ls.get("tz")||"1")===v?"p":"",tz));
 btn(R.dataset.theme==="dark"?"☀️ Switch to light mode":"🌙 Switch to dark mode",()=>{applyTheme(R.dataset.theme==="dark"?"light":"dark");palPage()});btn("🏠 Done",greet,"p")}

/* topic name for a problem key */
function topicLine(q){try{const[b,c]=(q._k||"").split(".");if(b===PFX+MN&&M9&&M9[+c])return"Topic: "+M9[+c].name+" ("+LAB+" "+MN+"). Keep the whole lesson about this topic. ";}catch(e){}return""}

/* ---------- saved quiz sessions: continue, start over, recent ---------- */
const QS=()=>FJ("qsess",{});
function qid(L,title){let h=0;const ch=[...new Set(L.map(q=>q._k.split(".").slice(0,2).join(".")))],bk=[...new Set(ch.map(x=>x.split(".")[0]))].sort();const z=(title||"")+"|"+(ch.length===1?ch[0]:bk.join(","))+"|"+L.length;for(let k=0;k<z.length;k++)h=(h*31+z.charCodeAt(k))|0;return"q"+(h>>>0).toString(36)}
function qsTitle(L,title){if(title)return title;try{const[b,c]=L[0]._k.split(".");if(new Set(L.map(q=>q._k.split(".").slice(0,2).join("."))).size>1)return(b[0]==="m"?"MATH ":"ESAS ")+b.slice(1)+" · Mixed test";const nm=(M9&&PFX+MN===b&&M9[+c])?M9[+c].name:"";return(b[0]==="m"?"MATH ":"ESAS ")+b.slice(1)+(nm?" · "+nm:"")}catch(e){return"Practice"}}
function qsPack(L){const P=window.__qp||{},o={};L.forEach((q,k)=>{const st=P[q._k+"#"+k];if(st&&st.tries&&st.tries.length||st&&st.done)o[k]={t:st.tries,ok:st.ok?1:0,d:st.done?1:0,c:st.conf||0,h:st.hint?1:0}});return o}
function qsUnpack(L,o){const P={};Object.entries(o||{}).forEach(([k,v])=>{const q=L[+k];if(q)P[q._k+"#"+k]={tries:v.t||[],ok:!!v.ok,done:!!v.d,conf:v.c||0,hint:v.h||0}});return P}
function qsPersist(L,i,title){if(!L.every(q=>q&&q._k))return;const id=qid(L,title),S=QS(),st=qsPack(L),n=Object.values(st).filter(v=>v.d||v.t&&v.t.length).length;
 if(!n&&!S[id])return;S[id]={id,tt:title||"",title:qsTitle(L,title),keys:L.map(q=>q._k),i,total:L.length,n,st,t:Date.now(),done:false};const ks=Object.keys(S).sort((a,b)=>S[b].t-S[a].t);ks.slice(20).forEach(k=>delete S[k]);FS("qsess",S)}
function qsAsk(L,back,title,sv){page("Continue where you left off?",back);const c=el("div",null,"f-card");el("span","Saved session","f-k",c);el("div",sv.title,"f-t",c);el("p",sv.n+" of "+sv.total+" answered · saved "+ago(sv.t),"m",c);
 const mt=el("div",null,"f-meter",c);el("i",null,null,mt).style.width=Math.round(sv.n/sv.total*100)+"%";
 btn("▶ Continue at question "+Math.min(sv.total,(sv.i||0)+1),async()=>{let L2=L;if(sv.keys.join()!==L.map(q=>q._k).join()){try{L2=await qsLoad(sv.keys)}catch(e){alert_("Could not load. Try again.");return}}window.__qp=qsUnpack(L2,sv.st);window.__redo=1;m9quiz(L2,Math.min(sv.i||0,L2.length-1),0,back,title)},"p");
 btn("🔄 Start over (clear my answers)",()=>{const S=QS();delete S[sv.id];FS("qsess",S);window.__qsSkip=1;m9quiz(L,0,0,back,title)})}
const ago=t=>{const m_=Math.round((Date.now()-t)/6e4);return m_<1?"just now":m_<60?m_+" min ago":m_<1440?Math.round(m_/60)+" h ago":Math.round(m_/1440)+" d ago"};
async function qsLoad(keys){const L=[];for(const k of keys){const[b,c,i]=k.split(".");await openFocus(b,+c);const q=M9[+c].full.qs[+i];if(q)L.push(q)}return L}
async function qsOpen(id,fresh){const sv=QS()[id];if(!sv)return;fToast("Loading…");try{const L=await qsLoad(sv.keys);if(L.length!==sv.keys.length)throw 0;const title=sv.tt!=null?sv.tt:sv.title;
 if(fresh||sv.done){const S=QS();delete S[id];FS("qsess",S);window.__qsSkip=1;m9quiz(L,0,0,recentHome,title);return}
 window.__qp=qsUnpack(L,sv.st);window.__redo=1;m9quiz(L,Math.min(sv.i||0,L.length-1),0,recentHome,title)}catch(e){alert_("Could not load these questions. Try again.")}}
function qsList(){const S=QS();return Object.values(S).sort((a,b)=>b.t-a.t)}
function recentHome(){page("🕘 Recent",featuresHome);const L=qsList(),H=FJ("rec_ho",[]);
 if(!L.length&&!H.length){el("p","Nothing yet. Quizzes and handout lessons you open will show up here, so you can continue or redo them.","m");return}
 if(L.length){el("div","Quizzes","f-sec");L.slice(0,15).forEach(x=>{const c=el("div",null,"f-card");el("span",x.done?"✓ Finished · "+x.score+"% first try":"⏸ In progress","f-k",c);el("div",x.title,"f-t",c);el("p",(x.done?x.total+" questions":x.n+" of "+x.total+" answered")+" · "+ago(x.t),"m",c);
  const r=el("div",null,"two",c);if(x.done)btn("🔁 Answer again",()=>qsOpen(x.id,true),"p",r);else btn("▶ Continue",()=>qsOpen(x.id),"p",r);btn(x.done?"🗑 Remove":"🔄 Start over",()=>{if(x.done){const S=QS();delete S[x.id];FS("qsess",S);recentHome()}else qsOpen(x.id,true)},"",r)})}
 if(H.length){el("div","Handout lessons","f-sec");const g=el("div",null,"f-grid");H.slice(0,8).forEach(h=>{const b=btn("",()=>hoLesson(h.b,h.c,recentHome,h.at),"w",g);el("b","📖 "+(h.b[0]==="m"?"MATH ":"ESAS ")+h.b.slice(1)+" · "+h.name,null,b);el("span","Step "+(h.at+1)+" of "+h.n+" · "+ago(h.t),null,b)})}
 btn("🧹 Clear the recent list",()=>{if(confirm("Clear all saved quizzes and recent lessons? Your progress scores stay.")){FS("qsess",{});FS("rec_ho",[]);recentHome()}})}

/* ---------- guesses: review the concept, half credit, guessed topics ---------- */
function confMark(q,v,ok){const k=q&&q._k;const C=FJ("conf",{});const day=fDay();const L=FJ("confd",{});L[day]=L[day]||[0,0,0];L[day][v-1]++;FS("confd",L);if(!k)return;C[k]={c:v,t:Date.now()};FS("conf",C);
 if(v===1){FS("gq",FJ("gq",[]).filter(x=>x.k!==k));return}
 addGuess(k,ok,v);let R=FJ("rv",[]);if(!R.includes(k))R.unshift(k);FS("rv",R.slice(0,300));if(ok){const M=FJ("mast",{}),ck=k.split(".").slice(0,2).join(".");if(M[ck])M[ck][0]=Math.max(0,M[ck][0]-.5);FS("mast",M)}}
function confStats(){const C=FJ("conf",{}),n=[0,0,0];Object.values(C).forEach(x=>{if(x&&x.c>=1&&x.c<=3)n[x.c-1]++});return n}
window.confMark=confMark;
function addGuess(k,ok,lv){if(!k)return;let G=FJ("gq",[]);G=G.filter(x=>x.k!==k);G.unshift({k,t:Date.now(),ok:ok?1:0,lv:lv||2});FS("gq",G.slice(0,200))}
async function conceptCard(q,par){const[b,c,i]=q._k.split(".");const box=el("div",null,"f-hint",par);el("b","📖 Review this concept",null,box).style.display="block";const body=el("div",null,null,box);
 try{const fc=window.fcFor&&await fcFor(q);if(fc){fcCard(fc,body,"full");const r=el("div",null,"two",box);const back=window.__pgBack||greet;btn("📖 Handout lesson",()=>hoLesson(b,+c,back),"",r);btn("🎯 Practice one",()=>practiceGen({topic:fc.n,seed:q.img},back),"",r);return}}catch(e){}
 try{const N=await bookNames(b);let tn=N&&N[+c]?N[+c].name:"this topic";const p0=PFX,m0=MN;PFX=b[0];MN=+b.slice(1);let item=null;try{const tx=await topicTx();const ti=tx?tx.findIndex(e=>e.some(x=>x[0]==+c&&x[1]==+i)):-1;const T=ti>=0?topics()[ti]:null;if(T){tn=T.name;item=T.items.find(x=>/\$/.test(x))||T.items[0]}}catch(e){}PFX=p0;MN=m0;
  el("p","This is about: "+tn,"m",body);if(item){const h=/^([^:$]{2,48}):\s+/.exec(item);if(h)el("b",h[1],null,body);faceTo(body,item.replace(/^[^:$]{2,48}:\s+/,"").split(/\.\s+(?=[A-Z])/)[0])}
  const r=el("div",null,"two",box);const back=window.__pgBack||greet;btn("📖 Handout lesson",()=>hoLesson(b,+c,back),"",r);btn("🎯 Practice one",()=>practiceGen({topic:tn,seed:q.img},back),"",r)}catch(e){el("p","Open this topic's handout lesson to review the idea.","m",body)}}
async function guessHome(){page("🧠 Learn again",featuresHome);const n=confStats(),T=n[0]+n[1]+n[2];
 const sc=el("div",null,"f-card f-cstat");el("span","My confidence","f-k",sc);
 if(T){el("div",Math.round(n[0]/T*100)+"% I know it","f-t",sc);const bar=el("div",null,"f-cbar",sc);[["k",n[0]],["u",n[1]],["l",n[2]]].forEach(([c,v])=>{if(v){const i=el("i",null,c,bar);i.style.flex=String(v)}});
  const lg=el("div",null,"f-sub",sc);[["✅ I know it",n[0]],["🤔 Not sure",n[1]],["📚 Still learning",n[2]]].forEach(([t,v])=>{const x=el("div",null,null,lg);el("b",String(v),null,x);el("span",t,null,x)});
  const D=FJ("confd",{})[fDay()];if(D)el("p","Today: "+D[0]+" known, "+D[1]+" not sure, "+D[2]+" still learning.","m",sc)}
 else el("p","After each question, tap ✅ I know it, 🤔 Not sure or 📚 Still learning. Your answers build these stats.","m",sc);
 const G=FJ("gq",[]);if(!G.length){el("p","Nothing to learn again right now. Questions you mark 🤔 Not sure or 📚 Still learning show up here, grouped by topic, so you can learn the idea and try them again.","m");return}
 el("p","Questions you weren't sure about or are still learning. Learn the idea first, then redo them. Tap \"I get it now\" when it clicks.","m");const by={};G.forEach(x=>{const ck=x.k.split(".").slice(0,2).join(".");(by[ck]=by[ck]||[]).push(x)});
 for(const ck of Object.keys(by).sort((a,b)=>by[b].length-by[a].length)){const[b,c]=ck.split(".");const N=await bookNames(b);const nm=N&&N[+c]?N[+c].name:"";const card=el("div",null,"f-card");el("span",(b[0]==="m"?"MATH ":"ESAS ")+b.slice(1),"f-k",card);el("div",nm,"f-t",card);{const sl=by[ck].filter(x=>x.lv===3).length,ns=by[ck].length-sl;el("p",[sl?"📚 "+sl+" still learning":"",ns?"🤔 "+ns+" not sure":""].filter(Boolean).join(" · "),"m",card)}
  const r=el("div",null,"two",card);btn("📖 Learn the concept",()=>hoLesson(b,+c,guessHome),"p",r);btn("🔁 Redo these ("+by[ck].length+")",async()=>{try{const L=await qsLoad(by[ck].map(x=>x.k));m9quiz(L,0,0,guessHome,"Guessed: "+nm)}catch(e){alert_("Could not load. Try again.")}},"",r);
  btn("✅ I get it now",()=>{const C=FJ("conf",{});by[ck].forEach(x=>{C[x.k]={c:1,t:Date.now()}});FS("conf",C);FS("gq",FJ("gq",[]).filter(x=>!x.k.startsWith(ck+".")));guessHome()},"",card)}}
window.addGuess=addGuess;

/* ---------- update-only access: a 2-digit code, separate from the admin password ---------- */
const UPD_H="51";const uh=t=>{let h=7;for(const ch of String(t))h=(h*31+ch.charCodeAt(0))%97;return String(h)};
function updGate(){page("📦 Install an update",intro);
 const F=FJ("ug_fail",{n:0,u:0}),wait=F.u-Date.now();
 if(wait>0){el("p","Too many wrong tries. Try again in "+Math.ceil(wait/60000)+" minute"+(wait>60000?"s":"")+".","c");btn("🏠 Home",greet,"p");return}
 el("p","Type the 2-digit update code. It lets you install update files and turns this app into the Free edition (no time lock). It does not open Admin.","m");const i=el("input");i.type="password";i.inputMode="numeric";i.maxLength=2;i.placeholder="Code";i.style.fontSize="24px";i.style.letterSpacing=".4em";i.style.textAlign="center";const msg=el("p","","m");
 const go=()=>{const v=i.value.trim();if(v.length===2&&uh(v)===UPD_H){FS("ug_fail",{n:0,u:0});const was=FREE;try{localStorage.setItem("freeAll","1")}catch(e){}FREE=true;try{doUnlock(30)}catch(e){}
   page("📦 Install an update",intro);if(!was)el("p","🎉 This app is now the Free edition: no time lock, for good.","c");updPanel(true)}
  else{const G=FJ("ug_fail",{n:0,u:0});G.n=(G.n||0)+1;if(G.n>=5){G.u=Date.now()+15*60000;G.n=0;FS("ug_fail",G);updGate();return}FS("ug_fail",G);msg.textContent="Wrong code. "+(5-G.n)+" tr"+(5-G.n===1?"y":"ies")+" left before a 15-minute wait.";i.value=""}};
 i.oninput=()=>{if(i.value.length===2)go()};btn("Open",go,"p")}

/* v72 coming soon: what is planned */
function comingSoon(what){page(what==="m10"?"📐 MATH 10 · coming soon":"⚡ Electrical Engineering · coming soon",what==="m10"?math:greet);
 const c=el("div",null,"f-card f-main");el("b",what==="m10"?"MATH 10 is on the way":"EE subjects are on the way",null,c);el("p",what==="m10"?"The next math book will come as an update.":"Circuits, machines, power systems and more will come as updates.",null,c);
 el("div","Planned for future updates","f-sec");
 [["📚","Whole books in the app","Full PDFs of the next books, with every chapter, handout and problem ready to study."],
  ["🤖","Give a PDF, get a finished book","Send a book PDF to Claude and it builds the lessons, problems, answer keys, solutions and Formula coach cards, arranged like MATH 1–9."],
  ["🗂","Automatic sorting of a PDF","Open a PDF and the app splits it into topics, sample problems and solutions by itself, where the pages allow it."],
  ["🎯","Same tools as MATH 1–9","Hints, worked solutions, Learn again, calculator techniques, mock boards and progress tracking."]].forEach(([i,t,d])=>{const r=el("div",null,"f-card");el("b",i+" "+t,null,r);el("p",d,"m",r)});
 el("p","Not available yet. For now, you can keep your own book PDFs and notes in 📒 My notes, filed by subject.","m");
 btn("📒 Open My notes",()=>window.notesHome&&notesHome({back:()=>comingSoon(what)}),"p")}
window.comingSoon=comingSoon;
/* ---------- feature list ---------- */
const FEATURES=[["📚 Content","MATH 1–9 and ESAS 1–9 workbooks: 3,920 board problems, every answer key checked against its worked solution","Coach G original solutions plus workbook solutions","Handout first: 309 handout pages cut into phone cards, 530 sample problems with worked solutions","Formula index cards, offline formula library, easy/medium/hard topic examples"],
 ["✨ Clean practice view","A calm practice screen with no borders, icons or bold outlines; switch it on in Style and colors or with Clean view on any practice screen"],["🎨 My own colors","A color wheel for every theme color (main, accents, background), quick color ideas, live preview"],["📦 Update code 12","Installing updates with code 12 also makes the app Free for good; 5 wrong tries lock the code for 15 minutes"],["📒 My notes (your own index)","Write your own how-to-solve notes with a ready template; math in $…$ shows as formulas","Add photos from the camera or gallery (shrunk to save space) and whole PDFs, e.g. a book","Filed by subject and chapter, with search and pins; open from Features, the Study hub, each subject page and each handout lesson","PDF reader with page jump, zoom, swipe, bookmarks and resume where you left off","📎 My sources on every topic of the formula index: add pictures and PDFs straight to that topic"],["🎯 Formula coach","Every MATH problem is matched to its exact problem type, offline: the concept, when to use it (conditions), the formula set up for that case, a watch-out, a small example, other ways to solve it","🧮 Canon F-789SGA calculator techniques for each type, with exact keys, plus a key guide","Shown in the hint, the solution and Learn again; AI answers start from it too"],["✏️ Practice","Try-first answers: hint, one more try, then the solution","After every question: ✅ I know it / 🤔 Not sure / 📚 Still learning. Your answers build confidence stats, and the unsure ones go to Learn again with the concept to review","Fix my mistakes, Guessed topics, Today's focus drill","Practice problem maker (AI): easier / same / harder, with a step-by-step \"How to solve it\"","Auto-save with Continue, Start over, Previous and Recent"],
 ["🎯 Exams","Weekly exams built from your coaches' tables (MATH #1–#3, ESAS #3) plus your own tables","100-item timed mock boards, pretests and post-tests","Flag and \"Not sure\" marks, review by wrong / skipped / unsure","Progress dashboard and readiness vs the 70% passing mark"],
 ["🤖 AI tutor","Chat and Talk live, topic-focused tutorials with examples, Bisaya option","Gemini (several keys, auto switch), Claude, OpenAI, OpenRouter","Gemini team: a checker re-solves each lesson and a helper adds tips","Read aloud: one continuous explanation with math said in words; speed presets"],
 ["📝 Writing","Virtual paper with pen and palm detection, colors and color wheel","Rub or stroke eraser, undo/redo, pen double-tap or squeeze switches pen and eraser","Choices and the tutor beside the paper; Next / Prev between questions","My solutions bank with photos"],
 ["🎓 Study","Study mode per subject with handout-first recall","Study hub: active recall, Feynman, games, flashcards with photos","Study timer: presets, stopwatch, daily goal","Exam date countdown and daily question goal"],
 ["🎨 Look","8 design styles and 8 color schemes, light and dark, text size","Tablet split screen, engineer tutor face"],
 ["🔒 Access","Normal edition: 7 free days, then the admin password every 7 days; Free edition: no lock","Small update files (.eeu) with a 2-digit update code"]];
function featList(){page("📋 What's in this version",intro);el("p","REEVIEW version "+APPV+(FREE?" Free":"")+(updV()?" · update "+updV():"")+". App download about 131 MB; it takes about 160 MB on the phone after install, plus your saved work.","m");
 FEATURES.forEach(([h,...L])=>{const c=el("div",null,"f-card");el("b",h,null,c).style.display="block";const u=el("ul",null,null,c);u.style.margin="6px 0 0";u.style.paddingLeft="20px";L.forEach(t=>el("li",t,null,u))})}
