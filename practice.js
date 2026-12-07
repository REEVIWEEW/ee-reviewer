/* practice.js: AI makes a fresh practice problem on the same topic, checks its own answer, then walks through how to solve it step by step. */
const PLV={easy:"easier than the example, one or two steps",same:"about the same difficulty as the example",hard:"harder: board-exam level with an extra step or twist"};
function pjson(a){const i=a.indexOf("{"),j=a.lastIndexOf("}");if(i<0||j<i)throw new Error("bad");return JSON.parse(a.slice(i,j+1))}
async function pMake(o,lv){const parts=[];if(o.seed)parts.push(part(o.seed));
 parts.push({text:(o.ctx?o.ctx+"\n":"")+(o.topic?"Topic: "+o.topic+". ":"")+(o.card?"Formula card: "+o.card+". ":"")+(o.seed?"The picture is an example problem of this topic. ":"")+
 "Create ONE new multiple-choice practice problem on this same topic so the student builds intuition for using the formula. Level: "+PLV[lv]+". Use a different situation and different numbers from the example. Solve it yourself first and double-check the arithmetic, then make sure the answer index points to the right choice.\nReply with ONLY this JSON and nothing else (no SAY, no code fence):\n"+
 '{"topic":"short topic name","question":"problem text, math in $...$","choices":["...","...","...","..."],"answer":0,"clue":"the words in the question that tell you what type of problem it is, and why","given":["symbol = value with unit"],"find":"what is asked, with unit","formula":"main formula in LaTeX without $","steps":[{"title":"catchy 2-4 word title","words":"one or two friendly plain sentences","math":"one short LaTeX line without $, or empty"}],"check":"one-line sanity check of the answer","remember":"one catchy line to remember the method"}'+
 "\nUse 3 to 5 steps. Wrong choices must come from common mistakes."});
 const a=await gemini([{role:"user",parts}],{nocheck:true,team0:true});const P=pjson(a);
 if(!P.question||!Array.isArray(P.choices)||P.choices.length<4||!(P.answer>=0&&P.answer<4)||!Array.isArray(P.steps))throw new Error("bad");P.choices=P.choices.slice(0,4);return P}
