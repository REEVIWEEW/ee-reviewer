/* v71 Formula Coach: built-in (offline) problem-type cards.
   fc/<book>.json = {"types":{"<chapter>":[card,...]},"map":{"<chapter>":[type index per problem]}}
   card = {n:name, c:concept, w:use it when, f:[formulas], s:set-up for this kind of problem,
           e:small example, a:[other ways], ct:calculator technique name, cal:[Canon F-789SGA steps], t:watch out} */
(function(){
const FC={};
async function fcBook(b){if(FC[b]!==undefined)return FC[b];try{const r=await fetch("fc/"+b+".json");FC[b]=r.ok?await r.json():null}catch(e){FC[b]=null}return FC[b]}
async function fcFor(q){try{const k=q&&q._k;if(!k)return null;const[b,c,i]=k.split(".");const B=await fcBook(b);if(!B||!B.map||!B.map[c])return null;
 const ti=B.map[c][+i];const card=ti!=null?B.types[ti]:null;return card?Object.assign({_b:b,_c:+c},card):null}catch(e){return null}}
window.fcFor=fcFor;window.fcBook=fcBook;
/* context for AI prompts: the built-in problem type, so the AI starts from the right formula */
window.fcPrompt=async q=>{try{const c=await fcFor(q);if(!c)return"";return"\nBuilt-in coach says this is a '"+c.n+"' problem. Concept: "+c.c+" Use it when: "+(c.w||"")+" Key formulas: "+(c.f||[]).join(" ; ")+(c.s?" Set-up: "+c.s:"")+" Use this as a guide but verify it against the question; if it does not fit, say which formula does.\n"}catch(e){return""}};

const sec=(par,icon,title,cls)=>{const d=el("div",null,"fc-sec "+(cls||""),par);el("b",icon+" "+title,null,d);return d};
/* text with $math$, **bold** and line breaks */
function rich(par,s){String(s).split("\n").forEach((line,li)=>{if(li)par.appendChild(document.createElement("br"));
 line.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/).forEach(part=>{if(!part)return;if(part[0]==="$"&&part.length>2){const e=document.createElement("span");e.className="fc-m";const t=part.slice(1,-1);if(window.katex)katex.render(t,e,{throwOnError:false});else e.textContent=t;par.appendChild(e)}
  else if(part.startsWith("**")){el("b",part.slice(2,-2),null,par)}else par.appendChild(document.createTextNode(part))})})}
window.fcRich=rich;
const txt=(par,s)=>{const p=el("div",null,"fc-t",par);rich(p,s);return p};
const disp=(par,s)=>{const d=el("div",null,"fc-eq",par);const m=/^\$([^$]+)\$$/.exec(String(s).trim());if(m&&window.katex)katex.render("\\displaystyle "+m[1],d,{throwOnError:false});else rich(d,s);return d};
/* calculator steps: [KEY] tokens become key caps */
function calSteps(par,steps){const ol=el("ol",null,"fc-cal",par);steps.forEach(s=>{const li=el("li",null,null,ol);
 s.split(/(\[[^\]]+\])/).forEach(part=>{if(!part)return;const m=/^\[([^\]]+)\]$/.exec(part);if(m)el("kbd",m[1],null,li);else if(/\$/.test(part)){const sp=el("span",null,null,li);rich(sp,part)}else li.appendChild(document.createTextNode(part))})})}

/* mode: "hint" = what to use (no example answer); "full" = everything */
function fcCard(card,par,mode){const box=el("div",null,"fc-box",par);
 const hd=el("div",null,"fc-hd",box);el("span","🎯 Formula coach","fc-k",hd);el("div",card.n,"fc-name",hd);
 txt(box,"**Concept:** "+card.c).classList.add("fc-concept");
 if(card.w){const s=sec(box,"✅","Use it when","fc-when");txt(s,card.w)}
 if(card.f&&card.f.length){const s=sec(box,"📐","Formula","fc-f");card.f.forEach(f=>disp(s,f))}
 if(card.s){const s=sec(box,"🧩","Set it up for this problem","fc-set");txt(s,card.s)}
 if(card.t){const s=sec(box,"⚠️","Watch out","fc-trap");txt(s,card.t)}
 const more=el("div",null,"fc-more",box),out=el("div",null,null,box);let open="";
 const show=(k,f)=>{out.textContent="";if(open===k){open="";[...more.children].forEach(b=>b.classList.remove("on"));return}open=k;[...more.children].forEach(b=>b.classList.toggle("on",b.dataset.k===k));f()};
 const tab=(k,label,f)=>{const b=btn(label,()=>show(k,f),"",more);b.dataset.k=k};
 if(card.e)tab("e","🔢 Small example",()=>{const s=sec(out,"🔢","Small example","fc-ex");txt(s,card.e)});
 if(card.a&&card.a.length)tab("a","🔀 Other ways",()=>{const s=sec(out,"🔀","Other ways to solve it","fc-alt");card.a.forEach(a=>{const d=el("div",null,"fc-li",s);rich(d,a)})});
 if(card.cal&&card.cal.length)tab("c","🧮 Canon F-789SGA",()=>{const s=sec(out,"🧮",card.ct||"Calculator technique","fc-calc");calSteps(s,card.cal);el("p","Key names as printed on the F-789SGA. If the label is printed above a key, press [SHIFT] first.","m fc-note",s);btn("📘 Key guide",()=>keyGuide(),"",s)});
 if(mode==="full"&&card.e)show("e",()=>{const s=sec(out,"🔢","Small example","fc-ex");txt(s,card.e)});
 return box}
