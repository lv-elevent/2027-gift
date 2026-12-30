var beadCanvas=$("beadCanvas"),bctx=beadCanvas.getContext("2d");
function layoutCard(){
var img=photoImgs[currentPhoto];
var aspect=img&&img.naturalWidth?clamp(img.naturalWidth/img.naturalHeight,.68,1.2):.75;
var bp=L.bp||0;
var maxW=Math.min(W-48,344),maxH=clamp(H-bp-372,300,502);
var w=maxW,h=w/aspect;
if(h>maxH){h=maxH;w=h*aspect}
card.w=Math.round(w);card.h=Math.round(h);
card.x=(W-card.w)/2;
var groupH=card.h+88+112,availTop=104,availBot=(H-bp-72)-availTop;
card.y=Math.round(availTop+clamp((availBot-groupH)/2,0,120));
var wrap=$("cardWrap");
wrap.style.width=card.w+"px";wrap.style.height=card.h+"px";
wrap.style.top=card.y+"px";
$("faceBack").classList.toggle("compact",card.h<400);
beadCanvas.width=card.w*DPR;beadCanvas.height=card.h*DPR;
beadCanvas.style.width=card.w+"px";beadCanvas.style.height=card.h+"px";
bctx.setTransform(DPR,0,0,DPR,0,0);
var cap=$("caption");cap.style.top=(card.y+card.h-38)+"px";cap.style.left=(card.x+12)+"px";
var thumbs=$("thumbs");
thumbs.style.top=(H-bp-150)+"px";
var rowY=card.y+card.h+88;
var cg=$("compGirl"),cb=$("compBoy");
cg.style.left="10px";cg.style.top=rowY+"px";
cb.style.left=(W-102)+"px";cb.style.top=rowY+"px";
$("saveCard").style.top=(rowY-8)+"px";
positionBubbles();
}
function drawCompanions(){
[["compGirl","girl"],["compBoy","boy"]].forEach(function(pair){
var c=$(pair[0]);c.width=92*DPR;c.height=110*DPR;
c.style.width="92px";c.style.height="110px";
var x=c.getContext("2d");x.setTransform(DPR,0,0,DPR,0,0);
x.clearRect(0,0,92,110);
x.save();x.shadowColor="rgba(105,66,26,.30)";x.shadowBlur=10;x.shadowOffsetY=5;
rr(x,7,16,78,88,27);x.fillStyle="#fffdf6";x.fill();x.restore();
rr(x,7,16,78,88,27);x.strokeStyle="rgba(190,150,95,.45)";x.lineWidth=1.6;x.stroke();
x.strokeStyle="#c9a86a";x.lineWidth=3.4;
x.beginPath();x.arc(46,13,8.5,0,7);x.stroke();
x.fillStyle="#fdf3dd";x.beginPath();x.arc(46,13,4.6,0,7);x.fill();
drawCharacter(x,pair[1],8.2,14.5,5.65,{flat:true,smile:true,
wave:pair[1]==="girl"?"right":"left",time:performance.now()});
if(typeof state!=="undefined"&&state==="module2"&&!charBaked[pair[1]]){
var chh=90,cww=chh*CHAR_ASPECT[pair[1]];
positionDomHero(pair[1],(parseFloat(c.style.left)||0)+(92-cww)/2,
(parseFloat(c.style.top)||0)+16+(88-chh)/2,cww,chh);
}
});
}
function updatePhotoFallback(){
var show=state==="module2"&&photoFailed[currentPhoto]&&!revealedSet[currentPhoto];
var el=$("photoFallback");if(!el)return;
if(show){var meta=CONFIG.photos[currentPhoto];
$("pfTitle").textContent=meta.label+" · "+meta.place;
$("pfText").textContent=meta.whisper}
el.classList.toggle("show",!!show);
}
function resetCard(idx,first){
currentPhoto=idx;var token=++cardLoadToken;
cardFinish=stationFinish[idx]||finishMode;
var meta=CONFIG.photos[idx],img=loadPhoto(idx);
$("photoImg").src=meta.src;
$("caption").textContent=meta.label;$("caption").style.opacity=1;
$("backDate").textContent=meta.label;
$("backPlace").textContent=meta.place;
$("backText").textContent=meta.whisper.replace(/。/g,"。\n").replace(/\n+$/,"");
$("backSign").textContent="— "+senderName();
card.revealed=!!revealedSet[idx];card.flipped=false;card.autoMelt=null;card.coverage=card.revealed?1:0;
$("card").classList.remove("flipped");
$("fold").classList.remove("show");
$("saveCard").classList.remove("show");
document.querySelectorAll(".thumb").forEach(function(el,i){
el.classList.toggle("active",i===idx)});
layoutCard();
var cols=66;
if(img&&img.complete&&img.naturalWidth){
var conv=photoToBeads(img,cols);
card.grid=conv.grid;card.cols=conv.cols;card.rows=conv.rows;
}else if(img){
img.onload=function(){if(state==="module2"&&currentPhoto===idx&&token===cardLoadToken&&!photoFailed[idx])resetCard(idx,first)};
card.grid=null;
}
card.heat=[];
for(var r=0;r<card.rows;r++){var row=[];for(var c=0;c<card.cols;c++)row.push(0);card.heat.push(row)}
drawCardBeads();updatePhotoFallback();
ironDragged=false;ironManualDist=0;
setHint(card.revealed?"点照片，看看"+senderName()+"写了什么":(photoFailed[idx]?"这张照片没加载出来，可以重试":(card.grid?ironHintText():"这一天正在赶来，马上就好…")));
setIron(W-62,card.y+58,-8);
showIron(!card.revealed&&!photoFailed[idx]);lastIronMove=performance.now();
if(!first&&card.grid)showBubble(meta.bubble[0],meta.bubble[1],2400);
else setTimeout(function(){if(state==="module2"&&card.grid&&!card.revealed)
showBubble(meta.bubble[0],meta.bubble[1],2600)},900);
}
function cardCell(){return{cw:card.w/card.cols,ch:card.h/card.rows}}
var revealCanvas=document.createElement("canvas"),maskCanvas=document.createElement("canvas"),veilCanvas=document.createElement("canvas");
var beadLayer=document.createElement("canvas"),beadLayerKey="",copyCanvas=document.createElement("canvas");
function buildBeadLayer(){
var key=currentPhoto+"_"+card.w+"x"+card.h+"_"+card.cols+"x"+card.rows;
if(key===beadLayerKey)return;
beadLayerKey=key;
var ctx=sizeCanvas(beadLayer,card.w,card.h);
ctx.clearRect(0,0,card.w,card.h);
var cc=cardCell(),cell=Math.min(cc.cw,cc.ch)*1.02;
for(var r=0;r<card.rows;r++)for(var c=0;c<card.cols;c++)
drawBead(ctx,(c+.5)*cc.cw,(r+.5)*cc.ch,cell,card.grid[r][c],0);
}
function drawCardBeads(){
if(!card.grid){
var ctx0=bctx;ctx0.clearRect(0,0,card.w,card.h);
var bg0=ctx0.createLinearGradient(0,0,0,card.h);
bg0.addColorStop(0,"#f6e7c9");bg0.addColorStop(1,"#ecd9b4");
ctx0.fillStyle=bg0;ctx0.fillRect(0,0,card.w,card.h);
var t1=performance.now();
ctx0.save();ctx0.globalAlpha=.7+.3*Math.sin(t1*.004);
drawHeartBead(ctx0,card.w/2,card.h*.44,Math.min(card.w,card.h)*.34,0);
for(var di2=0;di2<3;di2++){
ctx0.globalAlpha=.35+.55*Math.abs(Math.sin(t1*.004+di2*1.05));
drawBead(ctx0,card.w/2+(di2-1)*26,card.h*.44+Math.min(card.w,card.h)*.26,13,"#e75480",0);
}
ctx0.restore();
ctx0.strokeStyle="rgba(190,155,100,.35)";ctx0.lineWidth=1.2;
ctx0.strokeRect(.6,.6,card.w-1.2,card.h-1.2);
return;
}
buildBeadLayer();
var ctx=bctx;ctx.clearRect(0,0,card.w,card.h);
var cc=cardCell(),cell=Math.min(cc.cw,cc.ch)*1.02;
var bg=ctx.createLinearGradient(0,0,0,card.h);
bg.addColorStop(0,"#f6e7c9");bg.addColorStop(1,"#ecd9b4");
ctx.fillStyle=bg;ctx.fillRect(0,0,card.w,card.h);
var img=photoImgs[currentPhoto];
var anyHeat=false;
for(var r0=0;r0<card.rows&&!anyHeat;r0++)for(var c0=0;c0<card.cols;c0++)
if(card.heat[r0][c0]>.5){anyHeat=true;break}
if(anyHeat&&img&&img.complete&&img.naturalWidth){
var mc=sizeCanvas(maskCanvas,card.w,card.h);
mc.clearRect(0,0,card.w,card.h);mc.fillStyle="#fff";
for(var r=0;r<card.rows;r++)for(var c=0;c<card.cols;c++){
var h0=card.heat[r][c];if(h0<=.5)continue;
mc.globalAlpha=clamp((h0-.5)/.26,0,1)*.55;
mc.beginPath();mc.arc((c+.5)*cc.cw,(r+.5)*cc.ch,cell*1.28,0,7);mc.fill();
mc.globalAlpha=clamp((h0-.5)/.26,0,1);
mc.beginPath();mc.arc((c+.5)*cc.cw,(r+.5)*cc.ch,cell*.92,0,7);mc.fill();
}
mc.globalAlpha=1;
var rc=sizeCanvas(revealCanvas,card.w,card.h);
rc.clearRect(0,0,card.w,card.h);
var cr=cropRect(img);rc.drawImage(img,cr.sx,cr.sy,cr.sw,cr.sh,0,0,card.w,card.h);
rc.globalCompositeOperation="destination-in";
rc.drawImage(maskCanvas,0,0,card.w,card.h);
rc.globalCompositeOperation="source-over";
ctx.drawImage(revealCanvas,0,0,card.w,card.h);
}
var cp=sizeCanvas(copyCanvas,card.w,card.h);
cp.clearRect(0,0,card.w,card.h);
cp.drawImage(beadLayer,0,0,card.w,card.h);
if(anyHeat){
cp.globalCompositeOperation="destination-out";cp.fillStyle="#fff";
for(var r2=0;r2<card.rows;r2++)for(var c2=0;c2<card.cols;c2++){
var isFrame=(r2===0||c2===0||r2===card.rows-1||c2===card.cols-1);
if(isFrame)continue;
var h=card.heat[r2][c2];if(h<=.56)continue;
cp.globalAlpha=clamp((h-.56)/.40,0,1);
cp.beginPath();cp.arc((c2+.5)*cc.cw,(r2+.5)*cc.ch,cell*.66,0,7);cp.fill();
}
cp.globalAlpha=1;cp.globalCompositeOperation="source-over";
}
ctx.drawImage(copyCanvas,0,0,card.w,card.h);
if(anyHeat||card.autoMelt){
for(var r3=0;r3<card.rows;r3++)for(var c3=0;c3<card.cols;c3++){
var h3=card.heat[r3][c3];
if(h3<=.08||h3>=.985)continue;
var frame3=(r3===0||c3===0||r3===card.rows-1||c3===card.cols-1);
var x=(c3+.5)*cc.cw,y=(r3+.5)*cc.ch;
if(frame3){drawBead(ctx,x,y,cell,card.grid[r3][c3],Math.min(h3,.85));continue}
var alpha=h3<.56?1:clamp(1-(h3-.56)/.40,0,1);
var grow=1+clamp((h3-.3)/.7,0,1)*.16;
drawBead(ctx,x,y,cell*grow,card.grid[r3][c3],clamp(h3*1.25,0,1),alpha);
}
}
if(!card.revealed){
var vc=sizeCanvas(veilCanvas,card.w,card.h);
vc.clearRect(0,0,card.w,card.h);
vc.fillStyle="rgba(255,252,244,.03)";vc.fillRect(0,0,card.w,card.h);
if(anyHeat){
vc.globalCompositeOperation="destination-out";vc.fillStyle="#fff";
for(var r4=0;r4<card.rows;r4++)for(var c4=0;c4<card.cols;c4++){
var h4=card.heat[r4][c4];if(h4<=.26)continue;
vc.globalAlpha=clamp(h4*1.15,0,1)*.5;
vc.beginPath();vc.arc((c4+.5)*cc.cw,(r4+.5)*cc.ch,cell*2.0,0,7);vc.fill();
vc.globalAlpha=clamp(h4*1.15,0,1);
vc.beginPath();vc.arc((c4+.5)*cc.cw,(r4+.5)*cc.ch,cell*1.35,0,7);vc.fill();
}
vc.globalAlpha=1;vc.globalCompositeOperation="source-over";
}
ctx.drawImage(veilCanvas,0,0,card.w,card.h);
ctx.strokeStyle="rgba(190,155,100,.35)";ctx.lineWidth=1.2;
ctx.strokeRect(.6,.6,card.w-1.2,card.h-1.2);
}
if(anyHeat||card.revealed)
drawFinishOverlay(ctx,0,0,card.w,card.h,card.revealed?1:.6,performance.now(),cardFinish||finishMode);
}
function applyCardHeat(px,py,dt,defer){
if(!card.grid||card.revealed||card.autoMelt)return;
var cc=cardCell(),radius=Math.max(66,card.w*.24);
var c0=Math.max(0,Math.floor((px-radius)/cc.cw)),c1=Math.min(card.cols-1,Math.ceil((px+radius)/cc.cw));
var r0=Math.max(0,Math.floor((py-radius)/cc.ch)),r1=Math.min(card.rows-1,Math.ceil((py+radius)/cc.ch));
for(var r=r0;r<=r1;r++)for(var c=c0;c<=c1;c++){
var x=(c+.5)*cc.cw,y=(r+.5)*cc.ch;
var d=Math.hypot(x-px,y-py);
if(d<radius){var f=1-d/radius;
card.heat[r][c]=clamp(card.heat[r][c]+dt*3.4*f*f+dt*.8*f,0,1)}
}
if(defer)return;
drawCardBeads();
var total=0,hot=0;
for(var r2=2;r2<card.rows-2;r2++)for(var c2=2;c2<card.cols-2;c2++){
total++;if(card.heat[r2][c2]>.55)hot++}
card.coverage=total?hot/total:0;
if(card.coverage>=.40)startAutoMelt(px,py);
else if(card.coverage>.03&&ironMode==="manual")
setHint("纸下越来越清透了，继续慢慢划");
}
function startAutoMelt(px,py){
if(card.autoMelt||card.revealed)return;
card.autoMelt={t:0,px:px,py:py};
ironAutoRunning=false;
setHint("这一天，熨暖了");
showIronToast("熨好啦",1500);AudioFX.pop();
returnIron(W-62,card.y+58);
AudioFX.steam(true);
spawnSteam(card.x+px,card.y+py,8,110);
}
function finishReveal(){
var img0=photoImgs[currentPhoto];
if(photoFailed[currentPhoto]||!img0||!img0.naturalWidth||img0.dataset.fallback){updatePhotoFallback();return}
var revisit=!!revealedSet[currentPhoto];
if(!revisit&&!charmed[currentPhoto])pendingCharm=currentPhoto;
card.revealed=true;card.autoMelt=null;revealedSet[currentPhoto]=true;
if(!revisit){cardFinish=finishMode;recordFinish(currentPhoto)}
delete miniCache[currentPhoto];
for(var r=0;r<card.rows;r++)for(var c=0;c<card.cols;c++)card.heat[r][c]=1;
drawCardBeads();
AudioFX.steam(false);stageBounce();
$("fold").classList.add("show");
makeSaveCard();
if(CONFIG.premium.keepsakeCard)$("saveCard").classList.add("show");
setHint("点照片，看看"+senderName()+"写了什么",true);
AudioFX.arpeggio();
if(navigator.vibrate)navigator.vibrate(16);
spawnSparkles(card.x+card.w/2,card.y+card.h/2,(cardFinish||finishMode)==="glitter"?34:18);
if(!revisit){var meta=CONFIG.photos[currentPhoto];
showBubble(meta.bubble[0]==="girl"?"boy":"girl",meta.place+"，我一直记着",2600)}
}
function updateCard(dt,t){
if(card.autoMelt){
var am=card.autoMelt;am.t+=dt*1.15;
var cc=cardCell(),maxD=Math.hypot(card.w,card.h);
var done=true;
for(var r=0;r<card.rows;r++)for(var c=0;c<card.cols;c++){
var x=(c+.5)*cc.cw,y=(r+.5)*cc.ch;
var delay=Math.hypot(x-am.px,y-am.py)/maxD*.55;
var target=clamp((am.t-delay)*2.4,0,1);
if(target>card.heat[r][c])card.heat[r][c]=target;
if(card.heat[r][c]<.99)done=false;
}
drawCardBeads();
if(Math.random()<.3)spawnSteam(card.x+Math.random()*card.w,card.y+Math.random()*card.h,1,30);
if(done||am.t>1.6)finishReveal();
}
if(!card.revealed&&!card.autoMelt&&ironMode==="manual"&&!pointer.down&&t-lastIronMove>4600){
$("iron").classList.add("wiggle");$("hint").classList.add("pulse");
}
}
function makeSaveCard(){
var img=photoImgs[currentPhoto];if(!img||!img.naturalWidth||photoFailed[currentPhoto]||img.dataset.fallback)return;
var meta=CONFIG.photos[currentPhoto];
var cv=document.createElement("canvas");cv.width=640;cv.height=800;
var x=cv.getContext("2d");
x.fillStyle="#fff8ea";x.fillRect(0,0,640,800);
x.fillStyle="#f6e7c9";x.fillRect(28,28,584,584);
var sc=Math.min(548/img.naturalWidth,548/img.naturalHeight);
var iw=img.naturalWidth*sc,ih=img.naturalHeight*sc;
x.drawImage(img,(640-iw)/2,46+(548-ih)/2,iw,ih);
var cols=["#f28ba8","#f2c14e","#6fb7c9","#6fae6a","#d63a4e"];
for(var i=0;i<34;i++){drawBead(x,42+i*16.7,36,11.5,cols[i%5],1);drawBead(x,42+i*16.7,600,11.5,cols[(i+2)%5],1)}
x.textAlign="center";x.fillStyle="#6d4c2a";
x.font='700 34px "Songti SC","STSong","SimSun",serif';x.fillText(CONFIG.names+" · 2026",320,668);
x.font='26px "KaiTi","STKaiti","Kaiti SC","DFKai-SB",serif';x.fillStyle="#97744c";
x.fillText(meta.label+" · "+meta.place,320,712);
x.fillStyle="#d63a4e";x.font="30px serif";x.fillText("♥",320,756);
$("saveImg").src=cv.toDataURL("image/jpeg",.88);
}
function flipCard(){
card.flipped=!card.flipped;
$("card").classList.toggle("flipped",card.flipped);
$("caption").style.opacity=card.flipped?0:1;
AudioFX.noise(.28,2200,.07,"bandpass",900);
if(card.flipped){
setHint("点卡外回地图 · 点卡片翻回");
showBubble("girl","这句只给你看",2400);
}else{
setHint(pendingCharm===currentPhoto?"点卡外，挂件飞上红绳":"点卡外，回到地图");
if(CONFIG.premium.keepsakeCard&&state==="module2")$("saveCard").classList.add("show");
}
}
