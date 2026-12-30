function buildThumbs(){
var row=$("thumbRow");
CONFIG.photos.forEach(function(meta,i){
var b=document.createElement("button");
b.className="thumb"+(i===currentPhoto?" active":"");
b.setAttribute("aria-label","测试图 "+(i+1));
var im=document.createElement("img");im.loading="lazy";im.src=meta.src;im.alt="";
b.appendChild(im);
b.addEventListener("click",function(e){
e.stopPropagation();AudioFX.unlock();AudioFX.click();this.blur();
if(i!==currentPhoto)resetCard(i,false);
});
row.appendChild(b);
});
}
function placeholderPhoto(){
var cv=document.createElement("canvas");cv.width=675;cv.height=900;
var x=cv.getContext("2d");
var g=x.createLinearGradient(0,0,0,900);
g.addColorStop(0,"#f6e7c9");g.addColorStop(1,"#eecfa8");
x.fillStyle=g;x.fillRect(0,0,675,900);
var cols=["#f28ba8","#f2c14e","#6fb7c9","#6fae6a","#d63a4e"];
for(var r=0;r<9;r++)for(var c=0;c<7;c++)
drawBead(x,80+c*86,120+r*86,54,cols[(r+c)%5],0);
drawHeartBead(x,337,450,190,0);
return cv.toDataURL("image/jpeg",.88);
}
function loadPhoto(idx){
if(photoImgs[idx])return photoImgs[idx];
var img=new Image();img.decoding="async";
try{img.fetchPriority="low"}catch(e){}
var tries=0;
img.onerror=function(){
if(++tries<=1){setTimeout(function(){
if(!img.naturalWidth)img.src=CONFIG.photos[idx].src+"?r="+tries},1300);return}
photoFailed[idx]=true;
if(state==="module2"&&currentPhoto===idx){showIron(false);setHint("这张照片没加载出来，可以重试");updatePhotoFallback()}
};
img.src=CONFIG.photos[idx].src;photoImgs[idx]=img;
if(img.decode)img.decode().catch(function(){});
return img;
}
var photoQueueStarted=false,backgroundStarted=false;
function startPhotoQueue(){
if(photoQueueStarted)return;photoQueueStarted=true;
function step(){
var next=-1;
try{var sg=suggestedStation();if(sg>=0&&!photoImgs[sg])next=sg}catch(e){}
if(next<0)for(var i=0;i<CONFIG.photos.length;i++)if(!photoImgs[i]){next=i;break}
if(next<0)return;
if(pointer.down||state==="iron"){setTimeout(step,700);return}
var im=loadPhoto(next);
var done=false;
function go(){if(done)return;done=true;setTimeout(step,420)}
if(im.complete&&im.naturalWidth)go();
else{im.addEventListener("load",go);im.addEventListener("error",go);
setTimeout(go,9000)}
}
setTimeout(step,500);
}
function startBackgroundLoads(){
if(backgroundStarted)return;backgroundStarted=true;
startMapLoad();
loadPhoto(CONFIG.defaultPhoto);
setTimeout(startPhotoQueue,6000);
}
function preload(){
photoImgs=CONFIG.photos.map(function(){return null});
setTimeout(startBackgroundLoads,devMode?300:3200);
var def=null;
function ready(){
if(!def)def=photoImgs[CONFIG.defaultPhoto];
if(!def||!def.naturalWidth)return;
layoutCard();
var cols=66;
var conv=photoToBeads(def,cols);
if(state!=="module2"){card.grid=conv.grid;card.cols=conv.cols;card.rows=conv.rows}
else drawCardBeads();
}
var poll=setInterval(function(){
def=photoImgs[CONFIG.defaultPhoto];
if(def&&def.complete&&def.naturalWidth){clearInterval(poll);setTimeout(ready,900)}
},600);
setTimeout(function(){clearInterval(poll)},60000);
}
window.addEventListener("resize",function(){
layout();
if(state==="module2"){layoutCard();drawCardBeads()}
});
document.body.classList.toggle("dev",devMode);
document.body.classList.toggle("maker",makerMode);
$("plaque").textContent=CONFIG.names+" · 2026";
setHint(guidePrefix(1)+recipientName()+"，点亮我们中间的三颗心");
guideUntil=performance.now()+6000;lastPlaceT=performance.now();
layout();scheduleSkip();
if(devMode)buildThumbs();
preload();
if(makerMode){var makerScript=document.createElement("script");
makerScript.src="assets/maker-v1229z.js";document.body.appendChild(makerScript)}
requestAnimationFrame(render);
if(qaMode)setTimeout(function(){runQA(qaMode)},450);
else if(autoMode)setTimeout(runAuto,500);
