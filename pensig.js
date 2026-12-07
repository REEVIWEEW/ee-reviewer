/* v70 pen signals: Xiaomi pen pinch / double-tap / barrel button.
   The pinch reaches the page as a pen button press (like a right-click) or as a key.
   In writing mode it switches pen <-> eraser. Everywhere else it is ignored, so choices no longer turn orange. */
(function(){
 if(window.__penSigOn)return;window.__penSigOn=1;
 const NATIVE=!!(window.Native&&typeof Native.padOn==="function");
 const padOpen=()=>!!document.querySelector(".pen-ind");
 const log=s=>{window.__lastPenSig=s+" · "+new Date().toLocaleTimeString();const t=document.getElementById("pen-sig-live");if(t)t.textContent="Last pen signal: "+window.__lastPenSig};
 window.__penLog=log;
 const fire=code=>{if(padOpen()&&window.onPenKey)window.onPenKey(code)};
 const calm=()=>{try{const a=document.activeElement;if(a&&a!==document.body&&!/INPUT|TEXTAREA|SELECT/.test(a.tagName))a.blur()}catch(_){}};
 const typing=t=>t&&(/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable);

 /* 1. pen button presses (pinch, squeeze, barrel button, double-tap sent as a button) */
 const prev={};
 const isSig=e=>{if(e.pointerType==="touch")return false;
  const b=e.button;if(b===2||b===1||b===3||b===4)return e.pointerType==="pen"||NATIVE||padOpen();
  if(b===5&&e.pointerType==="pen"&&!(e.pressure>0))return true;return false};
 const onDown=e=>{if(!isSig(e))return;log((e.pointerType||"pointer")+" button "+e.button);
  e.preventDefault();e.stopImmediatePropagation();calm();fire("b:"+e.button)};
 window.addEventListener("pointerdown",onDown,true);
 /* some pens only report the press as a change in buttons while hovering */
 window.addEventListener("pointermove",e=>{if(e.pointerType!=="pen")return;const was=prev[e.pointerId]||0,now=e.buttons;prev[e.pointerId]=now;
  const up=now&~was;if(!up||(now&1))return;if(up&(2|4|8|16|32)){log("pen hover buttons "+now);calm();fire("h:"+(up&32?32:up&2?2:up))}},true);
 window.addEventListener("pointerup",e=>{if(e.pointerType==="pen")prev[e.pointerId]=e.buttons},true);
 ["mousedown","mouseup","click","auxclick","contextmenu"].forEach(t=>window.addEventListener(t,e=>{
  if(t==="contextmenu"){if(NATIVE||padOpen()){e.preventDefault();calm()}return}
  if(e.button>0&&(NATIVE||padOpen())){e.preventDefault();e.stopImmediatePropagation();calm()}},true));

 /* 2. key signals: in writing mode every key is a pen signal (mysol.js also listens);
       on the Android app, keys that would move the focus are blocked outside writing mode */
 const NAV=/^(Tab|Arrow|Page|Home$|End$|F\d|Media|Audio|Unidentified|Escape|Browser|Launch|Help|Select|Insert|ContextMenu|Camera|Soft|Call|GoBack|Process|Fn|Meta|Alt|Control|Shift)/;
 window.addEventListener("keydown",e=>{if(typing(e.target))return;
  if(padOpen()){log("key "+(e.code||e.key||e.keyCode));return}
  if(NATIVE&&NAV.test(e.key||"")){log("key "+(e.code||e.key));e.preventDefault();e.stopImmediatePropagation();calm()}},true);
})();
