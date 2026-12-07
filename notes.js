/* v72 My notes: your own notes, photos and PDFs, filed by subject and chapter (your index).
   Stored on this device in IndexedDB. Pictures are shrunk before saving; PDFs are stored whole. */
(function(){
const SUBS=[["gen","📁 General"]];for(let i=1;i<=9;i++)SUBS.push(["m"+i,"📐 MATH "+i]);for(let i=1;i<=9;i++)SUBS.push(["e"+i,"🧪 ESAS "+i]);
const subName=s=>(SUBS.find(x=>x[0]===s)||[0,"📁 General"])[1];
let _db;
function db(){return _db||(_db=new Promise((ok,no)=>{const r=indexedDB.open("reeview_notes",1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains("notes"))d.createObjectStore("notes",{keyPath:"id"});if(!d.objectStoreNames.contains("files"))d.createObjectStore("files",{keyPath:"id"})};r.onsuccess=()=>ok(r.result);r.onerror=()=>{_db=null;no(r.error)}}))}
async function tx(store,mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction(store,mode),s=t.objectStore(store);let res;const r=fn(s);if(r)r.onsuccess=()=>res=r.result;t.oncomplete=()=>ok(res);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error||new Error("Storage is full or blocked."))})}
const nAll=async()=>(await tx("notes","readonly",s=>s.getAll()))||[];
const nGet=id=>tx("notes","readonly",s=>s.get(id));
const nPut=n=>tx("notes","readwrite",s=>s.put(n));
const nDel=id=>tx("notes","readwrite",s=>s.delete(id));
const fGet=id=>tx("files","readonly",s=>s.get(id));
const fPut=f=>tx("files","readwrite",s=>s.put(f));
const fDel=id=>tx("files","readwrite",s=>s.delete(id));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const kb=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
window.notesCount=async(sub,ch)=>{try{return(await nAll()).filter(n=>n.sub===sub&&(ch==null||n.ch===ch)).length}catch(e){return 0}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* shrink a photo: longest side 1800 px, JPEG 85% */
async function shrink(file,max,q){try{const bm=await createImageBitmap(file);const k=Math.min(1,max/Math.max(bm.width,bm.height));const c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
 return await new Promise(r=>c.toBlob(b=>r(b||file),"image/jpeg",q))}catch(e){return file}}
async function thumbOf(blob){const b=await shrink(blob,260,.7);return await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=()=>r("");fr.readAsDataURL(b)})}

/* save one picked file; returns its record for the note */
async function storeFile(file){if(/pdf/i.test(file.type)||/\.pdf$/i.test(file.name||"")){const pages=(await openPdf(file)).numPages;const f={id:uid(),kind:"pdf",name:file.name||"document.pdf",size:file.size,pages};await fPut({id:f.id,blob:file,type:"application/pdf",name:f.name});return f}
 const b=await shrink(file,1800,.85);const f={id:uid(),kind:"img",name:file.name||"photo.jpg",size:b.size};await fPut({id:f.id,blob:b,type:b.type||"image/jpeg",name:f.name});f._url=URL.createObjectURL(b);return f}
async function makeThumb(files){try{const fi=files.find(f=>f.kind==="img");if(fi){const F=await fGet(fi.id);return await thumbOf(F.blob)}const fp=files.find(f=>f.kind==="pdf");if(fp)return await pdfThumb(fp.id)}catch(e){}return""}
/* pdf.js loads only when a PDF is opened */
let _pdf;
function pdfLib(){return _pdf||(_pdf=new Promise((ok,no)=>{if(window.pdfjsLib)return ok(window.pdfjsLib);const s=document.createElement("script");s.src="lib/pdfjs.js";s.onload=()=>{try{pdfjsLib.GlobalWorkerOptions.workerSrc="lib/pdfworker.js";ok(pdfjsLib)}catch(e){no(e)}};s.onerror=()=>{_pdf=null;no(new Error("The PDF viewer could not load."))};document.head.appendChild(s)}))}
async function openPdf(blob){const L=await pdfLib();return await L.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise}

/* math in note text: $...$ */
function richText(par,s){if(window.fcRich){window.fcRich(par,s);return}par.textContent=s}