window.fcCard=fcCard;

/* ---------- calculator key guide ---------- */
const KG=[["Start clean","[SHIFT] [CLR] [3] (All) [=] (YES) [CA] resets everything: COMP mode, Deg."],
 ["Degrees or radians","[SHIFT] [SET-UP], then [3] Deg or [4] Rad. Use Rad for calculus with trig functions (∫, d/dx)."],
 ["Variable X and the = sign","[ALPHA] [X] types X. [ALPHA] [=] types the equals sign inside an equation."],
 ["SOLVE (one unknown)","Type the equation with X, then [SHIFT] [SOLVE], give a starting guess, [=]. COMP mode only. It finds one root near your guess; change the guess to find another."],
 ["CALC (plug in values)","Type an expression with letters, press [CALC], enter each value, [=]. Press [CALC] again to try new values. Great for checking choices."],
 ["EQN mode (systems and polynomials)","[MODE] then EQN. Pick 2, 3 or 4 unknowns, or Quad, Cubic, Quartic. Enter the coefficients, [=] for each root."],
 ["Derivative at a point","Use the [d/dx] function: d/dx( f(X), a ) gives f′(a). COMP mode only."],
 ["Definite integral","Use the [∫dx] function: ∫( f(X), a, b ). COMP mode only; set Rad if there is trig."],
 ["Sum of a series","Use the [Σ] function: Σ( f(X), a, b ) adds f(a)+…+f(b)."],
 ["Complex numbers","[MODE] then CPLX. Type i with the key labelled i (it works in CPLX mode). For polar answers: [SHIFT] [SET-UP], choose the complex setting, then r∠θ."],
 ["Statistics and regression","[MODE] then STAT, choose 1-Var or a regression type, enter data, [CA], then the STAT menu for mean, σ, s and the regression values."],
 ["Matrices and vectors","[MODE] then MATX or VCTR. Set the size (Dim), enter data, then use Det, Inv, Trn, Dot on the main screen."],
 ["Permutations and combinations","Type n, then [nPr] or [nCr], then r. Factorial is [x!]."],
 ["Store and recall","Value then [STO] and a letter (A, B, C…). [RCL] or [ALPHA] and the letter brings it back."],
 ["Polar ↔ rectangular","[Pol(] x , y ) gives r and θ. [Rec(] r , θ ) gives x and y."],
 ["Unit conversion and constants","[CONVT] opens unit conversions. [SHIFT] [C-VALUE] opens the 79 built-in constants."]];
function keyGuide(back){const bk=back||window.__pgBack||greet;page("📘 Canon F-789SGA key guide",bk);
 el("p","How to reach each function used in the calculator techniques. If a label is printed above a key, press [SHIFT] (yellow) or [ALPHA] (red) first. Some newer units say [Apps] where older ones say [MODE].","m");
 KG.forEach(([t,s])=>{const c=el("div",null,"f-card");el("b",t,null,c);calSteps(c,[s])})}
window.keyGuide=keyGuide;

/* ---------- calculator techniques page ---------- */
const BN={m1:"Algebra & Trigonometry",m2:"Analytic Geometry",m3:"Differential Calculus",m4:"Integral Calculus 1",m5:"Integral Calculus 2",m6:"Differential Equations",m7:"Advanced Math",m8:"Matrices & Vectors",m9:"Probability & Statistics"};
async function calcHome(){page("🧮 Calculator techniques",featuresHome);window.__pgBack=calcHome;
 el("p","Canon F-789SGA techniques for each kind of board problem: which function to use, and the exact keys. Pick a subject.","m");
 btn("📘 Key guide: where every function is",()=>keyGuide(calcHome),"p");
 const g=el("div",null,"f-grid");for(let n=1;n<=9;n++){const b="m"+n;const B=await fcBook(b);if(!B)continue;const cnt=B.types.filter(x=>x.cal&&x.cal.length).length;
  const x=btn("",()=>calcBook(b),"w",g);el("b","MATH "+n+" · "+BN[b],null,x);el("span",cnt+" techniques",null,x)}}
async function calcBook(b){const B=await fcBook(b);page("🧮 MATH "+b.slice(1)+" techniques",calcHome);window.__pgBack=()=>calcBook(b);const N=await bookNames(b);
 const seen=new Set();Object.keys(B.map).sort((x,y)=>x-y).forEach(c=>{const L=[...new Set(B.map[c])].filter(t=>!seen.has(t)).map(t=>(seen.add(t),B.types[t])).filter(x=>x&&x.cal&&x.cal.length);if(!L.length)return;el("div",(N&&N[+c]?N[+c].name:"Chapter "+c),"f-sec");
  L.forEach(card=>{const d=el("details",null,"fc-det");const s=el("summary",null,null,d);el("b",card.n,null,s);el("span"," · "+(card.ct||""),"m",s);
   let done=false;d.addEventListener("toggle",()=>{if(d.open&&!done){done=true;fcCard(card,d,"full");const o=d.querySelector('[data-k="c"]');o&&o.click()}})})})}
window.calcHome=calcHome;
})();
