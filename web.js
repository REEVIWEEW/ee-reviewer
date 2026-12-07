/* web.js: stands in for the Android app on laptops and desktops (browser voice and microphone). */
(function(){if(window.Native)return;const ss=window.speechSynthesis;let style={p:1,r:1},vname="",lang="en",rec=null;
const live=(t,x)=>window.onLive&&window.onLive(t,x||"");
const done=()=>window.onSpoken&&window.onSpoken();
window.Native={
 speak(t){if(!ss)return false;try{ss.cancel();const u=new SpeechSynthesisUtterance(t);u.pitch=style.p;u.rate=style.r;const V=ss.getVoices();let v=vname&&V.find(x=>x.name===vname);if(!v)v=V.find(x=>x.lang&&x.lang.toLowerCase().startsWith(lang==="fil"?"fil":"en"));if(v){u.voice=v;u.lang=v.lang}else u.lang=lang==="fil"?"fil-PH":"en-US";u.onend=done;u.onerror=done;ss.speak(u);return true}catch(e){return false}},
 hush(){try{ss&&ss.cancel()}catch(e){}},
 setStyle(p,r){style={p:+p||1,r:Math.min(2,+r||1)}},
 pickVoice(n){vname=n||""},
 voices(){try{return JSON.stringify((ss?ss.getVoices():[]).map(v=>[v.name,v.lang]))}catch(e){return"[]"}},
 setVoiceLang(l){lang=l;if(l==="en")return true;return!!(ss&&ss.getVoices().some(v=>/^(fil|tl)/i.test(v.lang)))},
 startLive(code){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){live("error","none");return}try{rec&&rec.abort()}catch(e){}
  rec=new R();rec.lang=code||"en-US";rec.interimResults=true;rec.continuous=false;rec.onspeechstart=()=>live("speech");
  rec.onresult=e=>{let f="",p="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)f+=r[0].transcript;else p+=r[0].transcript}if(p)live("partial",p);if(f)live("result",f)};
  rec.onerror=e=>live("error",e.error==="not-allowed"||e.error==="service-not-allowed"?"9":e.error==="no-speech"?"6":e.error==="language-not-supported"?"12":"7");
  try{rec.start()}catch(e){live("error","7")}},
 stopLive(){try{rec&&rec.stop()}catch(e){}},
 finishLive(){try{rec&&rec.stop()}catch(e){}},
 clip(){return""}
};
if(ss&&ss.onvoiceschanged!==undefined)ss.onvoiceschanged=()=>{};
})();