/* ---------------- home: your index ---------------- */
async function notesHome(opt){opt=opt||{};const back=opt.back||window.__notesBack||greet;window.__notesBack=back;
 page("📒 My notes",back);el("p","Your own notes, how-to-solve steps, photos and whole PDFs, filed by subject and chapter. Saved on this device only.","m");
 const top=el("div",null,"two");btn("➕ New note",()=>noteEdit(null,{sub:opt.sub||"gen",ch:opt.ch!=null?opt.ch:-1}),"p",top);btn("📄 Add a whole PDF",()=>noteEdit(null,{sub:opt.sub||"gen",ch:opt.ch!=null?opt.ch:-1,pdf:1}),"",top);
 const q=el("input");q.placeholder="🔎 Search my notes";q.type="search";q.className="nt-search";
 const chips=el("div",null,"chips nt-chips");let cur=opt.sub||"all";
 const list=el("div",null,"nt-list"),foot=el("p","","m nt-foot");
 let all=[];try{all=await nAll()}catch(e){el("p","Notes storage is not available here: "+e.message,"c",list);return}
 const used=new Set(all.map(n=>n.sub));
 const paintChips=()=>{chips.textContent="";[["all","All ("+all.length+")"],...SUBS.filter(s=>used.has(s[0])||s[0]===opt.sub)].forEach(([k,t])=>{const b=btn(k==="all"?t:t+" ("+all.filter(n=>n.sub===k).length+")",()=>{cur=k;paintChips();paint()},cur===k?"p":"",chips)})};
 const names={};
 const paint=async()=>{list.textContent="";const s=q.value.trim().toLowerCase();
  let L=all.filter(n=>(cur==="all"||n.sub===cur)&&(!s||(n.title+" "+n.text+" "+(n.files||[]).map(f=>f.name).join(" ")).toLowerCase().includes(s)));
  if(!L.length){el("p",all.length?"No notes match.":"No notes yet. Tap ➕ New note to save your own tutorial, a photo of your notebook, or a PDF of a book.","m",list);return}
  L.sort((a,b)=>(a.sub===b.sub?0:SUBS.findIndex(x=>x[0]===a.sub)-SUBS.findIndex(x=>x[0]===b.sub))||(a.ch-b.ch)||(b.pin|0)-(a.pin|0)||b.updated-a.updated);
  let lastS=null,lastC=null;
  for(const n of L){if(n.sub!==lastS){lastS=n.sub;lastC=null;el("div",subName(n.sub),"f-sec",list)}
   if(n.ch!==lastC){lastC=n.ch;if(n.ch>=0){if(!(n.sub in names))names[n.sub]=window.bookNames?await bookNames(n.sub):null;const N=names[n.sub];el("div",(N&&N[n.ch]?N[n.ch].name:"Chapter "+n.ch),"nt-ch",list)}}
   noteCard(n,list)}};
 q.oninput=paint;paintChips();await paint();
 try{if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();foot.textContent="Storage used by the app: "+kb(e.usage||0)+(e.quota?" of about "+kb(e.quota)+" available":"")+"."}}catch(e){}
 list.after(foot)}
window.notesHome=notesHome;

function noteCard(n,par,back){const c=el("button",null,"nt-card",par);c.onclick=()=>noteView(n.id,back);
 const th=el("div",null,"nt-th",c);if(n.thumb){const i=el("img",null,null,th);i.src=n.thumb;i.alt=""}else th.textContent=(n.files||[]).some(f=>f.kind==="pdf")?"📄":"📝";
 const t=el("div",null,"nt-tx",c);el("b",(n.pin?"📌 ":"")+(n.title||"Untitled note"),null,t);
 const im=(n.files||[]).filter(f=>f.kind==="img").length,pd=(n.files||[]).filter(f=>f.kind==="pdf");
 el("span",[n.tpName?"📌 "+n.tpName:"",n.text?n.text.replace(/\s+/g," ").slice(0,90):"",im?"📷 "+im:"",pd.length?"📄 "+pd.map(f=>f.name+(f.pages?" ("+f.pages+" p)":"")).join(", "):""].filter(Boolean).join(" · "),"m",t)}

