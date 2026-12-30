var layerCache={};
function getLayer(key,w,h,build){
var e=layerCache[key];
if(e)return e;
var cv=document.createElement("canvas");
var c=sizeCanvas(cv,w,h);c.clearRect(0,0,w,h);build(c);
layerCache[key]=cv;return cv;
}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);
ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
var TRAY_COLS=["#f28ba8","#f2c14e","#6fb7c9","#6fae6a","#b9a7d9"];
function drawDesk(ctx,t){
ctx.drawImage(getLayer("desk"+W+"x"+H,W,H,renderDesk),0,0,W,H);
}
function renderDesk(ctx){
var g=ctx.createLinearGradient(0,0,0,H);
g.addColorStop(0,"#f9eed6");g.addColorStop(.5,"#f5e4c7");g.addColorStop(1,"#eed8b4");
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
ctx.strokeStyle="rgba(170,128,78,.07)";ctx.lineWidth=1;
for(var wy=0;wy<H;wy+=5){ctx.beginPath();ctx.moveTo(0,wy);ctx.lineTo(W,wy);ctx.stroke()}
[0,H-16].forEach(function(by){
ctx.save();ctx.beginPath();ctx.rect(0,by,W,16);ctx.clip();
ctx.fillStyle="#f7d9dc";ctx.fillRect(0,by,W,16);
ctx.fillStyle="rgba(242,125,157,.30)";
for(var gx=0;gx<W;gx+=22)ctx.fillRect(gx,by,10,16);
ctx.fillRect(0,by+5,W,6);ctx.restore();
ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle="rgba(214,58,78,.5)";ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(0,by+(by===0?19:-3));ctx.lineTo(W,by+(by===0?19:-3));ctx.stroke();ctx.restore();
});
var lamp=ctx.createRadialGradient(W*.16,H*.04,10,W*.16,H*.04,W*1.08);
lamp.addColorStop(0,"rgba(255,216,150,.5)");lamp.addColorStop(.55,"rgba(255,216,150,.1)");lamp.addColorStop(1,"rgba(255,216,150,0)");
ctx.fillStyle=lamp;ctx.fillRect(0,0,W,H);
ctx.save();ctx.setLineDash([7,6]);ctx.strokeStyle="rgba(176,132,76,.38)";ctx.lineWidth=1.6;
rr(ctx,10,26,W-20,H-52,22);ctx.stroke();ctx.restore();
}
function jarBodyPath(ctx){
ctx.beginPath();
ctx.moveTo(-19,-24);
ctx.lineTo(19,-24);
ctx.bezierCurveTo(19,-12,30,-8,30,4);
ctx.lineTo(30,32);
ctx.quadraticCurveTo(30,45,17,45);
ctx.lineTo(-17,45);
ctx.quadraticCurveTo(-30,45,-30,32);
ctx.lineTo(-30,4);
ctx.bezierCurveTo(-30,-8,-19,-12,-19,-24);
ctx.closePath();
}
var jarSpriteCache={};
function drawTapPrompt(ctx,t,text,cy){
var fs=W<360?18:20;
ctx.save();
ctx.font='700 '+fs+'px "KaiTi","STKaiti",serif';
var tw=ctx.measureText(text).width;
var pw=Math.min(W-24,tw+62),ph=52;
var bobY=Math.sin(t*.003)*3.5;
var pulse=1+Math.sin(t*.0032)*.028;
ctx.translate(W/2,cy+bobY);ctx.scale(pulse,pulse);
ctx.shadowColor="rgba(90,50,20,.38)";ctx.shadowBlur=16;ctx.shadowOffsetY=5;
rr(ctx,-pw/2,-ph/2,pw,ph,ph/2);ctx.fillStyle="rgba(255,250,238,.97)";ctx.fill();
ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
ctx.strokeStyle="rgba(214,58,78,.55)";ctx.lineWidth=1.6;
rr(ctx,-pw/2+5,-ph/2+5,pw-10,ph-10,(ph-10)/2);ctx.stroke();
drawHeartBead(ctx,-tw/2-9,0,15,0);
ctx.fillStyle="#8a3b2e";ctx.textAlign="center";ctx.textBaseline="middle";
ctx.fillText(text,13,1);
ctx.restore();
}
function drawJar(ctx,x,y,s,t,glow,opts){
opts=opts||{};
if(!opts.shake&&!opts.cork){
var fill=opts.fill!==undefined?opts.fill:-6;
var key=(glow?1:0)+"_"+fill,spr=jarSpriteCache[key];
if(!spr){
spr=document.createElement("canvas");spr.width=184;spr.height=216;
var c=spr.getContext("2d");c.scale(2,2);c.translate(46,52);
drawJarInternal(c,0,0,1,0,glow,{fill:fill});
jarSpriteCache[key]=spr;
}
ctx.drawImage(spr,x-46*s,y-52*s,92*s,108*s);return;
}
drawJarInternal(ctx,x,y,s,t,glow,opts);
}
function drawJarInternal(ctx,x,y,s,t,glow,opts){
opts=opts||{};
var shake=opts.shake||0;
ctx.save();ctx.translate(x,y);ctx.scale(s,s);
if(shake>0){
ctx.translate(Math.sin(t*.045)*5.2*shake,Math.cos(t*.052)*2.6*shake);
ctx.rotate(Math.sin(t*.038)*.07*shake);
}
ctx.save();ctx.translate(0,47);ctx.scale(1,.26);
var shg=ctx.createRadialGradient(0,0,2,0,0,34);
shg.addColorStop(0,"rgba(96,60,28,.34)");shg.addColorStop(1,"rgba(96,60,28,0)");
ctx.fillStyle=shg;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.restore();
ctx.save();jarBodyPath(ctx);ctx.clip();
ctx.fillStyle="rgba(255,251,240,.34)";ctx.fillRect(-32,-26,64,74);
var cols=["#f6c453","#f28ba8","#8fd0c2","#a9c6e8","#f6a35c","#c3a6dd","#d63a4e","#6fae6a"];
var fillTop=opts.fill!==undefined?opts.fill:-6;
var seed=11;
for(var ry=41;ry>fillTop;ry-=4.5){
for(var rx=-25;rx<=25;rx+=4.7){
seed=(seed*37+17)%9973;
var jx=rx+((seed%7)-3)*.4+(((ry/4.5)|0)%2?2.35:0);
var jy=ry+((seed>>3)%5-2)*.4+(shake>0?Math.sin(t*.05+seed)*2.6*shake:0);
if(Math.abs(jx)>26)continue;
drawBead(ctx,jx,jy,5.15,cols[seed%8],glow?1:0);
}
}
if(glow){ctx.fillStyle="rgba(255,224,150,.16)";ctx.fillRect(-32,-26,64,74)}
var gl=ctx.createLinearGradient(-30,0,30,0);
gl.addColorStop(0,"rgba(255,255,255,.52)");gl.addColorStop(.3,"rgba(255,255,255,.06)");
gl.addColorStop(.78,"rgba(255,255,255,.02)");gl.addColorStop(1,"rgba(190,150,100,.22)");
ctx.fillStyle=gl;ctx.fillRect(-32,-26,64,74);
ctx.save();ctx.translate(-17,8);ctx.rotate(.22);
ctx.fillStyle="rgba(255,255,255,.5)";
rr(ctx,-3.4,-26,6.8,52,3.4);ctx.fill();ctx.restore();
ctx.restore();
jarBodyPath(ctx);
ctx.strokeStyle="rgba(146,104,58,.62)";ctx.lineWidth=1.9;ctx.stroke();
ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=1.1;
ctx.beginPath();ctx.moveTo(-26,38);ctx.quadraticCurveTo(0,44,26,38);ctx.stroke();
ctx.strokeStyle="rgba(146,104,58,.5)";ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(-19,-19);ctx.lineTo(19,-19);ctx.stroke();
var corkLift=opts.cork||0;
ctx.save();
ctx.translate(corkLift*26,-corkLift*86);ctx.rotate(corkLift*1.5);
if(corkLift<1){
ctx.shadowColor="rgba(110,72,30,.28)";ctx.shadowBlur=7;ctx.shadowOffsetY=3;
rr(ctx,-21,-42,42,19,7);
var cork=ctx.createLinearGradient(0,-42,0,-23);
cork.addColorStop(0,"#dcb07e");cork.addColorStop(.55,"#c99a67");cork.addColorStop(1,"#a5763f");
ctx.fillStyle=cork;ctx.fill();
ctx.shadowColor="transparent";
ctx.strokeStyle="rgba(110,72,32,.55)";ctx.lineWidth=1.5;ctx.stroke();
ctx.fillStyle="rgba(122,82,40,.5)";
[[-13,-36],[-4,-31],[6,-37],[14,-30],[0,-39],[10,-33],[-16,-29]].forEach(function(p2){
ctx.beginPath();ctx.ellipse(p2[0],p2[1],2.6,1.5,.4,0,7);ctx.fill()});
ctx.strokeStyle="rgba(255,240,210,.65)";ctx.lineWidth=1.4;
ctx.beginPath();ctx.moveTo(-17,-39);ctx.quadraticCurveTo(0,-43,17,-39);ctx.stroke();
}
ctx.restore();
ctx.save();ctx.translate(0,-13);ctx.scale(.58,.58);
ctx.strokeStyle="#c22e42";ctx.lineWidth=2.6;
ctx.beginPath();ctx.moveTo(-19,1);ctx.quadraticCurveTo(0,5,19,1);ctx.stroke();
ctx.fillStyle="#d63a4e";
ctx.beginPath();ctx.ellipse(-8,-3,8.6,4.8,-.55,0,7);ctx.fill();
ctx.beginPath();ctx.ellipse(8,-3,8.6,4.8,.55,0,7);ctx.fill();
ctx.beginPath();ctx.ellipse(-5,6,3.6,7,.45,0,7);ctx.fill();
ctx.beginPath();ctx.ellipse(5,6,3.6,7,-.45,0,7);ctx.fill();
ctx.fillStyle="#b02338";ctx.beginPath();ctx.arc(0,0,3.8,0,7);ctx.fill();
ctx.fillStyle="rgba(255,255,255,.5)";ctx.beginPath();ctx.arc(-1.2,-1.2,1.3,0,7);ctx.fill();
ctx.restore();
ctx.save();ctx.globalAlpha=.92;
drawHeartBead(ctx,0,20,13.5,1);ctx.restore();
ctx.restore();
}
function drawWashi(ctx,x,y){
ctx.save();ctx.translate(x,y);ctx.rotate(-.4);ctx.scale(.56,.56);
ctx.save();ctx.translate(14,17);ctx.rotate(.42);
ctx.shadowColor="rgba(110,72,30,.22)";ctx.shadowBlur=5;ctx.shadowOffsetY=3;
ctx.fillStyle="rgba(244,164,184,.92)";
ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(25,-8);ctx.lineTo(29,-3);ctx.lineTo(26,1);
ctx.lineTo(29,5);ctx.lineTo(25,8);ctx.lineTo(0,8);ctx.closePath();ctx.fill();
ctx.shadowColor="transparent";
ctx.fillStyle="rgba(255,255,255,.65)";
[7,16].forEach(function(dx){ctx.beginPath();ctx.arc(dx,0,2.4,0,7);ctx.fill()});
ctx.restore();
ctx.shadowColor="rgba(110,72,30,.3)";ctx.shadowBlur=10;ctx.shadowOffsetY=5;
ctx.fillStyle="#f4b7c4";ctx.beginPath();ctx.arc(0,0,25,0,7);ctx.fill();
ctx.shadowColor="transparent";
ctx.fillStyle="#fdf6e3";ctx.beginPath();ctx.arc(0,0,13.5,0,7);ctx.fill();
ctx.strokeStyle="rgba(190,120,140,.5)";ctx.lineWidth=1.4;
ctx.beginPath();ctx.arc(0,0,25,0,7);ctx.stroke();
ctx.beginPath();ctx.arc(0,0,13.5,0,7);ctx.stroke();
ctx.fillStyle="rgba(255,255,255,.65)";
[[-14,-8],[6,-16],[14,4],[-6,14]].forEach(function(p){ctx.beginPath();ctx.arc(p[0],p[1],2.6,0,7);ctx.fill()});
ctx.restore();
}
var trayLayer=document.createElement("canvas"),trayLayerKey="";
function drawTray(ctx){drawTrayStatic(ctx);drawTrayDynamic(ctx)}
function drawTrayStatic(ctx){
var x=L.trayX,y=L.trayY,w=L.trayW,h=L.trayH;
var key=Math.round(w)+"x"+Math.round(h);
if(key!==trayLayerKey){
trayLayerKey=key;
var tc=sizeCanvas(trayLayer,w,h);
tc.clearRect(0,0,w,h);
tc.save();tc.shadowColor="rgba(110,72,30,.26)";tc.shadowBlur=18;tc.shadowOffsetY=8;
rr(tc,1,1,w-2,h-2,16);
var wood=tc.createLinearGradient(0,0,0,h);
wood.addColorStop(0,"#e3c298");wood.addColorStop(.55,"#d3ab7c");wood.addColorStop(1,"#bd9160");
tc.fillStyle=wood;tc.fill();tc.restore();
rr(tc,1,1,w-2,h-2,16);tc.strokeStyle="rgba(122,82,40,.42)";tc.lineWidth=1.3;tc.stroke();
tc.save();rr(tc,1,1,w-2,h-2,16);tc.clip();
tc.strokeStyle="rgba(150,104,58,.20)";tc.lineWidth=1;
for(var gi=0;gi<6;gi++){tc.beginPath();tc.moveTo(0,10+gi*(h/5));
tc.bezierCurveTo(w*.3,6+gi*(h/5),w*.65,14+gi*(h/5),w,9+gi*(h/5));tc.stroke()}
var sheen=tc.createLinearGradient(0,0,0,h*.4);
sheen.addColorStop(0,"rgba(255,250,235,.34)");sheen.addColorStop(1,"rgba(255,250,235,0)");
tc.fillStyle=sheen;tc.fillRect(0,0,w,h*.4);
tc.restore();
var pad=10,gap=8,cw=(w-pad*2-gap*4)/5,sh=h-20;
for(var s=0;s<5;s++){
var sx=pad+s*(cw+gap),sy=10;
rr(tc,sx,sy,cw,sh,10);
tc.fillStyle=s===2?"#fff6e4":lightenHex(TRAY_COLS[s],86);tc.fill();
tc.save();rr(tc,sx,sy,cw,sh,10);tc.clip();
if(s!==2){
var variants=[-18,-9,0,9,18].map(function(a){return lightenHex(TRAY_COLS[s],a)});
var seed=17+s*31,stepX=6.3,stepY=5.9,row=0;
for(var by=sy+5.4;by<sy+sh-3.6;by+=stepY,row++){
for(var bx=sx+5.2+(row%2?stepX/2:0);bx<sx+cw-3.4;bx+=stepX){
seed=(seed*41+7)%991;
drawBead(tc,bx+((seed%9)-4)*.2,by+(((seed*7)%9)-4)*.18,6.2,variants[seed%5],.45);
}
}
var cellShade=tc.createLinearGradient(0,sy,0,sy+sh);
cellShade.addColorStop(0,"rgba(90,55,22,.14)");cellShade.addColorStop(.25,"rgba(90,55,22,0)");
cellShade.addColorStop(1,"rgba(90,55,22,.10)");
tc.fillStyle=cellShade;tc.fillRect(sx,sy,cw,sh);
}else{
tc.strokeStyle="rgba(214,58,78,.14)";tc.lineWidth=1;
for(var fy=sy+7;fy<sy+sh;fy+=7){tc.beginPath();tc.moveTo(sx,fy);tc.lineTo(sx+cw,fy);tc.stroke()}
}
tc.restore();
rr(tc,sx,sy,cw,sh,10);tc.strokeStyle="rgba(122,82,40,.34)";tc.lineWidth=1.2;tc.stroke();
tc.save();rr(tc,sx+1.5,sy+1.5,cw-3,sh-3,9);
tc.strokeStyle="rgba(255,250,235,.5)";tc.lineWidth=1;tc.stroke();tc.restore();
}
}
ctx.drawImage(trayLayer,x,y,w,h);
}
function drawTrayDynamic(ctx){
var x=L.trayX,y=L.trayY,w=L.trayW,h=L.trayH;
var pad2=10,gap2=8,cw2=(w-pad2*2-gap2*4)/5,sh2=h-20;
var sx2=x+pad2+2*(cw2+gap2),sy2=y+10;
var remain=3-placed-(placeAnim?1:0);
var pulse2=(Math.sin(performance.now()*.004)+1)/2;
if(remain>0){
ctx.save();
rr(ctx,sx2,sy2,cw2,sh2,10);
ctx.strokeStyle="rgba(214,58,78,"+(.10+pulse2*.12)+")";ctx.lineWidth=7;ctx.stroke();
rr(ctx,sx2,sy2,cw2,sh2,10);
ctx.strokeStyle="rgba(214,58,78,"+(.55+pulse2*.35)+")";ctx.lineWidth=2;ctx.stroke();
ctx.restore();
}
var hs=Math.min(27,cw2*.42);
for(var k=0;k<3;k++){
var bx2=sx2+cw2/2+(k-1)*hs*.76,by2=sy2+sh2/2;
if(k<remain){
var bob=(k===0)?Math.sin(performance.now()*.005)*2:0;
drawHeartBead(ctx,bx2,by2+bob,hs,0);
}else{
ctx.fillStyle="rgba(150,108,58,.34)";
ctx.beginPath();ctx.arc(bx2,by2,4.4,0,7);ctx.fill();
ctx.fillStyle="rgba(255,250,235,.7)";
ctx.beginPath();ctx.arc(bx2-1.2,by2-1.4,1.3,0,7);ctx.fill();
}
}
}
function drawMug(ctx,x,y,t){
ctx.save();ctx.translate(x,y);
ctx.save();ctx.translate(0,40);ctx.scale(1,.30);
var shg=ctx.createRadialGradient(0,0,2,0,0,46);
shg.addColorStop(0,"rgba(96,60,28,.30)");shg.addColorStop(1,"rgba(96,60,28,0)");
ctx.fillStyle=shg;ctx.beginPath();ctx.arc(0,0,46,0,7);ctx.fill();ctx.restore();
ctx.fillStyle="#fffaf0";ctx.beginPath();ctx.ellipse(0,38,44,10.5,0,0,7);ctx.fill();
ctx.strokeStyle="rgba(185,138,78,.45)";ctx.lineWidth=1.2;
ctx.beginPath();ctx.ellipse(0,38,44,10.5,0,0,7);ctx.stroke();
ctx.beginPath();ctx.ellipse(0,38,29,6.4,0,0,7);ctx.stroke();
ctx.strokeStyle="#e7a7b6";ctx.lineWidth=7.5;ctx.lineCap="round";
ctx.beginPath();ctx.arc(34,4,17,-1.12,1.22);ctx.stroke();
ctx.strokeStyle="rgba(255,255,255,.65)";ctx.lineWidth=2.4;
ctx.beginPath();ctx.arc(34,4,17,-.85,.15);ctx.stroke();
var body=ctx.createLinearGradient(-36,0,36,0);
body.addColorStop(0,"#f3cbd4");body.addColorStop(.38,"#fbeef0");body.addColorStop(1,"#eeb3c0");
ctx.beginPath();
ctx.moveTo(-36,-24);ctx.lineTo(36,-24);
ctx.bezierCurveTo(36,12,30,34,18,36);ctx.lineTo(-18,36);
ctx.bezierCurveTo(-30,34,-36,12,-36,-24);ctx.closePath();
ctx.fillStyle=body;ctx.fill();
ctx.strokeStyle="rgba(175,100,118,.42)";ctx.lineWidth=1.3;ctx.stroke();
ctx.save();ctx.beginPath();
ctx.moveTo(-36,-24);ctx.lineTo(36,-24);
ctx.bezierCurveTo(36,12,30,34,18,36);ctx.lineTo(-18,36);
ctx.bezierCurveTo(-30,34,-36,12,-36,-24);ctx.closePath();ctx.clip();
ctx.fillStyle="rgba(214,58,78,.55)";ctx.fillRect(-36,-13,72,2.2);
ctx.fillStyle="rgba(255,255,255,.5)";ctx.fillRect(-27,-22,7,54);
ctx.restore();
ctx.fillStyle="#7a4a2c";ctx.beginPath();ctx.ellipse(0,-24,36,9.5,0,0,7);ctx.fill();
ctx.fillStyle="#96683f";ctx.beginPath();ctx.ellipse(0,-24.8,31,7.6,0,0,7);ctx.fill();
ctx.save();ctx.translate(0,-25);ctx.scale(1,.40);drawHeartBead(ctx,0,0,13.5,1);ctx.restore();
drawHeartBead(ctx,0,10,19,1);
ctx.restore();
}
function drawMugSteam(ctx,x,y,t){
ctx.save();ctx.translate(x,y);
ctx.strokeStyle="rgba(255,252,244,.85)";ctx.lineWidth=2.6;ctx.lineCap="round";
[-11,9].forEach(function(dx,i){
var sway=Math.sin(t*.0022+i*2.1)*3.2;
ctx.beginPath();ctx.moveTo(dx,-36);
ctx.bezierCurveTo(dx-5+sway,-43,dx+5+sway,-47,dx+sway,-54);ctx.stroke()});
ctx.restore();
}
function drawBeadCharm(ctx,x,y,t){
ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*.0016)*.045);
ctx.save();ctx.translate(0,38);ctx.scale(1,.28);
var shg=ctx.createRadialGradient(0,0,2,0,0,34);
shg.addColorStop(0,"rgba(96,60,28,.28)");shg.addColorStop(1,"rgba(96,60,28,0)");
ctx.fillStyle=shg;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.restore();
ctx.strokeStyle="#c9973f";ctx.lineWidth=3;
ctx.beginPath();ctx.arc(0,-34,9,0,7);ctx.stroke();
ctx.strokeStyle="rgba(255,236,190,.85)";ctx.lineWidth=1.1;
ctx.beginPath();ctx.arc(0,-34,9,Math.PI*1.05,Math.PI*1.55);ctx.stroke();
drawBead(ctx,0,-22,8,"#f2c14e",1);
ctx.strokeStyle="#c9973f";ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(0,-19);ctx.lineTo(0,-13);ctx.stroke();
var cols=["#e75480","#d63a4e","#f27d9d","#b02338","#f6a8bc"];
ctx.save();heartPath(ctx,0,9,54);ctx.clip();
for(var gy=-16;gy<=34;gy+=3.9)for(var gx=-26;gx<=26;gx+=3.9){
var seed=Math.abs(Math.round(gx*13+gy*29))%97;
drawBead(ctx,gx,gy,4.25,cols[seed%5],1);
}
ctx.restore();
heartPath(ctx,0,9,54);
ctx.strokeStyle="rgba(140,24,44,.35)";ctx.lineWidth=1.4;ctx.stroke();
ctx.save();ctx.shadowColor="rgba(255,205,90,.85)";ctx.shadowBlur=9;
drawStar(ctx,27,24,8.5,"#f2c14e");ctx.restore();
drawBead(ctx,-29,28,7,"#8fd0c2",0);
drawBead(ctx,-21,34,6,"#f28ba8",0);
ctx.restore();
}
var charmSpr=null;
function charmSprite(){
if(charmSpr)return charmSpr;
charmSpr=document.createElement("canvas");charmSpr.width=184;charmSpr.height=200;
var c=charmSpr.getContext("2d");c.scale(2,2);c.translate(46,50);
drawBeadCharm(c,0,0,0);
return charmSpr;
}
function drawProps(ctx,t){drawPropsStatic(ctx);drawPropsDynamic(ctx,t)}
function drawPropsStatic(ctx){
var x=24,y=L.propsY,w=W-48,h=L.propsH;
ctx.drawImage(getLayer("props"+W+"x"+Math.round(h),w+44,h+44,function(c){
c.translate(22,22);renderProps(c,w,h)}),x-22,y-22,w+44,h+44);
}
function drawPropsDynamic(ctx,t){
var y=L.propsY,h=L.propsH;
var cy=y+h/2,sc=clamp(h/112,.62,1.04);
ctx.save();ctx.translate(W*.475,cy+4);ctx.rotate(Math.sin(t*.0016)*.045);ctx.scale(sc,sc);
ctx.drawImage(charmSprite(),-46,-50,92,100);ctx.restore();
ctx.save();ctx.translate(76,cy+8*sc);ctx.scale(sc,sc);ctx.translate(-76,-(cy+8*sc));
drawMugSteam(ctx,76,cy+8*sc,t);ctx.restore();
}
function renderProps(ctx,w,h){
ctx.save();
ctx.shadowColor="rgba(110,72,30,.20)";ctx.shadowBlur=16;ctx.shadowOffsetY=7;
rr(ctx,0,0,w,h,18);
var mat=ctx.createLinearGradient(0,0,0,h);
mat.addColorStop(0,"#fbf0da");mat.addColorStop(1,"#f3e0bd");
ctx.fillStyle=mat;ctx.fill();ctx.restore();
rr(ctx,0,0,w,h,18);ctx.strokeStyle="rgba(185,138,78,.36)";ctx.lineWidth=1.2;ctx.stroke();
ctx.save();rr(ctx,0,0,w,h,18);ctx.clip();
ctx.strokeStyle="rgba(170,128,78,.05)";ctx.lineWidth=1;
for(var wy=5;wy<h;wy+=5){ctx.beginPath();ctx.moveTo(0,wy);ctx.lineTo(w,wy);ctx.stroke()}
for(var wx=5;wx<w;wx+=5){ctx.beginPath();ctx.moveTo(wx,0);ctx.lineTo(wx,h);ctx.stroke()}
var cx=Math.round(W*.475)-24;
ctx.beginPath();
ctx.moveTo(cx-47,h-10);ctx.lineTo(cx-47,46);
ctx.arc(cx,46,47,Math.PI,0);ctx.lineTo(cx+47,h-10);ctx.closePath();
ctx.fillStyle="rgba(246,205,214,.48)";ctx.fill();
ctx.save();ctx.setLineDash([4.4,3.8]);ctx.strokeStyle="rgba(214,58,78,.30)";ctx.lineWidth=1.2;
ctx.beginPath();
ctx.moveTo(cx-41,h-10);ctx.lineTo(cx-41,46);
ctx.arc(cx,46,41,Math.PI,0);ctx.lineTo(cx+41,h-10);ctx.stroke();ctx.restore();
ctx.strokeStyle="rgba(185,138,78,.30)";ctx.lineWidth=1.4;ctx.lineCap="round";
for(var fx=14;fx<w-10;fx+=9){
ctx.beginPath();ctx.moveTo(fx,h-7);ctx.lineTo(fx,h-2.5);ctx.stroke()}
ctx.restore();
ctx.save();ctx.setLineDash([5,4.4]);ctx.strokeStyle="rgba(214,58,78,.30)";ctx.lineWidth=1.3;
rr(ctx,7,7,w-14,h-14,13);ctx.stroke();ctx.restore();
var cy=h/2,sc=clamp(h/112,.62,1.04);
drawWashi(ctx,w-92,23);
ctx.save();ctx.translate(52,cy+8*sc);ctx.scale(sc,sc);ctx.translate(-52,-(cy+8*sc));
drawMug(ctx,52,cy+8*sc,0);ctx.restore();
ctx.save();ctx.translate(106,h-17);
ctx.fillStyle="rgba(96,60,28,.16)";
ctx.beginPath();ctx.ellipse(0,5,25,6.4,0,0,7);ctx.fill();
ctx.fillStyle="#fffaf0";ctx.beginPath();ctx.ellipse(0,0,25,8.6,0,0,7);ctx.fill();
ctx.strokeStyle="rgba(185,138,78,.45)";ctx.lineWidth=1.1;
ctx.beginPath();ctx.ellipse(0,0,25,8.6,0,0,7);ctx.stroke();
ctx.beginPath();ctx.ellipse(0,-.6,17,5.2,0,0,7);ctx.stroke();
[[-11,-3,"#f28ba8",7],[-3,-5,"#d63a4e",7.6],[5,-4,"#f6a8bc",7],[12,-2,"#e75480",6.4],
[-6,-1,"#fbd3dc",6.2],[3,0,"#f28ba8",6.6]].forEach(function(b){
drawBead(ctx,b[0],b[1],b[3],b[2],0)});
ctx.restore();
drawJar(ctx,w-44,cy-14*sc,sc*.94,0,true);
var trailCols=["#f2c14e","#6fb7c9","#f28ba8","#6fae6a","#b9a7d9"];
for(var ti=0;ti<5;ti++)
drawBead(ctx,cx+58+ti*17,h-14+((ti*7)%5)-2,5.6,trailCols[ti],0);
drawStar(ctx,22,15,5.2,"#e3b34e");
drawStar(ctx,cx-62,24,4.4,"#e8a7b8");
}
var pegPattern=null;
function drawBoard(ctx,t){
var x=L.boardX,y=L.boardY,w=L.boardW,h=L.boardH;
var groundY=Math.round(L.charY-y+L.charCell*16.35);
var cv=getLayer("board"+Math.round(w)+"x"+Math.round(h)+"g"+groundY,w+52,h+52,function(c){
c.translate(26,26);renderBoard(c,w,h,groundY)});
ctx.drawImage(cv,x-26,y-26,w+52,h+52);
}
function renderBoard(ctx,w,h,groundY){
ctx.save();
ctx.shadowColor="rgba(110,72,30,.30)";ctx.shadowBlur=24;ctx.shadowOffsetY=11;
rr(ctx,0,0,w,h,22);
var bg=ctx.createLinearGradient(0,0,0,h);
bg.addColorStop(0,"#f9ecd2");bg.addColorStop(1,"#eed8b0");
ctx.fillStyle=bg;ctx.fill();ctx.restore();
rr(ctx,0,0,w,h,22);ctx.strokeStyle="rgba(165,120,66,.5)";ctx.lineWidth=1.6;ctx.stroke();
rr(ctx,2.5,2.5,w-5,h-5,20);ctx.strokeStyle="rgba(255,252,244,.55)";ctx.lineWidth=1.1;ctx.stroke();
ctx.save();rr(ctx,0,0,w,h,22);ctx.clip();
var inner=ctx.createRadialGradient(w/2,h*.38,30,w/2,h*.38,w*.74);
inner.addColorStop(0,"rgba(255,247,224,.55)");inner.addColorStop(1,"rgba(190,150,95,.13)");
ctx.fillStyle=inner;ctx.fillRect(0,0,w,h);
if(!pegPattern){
var tile=document.createElement("canvas");tile.width=tile.height=26;
var tx=tile.getContext("2d");
for(var py2=1.625;py2<26;py2+=3.25)for(var px2=1.625;px2<26;px2+=3.25){
tx.strokeStyle="rgba(150,108,58,.16)";tx.lineWidth=.7;
tx.beginPath();tx.arc(px2,py2,1.24,0,7);tx.stroke();
tx.fillStyle="rgba(150,108,58,.32)";
tx.beginPath();tx.arc(px2,py2,.5,0,7);tx.fill();
tx.fillStyle="rgba(255,250,235,.5)";
tx.beginPath();tx.arc(px2-.28,py2-.32,.26,0,7);tx.fill();
}
pegPattern=ctx.createPattern(tile,"repeat");
}
ctx.fillStyle=pegPattern;ctx.fillRect(0,0,w,h);
ctx.save();ctx.globalAlpha=.5;
for(var fx=24;fx<w-20;fx+=5.8)
drawBead(ctx,fx,groundY,5.2,((fx/5.8)|0)%2?"#e8cf9e":"#dfc08a",1);
ctx.restore();
ctx.restore();
ctx.save();ctx.setLineDash([5,4.4]);ctx.strokeStyle="rgba(185,138,78,.42)";ctx.lineWidth=1.3;
rr(ctx,9,9,w-18,h-18,16);ctx.stroke();ctx.restore();
[[16,16],[w-16,16],[16,h-16],[w-16,h-16]].forEach(function(pt){
ctx.save();ctx.shadowColor="rgba(110,72,30,.28)";ctx.shadowBlur=4;ctx.shadowOffsetY=2;
var sg=ctx.createRadialGradient(pt[0]-2,pt[1]-2,1,pt[0],pt[1],6.4);
sg.addColorStop(0,"#ffe9bb");sg.addColorStop(1,"#b98a4e");
ctx.fillStyle=sg;ctx.beginPath();ctx.arc(pt[0],pt[1],5.6,0,7);ctx.fill();
ctx.shadowColor="transparent";
ctx.strokeStyle="rgba(110,72,32,.6)";ctx.lineWidth=1.4;ctx.lineCap="round";
ctx.beginPath();ctx.moveTo(pt[0]-3,pt[1]+2.1);ctx.lineTo(pt[0]+3,pt[1]-2.1);ctx.stroke();
ctx.restore();
});
[[36,-.5],[w-36,.5]].forEach(function(tp){
ctx.save();ctx.translate(tp[0],1);ctx.rotate(tp[1]*.58);
ctx.shadowColor="rgba(110,72,30,.20)";ctx.shadowBlur=5;ctx.shadowOffsetY=3;
ctx.fillStyle="rgba(240,168,188,.86)";
ctx.beginPath();ctx.moveTo(-22,-7.5);ctx.lineTo(22,-7.5);ctx.lineTo(19.5,-2.2);ctx.lineTo(22,2.2);
ctx.lineTo(20,7.5);ctx.lineTo(-20,7.5);ctx.lineTo(-22,2.2);ctx.lineTo(-19.5,-2.2);ctx.closePath();ctx.fill();
ctx.shadowColor="transparent";ctx.fillStyle="rgba(255,255,255,.55)";
[-13,-4.3,4.3,13].forEach(function(dx){ctx.beginPath();ctx.arc(dx,0,1.8,0,7);ctx.fill()});
ctx.restore();
});
}
function heartPath(ctx,x,y,size){
var s=size/2;
ctx.beginPath();
ctx.moveTo(x,y+s*.92);
ctx.bezierCurveTo(x-s*1.18,y+s*.18,x-s*1.02,y-s*.86,x-s*.42,y-s*.86);
ctx.bezierCurveTo(x-s*.14,y-s*.86,x,y-s*.62,x,y-s*.40);
ctx.bezierCurveTo(x,y-s*.62,x+s*.14,y-s*.86,x+s*.42,y-s*.86);
ctx.bezierCurveTo(x+s*1.02,y-s*.86,x+s*1.18,y+s*.18,x,y+s*.92);
ctx.closePath();
}
var heartSpriteCache={};
function heartSprite(stage){
var hkey=stage+(stage>=2?"_"+finishMode:"");
if(heartSpriteCache[hkey])return heartSpriteCache[hkey];
var cv=document.createElement("canvas");cv.width=cv.height=144;
var ctx=cv.getContext("2d"),x=72,y=70,size=92,melt=stage/4;
ctx.shadowColor="rgba(120,30,45,.35)";ctx.shadowBlur=13;ctx.shadowOffsetY=6;
var g=ctx.createRadialGradient(x-size*.28,y-size*.34,size*.08,x,y,size*.78);
g.addColorStop(0,"#f0566e");g.addColorStop(.45,"#d63a4e");g.addColorStop(1,"#a81f36");
heartPath(ctx,x,y,size*(1+melt*.06));ctx.fillStyle=g;ctx.fill();
ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
ctx.strokeStyle="rgba(110,18,36,"+(.4-melt*.22)+")";ctx.lineWidth=Math.max(1,size*.045);ctx.stroke();
ctx.save();ctx.translate(x-size*.30,y-size*.36);ctx.rotate(-.72);ctx.scale(1,.4);
var hl=ctx.createRadialGradient(0,0,0,0,0,size*.24);
hl.addColorStop(0,"rgba(255,255,255,"+(finishMode==="towel"&&stage>=2?.18:.66-melt*.3)+")");hl.addColorStop(1,"rgba(255,255,255,0)");
ctx.fillStyle=hl;ctx.beginPath();ctx.arc(0,0,size*.24,0,7);ctx.fill();ctx.restore();
var hole=size*.085*(1-melt*.9);
if(hole>.6){ctx.fillStyle="rgba(74,10,24,.78)";
ctx.beginPath();ctx.arc(x,y-size*.06,hole,0,7);ctx.fill()}
if(stage>=2&&finishMode!=="normal"){
ctx.save();heartPath(ctx,x,y,size*(1+melt*.06));ctx.clip();
if(finishMode==="towel"){
ctx.strokeStyle="rgba(255,255,255,.18)";ctx.lineWidth=1.2;
for(var hy=y-size*.6;hy<y+size*.6;hy+=4){ctx.beginPath();ctx.moveTo(x-size*.7,hy);ctx.lineTo(x+size*.7,hy);ctx.stroke()}
ctx.strokeStyle="rgba(90,20,35,.14)";
for(var hx=x-size*.7;hx<x+size*.7;hx+=4){ctx.beginPath();ctx.moveTo(hx,y-size*.6);ctx.lineTo(hx,y+size*.6);ctx.stroke()}
ctx.fillStyle="rgba(255,240,243,.12)";ctx.fillRect(x-size*.7,y-size*.6,size*1.4,size*1.2);
}else{
for(var hi=0;hi<42;hi++){
var ha=Math.sin(hi*127.1)*43758.5453,hb=Math.sin(hi*311.7)*28001.8;
var px=x+((ha-Math.floor(ha))*2-1)*size*.52,py=y+((hb-Math.floor(hb))*2-1)*size*.46;
ctx.fillStyle=hi%3?"rgba(255,233,138,.95)":"rgba(255,255,255,.98)";
ctx.beginPath();ctx.arc(px,py,hi%5?1.5:2.6,0,7);ctx.fill()}
}
ctx.restore();
}
heartSpriteCache[hkey]=cv;return cv;
}
function drawHeartBead(ctx,x,y,size,heat){
var stage=clamp(Math.round((heat||0)*4),0,4),sc=size/92;
ctx.drawImage(heartSprite(stage),x-72*sc,y-70*sc,144*sc,144*sc);
}
var DIGITS={"2":["01110","10001","00001","00010","00100","01000","11111"],
"0":["01110","10001","10011","10101","11001","10001","01110"],
"7":["11111","00001","00010","00100","01000","01000","01000"]};
function drawDigitBeads(ctx,text,x,y,cell,colors,glow){
var cx=x;
for(var i=0;i<text.length;i++){var glyph=DIGITS[text[i]];if(!glyph)continue;
for(var r=0;r<7;r++)for(var c=0;c<5;c++){
if(glyph[r][c]!=="1")continue;
var bx=cx+(c+.5)*cell,by=y+(r+.5)*cell;
if(glow){ctx.save();ctx.shadowColor=colors[i%colors.length];ctx.shadowBlur=cell*1.5;
drawBead(ctx,bx,by,cell*1.02,colors[i%colors.length],1);ctx.restore()}
else drawBead(ctx,bx,by,cell*1.02,colors[i%colors.length],0);
}
cx+=cell*6.1;
}
return cx-x;
}
var guideUntil=0,lastPlaceT=0;
var guideDone=false;
try{guideDone=window.localStorage.getItem("guideDone")==="1"}catch(e){}
function guidePrefix(step){
if(guideDone)return "";
return "第"+"一二三四"[step-1]+"步 · ";
}
var guideUIKey="";
function updateGuideUI(t){
var el=$("guideFinger");
var step=0,mode="tap",gx=0,gy=0;
if(!guideDone){
if(state==="place"&&placed<3&&!placeAnim){
step=1;var empties=[];
for(var i=0;i<3;i++)if(!placedSlots[i])empties.push(L.heartSlots[i]);
if(empties.length){
var slot=empties[Math.floor((t||0)/1600)%empties.length];
gx=slot.x;gy=slot.y+6}
}else if(state==="paper"){
step=0;
}else if(state==="iron"&&!ironAutoRunning){
step=3;
if(ironMode==="auto"){gx=ironPos.x;gy=ironPos.y-48}
else{mode="swipe";gx=W/2;gy=L.charY+L.charCell*8}
}else if(state==="tear"){
step=4;mode="tear";gx=L.boardX+L.boardW-74;gy=L.boardY+40;
}
}
var key=step+mode+Math.round(gx)+","+Math.round(gy);
if(key===guideUIKey)return;guideUIKey=key;
el.className=step?("show "+mode):"";
if(step){el.style.left=gx+"px";el.style.top=gy+"px"}
}
function drawHeartSlots(ctx,t){
if(!heroTakeover)document.querySelectorAll(".heroHeartSlot").forEach(function(el,i){
var want=!placedSlots[i]?"block":"none";
if(el.style.display!==want)el.style.display=want;
});
L.heartSlots.forEach(function(s,i){
if(placedSlots[i])return;
var isNext=!placeAnim;
var pulse=(Math.sin(t*.005+i*.9)+1)/2;
var boost=(isNext&&t<guideUntil)?.5:0;
var size=L.heartSize*(1+pulse*.07+boost*.12);
ctx.save();
if(isNext){
for(var ring=0;ring<2;ring++){
var rp=((t*.00045+ring*.5)%1);
ctx.save();ctx.globalAlpha=(1-rp)*.4;
heartPath(ctx,s.x,s.y,size*(1.12+rp*.55));
ctx.strokeStyle="rgba(214,58,78,.8)";ctx.lineWidth=2.4;ctx.stroke();
ctx.restore();
}
if(!drawHeartSlots.halo){
var hc=document.createElement("canvas");hc.width=hc.height=96;
var hx=hc.getContext("2d");
var hg=hx.createRadialGradient(48,48,2,48,48,47);
hg.addColorStop(0,"rgba(255,214,170,.62)");hg.addColorStop(1,"rgba(255,214,170,0)");
hx.fillStyle=hg;hx.fillRect(0,0,96,96);
drawHeartSlots.halo=hc;
}
ctx.save();ctx.globalAlpha=.55+pulse*.45;
ctx.drawImage(drawHeartSlots.halo,s.x-size*1.15,s.y-size*1.15,size*2.3,size*2.3);
ctx.restore();
}
heartPath(ctx,s.x,s.y,size);
ctx.fillStyle="rgba(255,240,243,"+(.62+pulse*.16)+")";ctx.fill();
ctx.strokeStyle="rgba(255,252,244,.95)";ctx.lineWidth=3.4;ctx.stroke();
ctx.setLineDash([5,4]);ctx.lineDashOffset=-t*.018;
ctx.strokeStyle="rgba(190,36,60,"+(.62+pulse*.32)+")";
ctx.lineWidth=2.3;ctx.stroke();
ctx.setLineDash([]);
drawBead(ctx,s.x,s.y-L.cell*.10,7.5,"#f2b7c6",0);
ctx.restore();
});
}
function drawPlacedHearts(ctx){
L.heartSlots.forEach(function(s,i){
if(!placedSlots[i])return;
if(placeAnim&&placeAnim.index===i&&placeAnim.flying)return;
var squash=0;
if(placeAnim&&placeAnim.landed===i)squash=placeAnim.squash||0;
ctx.save();ctx.translate(s.x,s.y);ctx.scale(1+squash*.5,1-squash);ctx.translate(-s.x,-s.y);
drawHeartBead(ctx,s.x,s.y,L.heartSize,charHeat.heart[i]||0);
ctx.restore();
});
if(placeAnim&&placeAnim.flying){
var p=placeAnim;
drawHeartBead(ctx,p.x,p.y,L.heartSize*1.08,0);
}
}
var paperLayer=document.createElement("canvas"),paperCacheKey="";
function sizeCanvas(cv,w,h){
var pw=Math.round(w*DPR),ph=Math.round(h*DPR);
if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
var cx=cv.getContext("2d");cx.setTransform(DPR,0,0,DPR,0,0);return cx;
}
function drawPaper(ctx,t){
if(paperT<=0)return;
var x=L.boardX-7,y=L.boardY-7,w=L.boardW+14,h=L.boardH+14;
var drop=easeOut(clamp(paperT,0,1));
var tearAmt=state==="tearing"?easeOut(clamp(tearT,0,1)):easeOut(clamp(tearProgress,0,1));
var heatSum=0;
["girl","boy"].forEach(function(who){
for(var r0=0;r0<16;r0++)for(var c0=0;c0<14;c0++)heatSum+=heatOf(who,c0,r0)});
L.heartSlots.forEach(function(s0,i0){heatSum+=charHeat.heart[i0]||0});
var pKey=W+"_"+Math.round(heatSum*36)+"_"+
(state==="iron"&&ironShown?Math.round(ironPos.x/16)+","+Math.round(ironPos.y/16):"x");
if(pKey===paperCacheKey){
drawPaperSheet(ctx,t,x,y,w,h,drop,tearAmt);return;
}
paperCacheKey=pKey;
var pc=sizeCanvas(paperLayer,w,h);pc.clearRect(0,0,w,h);
var paperBase=getLayer("paper"+Math.round(w)+"x"+Math.round(h),w,h,function(bc){
rr(bc,0,0,w,h,24);
var pg=bc.createLinearGradient(0,0,w,h);
pg.addColorStop(0,"rgba(255,253,246,.44)");pg.addColorStop(.5,"rgba(255,250,238,.35)");pg.addColorStop(1,"rgba(250,240,220,.42)");
bc.fillStyle=pg;bc.fill();
bc.save();rr(bc,0,0,w,h,24);bc.clip();
bc.strokeStyle="rgba(200,170,120,.20)";bc.lineWidth=1;
for(var i=0;i<30;i++){var fy=(i*47)%h;
bc.beginPath();bc.moveTo(0,fy);bc.lineTo(w,fy+((i*13)%9)-4);bc.stroke()}
var sheen=bc.createLinearGradient(0,0,w*.7,h);
sheen.addColorStop(0,"rgba(255,255,255,.26)");sheen.addColorStop(.42,"rgba(255,255,255,0)");
bc.fillStyle=sheen;bc.fillRect(0,0,w,h);
bc.restore();
rr(bc,0,0,w,h,24);bc.strokeStyle="rgba(190,155,100,.5)";bc.lineWidth=1.4;bc.stroke();
});
pc.drawImage(paperBase,0,0,w,h);
pc.save();rr(pc,0,0,w,h,24);pc.clip();
pc.globalCompositeOperation="destination-out";
function clearSpot(px,py,radius,alpha){
var g=pc.createRadialGradient(px,py,1,px,py,radius);
g.addColorStop(0,"rgba(0,0,0,"+alpha+")");g.addColorStop(.65,"rgba(0,0,0,"+(alpha*.55)+")");g.addColorStop(1,"rgba(0,0,0,0)");
pc.fillStyle=g;pc.beginPath();pc.arc(px,py,radius,0,7);pc.fill();
}
["girl","boy"].forEach(function(who){
for(var r=0;r<16;r++)for(var c=0;c<14;c++){if(!charCellFilled(who,c,r))continue;
var heat=heatOf(who,c,r);if(heat<.18)continue;
var pos=charBeadPos(who,c,r);
clearSpot(pos.x-x,pos.y-y,L.cell*2.3,clamp(heat*1.05,0,.96));
}});
L.heartSlots.forEach(function(slot,i){var heat=charHeat.heart[i]||0;
if(heat>=.18)clearSpot(slot.x-x,slot.y-y,L.cell*2.3,clamp(heat*1.05,0,.96))});
if(state==="iron"&&ironShown)clearSpot(ironPos.x-x,ironPos.y-16-y,L.cell*6.4,.55);
pc.globalCompositeOperation="source-over";
pc.restore();
drawPaperSheet(ctx,t,x,y,w,h,drop,tearAmt);
}
function drawPaperSheet(ctx,t,x,y,w,h,drop,tearAmt){
ctx.save();
ctx.globalAlpha=drop;
ctx.translate(0,(1-drop)*-26);
var cutX=lerp(x+w+16,x-24,tearAmt);
ctx.save();
if(tearAmt>0){
ctx.beginPath();ctx.moveTo(x-8,y-8);
for(var yy=y-8;yy<=y+h+8;yy+=15)ctx.lineTo(cutX+Math.sin(yy*.32)*7-(yy-y)*.10*tearAmt,yy);
ctx.lineTo(x-8,y+h+8);ctx.closePath();ctx.clip();
}
ctx.shadowColor="rgba(110,72,30,.25)";ctx.shadowBlur=16;ctx.shadowOffsetY=6;
rr(ctx,x,y,w,h,24);ctx.fillStyle="rgba(255,253,246,.10)";ctx.fill();
ctx.shadowColor="transparent";
ctx.drawImage(paperLayer,x,y,w,h);
ctx.restore();
if(tearAmt>0.01&&tearAmt<0.99){
var curl=ctx.createLinearGradient(cutX-6,0,cutX+34,0);
curl.addColorStop(0,"rgba(225,205,170,.0)");curl.addColorStop(.45,"rgba(255,253,246,.95)");curl.addColorStop(1,"rgba(214,190,150,.95)");
ctx.fillStyle=curl;
ctx.beginPath();
for(var y2=y;y2<=y+h;y2+=15){var cxp=cutX+Math.sin(y2*.32)*7-(y2-y)*.10*tearAmt;
if(y2===y)ctx.moveTo(cxp,y2);else ctx.lineTo(cxp,y2)}
for(var y3=y+h;y3>=y;y3-=15)ctx.lineTo(cutX+Math.sin(y3*.32)*7-(y3-y)*.10*tearAmt+26+tearAmt*52,y3);
ctx.closePath();
ctx.save();ctx.shadowColor="rgba(110,72,30,.35)";ctx.shadowBlur=12;ctx.shadowOffsetX=-6;ctx.fill();ctx.restore();
}
if(state==="tear"&&tearProgress<.05){
var lift=12+Math.sin(t*.006)*5;
ctx.fillStyle="rgba(255,253,246,.95)";
ctx.beginPath();ctx.moveTo(x+w-58,y+2);ctx.lineTo(x+w-2,y+2);ctx.lineTo(x+w-2,y+56);
ctx.quadraticCurveTo(x+w-34,y+24-lift,x+w-58,y+2);ctx.closePath();
ctx.save();ctx.shadowColor="rgba(110,72,30,.3)";ctx.shadowBlur=8;ctx.shadowOffsetY=3;ctx.fill();ctx.restore();
ctx.strokeStyle="rgba(190,155,100,.55)";ctx.stroke();
}
ctx.restore();
}
function drawTitleCard(ctx,t){
var gy=L.garlandY;
if(gy+76>L.hintTop+34)return;
var cv=getLayer("title"+W+"x"+(L.deskCompact?1:0),W,150,renderTitleCard);
ctx.drawImage(cv,0,gy-38,W,150);
}
function renderTitleCard(ctx){
var gy=38;
ctx.save();ctx.strokeStyle="rgba(150,110,64,.42)";ctx.lineWidth=1.2;
ctx.beginPath();ctx.moveTo(30,gy-14);
ctx.quadraticCurveTo(W/2,gy+20,W-30,gy-14);ctx.stroke();
var gcols=["#f28ba8","#f2c14e","#6fb7c9","#6fae6a","#b9a7d9","#d63a4e"];
for(var gi=0;gi<=24;gi++){var gt=gi/24;
var gx2=lerp(lerp(30,W/2,gt),lerp(W/2,W-30,gt),gt);
var gy2=lerp(lerp(gy-14,gy+20,gt),lerp(gy+20,gy-14,gt),gt);
drawBead(ctx,gx2,gy2+5.5,7.4,gcols[gi%6],0)}
ctx.translate(W/2,gy+36);ctx.rotate(-.012);
var cw=Math.min(292,W-104),ch=L.deskCompact?60:70;
ctx.shadowColor="rgba(110,72,30,.22)";ctx.shadowBlur=15;ctx.shadowOffsetY=7;
rr(ctx,-cw/2,-ch/2,cw,ch,14);
var paper=ctx.createLinearGradient(0,-ch/2,0,ch/2);
paper.addColorStop(0,"#fffdf6");paper.addColorStop(1,"#fdf0da");
ctx.fillStyle=paper;ctx.fill();
ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
rr(ctx,-cw/2,-ch/2,cw,ch,14);
ctx.strokeStyle="rgba(185,138,78,.40)";ctx.lineWidth=1.2;ctx.stroke();
ctx.save();ctx.setLineDash([4.6,4]);ctx.strokeStyle="rgba(214,58,78,.24)";ctx.lineWidth=1.1;
rr(ctx,-cw/2+6,-ch/2+6,cw-12,ch-12,10);ctx.stroke();ctx.restore();
ctx.save();ctx.translate(0,-ch/2);ctx.rotate(-.04);
ctx.shadowColor="rgba(110,72,30,.18)";ctx.shadowBlur=4;ctx.shadowOffsetY=2;
ctx.fillStyle="rgba(240,168,188,.86)";
ctx.beginPath();ctx.moveTo(-23,-6.5);ctx.lineTo(23,-6.5);ctx.lineTo(20.5,-1.8);ctx.lineTo(23,2.2);
ctx.lineTo(20.8,6.5);ctx.lineTo(-20.8,6.5);ctx.lineTo(-23,2.2);ctx.lineTo(-20.5,-1.8);ctx.closePath();ctx.fill();
ctx.shadowColor="transparent";ctx.fillStyle="rgba(255,255,255,.55)";
[-13.5,-4.5,4.5,13.5].forEach(function(dx){ctx.beginPath();ctx.arc(dx,0,1.7,0,7);ctx.fill()});
ctx.restore();
ctx.textAlign="center";ctx.textBaseline="middle";
ctx.fillStyle="#7c5730";
ctx.font='700 24px "Songti SC","STSongti-SC","STSong","SimSun",serif';
ctx.fillText("2026",-cw/2+56,-10);
ctx.fillStyle="#a07a4a";
ctx.font='14.5px "Kaiti SC","STKaiti","KaiTi",serif';
ctx.fillText("的 我 们",-cw/2+56,14);
ctx.strokeStyle="rgba(185,138,78,.75)";ctx.lineWidth=1.6;ctx.lineCap="round";
ctx.beginPath();ctx.moveTo(-32,1);ctx.lineTo(24,1);ctx.stroke();
ctx.beginPath();ctx.moveTo(17,-4.6);ctx.lineTo(25,1);ctx.lineTo(17,6.6);ctx.stroke();
drawHeartBead(ctx,-4,-12,12.5,1);
var grad=ctx.createLinearGradient(cw/2-112,0,cw/2-16,0);
grad.addColorStop(0,"#c94f68");grad.addColorStop(.55,"#d63a4e");grad.addColorStop(1,"#c98a3f");
ctx.fillStyle=grad;
ctx.font='900 38px "Songti SC","STSongti-SC","STSong","SimSun",serif';
ctx.fillText("2027",cw/2-62,-8);
ctx.fillStyle="#b98a4e";
ctx.font='700 8px "PingFang SC","Microsoft YaHei",sans-serif';
ctx.fillText("H A P P Y   N E W   Y E A R",cw/2-62,ch/2-14);
ctx.restore();
}
function act1Base(){
var key="act1base"+W+"x"+H+"_"+Math.round(L.trayY)+"_"+Math.round(L.propsY)+
"_"+Math.round(L.garlandY)+"_"+(L.deskCompact?1:0);
return getLayer(key,W,H,function(c){
drawDesk(c,0);drawBoard(c,0);drawTrayStatic(c);
drawPropsStatic(c);drawTitleCard(c,0);
});
}
var lastT=0,lastRenderT=0,fxWasEmpty=true;
var perfPrevT=0,perfSamples=[],perfCooldownUntil=0;
function perfWatch(t,idle){
var gap=perfPrevT?t-perfPrevT:0;perfPrevT=t;
if(idle||t<2200||t<perfCooldownUntil||gap<=0||gap>120)return;
perfSamples.push(gap);
if(perfSamples.length<50)return;
var sum=0;perfSamples.forEach(function(g){sum+=g});
var avg=sum/perfSamples.length;perfSamples=[];
if(avg>20.5&&DPR>1.3){
DPR=Math.max(1.25,DPR*.82);
perfCooldownUntil=t+3500;
layerCache={};trayLayerKey="";beadLayerKey="";paperCacheKey="";
layout();
if(state==="module2")drawCardBeads();
}
}
function render(t){
requestAnimationFrame(render);
var idle=(state==="place"&&!placeAnim)||
(state==="module2"&&card.revealed)||
(state==="map"&&!walk&&!fxState&&!charmFly&&jarPhase==="corner"&&fullFade<1);
perfWatch(t,idle);
var idleGap=state==="map"?32:25;
if(idle&&!pointer.down&&!steam.length&&!sparkles.length&&t-lastRenderT<idleGap)return;
lastRenderT=t;
var dt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;
var ctx=sctx;
if(state==="module2"||state==="alive")drawDesk(ctx,t);
var blink=t<blinkUntil;
if(t>nextBlink){blinkUntil=t+150;nextBlink=t+2100+Math.random()*2200}
if(state!=="module2"&&state!=="map"&&state!=="finale"){
var boardScale=1,boardAlpha=1,boardDY=0;
if(state==="alive"&&transitionT>0){
var tt=easeOut(clamp(transitionT,0,1));
boardScale=1-tt*.16;boardAlpha=1-tt;boardDY=tt*36;
}
if(state!=="alive")ctx.drawImage(act1Base(),0,0,W,H);
ctx.save();ctx.globalAlpha=boardAlpha;
ctx.translate(W/2,L.boardY+L.boardH/2+boardDY);ctx.scale(boardScale,boardScale);
ctx.translate(-W/2,-(L.boardY+L.boardH/2));
if(state==="alive")drawBoard(ctx,t);
var alive=state==="alive";
var hopG=0,hopB=0,sqG=0,sqB=0,look=0,dxG=0,dxB=0,tiltG=null,tiltB=null,smile=false,waveOn=false;
if(alive){
var at=aliveT,amp=RM?.3:1;
if(at<.85){
var struggle=Math.sin(at*24)*.055*(1-at/.85)*amp;
tiltG=struggle;tiltB=-struggle;
sqG=Math.sin(at*30)*.09*amp;sqB=Math.cos(at*30)*.09*amp;
hopG=-Math.abs(Math.sin(at*16))*L.cell*.35*amp;
hopB=-Math.abs(Math.cos(at*16))*L.cell*.35*amp;
}else{
var k=easeOut(clamp((at-.85)/.95,0,1));
dxG=k*L.charCell*1.7;dxB=-k*L.charCell*1.7;
var baseDY=k*15;
hopG=baseDY-Math.abs(Math.sin(at*7.2))*L.cell*1.35*clamp(1.5-at*.22,.4,1)*amp;
hopB=baseDY-Math.abs(Math.sin(at*7.2+1.4))*L.cell*1.35*clamp(1.5-at*.22,.4,1)*amp;
sqG=Math.sin(at*14.4)*.07*amp;sqB=Math.sin(at*14.4+2.8)*.07*amp;
var lean=clamp((at-1.8)/.6,0,1);
tiltG=Math.sin(at*7.2)*.04+lean*.11;
tiltB=Math.sin(at*7.2+1.4)*.04-lean*.11;
smile=at>1.5;waveOn=at>2.5;
}
}else if(state==="place"){
look=placed<3?.85:0;
if(heroTakeover){
girlTilt=lerp(girlTilt,placed<3?.055:0,.06);
boyTilt=lerp(boyTilt,placed<3?-.055:0,.06);
}
}
drawCharacter(ctx,"girl",L.girlX+dxG,L.charY+hopG,L.charCell,{
blink:blink,look:alive?0:look,tilt:alive?tiltG:girlTilt,smile:smile,
squash:sqG,wave:waveOn?"right":null,time:t,heroSlot:!alive,domFallback:alive,
heatFn:function(c,r){return heatOf("girl",c,r)}});
drawCharacter(ctx,"boy",L.boyX+dxB,L.charY+hopB,L.charCell,{
blink:blink,look:alive?0:-look,tilt:alive?tiltB:boyTilt,smile:smile,
squash:sqB,wave:waveOn?"left":null,time:t,heroSlot:!alive,domFallback:alive,
heatFn:function(c,r){return heatOf("boy",c,r)}});
if(alive&&!heroTakeover&&charBaked.girl&&charBaked.boy)hideHeroChars();
drawHeartSlots(ctx,t);
drawPlacedHearts(ctx);
drawPaper(ctx,t);
if(state==="alive"||state==="iron"||state==="tear"||state==="tearing")
drawFinishOverlay(ctx,L.boardX,L.boardY,L.boardW,L.boardH,
state==="alive"?1:clamp(ironCoverage().avg*1.25,0,1),t);
ctx.restore();
if(state==="alive"){
ctx.save();ctx.globalAlpha=boardAlpha;
drawTray(ctx);
drawProps(ctx,t);
drawTitleCard(ctx,t);
ctx.restore();
}else{
drawTrayDynamic(ctx);
drawPropsDynamic(ctx,t);
}
}else if(state==="map"){
drawMap(ctx,t);
}else if(state==="finale"){
drawFinale(ctx,t,dt);
}else{
drawWashi(ctx,34,86);
var gy2=card.y+card.h+64;
var garlandCv=getLayer("m2garland"+W,W,96,function(c){
c.save();c.strokeStyle="rgba(150,110,64,.42)";c.lineWidth=1.2;
c.beginPath();c.moveTo(18,26);
c.quadraticCurveTo(W/2,78,W-18,26);c.stroke();
var gcols2=["#f28ba8","#f2c14e","#6fb7c9","#6fae6a","#b9a7d9","#d63a4e"];
for(var gi2=0;gi2<=24;gi2++){var gt2=gi2/24;
var gx3=lerp(lerp(18,W/2,gt2),lerp(W/2,W-18,gt2),gt2);
var gy3=lerp(lerp(26,78,gt2),lerp(78,26,gt2),gt2);
drawBead(c,gx3,gy3+5.5,7.6,gcols2[gi2%6],0)}
c.restore();
});
ctx.drawImage(garlandCv,0,gy2-48,W,96);
}
var ctx2=fctx;
if(steam.length||sparkles.length||glitterRain.length||towelCover||!fxWasEmpty)ctx2.clearRect(0,0,W,H);
fxWasEmpty=!steam.length&&!sparkles.length&&!glitterRain.length&&!towelCover;
if(towelCover){
var tc=towelCover;tc.t+=dt;
var inK2=easeOut(clamp(tc.t/.32,0,1)),outK=tc.t>tc.dur-.3?clamp((tc.dur-tc.t)/.3,0,1):1;
ctx2.save();ctx2.globalAlpha=.96*Math.min(inK2,outK);
ctx2.translate(tc.x+tc.w/2,tc.y+tc.h/2);ctx2.scale(.94+.06*inK2,.94+.06*inK2);ctx2.translate(-(tc.x+tc.w/2),-(tc.y+tc.h/2));
ctx2.shadowColor="rgba(110,72,30,.35)";ctx2.shadowBlur=18;ctx2.shadowOffsetY=8;
rr(ctx2,tc.x,tc.y,tc.w,tc.h,22);
var tg=ctx2.createLinearGradient(tc.x,tc.y,tc.x,tc.y+tc.h);
tg.addColorStop(0,"#f6cdd6");tg.addColorStop(.5,"#efb3c1");tg.addColorStop(1,"#e29cae");
ctx2.fillStyle=tg;ctx2.fill();ctx2.shadowColor="transparent";ctx2.shadowBlur=0;ctx2.shadowOffsetY=0;
ctx2.save();rr(ctx2,tc.x,tc.y,tc.w,tc.h,22);ctx2.clip();
ctx2.strokeStyle="rgba(255,255,255,.5)";ctx2.lineWidth=2;
for(var wy=tc.y+8;wy<tc.y+tc.h;wy+=9){ctx2.beginPath();ctx2.moveTo(tc.x,wy);ctx2.lineTo(tc.x+tc.w,wy);ctx2.stroke()}
ctx2.strokeStyle="rgba(160,80,100,.28)";
for(var wx=tc.x+8;wx<tc.x+tc.w;wx+=9){ctx2.beginPath();ctx2.moveTo(wx,tc.y);ctx2.lineTo(wx,tc.y+tc.h);ctx2.stroke()}
ctx2.fillStyle="rgba(255,250,240,.92)";
rr(ctx2,tc.x+12,tc.y+tc.h-74,tc.w-24,30,15);ctx2.fill();
ctx2.fillStyle="#a03a4e";ctx2.font='16px "KaiTi","STKaiti",serif';ctx2.textAlign="center";ctx2.textBaseline="middle";
ctx2.fillText("毛巾焖烫中 · 别偷看",tc.x+tc.w/2,tc.y+tc.h-58);
var pw2=(tc.w-48)*clamp(tc.t/tc.dur,0,1);
ctx2.fillStyle="rgba(255,252,244,.85)";rr(ctx2,tc.x+24,tc.y+tc.h-30,tc.w-48,9,5);ctx2.fill();
ctx2.fillStyle="#d63a4e";if(pw2>8){rr(ctx2,tc.x+24,tc.y+tc.h-30,pw2,9,5);ctx2.fill()}
ctx2.restore();
rr(ctx2,tc.x,tc.y,tc.w,tc.h,22);ctx2.strokeStyle="rgba(160,80,100,.55)";ctx2.lineWidth=2;ctx2.stroke();
ctx2.restore();
if(Math.random()<.55)spawnSteam(tc.x+Math.random()*tc.w,tc.y+16,1,40);
if(tc.t>=tc.dur)finishTowelAuto();
}
for(var gi=glitterRain.length-1;gi>=0;gi--){var gp=glitterRain[gi];gp.life+=dt;
if(gp.life>=gp.max){glitterRain.splice(gi,1);continue}
gp.x+=gp.vx*dt+Math.sin(gp.life*7+gp.seed)*.7;gp.y+=gp.vy*dt;
var ga=clamp(1-gp.life/gp.max,0,1)*(.45+.55*Math.abs(Math.sin(gp.life*9+gp.seed)));
ctx2.save();ctx2.globalAlpha=ga;ctx2.fillStyle=gi%3?"#ffe98a":"#fff3c4";
ctx2.shadowColor="#f2c14e";ctx2.shadowBlur=7;
ctx2.beginPath();ctx2.arc(gp.x,gp.y,gp.r,0,7);ctx2.fill();ctx2.restore();
}
for(var i=steam.length-1;i>=0;i--){var p=steam[i];p.life+=dt;
if(p.life>=p.max){steam.splice(i,1);continue}
p.x+=p.vx*dt+Math.sin((t+p.y)*.01)*.4;p.y+=p.vy*dt;p.r+=26*dt;
var a=Math.sin(Math.PI*p.life/p.max)*.17;
ctx2.save();ctx2.globalAlpha=a;
ctx2.drawImage(steamSprite,p.x-p.r,p.y-p.r,p.r*2,p.r*2);ctx2.restore();
}
for(var j=sparkles.length-1;j>=0;j--){var s2=sparkles[j];s2.life+=dt;
if(s2.life>=s2.max){sparkles.splice(j,1);continue}
s2.vy+=240*dt;s2.x+=s2.vx*dt;s2.y+=s2.vy*dt;
var a2=1-s2.life/s2.max;
ctx2.save();ctx2.globalAlpha=a2;ctx2.fillStyle=s2.color;
if(s2.heart){ctx2.translate(s2.x,s2.y);ctx2.scale(s2.r/7,s2.r/7);
ctx2.beginPath();ctx2.moveTo(0,4);ctx2.bezierCurveTo(-7,-2,-3.5,-7,0,-3.4);
ctx2.bezierCurveTo(3.5,-7,7,-2,0,4);ctx2.fill()}
else{ctx2.beginPath();ctx2.arc(s2.x,s2.y,s2.r,0,7);ctx2.fill()}
ctx2.restore();
}
update(dt,t);
}
function placeNextBead(slotIdx){
if(state!=="place"||placeAnim||placed>=3)return;
AudioFX.unlock();
var idx=(typeof slotIdx==="number"&&!placedSlots[slotIdx])?slotIdx:-1;
if(idx<0)for(var q=0;q<3;q++)if(!placedSlots[q]){idx=q;break}
if(idx<0)return;
var slot=L.heartSlots[idx];
placedSlots[idx]=true;
var trayCx=L.trayX+L.trayW/2+(idx-1)*17,trayCy=L.trayY+L.trayH/2;
placeAnim={index:idx,flying:true,x:trayCx,y:trayCy,t:0,
sx:trayCx,sy:trayCy,tx:slot.x,ty:slot.y,landed:-1,squash:0};
placed++;
}
function finishPlace(idx){
AudioFX.click();stageBounce();
if(navigator.vibrate)navigator.vibrate(12);
var slot=L.heartSlots[typeof idx==="number"?idx:0];
spawnSparkles(slot.x,slot.y,10);
lastPlaceT=performance.now();guideUntil=performance.now()+2400;
if(placed<3)setHint(guidePrefix(1)+(placed===1?"还差两颗，点红心可拿回":"还差一颗，点红心可拿回"));
if(placed===3){
hideBubbles();
setTimeout(function(){
if(state!=="place"||placed!==3)return;
state="paper";setHint(guidePrefix(2)+"正在盖纸…");
AudioFX.noise(.35,2600,.06,"bandpass",1200);
},650);
}
}
function returnIron(x,y){
cancelIronPath();
var el=$("iron");el.classList.add("returning");el.classList.remove("wiggle");el.classList.remove("breathe");
setIron(x,y,-6);
setTimeout(function(){showIron(false);el.classList.remove("returning")},820);
}
function startIron(){
state="iron";ironDragged=false;ironManualDist=0;setHint(ironHintText());
setIron(W-74,L.trayY+34,-8);showIron(true);
lastIronMove=performance.now();
ironUIKey="";updateIronUI();
}
function startTear(){
if(!openingFinish)recordFinish(-1);
state="tear";tearProgress=0;ironAutoRunning=false;returnIron(W-64,L.trayY+30);AudioFX.steam(false);
showIronToast("熨好啦",1500);
setHint(guidePrefix(4)+"点两下揭开纸",true);
AudioFX.arpeggio();
}
function doTear(){
if(state!=="tear")return;
state="tearing";tearT=Math.max(tearProgress,.35);setHint("");$("hint").style.opacity=0;
AudioFX.tear();if(navigator.vibrate)navigator.vibrate([10,30,18]);
}
function goAlive(){
guideDone=true;try{window.localStorage.setItem("guideDone","1")}catch(e){}
state="alive";aliveT=0;paperT=0;$("skipBtn").classList.remove("show");
showBubble("girl","挣脱啦！刘海没卷吧",2400);
setTimeout(function(){if(state==="alive")showBubble("boy","贴贴，再抱一分钟",2200)},1850);
setTimeout(function(){if(state==="alive")showBubble("girl","下次熨斗离我刘海远点",2400)},3000);
AudioFX.pop();AudioFX.arpeggio();
if(navigator.vibrate)navigator.vibrate([14,40,14]);
spawnSparkles(L.girlX+L.charCell*7,L.charY+L.charCell*4,16);
spawnSparkles(L.boyX+L.charCell*7,L.charY+L.charCell*4,16);
setTimeout(function(){if(state==="alive")transitionT=.0001},4300);
}
var backFontLoaded=false;
function loadBackFont(){
if(backFontLoaded)return;backFontLoaded=true;
["assets/back-font-v1229z.css","https://cdn.jsdelivr.net/fontsource/css/zhi-mang-xing@5.3.1/index.css"].forEach(function(href){
var l=document.createElement("link");l.rel="stylesheet";l.href=href;document.head.appendChild(l);
});
}
function enterModule2(idx){
loadBackFont();
if(typeof idx==="number")currentPhoto=idx;
state="module2";transitionT=0;
hideBubbles();showIron(false);
$("lightsBtn").classList.remove("show");
$("finaleUI").classList.remove("show");
var m2=$("module2");m2.style.display="block";void m2.offsetWidth;m2.classList.add("on");
$("skipBtn").style.display="none";
$("replayBtn").style.display=devMode?"block":"none";
$("mapBar").classList.remove("show");$("finishDex").classList.remove("show");
$("hint").style.opacity=1;
layoutCard();drawCompanions();positionBubbles();
var first=!module2Visited;module2Visited=true;
resetCard(currentPhoto,first);
if(revealedSet[currentPhoto])finishReveal();
}
function revealedCount(){var n=0;CONFIG.photos.forEach(function(_,i){if(revealedSet[i])n++});return n}
function enterChain(){enterMap()}
function enterFinale(){
finaleVisited=true;
if(fxState&&!revealedSet[fxState.idx])previewLit=-1;
walk=null;fxState=null;pointer.jarHold=false;jarPress=0;eruptFx=[];
jarPhase=charmedCount()>=stationCount()?"ready":"corner";jarPhaseT=0;
state="finale";finaleT=0;finaleTapped=false;fireworks=[];fwTimer=0;
hideBubbles();showIron(false);AudioFX.steam(false);
$("saveCard").classList.remove("show");
var m2=$("module2");m2.classList.remove("on");m2.style.display="none";
$("lightsBtn").classList.remove("show");
$("mapBar").classList.remove("show");$("finishDex").classList.remove("show");
$("replayBtn").style.display="none";
$("plaque").textContent=CONFIG.names+" · 2027";
$("hint").style.opacity=0;
$("finaleUI").classList.remove("show");
setTimeout(function(){if(state==="finale")$("finaleUI").classList.add("show")},5900);
makeBlankCard(null);
var fl=$("flash");fl.style.transition="none";fl.style.opacity=.5;
requestAnimationFrame(function(){fl.style.transition="opacity 1.1s";fl.style.opacity=0});
AudioFX.arpeggio();
setTimeout(function(){AudioFX.arpeggio()},420);
if(navigator.vibrate)navigator.vibrate([16,50,16]);
burstFirework(W*.28,H*.18);burstFirework(W*.74,H*.14);setTimeout(function(){if(state==="finale")burstFirework(W*.52,H*.24)},480);
if(dexCount()>=3){[900,1500,2100].forEach(function(ms,k){setTimeout(function(){if(state==="finale")burstFirework(W*(.3+k*.2),H*.16,"heart")},ms)})}
}
var skipTimer=null;
function scheduleSkip(){
clearTimeout(skipTimer);$("skipBtn").classList.remove("show");
if(autoMode)return;
skipTimer=setTimeout(function(){
if(state==="place"||state==="paper"||state==="iron"||state==="tear")
$("skipBtn").classList.add("show");
},7000);
}
function resetAll(){
state="place";placed=0;placedSlots={};placeAnim=null;paperT=0;tearT=0;tearProgress=0;aliveT=0;transitionT=0;
charHeat={girl:{},boy:{},heart:{}};steam=[];sparkles=[];
revealedSet={};miniCache={};module2Visited=false;fireworks=[];
charmed={};pendingCharm=-1;previewLit=-1;walk=null;fxState=null;mapFx=[];mapIntroShown=false;
stationFinish={};openingFinish=null;dexCelebrated=false;dexHintShown=false;cardFinish=null;queuedStation=-1;flowerCapShown=false;towelCover=null;glitterRain=[];plantedFlowers=[];tieTieCount=0;finaleShapeIdx=0;updateDexUI();
footprints=[];walkedTrail=[];charmFly=null;jarPress=0;jarGlow=0;
jarPhase="corner";jarPhaseT=0;fullFade=0;absorbed={};absorbFx=[];eruptFx=[];corkT=0;finaleVisited=false;
goldSweep=-1;flowersT=-1;bridgeT=-1;scarfT=-1;autoWalk=false;previewIdx=-1;ropePress=null;
charmSwing=[];ropeDip=0;ropeDipV=0;mapZoom=1;flashStation=-1;flashT=1;autoDelay=0;faceDir=1;
scarfLag={girl:{x:0,y:0,vx:0,vy:0},boy:{x:0,y:0,vx:0,vy:0}};
charPos=null;layoutMap();charPos=mapPt(PLAZA);
$("mapBar").classList.remove("show");$("finishDex").classList.remove("show");$("autoBtn").classList.remove("on");
$("lightsBtn").classList.remove("show");
$("finaleUI").classList.remove("show");
$("letterCard").classList.remove("show");
$("plaque").textContent=CONFIG.names+" · 2026";
cancelIronPath();ironAutoRunning=false;ironDragged=false;ironManualDist=0;
hideBubbles();showIron(false);
var m2b=$("module2");m2b.classList.remove("on");m2b.style.display="none";
$("skipBtn").style.display="";
$("replayBtn").style.display="none";
$("hint").style.opacity=1;
setHint(guidePrefix(1)+recipientName()+"，点亮我们中间的三颗心");
guideUntil=performance.now()+6000;lastPlaceT=performance.now();
scheduleSkip();
positionBubbles();
}
function update(dt,t){
if(placeAnim){
var p=placeAnim;p.t+=dt*2.6;
if(p.flying){
var k=clamp(p.t,0,1),e=easeOut(k);
p.x=lerp(p.sx,p.tx,e);
p.y=lerp(p.sy,p.ty,e)-Math.sin(k*Math.PI)*86;
if(k>=1){p.flying=false;p.landed=p.index;p.squash=.34;finishPlace(p.index)}
}else{
p.squash=lerp(p.squash,0,.22);
if(Math.abs(p.squash)<.02)placeAnim=null;
}
}
if(state==="place"&&placed<3&&t-lastPlaceT>6500){
guideUntil=t+900;$("hint").classList.add("pulse");
}
if(state==="paper"){
paperT+=dt*1.5;
if(paperT>=1){paperT=1;startIron()}
}
if(state==="iron"&&ironMode==="manual"&&!pointer.down&&t-lastIronMove>4200){
$("iron").classList.add("wiggle");$("hint").classList.add("pulse");
}
if(tearSpring&&state==="tear"){
tearProgress=lerp(tearProgress,0,.16);
if(tearProgress<.01){tearProgress=0;tearSpring=false}
}
if(state==="tearing"){
tearT+=dt*1.35;
if(tearT>=1){tearT=1;goAlive()}
}
if(state==="alive"){
aliveT+=dt;
if(aliveT>1.8&&aliveT<3.6&&Math.random()<(RM?.05:.22))
spawnSparkles(W/2+(Math.random()-.5)*70,L.charY+L.cell*2.2,2);
if(transitionT>0){
transitionT+=dt*2.3;
if(transitionT>=1)enterMap();
}
}
if(state==="map")updateMap(dt,t);
if(state==="module2")updateCard(dt,t);
else if($("saveCard").classList.contains("show"))$("saveCard").classList.remove("show");
if(finishMode==="glitter"&&ironAutoRunning&&Math.random()<.8)spawnGlitterRain(ironPos.x,ironPos.y-30,90,2);
updateIronUI();updateGuideUI(t);
}