async function pVerify(P){try{const a=await gemini([{role:"user",parts:[{text:"Solve this carefully on your own and check it a second way.\n"+P.question+"\n"+P.choices.map((c,i)=>"ABCD"[i]+". "+c).join("\n")+"\nReply with only: FINAL: <letter>"}]}],{nocheck:true,team0:true});const m=/FINAL:\s*\(?([A-D])\b/i.exec(a);return m?"ABCD".indexOf(m[1].toUpperCase()):-1}catch(e){return -1}}
function practiceGen(o,back,lv){lv=lv||"same";page("🎯 Practice problem",back);
 if(!aiReady()){el("p",navigator.onLine===false?"No internet right now. Practice problems are made by the AI, so they need internet.":"AI is not activated on this phone. Ask the admin to add a key.","c");if(o.similar&&o.similar.length)btn("📚 Try a similar workbook problem instead",()=>m9quiz(o.similar.slice(0,3),0,0,back,"Similar problems"),"p");return}
 const lvr=el("div",null,"two");lvr.style.gridTemplateColumns="1fr 1fr 1fr";[["easy","⬇️ Easier"],["same","🎯 Same"],["hard","⬆️ Harder"]].forEach(([v,n])=>btn(n,()=>practiceGen(o,back,v),v===lv?"p":"",lvr));
 const box=el("div",null,"c","");box.style.whiteSpace="normal";box.textContent="✨ Cooking up a fresh problem for you…";const tok=window.__pTok=(window.__pTok||0)+1;
 (async()=>{let P=null,ok=false;for(let k=0;k<2&&!ok;k++){try{P=await pMake(o,lv);const v=await pVerify(P);ok=v<0||v===P.answer;if(!ok&&k===1)P._warn="ABCD"[v]}catch(e){if(k===1&&!P){if(tok===window.__pTok)box.textContent="I couldn't make a problem this time. Tap a level to try again.";return}}}
  if(tok!==window.__pTok||!box.isConnected)return;box.remove();pShow(P,o,back,lv)})()}
function pShow(P,o,back,lv){const card=el("div",null,"f-card");el("span","🎯 "+(P.topic||o.topic||"Practice"),"f-k",card);const qd=el("div",null,null,card);qd.style.margin="6px 0 2px";clean(qd,P.question);
 if(P._warn)el("p","⚠️ A second check got "+P._warn+" instead. Work it out carefully and trust the steps.","m",card);
 const W=el("div",null,"f-ans");const row=el("div",null,"abcd f-abcd",W);const fb=el("div",null,null,W);const st={tries:[],done:false};
 const B=P.choices.map((c,j)=>{const b=btn("",()=>pick(j),"",row);b.style.justifyContent="flex-start";b.style.textAlign="left";el("span","ABCD"[j],"f-l",b);const t=el("span",null,null,b);t.style.flex="1";clean(t,c);return b});
 function paint(){B.forEach((b,j)=>{b.className=st.done&&j==P.answer?"ok":st.tries.includes(j)&&j!=P.answer?"no":"";b.disabled=st.done&&j!=P.answer&&!st.tries.includes(j)})}
 function pick(j){if(st.done||st.tries.includes(j))return;st.tries.push(j);const ok=j==P.answer;if(ok||st.tries.length>=2)st.done=true;paint();fb.textContent="";const c=el("div",null,"f-fb "+(ok?"good":"bad"),fb);
  el("h3",ok?(st.tries.length===1?"🎉 Nailed it!":"✓ There it is: "+"ABCD"[P.answer]):st.done?"The answer is "+"ABCD"[P.answer]+". Let's see why.":"Close! Not "+"ABCD"[j]+". One more try.",null,c);
  if(st.done)el("p",ok&&st.tries.length===1?"Check the steps anyway: knowing why makes it stick.":"Open the steps below. Seeing the setup once is worth ten guesses.","m",c);coach(ok?"Nice!":"Not quite.")}
 const how=el("div");const hb=btn("🧭 How to solve it, step by step",()=>{hb.remove();pSteps(P,how)},"p");m.insertBefore(hb,how);
 const nx=el("div",null,"two");btn("🔁 Another one",()=>practiceGen(o,back,lv),"",nx);btn("⬆️ Harder",()=>practiceGen(o,back,"hard"),"",nx);btn("← Back to the topic",back)}
function pSteps(P,box){const L=[];
 L.push(["🔎","Spot the type",P.clue||"",""]);
 L.push(["📦","Pack the givens",(P.given||[]).map(g=>"• "+g).join("\n")+(P.find?"\n🎯 Find: "+P.find:""),""]);
 if(P.formula)L.push(["🔧","Pick the tool","This formula connects the givens to what we need.",P.formula]);
 (P.steps||[]).forEach(s=>L.push(["👣",s.title||"Next step",s.words||"",s.math||""]));
 L.push(["✅","Sanity check",P.check||"",""]);L.push(["🧠","Remember",P.remember||"",""]);
 const wrap=el("div",null,"slides",box);const bar=el("div",null,"ladder",wrap);const cards=L.map(([ic,t,w,mth],i)=>{el("i",null,null,bar);const c=el("div",null,"slide",wrap);const h=el("div",null,"slidehead",c);el("span",String(i+1),"num",h);el("b",ic+" "+t,null,h);const b=el("div",null,null,c);if(w)clean(b,w);if(mth){const f=el("div",null,"fbar",c);words(f,"$$"+mth+"$$")}return c});
 let at=0;const nav=el("div",null,"two",wrap);const pv=btn("← Prev step",()=>go(at-1),"",nav),nx=btn("Next step →",()=>go(at+1),"p",nav);const all=btn("📜 Show all steps",()=>{cards.forEach(c=>c.style.display="block");nav.style.display="none";all.remove()},"",wrap);
 function go(i){at=Math.max(0,Math.min(i,L.length-1));cards.forEach((c,k)=>c.style.display=k===at?"block":"none");[...bar.children].forEach((d,k)=>d.className=k<=at?"on":"");pv.disabled=!at;nx.disabled=at===L.length-1;nx.textContent=at===L.length-1?"✓ Done":"Next step →"}go(0);
 btn("🔊 Read the steps aloud",()=>say(L.map(x=>x[1]+". "+plain(x[2])).join(" ")),"",wrap);btn("⏹ Stop voice",hush,"",wrap)}
window.practiceGen=practiceGen;