/* ---------------- editor ---------------- */
const TEMPLATE="Concept:\nFormula:\nWhen to use it:\nSteps:\n1. \n2. \n3. \nCalculator (Canon F-789SGA):\nWatch out:\nExample:\n";
async function noteEdit(id,pre){pre=pre||{};let n=id?await nGet(id):null;const isNew=!n;
 n=n||{id:uid(),title:"",sub:pre.sub||"gen",ch:pre.ch!=null?pre.ch:-1,tp:pre.tp,tpName:pre.tpName,text:"",files:[],created:Date.now(),updated:Date.now(),bm:{},last:{}};
 const added=[],removed=[];const files=(n.files||[]).slice();
 page(isNew?"➕ New note":"✏️ Edit note",()=>isNew?(pre.back?pre.back():notesHome()):noteView(n.id,pre.back));
 const ti=el("input");ti.placeholder="Title (e.g. My shortcut for related rates)";ti.value=n.title;ti.className="nt-in";
 const row=el("div",null,"two");const ss=el("select",null,"nt-in",row);SUBS.forEach(([k,t])=>{const o=el("option",t,null,ss);o.value=k});ss.value=n.sub;
 const cs=el("select",null,"nt-in",row);
 const fillCh=async()=>{cs.textContent="";el("option","Whole subject (no chapter)",null,cs).value="-1";if(ss.value!=="gen"&&window.bookNames){const N=await bookNames(ss.value);(N||[]).forEach((c,i)=>{const o=el("option",c.name,null,cs);o.value=String(i)})}cs.value=String(ss.value===n.sub?n.ch:-1);if(cs.value==="")cs.value="-1"};
 ss.onchange=fillCh;await fillCh();
 if(n.tpName){const tr=el("div",null,"f-bar nt-tpbar");const tg=el("span","📌 Index topic: "+n.tpName,"f-chip",tr);btn("✕",()=>{n.tp=undefined;n.tpName="";tr.remove()},"f-ic",tr)}
 const tl=el("div",null,"nt-tl");el("b","My notes / how I solve it",null,tl);btn("📋 Use the how-to template",()=>{if(!ta.value.trim())ta.value=TEMPLATE;else ta.value+="\n"+TEMPLATE;ta.focus()},"nt-mini",tl);
 const ta=el("textarea",null,"nt-ta");ta.value=n.text;ta.placeholder="Write it your way: the idea, the formula, your steps, calculator keys, traps. Math in $...$ shows as a formula, e.g. $A=\\pi r^2$.";ta.rows=10;
 el("div","Pictures and PDFs","f-sec");const fl=el("div",null,"nt-files");
 const paintFiles=()=>{fl.textContent="";if(!files.length)el("p","None yet.","m",fl);files.forEach((f,i)=>{const r=el("div",null,"nt-file",fl);
  if(f.kind==="img"&&f._url){const im=el("img",null,null,r);im.src=f._url}else el("span",f.kind==="pdf"?"📄":"🖼",null,r);
  el("span",f.name+" · "+kb(f.size||0)+(f.pages?" · "+f.pages+" pages":""),"m",r);const x=btn("✕",()=>{removed.push(f.id);files.splice(i,1);paintFiles()},"f-ic",r);x.title="Remove"})};
 for(const f of files)if(f.kind==="img"){try{const F=await fGet(f.id);if(F)f._url=URL.createObjectURL(F.blob)}catch(e){}}
 paintFiles();
 const st=el("p","","m");
 const add=async(list,kind)=>{for(const file of list){st.textContent="Adding "+file.name+"…";try{
   let f;try{f=await storeFile(file)}catch(e){st.textContent=(/pdf/i.test(file.type)?"That file could not be read as a PDF: ":"Could not add "+file.name+": ")+(e.message||e);continue}
   added.push(f.id);files.push(f);if(f.kind==="pdf"&&!ti.value)ti.value=f.name.replace(/\.pdf$/i,"")
  }catch(e){st.textContent="Could not save "+file.name+": "+(e.message||e)+" (storage may be full).";return}}st.textContent="";paintFiles()};
 const ab=el("div",null,"two");
 const pi=el("input",null,null,ab);pi.type="file";pi.accept="image/*";pi.multiple=true;pi.hidden=true;pi.onchange=()=>{add([...pi.files],"img");pi.value=""};
 const pp=el("input",null,null,ab);pp.type="file";pp.accept="application/pdf";pp.hidden=true;pp.onchange=()=>{add([...pp.files],"pdf");pp.value=""};
 btn("📷 Take or choose photos",()=>pi.click(),"",ab);btn("📄 Add a PDF",()=>pp.click(),"",ab);
 const pin=el("label",null,"nt-pin");const pc=el("input",null,null,pin);pc.type="checkbox";pc.checked=!!n.pin;pin.append(" 📌 Pin to the top of its chapter");
 const sv=el("div",null,"two");
 btn("💾 Save",async()=>{if(!ti.value.trim()&&!ta.value.trim()&&!files.length){st.textContent="Add a title, some text, a photo or a PDF first.";return}
  n.title=ti.value.trim()||(files[0]?files[0].name:"My note");n.sub=ss.value;n.ch=+cs.value;n.text=ta.value;n.pin=pc.checked?1:0;n.updated=Date.now();
  n.files=files.map(({_url,...f})=>f);for(const id of removed){try{await fDel(id)}catch(e){}}
  n.thumb=await makeThumb(files);
  try{await nPut(n);fToast("📒 Note saved");noteView(n.id,pre.back)}catch(e){st.textContent="Could not save: "+e.message}},"p",sv);
 btn("Cancel",async()=>{for(const id of added){try{await fDel(id)}catch(e){}}isNew?(pre.back?pre.back():notesHome()):noteView(n.id,pre.back)},"",sv);
 if(pre.pdf)setTimeout(()=>pp.click(),200)}
