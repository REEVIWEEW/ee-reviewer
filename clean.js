/* v74 Clean practice view: no borders, no icons, no bold outlines on the practice screen.
   Turn on in Style and colors, or with the "Clean view" switch on any practice screen. */
(function(){
const R=document.documentElement;
const on=()=>{try{return localStorage.getItem("cleanq")==="1"}catch(e){return false}};
const set=v=>{try{localStorage.setItem("cleanq",v?"1":"0")}catch(e){}apply();restoreOrClean()};
window.cleanQ={on,set};
const EMO=/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|‍(?:\p{Extended_Pictographic}))*\s?/gu;
const orig=new WeakMap();let busy=false;
const isQuiz=()=>!!document.querySelector("main .f-abcd, main .abcd");
function apply(){R.classList.toggle("cleanq",on()&&isQuiz())}
function walk(root,fn){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest(".katex,script,style,textarea,input,.cq-sw")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while(n=w.nextNode())fn(n)}
function strip(){const main=document.querySelector("main");if(!main)return;busy=true;
 walk(main,t=>{const v=t.nodeValue;if(!EMO.test(v)){EMO.lastIndex=0;return}EMO.lastIndex=0;const nv=v.replace(EMO,"");if(!nv.trim()){const el=t.parentElement;if(el&&el.tagName!=="BUTTON")return}
  if(nv.trim()||t.parentElement.childNodes.length>1){if(!orig.has(t))orig.set(t,v);t.nodeValue=nv.replace(/^\s+/,"")}});busy=false}
function restore(){const main=document.querySelector("main");if(!main)return;busy=true;walk(main,t=>{if(orig.has(t)){t.nodeValue=orig.get(t);orig.delete(t)}});busy=false}
function toggle(){const main=document.querySelector("main");if(!main||!isQuiz())return;let sw=main.querySelector(".cq-sw");
 if(!sw){sw=document.createElement("button");sw.className="cq-sw";sw.onclick=()=>set(!on());const h=main.querySelector("h2");(h&&h.parentElement===main?h:main.firstChild).after(sw)}
 sw.textContent=on()?"Standard view":"Clean view"}
function restoreOrClean(){if(on()&&isQuiz())strip();else restore();toggle()}
let tm=null;
const obs=new MutationObserver(()=>{if(busy)return;clearTimeout(tm);tm=setTimeout(()=>{apply();if(isQuiz()){toggle();if(on())strip()}},30)});
const start=()=>{const main=document.querySelector("main");if(!main){setTimeout(start,300);return}obs.observe(main,{childList:true,subtree:true,characterData:false});apply()};
start();
})();
