var spriteCache={};
function beadSprite(color,stage){
var key=color+"_"+stage+(stage>=2?"_"+finishMode:"");if(spriteCache[key])return spriteCache[key];
var S=72,c=document.createElement("canvas");c.width=S;c.height=S;
var x=c.getContext("2d"),cx=S/2,cy=S/2,melt=stage/4;
var r=27+melt*5.5;
x.save();x.translate(cx,cy+r*.78);x.scale(1,.32);
var sh=x.createRadialGradient(0,0,2,0,0,r*.95);
sh.addColorStop(0,"rgba(96,60,28,"+(.30-melt*.12)+")");sh.addColorStop(1,"rgba(96,60,28,0)");
x.fillStyle=sh;x.beginPath();x.arc(0,0,r*.95,0,7);x.fill();x.restore();
var g=x.createRadialGradient(cx-r*.42,cy-r*.46,r*.12,cx,cy,r*1.12);
g.addColorStop(0,shade(color,6));g.addColorStop(.38,shade(color,-2));
g.addColorStop(.80,shade(color,-9));g.addColorStop(1,shade(color,-44));
x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
if(melt>0){var halo=x.createRadialGradient(cx,cy,r*.7,cx,cy,r*1.16);
halo.addColorStop(0,rgba(color,0));halo.addColorStop(.75,rgba(color,.34*melt));halo.addColorStop(1,rgba(color,0));
x.fillStyle=halo;x.beginPath();x.arc(cx,cy,r*1.16,0,7);x.fill()}
x.strokeStyle=rgba("#5a3a20",.20-melt*.13);x.lineWidth=1.6;
x.beginPath();x.arc(cx,cy,r-.8,0,7);x.stroke();
x.strokeStyle="rgba(255,255,255,"+(.16-melt*.06)+")";x.lineWidth=1.8;x.lineCap="round";
x.beginPath();x.arc(cx,cy,r-2.6,Math.PI*.18,Math.PI*.62);x.stroke();
var holeR=4.6*(1-melt*.92);
if(holeR>.7){
var hg=x.createRadialGradient(cx-holeR*.3,cy-holeR*.35,1,cx,cy,holeR*1.25);
hg.addColorStop(0,shade(color,-105));hg.addColorStop(.68,shade(color,-78));hg.addColorStop(1,shade(color,-38));
x.fillStyle=hg;x.beginPath();x.arc(cx,cy,holeR,0,7);x.fill();
x.strokeStyle="rgba(255,255,255,.30)";x.lineWidth=1.1;
x.beginPath();x.arc(cx,cy,holeR-.6,Math.PI*1.05,Math.PI*1.62);x.stroke();
x.strokeStyle=rgba("#4a2e18",.30);x.lineWidth=1.3;
x.beginPath();x.arc(cx,cy,holeR-.4,Math.PI*.1,Math.PI*.78);x.stroke();
if(stage===0){x.fillStyle="rgba(64,40,22,.60)";x.beginPath();x.arc(cx,cy,1.35,0,7);x.fill()}
}else{
x.fillStyle=rgba(color,.9);x.beginPath();x.arc(cx,cy,2.6,0,7);x.fill();
}
x.save();x.translate(cx-r*.46,cy-r*.52);x.rotate(-.72);x.scale(1,.38);
var hl=x.createRadialGradient(0,0,0,0,0,r*.20);
var hlA=finishMode==="towel"&&stage>=2?.08:(finishMode==="glitter"&&stage>=2?.42:.34-melt*.18);
hl.addColorStop(0,"rgba(255,255,255,"+hlA+")");hl.addColorStop(.6,"rgba(255,255,255,.12)");hl.addColorStop(1,"rgba(255,255,255,0)");
x.fillStyle=hl;x.beginPath();x.arc(0,0,r*.20,0,7);x.fill();x.restore();
x.save();x.translate(cx+r*.52,cy+r*.55);x.rotate(-.7);x.scale(1,.4);
var hl2=x.createRadialGradient(0,0,0,0,0,r*.22);
hl2.addColorStop(0,"rgba(255,244,220,.20)");hl2.addColorStop(1,"rgba(255,244,220,0)");
x.fillStyle=hl2;x.beginPath();x.arc(0,0,r*.22,0,7);x.fill();x.restore();
if(stage>=2&&finishMode!=="normal"){
x.save();x.beginPath();x.arc(cx,cy,r-.5,0,7);x.clip();
if(finishMode==="towel"){
x.strokeStyle="rgba(255,255,255,.20)";x.lineWidth=1.1;
for(var wy=cy-r;wy<cy+r;wy+=3.4){x.beginPath();x.moveTo(cx-r,wy);x.lineTo(cx+r,wy);x.stroke()}
x.strokeStyle="rgba(90,55,30,.13)";
for(var wx=cx-r;wx<cx+r;wx+=3.4){x.beginPath();x.moveTo(wx,cy-r);x.lineTo(wx,cy+r);x.stroke()}
x.fillStyle="rgba(255,250,240,.13)";x.fillRect(cx-r,cy-r,r*2,r*2);
}else{
var seed=0;for(var si=0;si<color.length;si++)seed+=color.charCodeAt(si)*(si+3);
for(var gi=0;gi<16;gi++){
var ga=Math.sin(seed*12.9898+gi*78.233)*43758.5453,gb=Math.sin(seed*3.7+gi*39.4)*12543.21;
var gx=cx+((ga-Math.floor(ga))*2-1)*r*.82,gy=cy+((gb-Math.floor(gb))*2-1)*r*.82;
x.fillStyle=gi%3?"rgba(255,233,138,.95)":"rgba(255,255,255,.98)";
x.beginPath();x.arc(gx,gy,gi%4?1.15:1.8,0,7);x.fill()}
}
x.restore();
}
spriteCache[key]=c;return c;
}
function drawBead(ctx,x,y,cell,color,heat,alpha){
var stage=clamp(Math.round((heat||0)*4),0,4);
var spr=beadSprite(color,stage),size=cell*1.30;
if(alpha!==undefined&&alpha<1){ctx.save();ctx.globalAlpha=alpha;
ctx.drawImage(spr,x-size/2,y-size/2,size,size);ctx.restore()}
else ctx.drawImage(spr,x-size/2,y-size/2,size,size);
}
var steamSprite=(function(){var c=document.createElement("canvas");c.width=c.height=96;
var x=c.getContext("2d");var g=x.createRadialGradient(48,48,2,48,48,47);
g.addColorStop(0,"rgba(255,255,255,.62)");g.addColorStop(.45,"rgba(255,253,246,.30)");g.addColorStop(1,"rgba(255,255,255,0)");
x.fillStyle=g;x.fillRect(0,0,96,96);return c})();
var CHAR_ASPECT={girl:552/920,boy:466/920};
var charImgs={girl:null,boy:null},charAlphaGrid={};
function buildAlphaGrid(who,img){
var c=document.createElement("canvas");c.width=56;c.height=64;
var x=c.getContext("2d"),w=64*CHAR_ASPECT[who];
x.drawImage(img,(56-w)/2,0,w,64);
var d=x.getImageData(0,0,56,64).data,grid=[];
for(var r=0;r<16;r++){var row=[];
for(var col=0;col<14;col++){
var sum=0;
for(var yy=0;yy<4;yy++)for(var xx=0;xx<4;xx++)
sum+=d[((r*4+yy)*56+(col*4+xx))*4+3];
row.push(sum>16*42);
}
grid.push(row);
}
charAlphaGrid[who]=grid;
}
var charsLoaded=0,charLoadStarted=false,heroTakeover=false;
/* 人物接管保险：精灵烘焙出非空像素才算接管成功；失败/超时/烘焙空白时内嵌预渲染图一直兜底显示，绝不只剩影子 */
var charBaked={girl:false,boy:false},charSource={girl:null,boy:null};
var charBakeBadUntil={girl:0,boy:0},charFullDone={girl:false,boy:false};
function heroEl(who){return $(who==="girl"?"heroGirl":"heroBoy")}
function spriteHasPixels(cv){
if(!cv||!cv.width||!cv.height)return false;
try{
var c=document.createElement("canvas");c.width=24;c.height=32;
var x=c.getContext("2d");x.drawImage(cv,0,0,24,32);
var d=x.getImageData(0,0,24,32).data,n=0;
for(var i=3;i<d.length;i+=4)if(d[i]>24)n++;
return n>70;
}catch(e){return false}
}
function showHeroChar(who){
var el=heroEl(who);if(!el)return;
if(el.__hideTimer){clearTimeout(el.__hideTimer);el.__hideTimer=null}
el.classList.remove("taken");el.style.display="block";
}
function positionDomHero(who,x,y,w,h){
var el=heroEl(who);if(!el)return;
showHeroChar(who);
var key=Math.round(x*2)+","+Math.round(y*2)+","+Math.round(w*2)+","+Math.round(h*2);
if(el.__posKey===key)return;el.__posKey=key;
el.style.left=x+"px";el.style.top=y+"px";
el.style.width=w+"px";el.style.height=h+"px";el.style.transform="none";
}
function hideHeroChars(){
heroTakeover=!!(charBaked.girl&&charBaked.boy);
["girl","boy"].forEach(function(who){
var el=heroEl(who);if(!el)return;
if(!charBaked[who]){showHeroChar(who);return}
el.classList.add("taken");
if(el.__hideTimer)clearTimeout(el.__hideTimer);
el.__hideTimer=setTimeout(function(){if(charBaked[who])el.style.display="none"},260);
});
if(heroTakeover)document.querySelectorAll(".heroHeartSlot").forEach(function(el){
el.classList.add("taken");
setTimeout(function(){el.style.display="none"},260);
});
}
window.__hideHero=hideHeroChars;
function clearCharCaches(){
charSpriteCache={};charHeatSprite={};charTintCache={};charSampleCache={};
charBakeBadUntil={girl:0,boy:0};
}
function verifyCharBake(who){
try{
var entry=charSpriteEntry(who,{flat:true});
if(!entry||!entry.cv)return false;
var cell=(typeof L!=="undefined"&&L&&L.charCell)?L.charCell:14;
var lod=charSpriteLOD(entry,16*cell);
if(!spriteHasPixels(entry.cv)||!spriteHasPixels(lod)){
entry.lod={};charBaked[who]=false;
charBakeBadUntil[who]=performance.now()+3000;
return false;
}
charBaked[who]=true;return true;
}catch(e){return false}
}
function adoptCharSource(who,img,source){
charImgs[who]=img;charSource[who]=source;charBaked[who]=false;
var nw=img.naturalWidth||img.width,nh=img.naturalHeight||img.height;
if(nw&&nh)CHAR_ASPECT[who]=nw/nh;
clearCharCaches();
try{buildAlphaGrid(who,img)}catch(e){}
try{drawCompanions()}catch(e){}
}
function keyOutHeroBg(el){
var cv=document.createElement("canvas");
cv.width=el.naturalWidth;cv.height=el.naturalHeight;
var x=cv.getContext("2d");x.drawImage(el,0,0);
var id=x.getImageData(0,0,cv.width,cv.height),d=id.data;
for(var i=0;i<d.length;i+=4){
var dr=d[i]-248,dg=d[i+1]-237,db=d[i+2]-214;
var dist=Math.sqrt(dr*dr+dg*dg+db*db);
d[i+3]=Math.round(clamp((dist-16)/38,0,1)*255);
}
x.putImageData(id,0,0);return cv;
}
function useHeroFallback(who){
if(charBaked[who]&&charSource[who]==="full")return;
if(charSource[who]==="hero"&&charBaked[who])return;
var el=heroEl(who);
if(!el||!el.complete||!el.naturalWidth){showHeroChar(who);return}
var src=el;
if(el.dataset&&el.dataset.jpgFb){try{src=keyOutHeroBg(el)}catch(e){src=el}}
adoptCharSource(who,src,"hero");
setTimeout(function(){
if(verifyCharBake(who))hideHeroChars();
else{charBaked[who]=false;showHeroChar(who)}
},30);
}
function loadCharImgs(){
if(charLoadStarted)return;charLoadStarted=true;
/* 弱网保险：7 秒还没烘焙成功，就用已显示的内嵌小人图烘焙接管（全尺寸精灵到了再换） */
setTimeout(function(){
["girl","boy"].forEach(function(who){if(!charBaked[who])useHeroFallback(who)});
},7000);
["girl","boy"].forEach(function(who){
var tries=0;
function fail(){
if(charFullDone[who])return;
if(tries<2){tries++;setTimeout(attempt,1200*tries)}
else useHeroFallback(who);
}
function attempt(){
if(charFullDone[who])return;
var img=new Image();img.decoding="async";
try{img.fetchPriority="high"}catch(e){}
var done=false;
var timer=setTimeout(function(){if(done)return;done=true;fail()},12000);
img.onload=function(){
if(done||charFullDone[who])return;done=true;clearTimeout(timer);
charFullDone[who]=true;
if(++charsLoaded===2&&typeof startBackgroundLoads==="function")startBackgroundLoads();
adoptCharSource(who,img,"full");
setTimeout(function(){
if(verifyCharBake(who))hideHeroChars();
else{
/* 图到了但烘焙空白（真机出现过只剩影子）：先用内嵌图兜底，再带缓存戳重试全尺寸精灵 */
charBaked[who]=false;showHeroChar(who);
useHeroFallback(who);
charFullDone[who]=false;fail();
}
},60);
};
img.onerror=function(){if(done)return;done=true;clearTimeout(timer);fail()};
img.src="assets/"+who+"-v1229z.webp"+(tries?"?r="+tries:"");
if(img.decode)img.decode().catch(function(){});
}
attempt();
});
}
var CHAR_SPRITE_H=756,BEAD_ROWS=63;
var charTintCache={},charSampleCache={};
function rgbToHsl(r,g,b){
r/=255;g/=255;b/=255;
var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,sa=0;
if(mx!==mn){var d=mx-mn;sa=l>.5?d/(2-mx-mn):d/(mx+mn);
if(mx===r)h=((g-b)/d+(g<b?6:0));else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;
h*=60}
return[h,sa,l];
}
function hslToRgb(h,sa,l){
h=((h%360)+360)%360/360;
if(sa===0){var v=Math.round(l*255);return[v,v,v]}
var q=l<.5?l*(1+sa):l+sa-l*sa,p2=2*l-q;
function f(t){if(t<0)t+=1;if(t>1)t-=1;
if(t<1/6)return p2+(q-p2)*6*t;if(t<1/2)return q;
if(t<2/3)return p2+(q-p2)*(2/3-t)*6;return p2}
return[Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)];
}
function tintKey(who){
return who+"|"+CONFIG.girl.hairColor+"|"+CONFIG.girl.dressColor+"|"+CONFIG.boy.topColor;
}
function tintedBase(who){
var key=tintKey(who);
if(charTintCache[key])return charTintCache[key];
var img=charImgs[who],H=CHAR_SPRITE_H,W=Math.round(H*CHAR_ASPECT[who]);
var cv=document.createElement("canvas");cv.width=W;cv.height=H;
var x=cv.getContext("2d");
x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
x.drawImage(img,0,0,W,H);
var jobs=[];
if(who==="girl"){
if(CONFIG.girl.hairColor.toLowerCase()!=="#33261f")
jobs.push({hue:rgbToHsl.apply(null,hexRgb(CONFIG.girl.hairColor))[0],
test:function(r,g,b,yy){return yy<.66&&r>55&&r<170&&g>32&&g<118&&b>22&&b<98&&r>g+12}});
if(CONFIG.girl.dressColor.toLowerCase()!=="#f28ba8")
jobs.push({hue:rgbToHsl.apply(null,hexRgb(CONFIG.girl.dressColor))[0],
test:function(r,g,b,yy){return yy>.44&&r>165&&g>85&&g<208&&b>112&&b<222&&r>g+22&&b>g+4}});
}else if(CONFIG.boy.topColor.toLowerCase()!=="#dcc09a"){
jobs.push({hue:rgbToHsl.apply(null,hexRgb(CONFIG.boy.topColor))[0],
test:function(r,g,b,yy){return yy>.44&&r>165&&r<246&&g>130&&g<216&&b>95&&b<186&&r-b>34&&r-b<86&&r-g>17&&r-g<49}});
}
if(jobs.length){
var id=x.getImageData(0,0,W,H),d=id.data;
for(var i=0;i<d.length;i+=4){
if(d[i+3]<24)continue;
var yy=((i/4)/W|0)/H;
for(var j=0;j<jobs.length;j++){
if(jobs[j].test(d[i],d[i+1],d[i+2],yy)){
var hsl=rgbToHsl(d[i],d[i+1],d[i+2]);
var rgb=hslToRgb(jobs[j].hue,Math.max(hsl[1],.18),hsl[2]);
d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];
break;
}
}
}
x.putImageData(id,0,0);
}
charTintCache[key]=cv;return cv;
}
function beadSample(who){
var key=tintKey(who);
if(charSampleCache[key])return charSampleCache[key];
var base=tintedBase(who),pitch=CHAR_SPRITE_H/BEAD_ROWS;
var cols=Math.round(base.width/pitch);
var cv=document.createElement("canvas");cv.width=cols;cv.height=BEAD_ROWS;
var x=cv.getContext("2d");
x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
x.drawImage(base,0,0,cols,BEAD_ROWS);
var sample={cols:cols,data:x.getImageData(0,0,cols,BEAD_ROWS).data};
charSampleCache[key]=sample;return sample;
}
function renderCharSprite(who,heatStages,spriteH){
if(!charImgs[who])return null;
var H=spriteH||CHAR_SPRITE_H,W=Math.round(H*CHAR_ASPECT[who]);
var base=tintedBase(who),sample=beadSample(who);
var cv=document.createElement("canvas");cv.width=W;cv.height=H;
var ctx=cv.getContext("2d");
ctx.save();ctx.globalAlpha=.52;ctx.drawImage(base,0,0,W,H);ctx.restore();
var pitch=H/BEAD_ROWS;
var widthFrac=CHAR_ASPECT[who]*16/14,leftFrac=(1-widthFrac)/2;
var fills={},strokes=[[],[],[],[],[]],holes=[[],[],[],[],[]],lights=[[],[],[],[],[]];
for(var r=0;r<BEAD_ROWS;r++)for(var c=0;c<sample.cols;c++){
var i=(r*sample.cols+c)*4,a=sample.data[i+3];
if(a<26)continue;
var bx=(c+.5)*pitch,by=(r+.5)*pitch;
var stage=4;
if(heatStages){
var lr=Math.min(15,Math.floor(by/H*16));
var lc=clamp(Math.floor((leftFrac+bx/W*widthFrac)*14),0,13);
stage=heatStages[lr][lc];
}
var melt=stage/4;
var rad=pitch*(.525+.045*melt)*(.78+.22*a/255);
var hslS=rgbToHsl(sample.data[i],sample.data[i+1],sample.data[i+2]);
var rgbS=hslToRgb(hslS[0],Math.min(1,hslS[1]*1.22+.02),hslS[2]*.97);
var col="rgb("+(rgbS[0]&248)+","+(rgbS[1]&248)+","+(rgbS[2]&248)+")";
var fk=col+"|"+stage+"|"+(a>205?2:(a>110?1:0));
(fills[fk]||(fills[fk]={col:col,stage:stage,alpha:a>205?1:(a>110?.72:.42),beads:[]}))
.beads.push([bx,by,rad]);
strokes[stage].push([bx,by,rad]);
holes[stage].push([bx,by]);
lights[stage].push([bx,by]);
}
Object.keys(fills).forEach(function(k){
var g=fills[k];
ctx.save();ctx.globalAlpha=g.alpha;ctx.fillStyle=g.col;ctx.beginPath();
g.beads.forEach(function(b){ctx.moveTo(b[0]+b[2],b[1]);ctx.arc(b[0],b[1],b[2],0,7)});
ctx.fill();ctx.restore();
});
for(var st=0;st<5;st++){
var melt2=st/4;
if(strokes[st].length){
ctx.beginPath();
strokes[st].forEach(function(b){ctx.moveTo(b[0]+b[2],b[1]);ctx.arc(b[0],b[1],b[2],0,7)});
ctx.strokeStyle="rgba(96,58,30,"+(.13-.07*melt2)+")";ctx.lineWidth=1.05;ctx.stroke();
var hr=pitch*(.13-.06*melt2);
ctx.beginPath();
holes[st].forEach(function(b){ctx.moveTo(b[0]+hr,b[1]);ctx.arc(b[0],b[1],hr,0,7)});
ctx.fillStyle="rgba(74,42,22,"+(.20-.13*melt2)+")";ctx.fill();
ctx.beginPath();
lights[st].forEach(function(b){
ctx.moveTo(b[0]-pitch*.19+pitch*.09,b[1]-pitch*.21);
ctx.arc(b[0]-pitch*.19,b[1]-pitch*.21,pitch*.09,0,7)});
ctx.fillStyle="rgba(255,255,255,"+(.15-.07*melt2)+")";ctx.fill();
}
}
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
if(!heatStages){
ctx.save();ctx.globalAlpha=.34;ctx.drawImage(base,0,0,W,H);ctx.restore();
}else{
for(var lr2=0;lr2<16;lr2++)for(var lc2=0;lc2<14;lc2++){
var m3=heatStages[lr2][lc2]/4;
if(m3<=0)continue;
var x0=clamp((lc2/14-leftFrac)/widthFrac,0,1)*W;
var x1=clamp(((lc2+1)/14-leftFrac)/widthFrac,0,1)*W;
if(x1<=x0)continue;
ctx.save();ctx.beginPath();
ctx.rect(x0,lr2/16*H,x1-x0,H/16);ctx.clip();
ctx.globalAlpha=m3*.34;ctx.drawImage(base,0,0,W,H);ctx.restore();
}
}
return cv;
}
var charSpriteCache={},charHeatSprite={};
function charSpriteLOD(entry,displayH){
var need=displayH*DPR*1.02,heights=[189,378,504,CHAR_SPRITE_H],pick=CHAR_SPRITE_H;
for(var i=0;i<heights.length;i++){if(heights[i]>=need){pick=heights[i];break}}
if(pick>=entry.cv.height)return entry.cv;
if(entry.lod[pick])return entry.lod[pick];
var src=entry.cv;
if(pick===189&&entry.lod[378])src=entry.lod[378];
var cv=document.createElement("canvas");
cv.height=pick;cv.width=Math.round(pick*src.width/src.height);
var x=cv.getContext("2d");
x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
x.drawImage(src,0,0,cv.width,cv.height);
entry.lod[pick]=cv;return cv;
}
function charSpriteEntry(who,opts){
if(!charImgs[who])return null;
if(performance.now()<charBakeBadUntil[who])return null;
try{
if(opts.flat||!opts.heatFn){
var key=who+"_flat";
if(!charSpriteCache[key]){
var flatEntry={cv:renderCharSprite(who,null),lod:{}};
if(!spriteHasPixels(flatEntry.cv)){
charBaked[who]=false;charBakeBadUntil[who]=performance.now()+3000;
showHeroChar(who);return null;
}
charBaked[who]=true;
charSpriteCache[key]=flatEntry;
}
return charSpriteCache[key];
}
var stages=[],sig="";
for(var r=0;r<16;r++){var row=[];
for(var c=0;c<14;c++){
var st=clamp(Math.round(opts.heatFn(c,r)*4),0,4);
row.push(st);sig+=st;
}
stages.push(row);
}
var hkey=who+"_"+sig,last=charHeatSprite[who],now=performance.now();
if(last&&last.key===hkey)return last.entry;
if(last&&now-last.time<130)return last.entry;
var entry={cv:renderCharSprite(who,stages,504),lod:{}};
if(!spriteHasPixels(entry.cv)){
charBaked[who]=false;charBakeBadUntil[who]=performance.now()+3000;
showHeroChar(who);return null;
}
charBaked[who]=true;
charHeatSprite[who]={key:hkey,entry:entry,time:now};
return entry;
}catch(e){
/* 烘焙抛错（解码/污染等）与烘焙空白同等处理：保留内嵌图兜底，不中断绘制 */
charBaked[who]=false;charBakeBadUntil[who]=performance.now()+3000;
showHeroChar(who);return null;
}
}
function drawCharacter(ctx,who,x,y,cell,opts){
opts=opts||{};
if(opts.heroSlot&&!charBaked[who]){
var hw=16*cell*CHAR_ASPECT[who];
ctx.save();
ctx.fillStyle="rgba(96,58,26,.13)";
ctx.beginPath();ctx.ellipse(x+7*cell,y+16*cell+cell*.20,hw*.30,cell*.50,0,0,7);ctx.fill();
ctx.fillStyle="rgba(96,58,26,.12)";
ctx.beginPath();ctx.ellipse(x+7*cell,y+16*cell+cell*.15,hw*.21,cell*.35,0,0,7);ctx.fill();
ctx.restore();
positionDomHero(who,x+(14*cell-hw)/2,y,hw,16*cell);
return;
}
var entry=charSpriteEntry(who,opts);
if((!entry||!entry.cv)&&opts.domFallback){
var hw2=16*cell*CHAR_ASPECT[who];
positionDomHero(who,x+(14*cell-hw2)/2,y,hw2,16*cell);
return;
}
if(entry&&entry.cv&&charBaked[who]){
var hel=heroEl(who);
if(hel&&hel.style.display!=="none"&&!hel.classList.contains("taken"))hideHeroChars();
}
if(!entry||!entry.cv){
var t0=performance.now(),pulse=.72+.28*Math.sin(t0*.004+(who==="girl"?0:1.6));
ctx.save();ctx.globalAlpha=pulse;
ctx.fillStyle="rgba(96,58,26,.12)";
ctx.beginPath();ctx.ellipse(x+7*cell,y+16*cell+cell*.18,cell*2.1,cell*.45,0,0,7);ctx.fill();
drawHeartBead(ctx,x+7*cell,y+8.2*cell,cell*4.6,0);
for(var di=0;di<3;di++){
ctx.globalAlpha=.35+.55*Math.abs(Math.sin(t0*.004+di*1.05));
drawBead(ctx,x+7*cell+(di-1)*cell*1.7,y+12.6*cell,cell*1.05,"#e75480",0);
}
ctx.restore();return;
}
var h=16*cell,w=h*CHAR_ASPECT[who],sx=x+(14*cell-w)/2;
ctx.save();
if(opts.squash){var cx0=x+7*cell,by0=y+16*cell;
ctx.translate(cx0,by0);ctx.scale(1+opts.squash*.6,1-opts.squash);
ctx.translate(-cx0,-by0)}
if(opts.tilt){var cx3=x+7*cell,cy3=y+8*cell;
ctx.translate(cx3,cy3);ctx.rotate(opts.tilt);ctx.translate(-cx3,-cy3)}
if(!opts.noShadow){
ctx.fillStyle="rgba(96,58,26,.13)";
ctx.beginPath();ctx.ellipse(x+7*cell,y+16*cell+cell*.20,w*.30,cell*.50,0,0,7);ctx.fill();
ctx.fillStyle="rgba(96,58,26,.12)";
ctx.beginPath();ctx.ellipse(x+7*cell,y+16*cell+cell*.15,w*.21,cell*.35,0,0,7);ctx.fill();
}
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="medium";
ctx.drawImage(charSpriteLOD(entry,h),sx,y,w,h);
if(opts.wave){
var dir=opts.wave==="right"?1:-1,t=opts.time||0;
for(var i=0;i<3;i++){
var ph=t*.004+i*2.1;
var hx=x+7*cell+dir*(w/2+cell*(.7+i*.85));
var hy=y+cell*(9.6-i*1.55)+Math.sin(ph)*cell*.38;
ctx.save();ctx.globalAlpha=.55+.45*Math.abs(Math.sin(ph));
drawHeartBead(ctx,hx,hy,cell*(1.35+i*.22),1);
ctx.restore();
}
}
ctx.restore();
}
(function(){
var heroDone=0;
function heroReady(){if(++heroDone>=2)setTimeout(loadCharImgs,250)}
["heroGirl","heroBoy"].forEach(function(id){
var el=$(id);
if(!el||el.complete)heroReady();
else{el.addEventListener("load",heroReady);el.addEventListener("error",heroReady)}
});
setTimeout(loadCharImgs,4000);
window.addEventListener("pointerdown",function(){loadCharImgs()},{once:true});
})();
var PALETTE=["#fff8ec","#f9e8d0","#f6d7b8","#f2c49b","#e8ab7e","#d98f5f","#b96f45","#8a4f30",
"#5f3620","#3a2418","#211712","#0f0d0c","#ffffff","#efe9dd","#d8d0c2","#b3aa9c",
"#857d72","#57504a","#35302c","#fbd3dc","#f7a8bc","#f27d9d","#e75480","#d63a4e",
"#b02338","#7e1a2c","#f6b08a","#f28c4b","#e06a2c","#f6c453","#f2d06b","#f7e6a2",
"#d9a441","#cfe3a8","#a3c96b","#6fae6a","#3f8a5c","#256b4a","#173f33","#bfe3dd",
"#8fd0c2","#5fb3b0","#4a90b8","#3a6ea5","#274b73","#1b2f4a","#a9c6e8","#d9c8ec",
"#b9a7d9","#8a6fc0","#5f4390","#e8b4b8","#c98a7d","#a9744a","#6b4433","#f4a261",
"#e76f51","#2a9d8f","#264653","#e9c46a","#bc6c25","#606c38","#283618","#dda15e",
"#f3cdaa","#eeb98f","#e5a173","#d6455a","#f0a6a0","#c97b63"];
var PALETTE_RGB=PALETTE.map(hexRgb);
function nearestBead(r,g,b){
var best=0,bd=1e12;
for(var i=0;i<PALETTE_RGB.length;i++){var p=PALETTE_RGB[i];
var rm=(r+p[0])/2,dr=r-p[0],dg=g-p[1],db=b-p[2];
var d=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;
if(d<bd){bd=d;best=i}}
return PALETTE[best];
}
var BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function cropRect(img,targetAspect){
var iw=img.naturalWidth,ih=img.naturalHeight,aspect=iw/ih;
var target=targetAspect||clamp(aspect,.68,1.2);
if(aspect<target){var sh=iw/target;return{sx:0,sy:(ih-sh)*.22,sw:iw,sh:sh,aspect:target}}
if(aspect>target){var sw=ih*target;return{sx:(iw-sw)/2,sy:0,sw:sw,sh:ih,aspect:target}}
return{sx:0,sy:0,sw:iw,sh:ih,aspect:aspect};
}
function photoToBeads(img,cols,targetAspect){
var crop=cropRect(img,targetAspect);
var rows=clamp(Math.round(cols/crop.aspect),10,72);
var c=document.createElement("canvas");c.width=cols;c.height=rows;
var x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
x.drawImage(img,crop.sx,crop.sy,crop.sw,crop.sh,0,0,cols,rows);
var data=x.getImageData(0,0,cols,rows).data;
var px=[];
for(var i0=0;i0<cols*rows;i0++)px.push([data[i0*4],data[i0*4+1],data[i0*4+2]]);
function at(cc,rr){cc=clamp(cc,0,cols-1);rr=clamp(rr,0,rows-1);return px[rr*cols+cc]}
var grid=[];
for(var r=0;r<rows;r++){var row=[];
for(var col=0;col<cols;col++){
var ctr=at(col,r),blur=[0,0,0];
[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){var q=at(col+o[0],r+o[1]);
blur[0]+=q[0]/4;blur[1]+=q[1]/4;blur[2]+=q[2]/4});
var R=ctr[0]+(ctr[0]-blur[0])*1.32,G=ctr[1]+(ctr[1]-blur[1])*1.32,B=ctr[2]+(ctr[2]-blur[2])*1.32;
function curve(v){v=clamp(v,0,255)/255;v=v*v*(3-2*v)*.38+v*.62;return v*255}
R=curve(R);G=curve(G);B=curve(B);
var lum=.299*R+.587*G+.114*B;
var skin=(R>G&&G>B&&R-B>24&&lum>64&&lum<242);
var sat=skin?1.48:1.38;
R=lum+(R-lum)*sat;G=lum+(G-lum)*sat;B=lum+(B-lum)*sat;
function lumAt(cc,rr){var q=at(cc,rr);return .299*q[0]+.587*q[1]+.114*q[2]}
var ringLum=0,nearLum=0;
[[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,-2],[2,-2],[-2,2]].forEach(function(o){
ringLum+=lumAt(col+o[0],r+o[1])/8});
[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){nearLum+=lumAt(col+o[0],r+o[1])/4});
var refLum=Math.max(ringLum,nearLum);
if(R>G+34&&R>B+38&&ctr[0]>ctr[1]+26&&lum<refLum-10&&refLum>108&&lum>32&&lum<194){
R*=1.04;G*=.46;B*=.54;
}else if(lum<refLum-9){
var k=clamp((refLum-lum)/60,0,1);
R=R*(.50-.30*k)+10;G=G*(.47-.28*k)+6;B=B*(.49-.26*k)+5;
}else if(skin&&lum>ringLum+26){R*=.84;G*=.84;B*=.84}
if(skin){R=R*.94+4;G=G*.84;B=B*.71-14}
else{R*=1.03;B*=.99}
var dith=(BAYER[r%4][col%4]/16-.5)*(skin?3:5.5);
row.push(nearestBead(clamp(R+dith,0,255),clamp(G+dith,0,255),clamp(B+dith,0,255)));
}
grid.push(row);
}
var out=[];var cream="#fff3dd";
for(var r2=-1;r2<=rows;r2++){var orow=[];
for(var c2=-1;c2<=cols;c2++){
if(r2<0||r2>=rows||c2<0||c2>=cols)orow.push(cream);
else orow.push(grid[r2][c2]);
}
out.push(orow);
}
return{grid:out,cols:cols+2,rows:rows+2};
}