window.noteEdit=noteEdit;
async function pdfThumb(fid){const F=await fGet(fid);const pdf=await openPdf(F.blob);const pg=await pdf.getPage(1);const v=pg.getViewport({scale:1});const vp=pg.getViewport({scale:260/Math.max(v.width,v.height)});const c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;return c.toDataURL("image/jpeg",.7)}

/* ---------------- view ---------------- */
async function noteView(id,back){const n=await nGet(id);if(!n){back?back():notesHome();return}
 page("📒 "+(n.title||"Note"),back||(()=>notesHome({sub:n.sub})));
 let chn="";if(n.ch>=0&&window.bookNames){const N=await bookNames(n.sub);chn=N&&N[n.ch]?" · "+N[n.ch].name:""}
 el("p",subName(n.sub)+chn+(n.tpName?" · 📌 "+n.tpName:"")+" · updated "+new Date(n.updated).toLocaleDateString(),"m");
 const tools=el("div",null,"two");btn("✏️ Edit",()=>noteEdit(n.id,{back}),"",tools);
 const db_=btn("🗑 Delete",async()=>{if(db_.dataset.sure!=="1"){db_.dataset.sure="1";db_.textContent="Tap again to delete";setTimeout(()=>{if(db_.isConnected){db_.dataset.sure="";db_.textContent="🗑 Delete"}},3000);return}
  for(const f of n.files||[]){try{await fDel(f.id)}catch(e){}}await nDel(n.id);fToast("Note deleted");back?back():notesHome({sub:n.sub})},"",tools);
 if(n.text){const t=el("div",null,"f-card nt-text");richText(t,n.text)}
 const pdfs=(n.files||[]).filter(f=>f.kind==="pdf"),ims=(n.files||[]).filter(f=>f.kind==="img");
 pdfs.forEach(f=>{const b=btn("",()=>pdfView(n.id,f.id,back),"nt-pdfbtn");el("b","📄 "+f.name,null,b);el("span",(f.pages?f.pages+" pages · ":"")+kb(f.size||0)+(n.last&&n.last[f.id]?" · continue at page "+n.last[f.id]:""),"m",b)});
 if(ims.length){const g=el("div",null,"nt-grid");for(const [i,f] of ims.entries()){const F=await fGet(f.id);if(!F)continue;const u=URL.createObjectURL(F.blob);const im=el("img",null,null,g);im.src=u;im.alt=f.name;im.onclick=()=>zoomer(ims,i)}}}
window.noteView=noteView;

