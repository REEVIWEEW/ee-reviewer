/* My own flashcards: photo cards, spaced review, AI as reference */
(function(){
let _d=null;const cdb=()=>_d||(_d=new Promise(r=>{try{const q=indexedDB.open("eer_cards",1);q.onupgradeneeded=()=>q.result.createObjectStore("c",{keyPath:"id",autoIncrement:true});q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}}));
const T=(mode,f)=>cdb().then(d=>{if(!d)throw new Error("This phone cannot save cards here.");return new Promise((res,rej)=>{const t=d.transaction("c",mode),s=t.objectStore("c"),r=f(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})});
window.cardsAll=()=>T("readonly",s=>s.getAll());
const put=o=>T("readwrite",s=>s.put(o)),del=id=>T("readwrite",s=>s.delete(id));
const SUBJ=["Other",...[1,2,3,4,5,6,7,8,9].map(n=>"MATH "+n),...[1,2,3,4,5,6,7,8,9].map(n=>"ESAS "+n)];
const css=document.createElement("style");css.textContent=`.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.cgrid .mc{border:2px solid var(--acc);border-radius:12px;padding:6px;background:var(--card);cursor:pointer}.cgrid .mc img{width:100%;height:100px;object-fit:cover;border-radius:8px}.cgrid .mc.sel{outline:4px solid var(--y)}.cf input,.cf select,.cf textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:16px;margin:4px 0}`;document.head.appendChild(css);
const ai=()=>store.get()&&navigator.onLine!==false;
async function readAI(c){const parts=[{text:"This is a student's own flashcard. First write what is on it exactly (use LaTeX with $...$ for math). Then give a short 2-line explanation and the subject topic. Plain, simple words."},part(c.front)];if(c.back)parts.push({text:"Back side:"},part(c.back));const a=await gemini([{role:"user",parts}]);c.text=a;await put(c);return a}
window.cardsHome=async function(){page("🗂 My flashcards",()=>hubHome());m.classList.remove("sp2");let L=[];try{L=await cardsAll()}catch(e){el("p",e.message,"m");return}
 el("p","Photograph your own flashcards or a friend's. Review them with spaced repetition, and let the AI read them and use them as a reference.","m");
 btn("➕ New flashcard (take a photo)",()=>editor(null),"p");
 if(L.length){btn("🧠 Review my cards ("+L.length+")",()=>recall(true),"p");btn("🤖 Ask the AI using my cards",()=>askAI(L),"p");btn("🎲 AI quiz from my cards",()=>askAI(L,true),"p");
  const g=el("div",null,"cgrid");L.sort((a,b)=>b.t-a.t).forEach(c=>{const d=el("div",null,"mc",g);const im=el("img",null,null,d);im.src=c.front;el("b",c.title||"Card","m",d);el("span",c.subj+(c.text?" · 🤖 read":""),"m",d);d.onclick=()=>view(c)})}
 else el("p","No cards yet. Tap “New flashcard”.","m")};
function view(c){page(c.title||"Flashcard",cardsHome);el("p","Subject: "+c.subj,"m");pic(c.front);if(c.back){el("b","Back").style.display="block";pic(c.back)}
 if(c.text){el("b","🤖 Text read by the AI").style.display="block";const o=el("div");words(o,c.text)}
 const st=el("p","","m");btn("🤖 "+(c.text?"Read again with AI":"Read it with AI (makes it searchable reference)"),async()=>{if(!ai()){st.textContent="Needs internet and your AI key.";return}st.textContent="Reading…";try{await readAI(c);view(c)}catch(e){st.textContent=e.message}},"p");
 btn("✏️ Edit",()=>editor(c),"");btn("🗑 Delete",async()=>{if(confirm("Delete this flashcard?")){await del(c.id);cardsHome()}},"")}
function editor(c){const n=!c;c=c||{t:Date.now(),title:"",subj:"Other",front:null,back:null,text:""};page(n?"➕ New flashcard":"✏️ Edit flashcard",()=>n?cardsHome():view(c));const f=el("div",null,"cf");
 const ti=el("input",null,null,f);ti.placeholder="Title (for example: Law of sines)";ti.value=c.title;const se=el("select",null,null,f);SUBJ.forEach(x=>{const o=el("option",x,null,se);o.value=x});se.value=c.subj;
 const fr=el("div"),bk=el("div"),st=el("p","","m");const show=(par,src)=>{par.textContent="";if(src)pic(src,par)};show(fr,c.front);show(bk,c.back);
 const get1=async(k,par)=>{try{const x=await pickPhoto();if(!x)return;c[k]=await shrinkImg(x);show(par,c[k])}catch(e){st.textContent=e.message}};
 el("b","Front (required)",null,f).style.display="block";btn("📷 Take photo / choose picture",()=>get1("front",fr),"p",f);f.appendChild(fr);
 el("b","Back (optional)",null,f).style.display="block";btn("📷 Photo of the back",()=>get1("back",bk),"",f);f.appendChild(bk);
 el("b","Typed notes (optional)",null,f).style.display="block";const ta=el("textarea",null,null,f);ta.placeholder="Anything you want to add";ta.value=c.note||"";f.appendChild(st);
 btn("💾 Save flashcard",async()=>{if(!c.front){st.textContent="Add the front photo first.";return}c.title=ti.value.trim();c.subj=se.value;c.note=ta.value;try{if(n){c.id=undefined;delete c.id}await put(c);if(n&&ai()){st.textContent="Saved. The AI is reading it…";try{const k=(await cardsAll()).sort((a,b)=>b.t-a.t)[0];await readAI(k)}catch(e){}}cardsHome()}catch(e){st.textContent=e.message}},"p",f)}
async function askAI(L,quiz){page(quiz?"🎲 AI quiz from my cards":"🤖 Ask the AI using my cards",cardsHome);el("p","Pick the cards the AI should use as its reference (up to 6). Pictures and your question are sent to Google. AI answers can be wrong.","m");const sel=new Set(),g=el("div",null,"cgrid");
 L.sort((a,b)=>b.t-a.t).forEach(c=>{const d=el("div",null,"mc",g);const im=el("img",null,null,d);im.src=c.front;el("b",c.title||"Card","m",d);d.onclick=()=>{if(sel.has(c.id)){sel.delete(c.id);d.classList.remove("sel")}else if(sel.size<6){sel.add(c.id);d.classList.add("sel")}}});
 const f=el("div",null,"cf"),q=el("textarea",null,null,f);q.placeholder=quiz?"Optional: focus (for example: only formulas)":"Your question, for example: Explain this card and give me one example";const out=el("div");
 btn(quiz?"🎲 Make 5 questions":"📨 Ask",async()=>{const use=L.filter(c=>sel.has(c.id));if(!use.length){out.textContent="Pick at least one card.";return}if(!ai()){out.textContent="Needs internet and your AI key.";return}out.textContent="Thinking…";
  const parts=[{text:"You are a patient board-exam tutor. The student's own flashcards are attached (pictures"+(use.some(c=>c.text)?" and the text already read from them":"")+"). Use them as the main reference and say when something is not on the cards.\n"+use.map((c,i)=>"Card "+(i+1)+": "+(c.title||"")+" ("+c.subj+")"+(c.note?"\nNotes: "+c.note:"")+(c.text?"\nText: "+c.text:"")).join("\n\n")+"\n\n"+(quiz?"Make 5 multiple-choice questions (A to D) from ONLY these cards"+(q.value.trim()?", focusing on: "+q.value:"")+". Put the answer key with a one-line reason at the end.":"Question: "+(q.value.trim()||"Explain these cards simply and give one worked example for each."))}];
  use.forEach(c=>{parts.push(part(c.front));if(c.back)parts.push(part(c.back))});try{const a=await gemini([{role:"user",parts}]);out.textContent="";words(out,a)}catch(e){out.textContent=e.message}},"p",f);m.appendChild(out)}
})();
