function stagePos(e){
var rect=stage.getBoundingClientRect();
return{x:e.clientX-rect.left,y:e.clientY-rect.top};
}
var ironDragT=0;
stage.addEventListener("pointerdown",function(e){
if(e.target.closest("button")||e.target.closest(".thumb")||e.target.closest("#saveCard")||e.target.closest("#maker")||e.target.closest("#finaleUI")||e.target.closest("#letterCard"))return;
e.preventDefault();AudioFX.unlock();
var p=stagePos(e);
pointer.down=true;pointer.x=p.x;pointer.y=p.y;
pointer.startX=p.x;pointer.startY=p.y;pointer.startT=performance.now();pointer.moved=0;
try{stage.setPointerCapture(e.pointerId)}catch(err){}
$("iron").classList.remove("wiggle");$("hint").classList.remove("pulse");
if(state==="place"&&placed<=3&&!placeAnim){
var bestSlot=-1,bestD=1e12;
L.heartSlots.forEach(function(slot,i){
var d=Math.hypot(p.x-slot.x,p.y-slot.y);
if(d<bestD){bestD=d;bestSlot=i}});
if(bestSlot>=0&&bestD<64){
if(placedSlots[bestSlot]){
delete placedSlots[bestSlot];placed--;
AudioFX.pop();stageBounce();
spawnSparkles(L.heartSlots[bestSlot].x,L.heartSlots[bestSlot].y,8);
setHint(guidePrefix(1)+"拿回来啦，换个位置");
}else placeNextBead(bestSlot);
}else{
guideUntil=performance.now()+2600;
setHint(guidePrefix(1)+"点一颗空心放进去",true);
AudioFX.noise(.06,1800,.05,"bandpass");
}
}else if(state==="tear"){
tearSpring=false;pointer.tearBase=tearProgress;
}else if(state==="iron"){
if(ironMode==="auto"||finishMode==="towel")startAutoIron();
else{moveIronTo(p.x,p.y);ironDragT=performance.now();ironDragged=true;AudioFX.steam(true)}
}else if(state==="module2"&&!card.revealed){
if(ironMode==="auto"||finishMode==="towel"){if(card.grid)startAutoIron()}
else{moveIronTo(p.x,p.y);ironDragT=performance.now();ironDragged=true;AudioFX.steam(true)}
}else if(state==="map"){
mapTap(p);
}else if(state==="finale"){
finaleTapped=true;
var shapes=["ring","heart","star"];
burstFirework(p.x,Math.min(p.y,H*.55),shapes[finaleShapeIdx%3]);
finaleShapeIdx++;
}
});
stage.addEventListener("pointermove",function(e){
if(!pointer.down)return;
e.preventDefault();
var p=stagePos(e);
pointer.moved=Math.max(pointer.moved,Math.hypot(p.x-pointer.startX,p.y-pointer.startY));
var dx=p.x-pointer.x;
pointer.x=p.x;pointer.y=p.y;
if(state==="map"){
mapPointerMove(p);
}else if((state==="iron"||(state==="module2"&&!card.revealed))&&ironMode==="manual"&&!ironAutoRunning){
$("iron").classList.remove("returning");
moveIronTo(p.x,p.y,clamp(dx*.55,-16,16));
}else if(state==="tear"){
var pull=Math.max(0,(pointer.startX-p.x)*.72+(pointer.startY-p.y)*.95);
var resisted=(1-Math.exp(-pull/150))*.92;
tearProgress=clamp((pointer.tearBase||0)+resisted,0,1);
if(tearProgress>=.62)doTear();
}
});
function endPointer(e){
if(!pointer.down)return;
pointer.down=false;if(!ironAutoRunning)AudioFX.steam(false);
var dur=performance.now()-pointer.startT;
if(state==="tear"){
if(tearProgress>=.62)doTear();
else if(pointer.moved<14&&dur<350){
if(endPointer.tapCount&&performance.now()-endPointer.tapCount<1600)doTear();
else{endPointer.tapCount=performance.now();setHint(guidePrefix(4)+"再点一下揭开纸",true)}
}else tearSpring=true;
}
if(state==="module2"&&card.revealed&&pointer.moved<14&&dur<400){
var p=stagePos(e);
if(p.x>card.x-8&&p.x<card.x+card.w+8&&p.y>card.y-8&&p.y<card.y+card.h+8)flipCard();
else{AudioFX.click();backToMap()}
}
if(state==="map")mapPointerUp(stagePos(e));
}
stage.addEventListener("pointerup",endPointer);
stage.addEventListener("pointercancel",endPointer);
stage.addEventListener("contextmenu",function(e){
if(e.target.closest("#saveCard")||e.target.closest("#blankCard"))return;
e.preventDefault()});
document.addEventListener("touchmove",function(e){e.preventDefault()},{passive:false});
function applyHeatAt(heatX,heatY,dt){
var mul=finishMode==="towel"?1.65:1;
if(state==="iron"){
applyIronHeat(heatX,heatY,dt*2.1*mul);
}else if(state==="module2"){
var cx=heatX-card.x,cy=heatY-card.y;
if(cx>-80&&cx<card.w+80&&cy>-80&&cy<card.h+80)
applyCardHeat(clamp(cx,0,card.w),clamp(cy,0,card.h),dt*2.6*mul,true);
}
}
function moveIronTo(px,py,tilt,dtOverride){
var now=performance.now();
var dt=(dtOverride||clamp((now-(moveIronTo.last||now))/1000,.004,.28))*(ironAutoRunning?1.7:1);
moveIronTo.last=now;lastIronMove=now;
var ix=clamp(px,44,W-44),iy=clamp(py+34,96,H-30);
setIron(ix,iy,tilt||0);
var heatX=ix,heatY=iy-16;
var prev=moveIronTo.prev;
if(prev&&prev.state===state){
var dist=Math.hypot(heatX-prev.x,heatY-prev.y);
if(ironMode==="manual"&&pointer.down&&!ironAutoRunning)ironManualDist+=dist;
var steps=clamp(Math.ceil(dist/15),1,28);
for(var i=1;i<=steps;i++)
applyHeatAt(lerp(prev.x,heatX,i/steps),lerp(prev.y,heatY,i/steps),dt/steps*Math.min(steps,6));
}else applyHeatAt(heatX,heatY,dt);
moveIronTo.prev={x:heatX,y:heatY,state:state};
if(state==="module2"&&card.grid&&!card.revealed&&!card.autoMelt)
applyCardHeat(clamp(heatX-card.x,0,card.w),clamp(heatY-card.y,0,card.h),0,false);
if(now-(moveIronTo.steamT||0)>48){moveIronTo.steamT=now;spawnSteam(heatX,heatY-8,finishMode==="towel"?5:2,finishMode==="towel"?130:64)}
if(finishMode==="glitter"&&pointer.down&&ironMode==="manual")spawnGlitterRain(heatX,heatY-26,54,2);
if(state==="iron"){
var cov=ironCoverage();
if(cov.frac>=.38||cov.avg>=.45||(ironMode==="manual"&&ironManualDist>=W*1.8))startTear();
}else if(state==="module2"&&ironMode==="manual"&&!card.revealed&&!card.autoMelt&&ironManualDist>=W*1.8){
startAutoMelt(clamp(heatX-card.x,0,card.w),clamp(heatY-card.y,0,card.h));
}
}
setInterval(function(){
if(!pointer.down)return;
if((state==="iron"||(state==="module2"&&!card.revealed))&&ironMode==="manual"&&!ironAutoRunning)
moveIronTo(pointer.x,pointer.y,0);
},90);
try{if(window.localStorage.getItem("soundMuted")==="1"){AudioFX.muted=true;$("soundBtn").classList.add("muted")}}catch(e){}
$("soundBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
AudioFX.muted=!AudioFX.muted;
try{window.localStorage.setItem("soundMuted",AudioFX.muted?"1":"0")}catch(e2){}
this.classList.toggle("muted",AudioFX.muted);
if(AudioFX.musicGain)AudioFX.musicGain.gain.linearRampToValueAtTime(
AudioFX.muted?0:1,AudioFX.ctx.currentTime+.6);
if(AudioFX.muted)AudioFX.steam(false);else AudioFX.note(880,0,.12);
});
$("skipBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
if(state==="place"||state==="paper"||state==="iron"||state==="tear"||state==="tearing"){
placed=3;placedSlots={0:true,1:true,2:true};paperT=0;cancelIronPath();guideDone=true;try{window.localStorage.setItem("guideDone","1")}catch(e){}ironAutoRunning=false;showIron(false);AudioFX.steam(false);
["girl","boy"].forEach(function(who){
for(var r=0;r<16;r++)for(var c=0;c<14;c++)setHeat(who,c,r,1)});
charHeat.heart={0:1,1:1,2:1};
goAlive();
setTimeout(function(){if(state==="alive"&&transitionT===0)transitionT=.0001},1500);
}
});
$("replayBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();resetAll();
});
$("earlyBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();enterFinale();
});
$("autoBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
autoWalk=!autoWalk;this.classList.toggle("on",autoWalk);
if(autoWalk)showBubble("girl","那我们慢慢走，你跟着",2000);
});
$("pfRetry").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
var idx=currentPhoto;delete photoFailed[idx];photoImgs[idx]=null;
$("photoFallback").classList.remove("show");loadPhoto(idx);resetCard(idx,false);
});
$("pfBack").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
$("photoFallback").classList.remove("show");backToMap();
});
$("backMapBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();backToMap();
});
$("finaleBackBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();enterMap();
});
$("lightsBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();enterFinale();
});
$("blankPhotoBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();$("blankFile").click();
});
$("blankFile").addEventListener("change",function(){
var file=this.files&&this.files[0];if(!file)return;
var url=URL.createObjectURL(file),img=new Image();
img.onload=function(){makeBlankCard(img);AudioFX.arpeggio();
spawnSparkles(W/2,H*.62,20);URL.revokeObjectURL(url)};
img.src=url;
});
$("letterBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();
var text=(CONFIG.premium.finalLetter||"").replace(/苏晚/g,recipientName());
if(text.indexOf(senderName())<0)text+="\n\n— "+senderName();
$("letterText").textContent=text;
$("letterCard").classList.add("show");AudioFX.note(880,0,.12);
});
$("finaleReplayBtn").addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();this.blur();resetAll();
});
$("letterClose").addEventListener("click",function(e){
e.stopPropagation();this.blur();$("letterCard").classList.remove("show");AudioFX.click();
});
document.addEventListener("keydown",function(e){
if((e.key==="c"||e.key==="C")&&state==="module2"&&card.revealed&&!card.flipped){backToMap();return}
if(e.key!=="Enter"&&e.key!==" ")return;
if(e.target&&e.target.closest&&e.target.closest("button"))return;
e.preventDefault();AudioFX.unlock();
if(state==="place")placeNextBead();
else if(state==="iron"){
var y1=L.charY+L.charCell*4,y2=L.charY+L.charCell*11;
animateIronPath([[L.girlX+30,y1],[W/2,y2],[L.boyX+L.charCell*11,y1],[W/2,y2],[L.girlX+30,y1],[L.boyX+L.charCell*11,y2]],2600,function(){
if(state==="iron")startTear()});
}
else if(state==="tear")doTear();
else if(state==="module2"&&!card.revealed&&!card.autoMelt){
animateIronPath([[card.x+36,card.y+56],[card.x+card.w-36,card.y+card.h*.34],
[card.x+36,card.y+card.h*.58],[card.x+card.w-36,card.y+card.h*.8],
[card.x+card.w*.5,card.y+card.h-46]],3200,null);
}
else if(state==="module2"&&card.revealed)flipCard();
else if(state==="map"){
if(jarPhase==="ready")startEruption();
else if(charmedCount()>=stationCount())startFullSequence();
else{var nxt=suggestedStation();if(nxt>=0)startWalk(nxt)}
}
else if(state==="finale")$("letterBtn").click();
});
var ironPathToken=0;
function cancelIronPath(){ironPathToken++}
function animateIronPath(points,dur,done){
var token=++ironPathToken;
var start=performance.now(),lastK=0;
function posAt(k){
var seg=k*(points.length-1),i=Math.min(points.length-2,Math.floor(seg)),f=seg-i;
return[lerp(points[i][0],points[i+1][0],f),lerp(points[i][1],points[i+1][1],f)];
}
function step(now){
if(token!==ironPathToken)return;
var k=clamp((now-start)/dur,0,1);
var kk=lastK;
while(kk<k){
var nk=Math.min(k,kk+.015),p=posAt(nk);
moveIronTo(p[0],p[1],Math.sin(nk*20)*7,dur/1000*(nk-kk));
kk=nk;
}
lastK=k;
if(k<1)requestAnimationFrame(step);else if(done)done();
}
requestAnimationFrame(step);
}