/* full-screen picture viewer: pinch or double-tap to zoom, swipe for next */
async function zoomer(ims,i){const ov=el("div",null,"nt-zoom",document.body);const bar=el("div",null,"nt-zbar",ov);const lab=el("span","",null,bar);btn("✕",()=>ov.remove(),"f-ic",bar);
 const box=el("div",null,"nt-zbox",ov);const im=el("img",null,null,box);let s=1,x=0,y=0;const ap=()=>im.style.transform="translate("+x+"px,"+y+"px) scale("+s+")";
 const show=async k=>{i=(k+ims.length)%ims.length;const F=await fGet(ims[i].id);im.src=URL.createObjectURL(F.blob);s=1;x=y=0;ap();lab.textContent=(i+1)+" / "+ims.length};
 const pts=new Map();let d0=0,s0=1,sx=0,sy=0,x0=0,y0=0,t0=0,lastTap=0;
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);s0=s}else{sx=e.clientX;sy=e.clientY;x0=x;y0=y;t0=Date.now()}};
 box.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()];s=Math.min(6,Math.max(1,s0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0));ap()}else if(s>1){x=x0+e.clientX-sx;y=y0+e.clientY-sy;ap()}};
 box.onpointerup=e=>{pts.delete(e.pointerId);if(pts.size)return;const dx=e.clientX-sx;if(s===1&&Math.abs(dx)>60&&Date.now()-t0<600){show(i+(dx<0?1:-1));return}
  if(Date.now()-lastTap<300){s=s>1?1:2.5;x=y=0;ap()}lastTap=Date.now()};
 if(ims.length>1){btn("◀",()=>show(i-1),"nt-znav l",ov);btn("▶",()=>show(i+1),"nt-znav r",ov)}
 show(i)}

/* ---------------- PDF reader ---------------- */
async function pdfView(nid,fid,back){const n=await nGet(nid);const meta=(n.files||[]).find(f=>f.id===fid);
 page("📄 "+(meta?meta.name:"PDF"),()=>noteView(nid,back));const st=el("p","Opening…","m");
 let pdf;try{const F=await fGet(fid);pdf=await openPdf(F.blob)}catch(e){st.textContent="Could not open this PDF: "+(e.message||e);return}st.remove();
 const N=pdf.numPages;let p=Math.min(N,(n.last&&n.last[fid])||1),zoom=+(ls.get("pdfzoom")||1);
 const bar=el("div",null,"nt-pbar");const prev=btn("◀",()=>go(p-1),"",bar);const pi=el("input",null,null,bar);pi.type="number";pi.min=1;pi.max=N;pi.className="nt-pg";el("span","/ "+N,"m",bar);const next=btn("▶",()=>go(p+1),"",bar);
 btn("−",()=>{zoom=Math.max(.6,zoom-.2);ls.set("pdfzoom",zoom);draw()},"",bar);btn("+",()=>{zoom=Math.min(3,zoom+.2);ls.set("pdfzoom",zoom);draw()},"",bar);
 pi.onchange=()=>go(+pi.value);
 const bmRow=el("div",null,"chips nt-bm");
 const wrap=el("div",null,"nt-pwrap");const cv=el("canvas",null,null,wrap);
 const paintBm=()=>{bmRow.textContent="";const L=(n.bm&&n.bm[fid])||[];
  const add=btn("🔖 Bookmark page "+p,()=>{add.remove();const f=el("div",null,"nt-bmadd",bmRow);const inp=el("input",null,"nt-in",f);inp.value="Page "+p;inp.placeholder="Name, e.g. Chapter 3: Limits";
   btn("Save",()=>{n.bm=n.bm||{};(n.bm[fid]=n.bm[fid]||[]).push({p,l:inp.value.trim()||("Page "+p)});n.bm[fid].sort((a,b)=>a.p-b.p);nPut(n);paintBm()},"p",f);btn("Cancel",paintBm,"",f);inp.focus();inp.select()},"",bmRow);
  L.forEach((b,k)=>{const c=el("span",null,"nt-bmc"+(b.p===p?" on":""),bmRow);btn("🔖 "+b.l+" · p"+b.p,()=>go(b.p),"",c);btn("✕",()=>{L.splice(k,1);nPut(n);paintBm()},"f-ic",c)})};
 let busy=null;
 const draw=async()=>{pi.value=p;prev.disabled=p<=1;next.disabled=p>=N;const my=Symbol();busy=my;
  const pg=await pdf.getPage(p);if(busy!==my)return;const w=Math.min(wrap.clientWidth||m.clientWidth||800,1400)*zoom;const v=pg.getViewport({scale:1});const sc=w/v.width,dpr=Math.min(2,window.devicePixelRatio||1);
  const vp=pg.getViewport({scale:sc*dpr});cv.width=vp.width;cv.height=vp.height;cv.style.width=(vp.width/dpr)+"px";cv.style.height=(vp.height/dpr)+"px";
  try{await pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise}catch(e){}
  n.last=n.last||{};n.last[fid]=p;nPut(n).catch(()=>{});paintBm()};
 const go=k=>{k=Math.max(1,Math.min(N,k|0));if(k===p&&cv.width)return draw();p=k;draw();wrap.scrollTop=0;window.scrollTo(0,0)};
 let sx=0,sy=0,t0=0;wrap.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;t0=Date.now()});wrap.addEventListener("pointerup",e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(zoom<=1.01&&Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy)&&Date.now()-t0<700)go(p+(dx<0?1:-1))});
 const nav=el("div",null,"two");btn("◀ Previous page",()=>go(p-1),"",nav);btn("Next page ▶",()=>go(p+1),"p",nav);
 draw()}
