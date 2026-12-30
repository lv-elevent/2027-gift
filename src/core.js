function $(id){return document.getElementById(id)}
function clamp(v,a,b){return v<a?a:(v>b?b:v)}
function lerp(a,b,t){return a+(b-a)*t}
function easeOut(t){return 1-Math.pow(1-t,3)}
function easeBounce(t){var n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375}
function hexRgb(hex){var n=parseInt(hex.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function shade(hex,amt){var c=hexRgb(hex);function f(v){return clamp(Math.round(v+amt),0,255)}return "rgb("+f(c[0])+","+f(c[1])+","+f(c[2])+")"}
function rgba(hex,a){var c=hexRgb(hex);return "rgba("+c[0]+","+c[1]+","+c[2]+","+a+")"}
function lightenHex(hex,amt){var c=hexRgb(hex);function f(v){var n=clamp(Math.round(v+amt),0,255).toString(16);return n.length<2?"0"+n:n}return "#"+f(c[0])+f(c[1])+f(c[2])}
var DPR=Math.min(window.devicePixelRatio||1,2);
var finishMode="normal";
try{var savedFinish=window.localStorage.getItem("finishMode");
if(savedFinish==="towel"||savedFinish==="glitter"||savedFinish==="normal")finishMode=savedFinish}catch(e){}
var FINISH_NAMES={normal:"常规烫 · 光滑亮面",towel:"毛巾烫 · 盖巾焖烫",glitter:"格利特烫 · 撒闪粉"};
var stationFinish={},openingFinish=null,dexCelebrated=false,dexHintShown=false,cardFinish=null,photoFailed={},mapFailed=false,queuedStation=-1,cardLoadToken=0,labelRects=[],mapRetryRect=null,flowerCapShown=false;
var towelCover=null,glitterRain=[],plantedFlowers=[],mapCharHopT=0,tieTieCount=0,finaleShapeIdx=0;
function dexSet(){var d={};if(openingFinish)d[openingFinish]=1;Object.keys(stationFinish).forEach(function(k){d[stationFinish[k]]=1});return d}
function dexCount(){return Object.keys(dexSet()).length}
function updateDexUI(){var d=dexSet();document.querySelectorAll("#finishDex .dexDot").forEach(function(el){el.classList.toggle("got",!!d[el.dataset.f])});var c=$("dexCount");if(c)c.textContent=dexCount()+"/3"}
function recordFinish(idx){var before=dexCount();
if(idx<0){if(openingFinish)return;openingFinish=finishMode}
else{if(stationFinish[idx])return;stationFinish[idx]=finishMode}
updateDexUI();
if(before===0&&!dexHintShown){dexHintShown=true;setTimeout(function(){showIronToast("集齐三种烫法，终章送爱心烟花连放",2200)},900)}
if(dexCount()>=3&&before<3&&!dexCelebrated){dexCelebrated=true;
setTimeout(function(){showIronToast("烫法图鉴集齐啦 · 亮面 布纹 闪粉",2400);AudioFX.arpeggio();
spawnSparkles(W/2,H*.36,36);if(navigator.vibrate)navigator.vibrate([14,40,14,40,20])},650)}}
function spawnGlitterRain(x,y,w,n){for(var i=0;i<n;i++)glitterRain.push({x:x+(Math.random()-.5)*w,y:y-Math.random()*26,vy:44+Math.random()*66,vx:(Math.random()-.5)*22,life:0,max:1.1+Math.random()*.8,r:1.4+Math.random()*2.2,seed:Math.random()*9});if(glitterRain.length>240)glitterRain.splice(0,glitterRain.length-240)}
