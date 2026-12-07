/* My handwritten solution bank + offline formula library */
(function(){
const css=document.createElement("style");css.textContent=`.sol{border:2px dashed var(--acc,#2a63e0);border-radius:14px;padding:10px;margin:10px 0;background:color-mix(in srgb,var(--card,#fff) 88%,var(--y,#ffd23f))}
.sthumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}.sthumbs img{width:100%;height:96px;object-fit:cover;border-radius:10px;border:2px solid var(--acc,#2a63e0);cursor:pointer}
.sbig{width:100%;border-radius:12px;margin:8px 0}.ladder{border-left:5px solid var(--y,#ffd23f);padding:4px 10px;margin:8px 0}.lib input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:2px solid var(--acc,#2a63e0);font-size:16px;background:var(--card,#fff);color:var(--ink,#111);margin:6px 0}`;document.head.appendChild(css);
let _db=null;
const sdb=()=>_db||(_db=new Promise(r=>{try{const q=indexedDB.open("eer_sols",1);q.onupgradeneeded=()=>{const s=q.result.createObjectStore("s",{keyPath:"id",autoIncrement:true});s.createIndex("k","k")};q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}}));
const tx=async(mode,f)=>{const d=await sdb();if(!d)throw new Error("This phone cannot save pictures here.");return new Promise((res,rej)=>{const t=d.transaction("s",mode),s=t.objectStore("s");const r=f(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})};
window.solAll=()=>tx("readonly",s=>s.getAll());
window.solFor=k=>tx("readonly",s=>s.index("k").getAll(k));
window.solAdd=o=>tx("readwrite",s=>s.add(o));
window.solDel=id=>tx("readwrite",s=>s.delete(id));
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const M=1500,k=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",.75))};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("Could not read that picture."))};im.src=u})}
function pickFile(){return new Promise(res=>{const i=document.createElement("input");i.type="file";i.accept="image/*";i.style.display="none";document.body.appendChild(i);i.onchange=()=>{const f=i.files&&i.files[0];i.remove();res(f||null)};i.oncancel=()=>{i.remove();res(null)};i.click()})}
const parseK=k=>{const p=k.split(".");return{b:p[0],c:+p[1],i:+p[2]}};
const bname=b=>b==="note"?"📝 Notebook":(b[0]==="m"?"MATH ":"ESAS ")+b.slice(1);
const when=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
async function addPhoto(k,after){const f=await pickFile();if(!f)return false;const data=await shrink(f);await solAdd({k,data,t:Date.now(),note:""});if(after)after();return true}
/* the button + thumbnails shown under any problem */
window.mySol=function(k,par,redo){if(!k)return;const box=el("div",null,"sol",par);el("b","✍️ My own solution (handwritten)",null,box).style.display="block";el("p","Solved it on paper? Take a photo or pick a picture. It is saved on this phone in your solution bank.","m",box);const th=el("div",null,"sthumbs",box),st=el("p","","m",box);
const paint=async()=>{th.textContent="";try{const L=await solFor(k);L.sort((a,b)=>a.t-b.t).forEach(o=>{const im=el("img",null,null,th);im.src=o.data;im.alt="My solution "+when(o.t);im.onclick=()=>viewSol(o,paint)});st.textContent=L.length?L.length+" saved. Tap one to enlarge.":""}catch(e){st.textContent=e.message}};
btn("📷 Take photo / add picture of my solution",async b=>{try{if(await addPhoto(k,paint))st.textContent="✅ Saved to your solution bank."}catch(e){st.textContent=e.message}},"p",box);
btn("✍️ Write it on screen (pen paper)",()=>{const bk=redo||BACK;penPad(k,bk||(()=>greet()))},"",box);const bk=btn("🗂 Open my solution bank",()=>solBank(),"",box);paint()};
function viewSol(o,done){const ov=document.createElement("div");ov.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:99;overflow:auto;padding:12px;box-sizing:border-box";const im=document.createElement("img");im.src=o.data;im.style.cssText="width:100%;border-radius:10px";ov.appendChild(im);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px";ov.appendChild(r);const b1=btn("Close",()=>ov.remove(),"",r);btn("🗑 Delete",async()=>{if(confirm("Delete this picture of your solution?")){await solDel(o.id);ov.remove();done&&done()}},"",r);document.body.appendChild(ov)}
/* the bank, outside every subject */
window.solBank=async function(){page("✍️ My solution bank",()=>greet());let L=[];try{L=await solAll()}catch(e){el("p",e.message,"m");return}
if(!L.length){btn("📝 Open virtual paper (write with pen)",()=>penPad(null,()=>solBank()),"p");el("p","Nothing yet. Open any problem, solve it on paper, then tap “📷 Take photo / add picture of my solution”. Your handwritten solutions will be collected here by subject.","m");return}
btn("📝 Open virtual paper (write with pen)",()=>penPad(null,()=>solBank()),"p");el("p",L.length+" handwritten pages. Tap a subject.","m");const g={};L.forEach(o=>{const b=o.k.split(".")[0];(g[b]=g[b]||[]).push(o)});
Object.keys(g).sort((a,b)=>a[0]===b[0]?+a.slice(1)-+b.slice(1):(a[0]<b[0]?1:-1)).forEach(b=>{const T=b[0]==="m"?TITLES:ETITLES,n=new Set(g[b].map(o=>o.k)).size;const x=btn("",()=>solSubject(b),"topic");el("b",bname(b)+(b==="note"?" · free writing":" · "+(T[+b.slice(1)]||"")),null,x);el("span",n+" problems · "+g[b].length+" pictures","m",x)})};
async function solSubject(b){page("✍️ "+bname(b),()=>solBank());if(b==="note"){btn("➕ New page",()=>penPad(null,()=>solSubject("note")),"p");let N=(await solAll()).filter(o=>o.k.split(".")[0]==="note").sort((a,c)=>c.t-a.t);const th=el("div",null,"sthumbs");N.forEach(o=>{const im=el("img",null,null,th);im.src=o.data;im.title=when(o.t);im.onclick=()=>viewSol(o,()=>solSubject("note"))});return}let L=await solAll();L=L.filter(o=>o.k.split(".")[0]===b);const by={};L.forEach(o=>(by[o.k]=by[o.k]||[]).push(o));
const ks=Object.keys(by).sort((x,y)=>{const a=parseK(x),c=parseK(y);return a.c-c.c||a.i-c.i});el("p","Each block is one problem with your own handwritten solution.","m");
for(const k of ks){const p=parseK(k),card=el("div",null,"sol");const hd=el("b","Loading…",null,card);hd.style.display="block";(async()=>{try{const d=await get(b+"/c"+p.c+".json"),q=d.qs[p.i];hd.textContent="Problem #"+q.no;const im=pic(q.img,card);card.insertBefore(im,hd.nextSibling)}catch(e){hd.textContent="Problem"}const th=el("div",null,"sthumbs",card);by[k].sort((a,c)=>a.t-c.t).forEach(o=>{const im=el("img",null,null,th);im.src=o.data;im.onclick=()=>viewSol(o,()=>solSubject(b))});btn("➕ Add another picture",async()=>{try{if(await addPhoto(k))solSubject(b)}catch(e){alert(e.message)}},"",card)})()}}

/* ---------- virtual paper: pen-aware handwriting ---------- */
window.penPad=function(k,back,host,opt){
 const isProb=k&&k!=="note.0.0"&&!(opt&&opt.sid),key=(opt&&opt.sid)?"note.0.0":(k||"note.0.0");let saved=true;const sid=opt&&opt.sid;
 const leave=()=>{if(!saved&&!confirm("You have writing that is not saved. Leave without saving?"))return;(back||(()=>greet()))()};
 if(!localStorage.getItem("pa_mig2")){try{localStorage.setItem("pa_sq","eraser");localStorage.setItem("pa_dbl","eraser");localStorage.setItem("pa_mig2","1")}catch(e){}}
 const NV=window.__padNav&&!host&&window.__padNav.L[window.__padNav.i]&&window.__padNav.L[window.__padNav.i]._k===k?window.__padNav:null;
 if(!host){page(NV?"📝 Question "+(NV.i+1)+" of "+NV.L.length:"📝 Virtual paper",leave);m.classList.remove("sp2");if(NV)window.__padNav=NV}
 const LS=(a,b)=>{try{return localStorage.getItem(a)||b}catch(e){return b}},SS=(a,b)=>{try{localStorage.setItem(a,b)}catch(e){}};
 let pm=LS("pm","auto"),paper=LS("paper","lines"),color=LS("pcol","#14213d"),base=3,erase=false,emode=LS("emode","rub"),prevTool=null,penSeen=false,S=[],R=[],cur=null;if(sid){try{S=JSON.parse(localStorage.getItem("pad_"+sid)||"[]")}catch(e){S=[]}}const persist=()=>{if(sid)try{localStorage.setItem("pad_"+sid,JSON.stringify(S.map(x=>x.x?{x:1,i:x.i}:({c:x.c,e:x.e,p:x.p.map(q=>[Math.round(q[0]*10)/10,Math.round(q[1]*10)/10,Math.round(q[2]*10)/10])}))))}catch(e){}};
 const top=el("div",null,"padbar");
 const bar=(t)=>{const d=el("div",null,"padrow",top);return d};
 const r1=bar(),r2=bar();
 const sw=[["#14213d","Black"],["#1f5fe0","Blue"],["#d3302b","Red"],["#12995a","Green"],["#7b3fe4","Purple"],["#f08c00","Orange"],["#e64980","Pink"]],dots=[];
 const setCol=c=>{if(!erase)prevTool=null;color=c;erase=false;SS("pcol",c);paint()};
 sw.forEach(([c,n])=>{const b=btn("",()=>setCol(c),"pen-sw",r1);b.title=n;b.setAttribute("aria-label",n);b.style.setProperty("--sw",c);dots.push([b,c])});
 const wl=el("label",null,"pen-wheel",r1);wl.title="More colors";const wi=el("input",null,null,wl);wi.type="color";wi.value=color;wi.oninput=()=>{setCol(wi.value)};
 const sizes=[["S",2],["M",4],["L",8]],sb=sizes.map(([n,w])=>btn(n,()=>{base=w;paint()},"",r1));
 const eb=btn("🧽",()=>toolEraser(),"",r1);const emb=btn("",()=>{emode=emode==="rub"?"stroke":"rub";SS("emode",emode);erase=true;paint()},"",r1);
 const ub=btn("↶",()=>{if(S.length){R.push(S.pop());redraw();saved=false;persist()}},"",r1),rb=btn("↷",()=>{if(R.length){S.push(R.pop());redraw();saved=false;persist()}},"",r1);
 const cb=btn("🗑",()=>{if(S.length&&confirm("Clear this page?")){S=[];R=[];redraw();saved=false;persist()}},"",r1);
 const pb=btn("",()=>{pm=pm==="auto"?"pen":pm==="pen"?"finger":"auto";SS("pm",pm);paint()},"",r2);
 const ppb=btn("",()=>{paper=paper==="lines"?"grid":paper==="grid"?"blank":"lines";SS("paper",paper);drawPaper();paint()},"",r2);
 btn("➕ Longer page",()=>setH(H+600),"",r2);btn("🖊 Pen buttons",()=>penSetup(),"",r2);
 const svb=btn("💾 Save",async()=>{try{await save()}catch(e){st.textContent=e.message}},"p",r2);
 const goTo=async j=>{try{if(!saved&&S.some(x=>!x.x))await save()}catch(e){}window.__padOn=false;NV.open(j)};
 if(NV){if(NV.i>0)btn("← Prev",()=>goTo(NV.i-1),"",r2);btn(NV.i<NV.L.length-1?"Next question →":"✓ Finish",()=>goTo(NV.i+1),"p",r2)}
 [r1,r2].forEach(r=>{r.style.cssText="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0"});
 [...r1.children,...r2.children].forEach(b=>{if(b.tagName==="BUTTON"&&!b.classList.contains("pen-sw")){b.style.margin="0";b.style.padding="8px 12px";b.style.width="auto"}});
 top.style.cssText="position:sticky;top:0;z-index:6;background:var(--card);border:2px solid var(--acc);border-radius:14px;padding:6px 8px;margin:6px 0";
 const st=el("p","","m");
 const grid=el("div",null,null,host);const left=el("div",null,null,grid),right=el("div",null,null,grid);
 if(isProb&&!host&&innerWidth>=900){grid.style.cssText="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:18px;align-items:start";left.style.cssText="position:sticky;top:70px;max-height:calc(100vh - 80px);overflow:auto"}
 right.appendChild(top);right.insertBefore(st,top.nextSibling);
 if(isProb&&!host){const q=parseK(k);el("b","Problem",null,left).style.display="block";get(q.b+"/c"+q.c+".json").then(d=>{const x=d.qs[q.i];left.querySelector("b").textContent="Problem #"+x.no;pic(x.img,left);x._k=k;if(window.ansBox){const S=window.__padSt=window.__padSt||{};const stt=NV?NV.st(NV.i):(S[k]||(S[k]={tries:[]}));const nb=el("div");ansBox(x,stt,{par:left,keys:false,onChange:()=>{if(NV)NV.save(NV.i);nb.textContent="";if(stt.done&&NV)btn(NV.i<NV.L.length-1?"Next question →  (your writing is saved)":"✓ Finish and see results",()=>goTo(NV.i+1),"p",nb)}});left.appendChild(nb);if(stt.done&&NV)btn(NV.i<NV.L.length-1?"Next question →":"✓ Finish",()=>goTo(NV.i+1),"p",nb)}if(window.tutor){const tp=[x.img];if(x.sol)tp.push(x.sol);if(x.cg)tp.push(x.cg);window.__pgBack=()=>penPad(k,back);tutor(tp,(window.topicLine?topicLine(x):"")+"First picture: the question. Second picture: the worked solution from the workbook."+(x.cg?" Third picture: Coach G's original solution. Follow its method and numbers first.":"")+" The correct choice is "+"ABCDE"[x.ans]+". The student is writing their solution on the virtual paper next to this.",null,left)}learnPanel(left,()=>ctxFromKey(k))}).catch(()=>{})}
 const wrap=el("div",null,null,right);wrap.style.cssText="position:relative;width:100%;border-radius:12px;overflow:hidden;border:2px solid var(--line);box-shadow:0 3px 12px #0003;background:#fffef8;margin-top:6px";
 const pc=document.createElement("canvas"),ic=document.createElement("canvas");[pc,ic].forEach(c=>{c.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%";wrap.appendChild(c)});ic.style.touchAction="none";ic.style.userSelect="none";ic.oncontextmenu=e=>e.preventDefault();
 const dpr=Math.min(2,window.devicePixelRatio||1);let W=0,H=Math.max(900,Math.round(innerHeight*1.4));
 const px=ic.getContext("2d",{desynchronized:true}),pp=pc.getContext("2d");
 function drawPaper(){pp.setTransform(1,0,0,1,0,0);pp.fillStyle="#fffef8";pp.fillRect(0,0,pc.width,pc.height);pp.scale(dpr,dpr);pp.strokeStyle="#9ec1e8";pp.lineWidth=1;pp.beginPath();
  if(paper==="lines"){for(let y=48;y<H;y+=36){pp.moveTo(0,y);pp.lineTo(W,y)}pp.stroke();pp.strokeStyle="#e9a0a0";pp.beginPath();pp.moveTo(56,0);pp.lineTo(56,H);pp.stroke()}
  else if(paper==="grid"){pp.strokeStyle="#c3d6ec";for(let y=0;y<H;y+=28){pp.moveTo(0,y);pp.lineTo(W,y)}for(let x=0;x<W;x+=28){pp.moveTo(x,0);pp.lineTo(x,H)}pp.stroke()}}
 function seg(a,b,sty){px.globalCompositeOperation=sty.e?"destination-out":"source-over";px.strokeStyle=sty.c;px.lineCap=px.lineJoin="round";px.lineWidth=b[2];px.beginPath();px.moveTo(a[0],a[1]);px.lineTo(b[0],b[1]);px.stroke()}
 function dot(p,sty){px.globalCompositeOperation=sty.e?"destination-out":"source-over";px.fillStyle=sty.c;px.beginPath();px.arc(p[0],p[1],p[2]/2,0,7);px.fill()}
 const hidden=()=>{const h=new Set();S.forEach(s=>{if(s.x)s.i.forEach(k=>h.add(k))});if(cur&&cur.x)cur.i.forEach(k=>h.add(k));return h};
 function redraw(){px.setTransform(1,0,0,1,0,0);px.clearRect(0,0,ic.width,ic.height);px.scale(dpr,dpr);const hd=hidden();S.forEach((s,k)=>{if(s.x||hd.has(k))return;if(s.p.length===1)dot(s.p[0],s);for(let i=1;i<s.p.length;i++)seg(s.p[i-1],s.p[i],s)})}
 function hitStroke(p){const hd=hidden(),rr=Math.max(10,base*3);let hit=false;S.forEach((s,k)=>{if(s.x||s.e||hd.has(k))return;for(let i=0;i<s.p.length;i++){const q=s.p[i],dx=q[0]-p[0],dy=q[1]-p[1];if(dx*dx+dy*dy<=rr*rr){cur.i.push(k);hit=true;break}if(i>0){const a=s.p[i-1],vx=q[0]-a[0],vy=q[1]-a[1],L2=vx*vx+vy*vy;if(L2>0){let t=((p[0]-a[0])*vx+(p[1]-a[1])*vy)/L2;t=Math.max(0,Math.min(1,t));const ex=a[0]+t*vx-p[0],ey=a[1]+t*vy-p[1];if(ex*ex+ey*ey<=rr*rr){cur.i.push(k);hit=true;break}}}}});if(hit)redraw()}
 function setH(h){H=h;W=wrap.clientWidth||600;wrap.style.height=H+"px";[pc,ic].forEach(c=>{c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)});drawPaper();redraw()}
 requestAnimationFrame(()=>setH(H));
 const rej=()=>pm==="pen"||(pm==="auto"&&penSeen);
 let sy=null;
 const pos=e=>{const r=ic.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const wd=e=>{const pr=e.pointerType==="pen"?Math.max(.15,e.pressure||.5):1;const f=e.pointerType==="pen"?.45+pr*1.1:1;return(cur&&cur.e?base*4:base)*f};
 ic.addEventListener("pointerdown",e=>{if(e.pointerType==="pen"){if(!penSeen){penSeen=true;paint()}}
  if(e.pointerType==="touch"&&rej()){sy=e.clientY;try{ic.setPointerCapture(e.pointerId)}catch(_){};return}
  if(e.pointerType==="touch"&&e.width>45&&e.height>45&&pm!=="finger")return;
  e.preventDefault();try{ic.setPointerCapture(e.pointerId)}catch(_){};const er=erase||(e.pointerType==="pen"&&((e.buttons&32)||(e.buttons&2)||e.button===5));
  const p=pos(e);if(er&&emode==="stroke"){cur={x:1,i:[],id:e.pointerId};hitStroke(p);return}cur={c:color,e:er,p:[],id:e.pointerId};cur.p.push([p[0],p[1],wd(e)]);dot(cur.p[0],cur)});
 ic.addEventListener("pointermove",e=>{if(sy!==null&&e.pointerType==="touch"){scrollBy(0,sy-e.clientY);sy=e.clientY;return}
  if(!cur||e.pointerId!==cur.id)return;e.preventDefault();if(cur.x){hitStroke(pos(e));return}const L=(e.getCoalescedEvents&&e.getCoalescedEvents())||[];(L.length?L:[e]).forEach(ev=>{const p=pos(ev),a=cur.p[cur.p.length-1],b=[p[0],p[1],wd(ev)];cur.p.push(b);seg(a,b,cur)})});
 const end=e=>{if(e.pointerType==="touch"&&sy!==null){sy=null;return}if(cur&&e.pointerId===cur.id){if(cur.x&&!cur.i.length){cur=null;return}if(cur.x)cur={x:1,i:[...new Set(cur.i)]};S.push(cur);R=[];cur=null;saved=false;persist();redraw()}};
 ic.addEventListener("pointerup",end);ic.addEventListener("pointercancel",e=>{if(cur&&e.pointerId===cur.id){redraw();cur=null}sy=null});
  function paint(){try{ind.className="pen-ind"+(erase?" er":"");ind.innerHTML=erase?"🧽 Eraser"+(emode==="stroke"?" · stroke":""):"<i style='background:"+color+"'></i> Pen"}catch(_){}dots.forEach(([b,c])=>{b.classList.toggle("on",!erase&&color===c)});wl.classList.toggle("on",!erase&&!sw.some(x=>x[0]===color));wl.style.setProperty("--cur",color);sb.forEach((b,i)=>b.className=base===sizes[i][1]?"p":"");eb.className=erase?"p":"";emb.textContent=emode==="rub"?"🧽 Rub":"✂️ Stroke";emb.className=erase?"on":"";emb.title=emode==="rub"?"Eraser rubs out where you drag":"Eraser deletes a whole stroke when touched";
  pb.textContent=pm==="auto"?"🖊 Auto palm guard":pm==="pen"?"🖊 Pen only":"☝ Pen + finger";ppb.textContent=paper==="lines"?"📃 Lined":paper==="grid"?"▦ Grid":"⬜ Blank";
  st.textContent=(penSeen?"✅ Pen detected. ":"No pen detected yet. ")+(rej()?"Your hand is ignored for drawing; drag with a finger to scroll the page.":"Finger drawing is on.")+" Pen button or flip end = eraser."+(erase?(emode==="stroke"?" ✂️ Stroke eraser: touch a stroke to delete it.":" 🧽 Rub eraser: drag to rub out."):"")}
 function toolEraser(){if(erase){erase=false}else{prevTool={color};erase=true}paint();fToast(erase?"🧽 Eraser":"✏️ Pen")}
 function toolPrev(){if(erase){erase=false;paint();return}const pc_=prevTool&&prevTool.color;prevTool={color};if(pc_&&pc_!==color){color=pc_;paint()}else{erase=true;paint()}}
 function nextColor(){const i=sw.findIndex(x=>x[0]===color);setCol(sw[(i+1)%sw.length][0])}
 function palette(){const ov=document.createElement("div");ov.className="tm-ov";ov.onclick=e=>{if(e.target===ov)ov.remove()};const bx=el("div",null,"tm-box",ov);document.body.appendChild(ov);el("b","🎨 Pick a color",null,bx).style.fontSize="18px";const g=el("div",null,"pen-pal",bx);
  ["#14213d","#495057","#1f5fe0","#0b7285","#12995a","#5c940d","#f08c00","#d3302b","#e64980","#7b3fe4","#862e9c","#8d5a2b"].forEach(c=>{const b=btn("",()=>{setCol(c);ov.remove()},"pen-sw",g);b.style.setProperty("--sw",c)});btn("🧽 Eraser",()=>{erase=true;paint();ov.remove()},"",bx);btn("Close",()=>ov.remove(),"",bx)}
 const ACT={eraser:["✏️↔🧽 Switch pen and eraser",toolEraser],prev:["↩ Previous tool (last color or eraser)",toolPrev],undo:["↶ Undo",()=>ub.onclick()],palette:["🎨 Open color palette",palette],nextcolor:["🌈 Next color",nextColor],none:["Do nothing",()=>{}]};
 const runAct=k=>{(ACT[k]||ACT.none)[1]();try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}};
 window.__padOn=true;try{Native.padOn&&Native.padOn(true)}catch(e){}
 window.onPenKey=(code)=>{if(!document.body.contains(wrap)){window.__padOn=false;try{Native.padOn&&Native.padOn(false)}catch(e){}return}
  try{window.__penLog&&typeof code==="number"&&window.__penLog("pen signal "+code)}catch(_){}if(!window.__penLearn){const n=Date.now();if(n-(window.__lastPenT||0)<400)return;window.__lastPenT=n}
  if(window.__penLearn){const which=window.__penLearn;window.__penLearn=null;try{Native.penLearn&&Native.penLearn(false)}catch(e){}SS("pk_"+which,String(code));fToast("✅ Learned: "+(which==="dbl"?"double-tap":"squeeze")+" (signal "+code+")");penSetup();return}
  const dbl=LS("pk_dbl",""),sq=LS("pk_sq","");if(String(code)===sq)runAct(LS("pa_sq","eraser"));else if(String(code)===dbl)runAct(LS("pa_dbl","eraser"));else runAct("eraser")};
 let lastKey=0;const kh=e=>{if(!document.body.contains(wrap)){window.removeEventListener("keydown",kh,true);window.removeEventListener("keyup",ku,true);return}const t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;
  e.preventDefault();e.stopPropagation();try{document.activeElement&&document.activeElement.blur()}catch(_){}if(e.repeat||Date.now()-lastKey<350)return;lastKey=Date.now();window.onPenKey("k:"+(e.code||e.key||e.keyCode))};
 const ku=e=>{const t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;if(document.body.contains(wrap)){e.preventDefault();e.stopPropagation()}};
 window.addEventListener("keydown",kh,true);window.addEventListener("keyup",ku,true);
 document.querySelectorAll(".pen-ind").forEach(x=>x.remove());const ind=document.createElement("button");ind.className="pen-ind";ind.onclick=()=>toolEraser();document.documentElement.appendChild(ind);
 function penSetup(){document.querySelectorAll(".tm-ov").forEach(x=>x.remove());const ov=document.createElement("div");ov.className="tm-ov";ov.onclick=e=>{if(e.target===ov)ov.remove()};const bx=el("div",null,"tm-box",ov);document.body.appendChild(ov);
  const hd=el("div",null,"f-row",bx);el("b","🖊 Pen buttons and gestures",null,hd).style.fontSize="18px";btn("✕",()=>ov.remove(),"f-ic",hd);{const lv=el("p","Last pen signal: "+(window.__lastPenSig||"none yet. Pinch or double-tap your pen now to test."),"m",bx);lv.id="pen-sig-live";lv.style.cssText="background:var(--soft);padding:8px 10px;border-radius:10px;font-weight:600"}
  el("p","For pens with double-tap or squeeze (like Xiaomi Focus Pen / Pen Pro). First teach the app your pen's signal, then pick what it does.","m",bx);
  [["dbl","Double-tap","eraser"],["sq","Squeeze (pinch)","eraser"]].forEach(([k,n,def])=>{const c=el("div",null,"f-card",bx);el("b",n,null,c).style.display="block";const kc=LS("pk_"+k,"");el("p",kc?"✅ Learned (signal "+kc+")":"Not learned yet.","m",c);
   btn("🎓 Learn: tap here, then "+n.toLowerCase()+" your pen",()=>{window.__penLearn=k;try{Native.penLearn&&Native.penLearn(true)}catch(e){}fToast("Now "+n.toLowerCase()+" your pen…");setTimeout(()=>{if(window.__penLearn===k){window.__penLearn=null;try{Native.penLearn&&Native.penLearn(false)}catch(e){}fToast("No signal came from the pen. See the note below.")}},8000)},"",c);
   const sel=el("select",null,null,c);Object.entries(ACT).forEach(([a,[t]])=>{const o=el("option",t,null,sel);o.value=a});sel.value=LS("pa_"+k,def);sel.onchange=()=>SS("pa_"+k,sel.value);
   btn("▶ Try the action now",()=>runAct(sel.value),"",c)});
  el("p","Side button: hold it while writing to erase (works on most pens). If the app never receives a double-tap or squeeze signal, your pen's system settings are using it for something else: in Xiaomi Settings › Additional settings › Xiaomi Focus Pen, set the gesture to the app's default or to 'Switch between pen and eraser'. Some pens only send these gestures to Xiaomi's own apps.","m",bx)}
 paint();
 async function save(){if(!S.length){st.textContent="Write something first.";return}
  let my=0;S.forEach(s=>s.p&&s.p.forEach(p=>{if(p[1]>my)my=p[1]}));const h=Math.min(H,Math.max(360,Math.round(my+70))),o=document.createElement("canvas");o.width=pc.width;o.height=Math.round(h*dpr);const c=o.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,o.width,o.height);c.drawImage(pc,0,0);c.drawImage(ic,0,0);
  const data=o.toDataURL("image/jpeg",.8);await solAdd({k:key,data,t:Date.now(),note:""});saved=true;st.textContent=isProb?"✅ Saved to this problem in your solution bank.":"✅ Saved to your notebook."}
};

/* ---------- learning panel (fills the empty left side on tablets) ---------- */
async function ctxFromKey(k){const q=parseK(k),d=await get(q.b+"/c"+q.c+".json"),x=d.qs[q.i];let tn="this topic",items=[];try{const tx=await get("tx/"+q.b+".json"),ti=tx.findIndex(L=>L&&L.some(e=>e[0]===q.c&&e[1]===q.i));const S=(q.b[0]==="e"?window.ESHEETS:window.SHEETS)||{},src=S[+q.b.slice(1)];if(ti>=0&&src){const sec=src.split(/^## /m).filter(z=>z.trim())[ti].trim().split("\n");tn=sec[0];items=sec.slice(1).filter(y=>y.trim()).map(y=>y.replace(/^- /,""))}}catch(e){}return{tn,items,sol:x.sol,cg:x.cg}}
window.learnPanel=function(par,getCtx){const w=el("div",null,"sol",par);let on;try{on=localStorage.getItem("learn")!=="0"}catch(e){on=true}let tab=(()=>{try{return localStorage.getItem("lptab")||"f"}catch(e){return"f"}})();let ctx=null;
 const hd=el("div",null,"two",w),body=el("div",null,null,w);hd.style.gridTemplateColumns="1fr";
 const tg=btn("",()=>{on=!on;try{localStorage.setItem("learn",on?"1":"0")}catch(e){}draw()},"",hd);
 const chips=el("div",null,"chips",w);
 const draw=async()=>{tg.textContent=on?"🎓 Learning mode: ON (tap to hide the help)":"📝 Exam mode: help hidden (tap for learning mode)";tg.className=on?"p":"";chips.textContent="";body.textContent="";chips.style.display=on?"flex":"none";if(!on){el("p","Nothing shown on purpose. Solve it on your own.","m",body);return}
  [["f","📌 Concept & formulas"],["l","🪜 How to solve"],["s","✅ Solution"]].forEach(([k,n])=>btn(n,()=>{tab=k;try{localStorage.setItem("lptab",k)}catch(e){}draw()},tab===k?"on":"",chips));
  const msg=el("p","Loading…","m",body);try{if(!ctx)ctx=await getCtx();msg.remove()}catch(e){msg.textContent="Could not load.";return}
  if(tab==="f"){el("span","📚 "+ctx.tn,"tag",body);if(!ctx.items.length)el("p","No formula cards linked to this problem.","m",body);ctx.items.forEach(raw=>{const c=el("div",null,"card",body),h=/^([^:$]{2,48}):\s+(.+)$/.exec(raw);if(h)el("b",h[1],null,c);face(c,h?h[2]:raw)})}
  else if(tab==="l"){el("span","📚 "+ctx.tn,"tag",body);ladderTo(body,ctx.tn)}
  else{if(ctx.cg){el("b","🧑‍🏫 Coach G original solution",null,body).style.display="block";pic(ctx.cg,body)}if(ctx.sol){el("b","📘 Workbook solution",null,body).style.display="block";pic(ctx.sol,body)}if(!ctx.cg&&!ctx.sol)el("p","No solution picture for this problem.","m",body)}};
 draw();return w};
window.keyCtx=ctxFromKey;
/* ---------- offline formula library ---------- */
function face(par,body){const f=el("div",null,"face",par);cardLines(body).forEach(line=>{const row=el("div",null,"line",f);line.forEach(x=>{if(x.t)el("span",x.t+" ",null,row);else{const big=x.m.length>7||line.length===1;const e=document.createElement(big?"div":"span");e.className=big?"fx":"fs";if(window.katex)katex.render(big?"\\displaystyle "+x.m:x.m,e,{throwOnError:false});else e.textContent=x.m;row.appendChild(e);row.appendChild(document.createTextNode(" "))}})});return f}
const LADDER=[["1 · Say it in words","Read the formula aloud. Which quantities does it connect, and what can it find for you?"],
["2 · Name every symbol","Write each symbol with its unit. Mark the one you must find and the ones the problem gives. A hidden value often sits in a word such as “doubles”, “per year” or “at rest”."],
["3 · Recognize the problem","Read the last sentence first: what is asked? Circle the numbers with units. If the asked quantity is in this formula, this is the right tool."],
["4 · Set it up","Write Given / Required / Formula. Make units agree (degrees or radians, m or cm, % as a decimal). Rearrange for the unknown first, then substitute."],
["5 · Solve in order","Substitute with units, then brackets, powers, × ÷, + −. Keep 4 digits and round only at the end."],
["6 · Check","Is the size sensible? Put the answer back in the formula. Wrong choices are usually the common slip: forgot to square, wrong unit, degrees vs radians, a sign."],
["7 · Lock it in","Use 🙈 Hide formulas, then rewrite it from memory. Then try the 🟢 Easy example, then 🟡 Medium, then 🔴 Hard of “{T}” in 🎓 Easy · Medium · Hard examples."]];
window.ladderTo=(par,tn)=>LADDER.forEach(([h,t])=>{const d=el("div",null,"ladder",par);el("b",h,null,d).style.display="block";el("span",t.replace("{T}",tn),"m",d)});
window.offGuide=function(par,raw,topicName){const w=el("div",null,"ai",par);el("b","📴 Offline step-by-step (no internet needed)",null,w).style.display="block";face(w,raw.replace(/^[^:$]{2,48}:\s+/,""));
LADDER.forEach(([h,t])=>{const d=el("div",null,"ladder",w);el("b",h,null,d).style.display="block";el("span",t.replace("{T}",topicName),"m",d)});
btn("✖ Close",()=>{w.remove()},"",w);return w};
window.faceTo=face;window.pickPhoto=pickFile;window.shrinkImg=shrink;window.formulaLibHome=function(){page("📴 Offline formula library",()=>greet());el("p","Works with no internet. Pick a subject, then search every formula in it.","m");
const row=(P,T,n0)=>{for(let i=1;i<=9;i++){btn((P==="m"?"MATH ":"ESAS ")+i+" · "+(T[i]||""),()=>{PFX=P;LAB=P==="m"?"MATH":"ESAS";MN=i;M9=null;formulaLib()},"")}};
el("b","📐 Mathematics").style.display="block";row("m",TITLES);el("b","🧪 Engineering allied subjects").style.display="block";row("e",ETITLES)};
window.formulaLib=function(){page("📴 "+LAB+" "+MN+" formulas",()=>PFX&&formulaLibHome());m.classList.add("lib");const all=topics();let n=0;all.forEach(t=>n+=t.items.length);el("p",n+" cards in "+all.length+" topics. Search by word or symbol, for example “area”, “sin”, “work”.","m");
const q=el("input");q.placeholder="🔎 Search formulas";q.type="search";const out=el("div");
const draw=()=>{out.textContent="";const s=q.value.trim().toLowerCase();let shown=0;all.forEach((t,ti)=>{const its=t.items.filter(x=>!s||x.toLowerCase().includes(s)||t.name.toLowerCase().includes(s));if(!its.length)return;const h=el("h3",(ti+1)+". "+t.name,null,out);h.style.marginTop="18px";its.forEach(raw=>{if(shown++>60&&s===""&&false)return;const c=el("div",null,"card",out),top=el("div",null,"cardtop",c);const hm=/^([^:$]{2,48}):\s+(.+)$/.exec(raw);el("b",hm?hm[1]:"Card",null,top);face(c,hm?hm[2]:raw);const bar=el("div",null,"two",c);let g=null;btn("📴 How to use",()=>{if(g){g.remove();g=null}else g=offGuide(c,raw,t.name)},"",bar);btn("🎓 Examples (easy · medium · hard)",()=>topicCards(ti),"p",bar)})});if(!out.firstChild)el("p","No formula matches. Try another word.","m",out)};
q.oninput=draw;m.appendChild(q);m.appendChild(out);draw()};
})();