window.pdfView=pdfView;

/* ---------------- My sources for one index topic ---------------- */
window.notesTopicCount=async(sub,tp)=>{try{return(await nAll()).filter(n=>n.sub===sub&&n.tp===tp).length}catch(e){return 0}};
async function topicSources(o){const self=()=>topicSources(o);page("📎 My sources",o.back);
 el("p",subName(o.sub)+" · "+o.name,"f-chip nt-tphead");
 el("p","Keep your own pictures and PDFs for this topic here: book pages, your notebook, a reviewer, worked solutions you trust.","m");
 const ab=el("div",null,"nt-srcbtns");const st=el("p","","m");
 const quick=async list=>{if(!list.length)return;const files=[];for(const file of list){st.textContent="Adding "+file.name+"…";try{files.push(await storeFile(file))}catch(e){st.textContent="Could not add "+file.name+": "+(e.message||e);if(!files.length)return}}
  const pdf=files.find(f=>f.kind==="pdf");const n={id:uid(),title:pdf?pdf.name.replace(/\.pdf$/i,""):o.name+" · "+files.length+" picture"+(files.length>1?"s":""),sub:o.sub,ch:o.ch!=null?o.ch:-1,tp:o.tp,tpName:o.name,text:"",files:files.map(({_url,...f})=>f),created:Date.now(),updated:Date.now(),bm:{},last:{}};
  n.thumb=await makeThumb(files);try{await nPut(n);fToast("📎 Added to "+o.name);self()}catch(e){st.textContent="Could not save: "+e.message}};
 const pi=el("input",null,null,ab);pi.type="file";pi.accept="image/*";pi.multiple=true;pi.hidden=true;pi.onchange=()=>{quick([...pi.files]);pi.value=""};
 const pp=el("input",null,null,ab);pp.type="file";pp.accept="application/pdf";pp.multiple=true;pp.hidden=true;pp.onchange=()=>{quick([...pp.files]);pp.value=""};
 btn("📷 Add pictures",()=>pi.click(),"p",ab);btn("📄 Add a PDF",()=>pp.click(),"p",ab);btn("✍️ Write a note",()=>noteEdit(null,{sub:o.sub,ch:o.ch!=null?o.ch:-1,tp:o.tp,tpName:o.name,back:self}),"",ab);
 const list=el("div",null,"nt-list");let L=[];try{L=(await nAll()).filter(n=>n.sub===o.sub&&n.tp===o.tp)}catch(e){el("p","Notes storage is not available here: "+e.message,"c",list);return}
 L.sort((a,b)=>(b.pin|0)-(a.pin|0)||b.updated-a.updated);
 if(!L.length)el("p","No sources yet for this topic. Add a picture or a PDF above.","m",list);
 L.forEach(n=>noteCard(n,list,self));
 btn("📒 All my notes",()=>notesHome({sub:o.sub,back:self}),"",m)}
window.topicSources=topicSources;
})();
