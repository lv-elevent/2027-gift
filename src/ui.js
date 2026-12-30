var stage=$("stage"),scene=$("scene"),sctx=scene.getContext("2d");
var fx=$("fx"),fctx=fx.getContext("2d");
var W=390,H=844;
var state="place";
var placed=0,placedSlots={},placeAnim=null,paperT=0,tearT=0,tearProgress=0,tearSpring=false,aliveT=0,transitionT=0;
var RM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function recipientName(){var parts=CONFIG.names.split("&");return(parts[1]||parts[0]).trim()}
function senderName(){return CONFIG.names.split("&")[0].trim()}
function stageBounce(){if(RM)return;stage.classList.remove("bounce");void stage.offsetWidth;stage.classList.add("bounce")}
var ironPos={x:320,y:560},ironTarget=null,ironTilt=0,ironShown=false,lastIronMove=0;
var steam=[],sparkles=[];
var charHeat={girl:{},boy:{},heart:{}};
var girlTilt=0,boyTilt=0,blinkUntil=0,nextBlink=2400;
var bubbleTimers={};
var L={};
var photoImgs=[],currentPhoto=CONFIG.defaultPhoto;
var revealedSet={},miniCache={},module2Visited=false,finaleT=0,finaleTapped=false,fireworks=[],fwTimer=0,glowCanvas=null;
var card={grid:null,cols:0,rows:0,heat:null,w:300,h:400,x:45,y:118,revealed:false,flipped:false,autoMelt:null,coverage:0};
var pointer={down:false,x:0,y:0,startX:0,startY:0,startT:0,moved:0};
var qaMode=null,autoMode=false,devMode=false,makerMode=false,qaPhoto=null,mapIntroShown=false;
(function(){try{var p=new URLSearchParams(location.search);qaMode=p.get("qa");autoMode=p.get("auto")==="1";
devMode=p.get("dev")==="1";makerMode=p.get("maker")==="1";
var qf=p.get("finish");if(qf==="towel"||qf==="glitter"||qf==="normal")finishMode=qf;
if(p.get("photo")!==null)qaPhoto=clamp(parseInt(p.get("photo"),10)||0,0,CONFIG.photos.length-1);
}catch(e){}})();
function layout(){
W=stage.clientWidth;H=stage.clientHeight;
scene.width=W*DPR;scene.height=H*DPR;scene.style.width=W+"px";scene.style.height=H+"px";
sctx.setTransform(DPR,0,0,DPR,0,0);
fx.width=W*DPR;fx.height=H*DPR;fx.style.width=W+"px";fx.style.height=H+"px";
fctx.setTransform(DPR,0,0,DPR,0,0);
var boardW=Math.min(W-28,402);
L.cell=boardW/30.4;L.boardW=boardW;L.boardH=L.cell*22.2;
L.boardX=(W-boardW)/2;L.boardY=Math.max(94,H*.128);
L.charCell=L.cell*1.16;
L.girlX=L.boardX+boardW*.255-7*L.charCell;
L.boyX=L.boardX+boardW*.745-7*L.charCell;
L.charY=L.boardY+L.cell*1.05;
L.heartSize=L.cell*3.15;
[["heroGirl","girl",L.girlX],["heroBoy","boy",L.boyX]].forEach(function(p){
var el=$(p[0]);if(!el)return;
var hh=16*L.charCell,ww=hh*CHAR_ASPECT[p[1]];
el.style.left=(p[2]+(14*L.charCell-ww)/2)+"px";
el.style.top=L.charY+"px";
el.style.width=ww+"px";el.style.height=hh+"px";
el.style.transform="none";
});
L.heartSlots=[
{x:W/2-L.cell*2.05,y:L.charY+L.charCell*10.6},
{x:W/2+L.cell*2.05,y:L.charY+L.charCell*10.6},
{x:W/2,y:L.charY+L.charCell*13.9}];
document.querySelectorAll(".heroHeartSlot").forEach(function(el,i){
var slot=L.heartSlots[i];if(!slot)return;
var sz=L.heartSize*1.08;
el.style.left=(slot.x-sz/2)+"px";el.style.top=(slot.y-sz/2)+"px";
el.style.width=sz+"px";el.style.height=(sz*.92)+"px";
el.style.display=(!heroTakeover&&!placedSlots[i])?"block":"none";
});
var bp=0;try{bp=parseFloat(getComputedStyle(stage).getPropertyValue("--bottom-padding"))||0}catch(e){}
L.bp=bp;
var bottomLimit=H-bp-78;
var remain=bottomLimit-(L.boardY+L.boardH);
var compactDesk=remain<330;
L.deskCompact=compactDesk;
var gap1=compactDesk?12:24,gap2=compactDesk?10:20,gap3=compactDesk?26:40;
var deskBudget=remain-(gap1+gap2+gap3+65);
L.trayH=clamp(deskBudget*.52,56,112);
L.propsH=clamp(deskBudget-L.trayH,50,116);
L.trayY=L.boardY+L.boardH+gap1;L.trayX=24;L.trayW=W-48;
L.propsY=L.trayY+L.trayH+gap2;
L.hintTop=H-64-bp;
layoutMap();
L.garlandY=Math.min(L.hintTop-(compactDesk?86:104),L.propsY+L.propsH+gap3);
positionBubbles();
}
function heatOf(who,c,r){return charHeat[who][c+"_"+r]||0}
function setHeat(who,c,r,v){charHeat[who][c+"_"+r]=clamp(v,0,1)}
function charBeadPos(who,c,r){
var ox=who==="girl"?L.girlX:L.boyX;
return{x:ox+(c+.5)*L.charCell,y:L.charY+(r+.5)*L.charCell};
}
function charCellFilled(who,c,r){
var g=charAlphaGrid[who];
if(!g)return c>=2&&c<=11;
return!!(g[r]&&g[r][c]);
}
function applyIronHeat(cx,cy,dt){
var radius=L.cell*6.2,changed=false;
["girl","boy"].forEach(function(who){
for(var r=0;r<16;r++)for(var c=0;c<14;c++){
if(!charCellFilled(who,c,r))continue;
var p=charBeadPos(who,c,r);
var d=Math.hypot(p.x-cx,p.y-cy);
if(d<radius){var f=1-d/radius;
var old=heatOf(who,c,r),nv=clamp(old+dt*1.9*f*f+dt*.25*f,0,1);
if(nv!==old){setHeat(who,c,r,nv);changed=true}}
}
});
L.heartSlots.forEach(function(s,i){
var d=Math.hypot(s.x-cx,s.y-cy);
if(d<radius){var f=1-d/radius;var old=charHeat.heart[i]||0;
charHeat.heart[i]=clamp(old+dt*1.9*f*f+dt*.25*f,0,1)}
});
return changed;
}
function ironCoverage(){
var total=0,hot=0,sum=0;
["girl","boy"].forEach(function(who){
for(var r=0;r<16;r++)for(var c=0;c<14;c++){if(!charCellFilled(who,c,r))continue;
total++;var h=heatOf(who,c,r);sum+=h;if(h>.55)hot++}});
return{frac:total?hot/total:0,avg:total?sum/total:0};
}
function spawnSteam(x,y,n,spread){
for(var i=0;i<n;i++)steam.push({x:x+(Math.random()-.5)*(spread||56),y:y+(Math.random()-.5)*14,
vx:(Math.random()-.5)*16,vy:-34-Math.random()*38,r:16+Math.random()*22,life:0,max:.9+Math.random()*.8});
if(steam.length>80)steam.splice(0,steam.length-80);
}
function spawnSparkles(x,y,n){
if(sparkles.length>170)return;
var cols=["#d63a4e","#f2c14e","#f28ba8","#6fb7c9","#6fae6a"];
for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,sp=40+Math.random()*130;
sparkles.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-90,life:0,max:.8+Math.random()*.7,
color:cols[i%cols.length],r:2.4+Math.random()*3.2,heart:Math.random()<.4})}
}
function showBubble(who,text,ms){
var other=who==="girl"?$("bubbleBoy"):$("bubbleGirl");
other.classList.remove("show");
var el=who==="girl"?$("bubbleGirl"):$("bubbleBoy");
el.textContent=text;el.classList.add("show");positionBubbles();
clearTimeout(bubbleTimers[who]);
bubbleTimers[who]=setTimeout(function(){el.classList.remove("show")},ms||2600);
}
function hideBubbles(){$("bubbleGirl").classList.remove("show");$("bubbleBoy").classList.remove("show")}
function positionBubbles(){
var g=$("bubbleGirl"),b=$("bubbleBoy");
if(state==="module2"){
g.style.left=(W/2)+"px";g.style.top=(card.y+card.h+34)+"px";
b.style.left=(W/2)+"px";b.style.top=(card.y+card.h+34)+"px";
}else if(state==="map"&&charPos){
var bx=clamp(charPos.x,124,W-124),by=charPos.y-17*MAP.cell-31;
$("hint").style.setProperty("--room",by+16-146+"px");
$("hint").style.setProperty("--overlap",by<270?"hidden":"visible");
g.style.left=bx+"px";g.style.top=by+"px";
b.style.left=bx+"px";b.style.top=by+"px";
}else{
g.style.left=clamp(L.girlX+L.charCell*7,112,W-112)+"px";g.style.top=(L.boardY-18)+"px";
b.style.left=clamp(L.boyX+L.charCell*7,112,W-112)+"px";b.style.top=(L.boardY-18)+"px";
}
}
function setHint(text,pulse){
var h=$("hint");h.textContent=text;h.classList.toggle("pulse",!!pulse);
if($("ironToast").classList.contains("show"))h.style.opacity=0;
}
function setIron(x,y,tilt){
ironPos.x=x;ironPos.y=y;
$("iron").style.transform=
"translate("+x+"px,"+y+"px) translate(-50%,-88%) rotate("+(tilt||0)+"deg)";
var tip=$("ironTapTip");tip.style.left=x+"px";tip.style.top=(y+18)+"px";
}
function showIron(on){ironShown=on;$("iron").classList.toggle("on",on)}
var ironMode="auto",ironAutoRunning=false,ironDragged=false,ironManualDist=0,ironToastTimer=null,ironUIKey="";
try{var savedIronMode=window.localStorage.getItem("ironMode");
if(savedIronMode==="manual"||savedIronMode==="auto")ironMode=savedIronMode}catch(e){}
function ironPhaseActive(){return state==="iron"||(state==="module2"&&!card.revealed&&!card.autoMelt)}
function ironHintText(){var base;
if(finishMode==="towel")base="点一下，盖巾焖烫";
else if(finishMode==="glitter")base=ironMode==="auto"?"点一下熨斗，撒着闪粉熨":"拖着熨，闪粉跟着落";
else base=ironMode==="auto"?(state==="iron"&&!guideDone?"点一下小熨斗":"点一下小熨斗熨暖它"):(state==="iron"&&!guideDone?"按住熨斗左右划":"按住熨斗左右慢慢划");
return state==="iron"?guidePrefix(3)+base:base}
function showIronToast(text,ms){
var el=$("ironToast");el.textContent=text;el.classList.add("show");
var hint=$("hint");
if(showIronToast.prevHintOpacity===undefined)
showIronToast.prevHintOpacity=hint.style.opacity;
hint.style.opacity=0;
clearTimeout(ironToastTimer);
ironToastTimer=setTimeout(function(){
el.classList.remove("show");
hint.style.opacity=showIronToast.prevHintOpacity;
showIronToast.prevHintOpacity=undefined;
},ms||1500);
}
function updateIronUI(){
var active=ironPhaseActive();
if(!active)ironAutoRunning=false;
var tip=active&&ironShown&&!ironAutoRunning&&(ironMode==="auto"||!ironDragged)&&(state!=="module2"||!!card.grid);
var key=(active?"1":"0")+ironMode+finishMode+(tip?"1":"0")+(ironAutoRunning?"1":"0");
if(key===ironUIKey)return;ironUIKey=key;
$("ironDock").classList.toggle("show",active);
document.querySelectorAll(".finishOpt").forEach(function(b){
var on=b.dataset.finish===finishMode;
b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
var tipEl=$("ironTapTip");
tipEl.textContent=finishMode==="towel"?"点我焖烫":(finishMode==="glitter"?(ironMode==="auto"?"点我撒闪粉":"拖着撒闪粉"):(ironMode==="auto"?"点我熨":"拖着我熨"));
tipEl.classList.toggle("show",!!tip);
$("iron").classList.toggle("breathe",active&&ironMode==="auto"&&!ironAutoRunning);
if(ironMode==="auto")$("iron").classList.remove("wiggle");
document.querySelectorAll(".ironModeOpt").forEach(function(b){
var on=b.dataset.mode===ironMode;
b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
}
function setIronMode(mode,announce){
if(mode===ironMode){updateIronUI();return}
ironMode=mode;
try{window.localStorage.setItem("ironMode",mode)}catch(e){}
if(mode==="manual"&&ironAutoRunning){
cancelIronPath();ironAutoRunning=false;AudioFX.steam(false)}
if(announce)showIronToast(mode==="auto"?"已切换为自动熨斗":"已切换为手动熨斗",1500);
if(ironPhaseActive()&&!ironAutoRunning)
setHint(state==="module2"&&!card.grid?"这一天正在赶来，马上就好…":ironHintText());
ironUIKey="";updateIronUI();
}
function startTowelAuto(){
if(ironAutoRunning)return;ironAutoRunning=true;
$("iron").classList.remove("wiggle");$("hint").classList.remove("pulse");
var cx=state==="iron"?W/2:card.x+card.w/2,cy=state==="iron"?L.charY+L.charCell*7.4:card.y+card.h/2;
setHint("盖上毛巾，焖着呢…蒸汽冒出来啦");AudioFX.steam(true);
animateIronPath([[ironPos.x,ironPos.y-30],[cx,cy-58]],520,function(){
towelCover={t:0,dur:1.75,x:state==="iron"?L.boardX+16:card.x+8,y:state==="iron"?L.boardY+10:card.y+8,
w:state==="iron"?L.boardW-32:card.w-16,h:state==="iron"?L.boardH-20:card.h-16};
});
ironUIKey="";updateIronUI();
}
function finishTowelAuto(){
towelCover=null;ironAutoRunning=false;AudioFX.steam(false);
if(state==="iron"){
["girl","boy"].forEach(function(who){for(var r=0;r<16;r++)for(var c=0;c<14;c++)
if(charCellFilled(who,c,r))setHeat(who,c,r,Math.max(heatOf(who,c,r),.9))});
charHeat.heart={0:1,1:1,2:1};recordFinish(-1);startTear();
}else if(state==="module2"&&card.grid&&!card.revealed&&!card.autoMelt){
startAutoMelt(card.w/2,card.h/2);
}
ironUIKey="";updateIronUI();
}
function startAutoIron(){
if(ironAutoRunning)return;
if(ironMode!=="auto"&&finishMode!=="towel")return;
if(finishMode==="towel"&&(state==="iron"||(state==="module2"&&card.grid))){startTowelAuto();return}
if(finishMode==="glitter")spawnGlitterRain(state==="iron"?W/2:card.x+card.w/2,(state==="iron"?L.boardY:card.y)+6,state==="iron"?L.boardW*.8:card.w*.85,70);
$("iron").classList.remove("wiggle");$("hint").classList.remove("pulse");
if(state==="iron"){
ironAutoRunning=true;AudioFX.steam(true);setHint("小熨斗自己熨着呢");
var y1=L.charY+L.charCell*4,y2=L.charY+L.charCell*11;
animateIronPath([[ironPos.x,ironPos.y-34],[L.girlX+30,y1],[W/2,y2],[L.boyX+L.charCell*11,y1],[W/2,y2],[L.girlX+30,y1],[L.boyX+L.charCell*11,y2]],2150,function(){
ironAutoRunning=false;AudioFX.steam(false);
if(state!=="iron")return;
["girl","boy"].forEach(function(who){
for(var r=0;r<16;r++)for(var c=0;c<14;c++)
if(charCellFilled(who,c,r))setHeat(who,c,r,Math.max(heatOf(who,c,r),.9))});
charHeat.heart={0:1,1:1,2:1};
startTear();
});
}else if(state==="module2"&&card.grid&&!card.revealed&&!card.autoMelt){
ironAutoRunning=true;AudioFX.steam(true);setHint("小熨斗自己熨着呢");
animateIronPath([[ironPos.x,ironPos.y-34],[card.x+36,card.y+56],[card.x+card.w-36,card.y+card.h*.34],[card.x+36,card.y+card.h*.58],[card.x+card.w-36,card.y+card.h*.8],[card.x+card.w*.5,card.y+card.h-46]],2050,function(){
ironAutoRunning=false;
if(state==="module2"&&!card.revealed&&!card.autoMelt)
startAutoMelt(card.w/2,card.h/2);
});
}
ironUIKey="";updateIronUI();
}
document.querySelectorAll(".ironModeOpt").forEach(function(b){
b.addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
AudioFX.click();
if(b.dataset.mode===ironMode&&W<380)setIronMode(ironMode==="auto"?"manual":"auto",true);
else setIronMode(b.dataset.mode,true);
});
});
function setFinishMode(mode,announce){
if(ironAutoRunning||towelCover||(state==="module2"&&card.autoMelt)){
if(announce)showIronToast("熨着呢，下一站再换烫法",1500);return}
if(mode===finishMode){ironUIKey="";updateIronUI();return}
finishMode=mode;
try{window.localStorage.setItem("finishMode",mode)}catch(e){}
spriteCache={};heartSpriteCache={};iconCache={};layerCache={};
beadLayerKey="";trayLayerKey="";paperCacheKey="";
if(state==="module2"&&card.grid)drawCardBeads();
if(announce)showIronToast("已换成"+FINISH_NAMES[mode],1600);
if(ironPhaseActive()&&!ironAutoRunning)setHint(ironHintText());
ironUIKey="";updateIronUI();
}
document.querySelectorAll(".finishOpt").forEach(function(b){
b.addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
AudioFX.click();setFinishMode(b.dataset.finish,true);
});
});
var towelPatternCanvas=null;
function drawFinishOverlay(ctx,x,y,w,h,strength,t,mode){mode=mode||finishMode;
if(strength<=0.01)return;
ctx.save();rr(ctx,x,y,w,h,20);ctx.clip();
if(mode==="normal"){
var sheen=ctx.createLinearGradient(x,y,x+w*.85,y+h);
sheen.addColorStop(0,"rgba(255,255,255,"+(.15*strength)+")");
sheen.addColorStop(.38,"rgba(255,255,255,0)");
sheen.addColorStop(.72,"rgba(255,244,214,"+(.08*strength)+")");
sheen.addColorStop(1,"rgba(255,255,255,0)");
ctx.fillStyle=sheen;ctx.fillRect(x,y,w,h);
}else if(mode==="towel"){
if(!towelPatternCanvas){
var pc=document.createElement("canvas");pc.width=pc.height=8;towelPatternCanvas=pc;
var px=pc.getContext("2d");
px.strokeStyle="rgba(255,255,255,.55)";px.lineWidth=1.4;
px.beginPath();px.moveTo(0,2);px.lineTo(8,2);px.moveTo(0,6);px.lineTo(8,6);px.stroke();
px.strokeStyle="rgba(105,72,40,.35)";
px.beginPath();px.moveTo(2,0);px.lineTo(2,8);px.moveTo(6,0);px.lineTo(6,8);px.stroke();
}
ctx.globalAlpha=.27*strength;
ctx.fillStyle=ctx.createPattern(towelPatternCanvas,"repeat");ctx.fillRect(x,y,w,h);
ctx.globalAlpha=1;ctx.fillStyle="rgba(255,250,240,"+(.10*strength)+")";
ctx.fillRect(x,y,w,h);
}else{
for(var i=0;i<84;i++){
var fa=Math.sin(i*127.1+13.7)*43758.5453,fb=Math.sin(i*311.7+7.3)*28001.8384;
var gx=x+(fa-Math.floor(fa))*w,gy=y+(fb-Math.floor(fb))*h;
var tw=.3+.7*Math.abs(Math.sin((t||0)*.004+i*1.7));
ctx.globalAlpha=.58*strength*tw;
ctx.fillStyle=i%3?"#ffe98a":"#ffffff";
if(i%9===0){
var r2=3.2+tw*2.4;
ctx.beginPath();
ctx.moveTo(gx,gy-r2);ctx.quadraticCurveTo(gx,gy,gx+r2,gy);
ctx.quadraticCurveTo(gx,gy,gx,gy+r2);ctx.quadraticCurveTo(gx,gy,gx-r2,gy);
ctx.quadraticCurveTo(gx,gy,gx,gy-r2);ctx.fill();
}else{ctx.beginPath();ctx.arc(gx,gy,i%4?1.1:1.7,0,7);ctx.fill()}
}
ctx.globalAlpha=1;
}
ctx.restore();
}
