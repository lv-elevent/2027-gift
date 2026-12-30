var FW_CAP=420;
function burstFirework(x,y,shape){
if(fireworks.length>FW_CAP)fireworks.splice(0,fireworks.length-FW_CAP);
var cols=["#ffd166","#f28ba8","#8fd0c2","#a9c6e8","#f6a35c","#ff8fa3"];
if(shape==="heart"||shape==="star"){
var n2=54;
for(var hi=0;hi<n2;hi++){var ha=hi/n2*Math.PI*2,hx,hy;
if(shape==="heart"){hx=16*Math.pow(Math.sin(ha),3);hy=-(13*Math.cos(ha)-5*Math.cos(2*ha)-2*Math.cos(3*ha)-Math.cos(4*ha))}
else{var verts=[];for(var vi=0;vi<10;vi++){var va=-Math.PI/2+vi*Math.PI/5,vr=vi%2?7.2:16;verts.push([Math.cos(va)*vr,Math.sin(va)*vr])}
var per=0,segs=[];for(var vj=0;vj<10;vj++){var va2=verts[vj],vb2=verts[(vj+1)%10];var vl=Math.hypot(vb2[0]-va2[0],vb2[1]-va2[1]);segs.push(vl);per+=vl}
var dist=hi/n2*per,acc2=0;hx=verts[0][0];hy=verts[0][1];
for(var vk=0;vk<10;vk++){if(dist<=acc2+segs[vk]){var vf=segs[vk]?(dist-acc2)/segs[vk]:0;hx=lerp(verts[vk][0],verts[(vk+1)%10][0],vf);hy=lerp(verts[vk][1],verts[(vk+1)%10][1],vf);break}acc2+=segs[vk]}}
fireworks.push({x:x,y:y,vx:hx*7.6,vy:hy*7.6-24,life:0,
max:1.5+Math.random()*.7,color:shape==="heart"?"#ff8fa3":"#ffd166",r:2.1+Math.random()*2.2})}
AudioFX.noise(.35,900,.05,"bandpass",240);return;
}
for(var i=0;i<46;i++){var a=(i/46)*Math.PI*2;
var sp=118+Math.random()*18;
fireworks.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-24,life:0,
max:1.35+Math.random()*1.1,color:cols[i%cols.length],r:1.9+Math.random()*2.8})}
AudioFX.noise(.35,900,.05,"bandpass",240);
}
function buildGlowCanvas(){
var cv=document.createElement("canvas");cv.width=430;cv.height=150;
var x=cv.getContext("2d");
var tc=document.createElement("canvas");tc.width=430;tc.height=150;
var tx=tc.getContext("2d");
tx.font='900 122px "Songti SC","STSong","SimSun",serif';
tx.textAlign="center";tx.textBaseline="middle";
tx.fillStyle="#fff";tx.fillText("2027",215,80);
var data=tx.getImageData(0,0,430,150).data;
var cols=["#f28ba8","#ffd166","#8fd0c2","#a9c6e8"],pitch=6.1;
for(var gy=pitch/2;gy<150;gy+=pitch)for(var gx=pitch/2;gx<430;gx+=pitch){
var a=data[(((gy|0)*430)+(gx|0))*4+3];
if(a<110)continue;
var ci=clamp(Math.floor((gx-58)/82),0,3);
x.save();x.shadowColor=cols[ci];x.shadowBlur=7;
drawBead(x,gx,gy,pitch*1.04,cols[ci],1);x.restore();
}
glowCanvas=cv;
}
function drawFireworks(ctx,dt){
for(var j=fireworks.length-1;j>=0;j--){var p=fireworks[j];p.life+=dt;
if(p.life>=p.max){fireworks.splice(j,1);continue}
p.vy+=58*dt;p.vx*=.986;
var px0=p.x,py0=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
var a=1-p.life/p.max;
ctx.save();ctx.globalAlpha=a;ctx.shadowColor=p.color;ctx.shadowBlur=10;
ctx.strokeStyle=p.color;ctx.lineWidth=p.r*1.15;ctx.lineCap="round";
ctx.beginPath();ctx.moveTo(px0-p.vx*.028,py0-p.vy*.028);ctx.lineTo(p.x,p.y);ctx.stroke();
ctx.fillStyle="#fff6e0";ctx.beginPath();ctx.arc(p.x,p.y,p.r*.55,0,7);ctx.fill();ctx.restore();
}
}
function drawFinale(ctx,t,dt){
if(!qaFreeze)finaleT+=dt;
var bg=ctx.createLinearGradient(0,0,0,H);
bg.addColorStop(0,"#141126");bg.addColorStop(.55,"#1d1836");bg.addColorStop(1,"#2a1f33");
ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
var seed=41;
for(var i=0;i<90;i++){seed=(seed*37+13)%9973;
var sx=(seed%1000)/1000*W,sy=((seed*7)%1000)/1000*H*.72;
var tw=.35+.65*Math.abs(Math.sin(t*.001+i*1.7));
ctx.fillStyle="rgba(255,244,214,"+(.55*tw)+")";
ctx.beginPath();ctx.arc(sx,sy,i%9===0?1.9:1.1,0,7);ctx.fill()}
ctx.save();ctx.shadowColor="rgba(255,236,190,.8)";ctx.shadowBlur=34;
ctx.fillStyle="#f7ead0";ctx.beginPath();ctx.arc(W-42,98,18,0,7);ctx.fill();ctx.restore();
ctx.fillStyle="#1a1530";ctx.beginPath();ctx.arc(W-33,91,15,0,7);ctx.fill();
ctx.fillStyle="rgba(16,12,30,.85)";
ctx.beginPath();ctx.moveTo(0,H*.66);
ctx.quadraticCurveTo(W*.22,H*.58,W*.46,H*.65);
ctx.quadraticCurveTo(W*.72,H*.72,W,H*.62);
ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
var seed2=97;
for(var li=0;li<26;li++){seed2=(seed2*41+17)%9973;
var lx=(seed2%1000)/1000*W,ly=H*.68+((seed2*3)%1000)/1000*H*.10;
ctx.fillStyle="rgba(255,214,150,"+(.35+.4*Math.abs(Math.sin(t*.0013+li)))+")";
ctx.beginPath();ctx.arc(lx,ly,1.7,0,7);ctx.fill()}
if(!glowCanvas)buildGlowCanvas();
var inK=easeOut(clamp(finaleT/1.05,0,1));
var pulse=(0.80+0.20*inK)*(1+Math.sin(t*.0022)*.012);
var gw=Math.min(W-36,392),gh=gw*150/430;
var gx=(W-gw)/2,gy=H<700?Math.max(150,H*.27):Math.max(190,H*.245);
ctx.save();ctx.globalAlpha=inK;
ctx.translate(W/2,gy+gh/2);ctx.scale(pulse,pulse);ctx.translate(-W/2,-(gy+gh/2));
ctx.drawImage(glowCanvas,gx,gy,gw,gh);ctx.restore();
if(finaleT<1.3&&Math.random()<.7)
spawnSparkles(gx+Math.random()*gw,gy+Math.random()*gh,2);
var figCell=W<340?6.7:7.7,sitY=gy-(W<340?92:106);
var climbK=easeOut(clamp((finaleT-1.3)/1.45,0,1));
var hopG2=Math.abs(Math.sin(climbK*14))*(1-climbK)*16;
var hopB2=Math.abs(Math.cos(climbK*14))*(1-climbK)*16;
var girlSitX=gx+gw*.10,boySitX=gx+gw*.58;
var girlX=lerp(-70,girlSitX,climbK),boyX=lerp(W-20,boySitX,climbK);
var girlY=lerp(H*.72,sitY,climbK)-hopG2,boyY=lerp(H*.72,sitY,climbK)-hopB2;
var seated=climbK>=1;
drawCharacter(ctx,"girl",girlX,girlY,figCell,{flat:true,smile:true,domFallback:true,
wave:seated?"right":null,time:t,blink:t<blinkUntil});
drawCharacter(ctx,"boy",boyX,boyY,figCell,{flat:true,smile:true,domFallback:true,
wave:seated?"left":null,time:t,blink:t<blinkUntil});
if(seated&&Math.random()<.28){
spawnSparkles(girlSitX+figCell*13.2,sitY+26,1);
spawnSparkles(boySitX+figCell*.8,sitY+26,1);
}
ctx.save();ctx.globalAlpha=clamp((finaleT-2.0)/.8,0,1);
ctx.fillStyle="#ffe9c4";ctx.font=(H<700?23:27)+'px "KaiTi","STKaiti",serif';
ctx.textAlign="center";ctx.textBaseline="middle";
ctx.shadowColor="rgba(255,205,110,.65)";ctx.shadowBlur=16;
ctx.fillText("下一年，还要一起",W/2,gy+gh+34);ctx.restore();
if(!finaleTapped&&finaleT>2.5){
ctx.save();ctx.globalAlpha=clamp((finaleT-2.5)/.7,0,1);
drawTapPrompt(ctx,t,dexCount()>=3?"点一点夜空放烟花 · 图鉴集齐，爱心连放已送到":"点一点夜空，放一朵烟花",gy+gh+86);
ctx.restore();
}
fwTimer-=dt;
if(fwTimer<=0){fwTimer=1.15+Math.random()*.9;
burstFirework(W*(.16+Math.random()*.68),H*(.09+Math.random()*.22))}
drawFireworks(ctx,dt);
}
function fitCardText(x,text,maxW,base,weight,family){
var size=base;
while(size>15){x.font=weight+" "+size+"px "+family;
if(x.measureText(text).width<=maxW)break;size-=1}
x.font=weight+" "+size+"px "+family;return size;
}
function keepsakeIndex(){
var first=-1;
CONFIG.photos.forEach(function(_,i){if(first<0&&revealedSet[i])first=i});
if(first>=0)return first;
var k=(typeof CONFIG.keepsakePhoto==="number")?CONFIG.keepsakePhoto:CONFIG.defaultPhoto;
return clamp(k|0,0,CONFIG.photos.length-1);
}
var blankSelfie=false;
function makeBlankCard(img){
var meta=null,selfie=!!(img&&img.naturalWidth);
if(selfie)blankSelfie=true;
if(!selfie){
var ki=keepsakeIndex(),kimg=photoImgs[ki];
if(kimg&&kimg.naturalWidth&&!photoFailed[ki]&&!kimg.dataset.fallback){img=kimg;meta=CONFIG.photos[ki]}
else if(!photoFailed[ki]){var limg=loadPhoto(ki);
if(limg&&!limg.naturalWidth)limg.addEventListener("load",function(){
if(state==="finale"&&!blankSelfie)makeBlankCard(null)},{once:true})}
}
var cv=document.createElement("canvas");cv.width=560;cv.height=660;
var x=cv.getContext("2d");
x.fillStyle="#fffdf4";x.fillRect(0,0,560,660);
x.fillStyle="#f6e7c9";x.fillRect(30,30,500,500);
if(img&&img.naturalWidth){
var csc=Math.max(500/img.naturalWidth,500/img.naturalHeight);
var csw=500/csc,csh=500/csc;
x.save();x.beginPath();x.rect(30,30,500,500);x.clip();
x.drawImage(img,(img.naturalWidth-csw)/2,Math.max(0,(img.naturalHeight-csh)*.22),csw,csh,30,30,500,500);
x.restore();
}else{
x.fillStyle="rgba(150,108,58,.30)";
for(var gy=44;gy<530;gy+=9)for(var gx=44;gx<530;gx+=9){
x.beginPath();x.arc(gx,gy,1.25,0,7);x.fill()}
x.save();x.setLineDash([12,9]);x.strokeStyle="rgba(190,36,60,.65)";x.lineWidth=4.5;
heartPath(x,280,238,156);x.stroke();x.restore();
x.save();x.shadowColor="rgba(214,58,78,.55)";x.shadowBlur=26;
drawHeartBead(x,280,238,52,0);x.restore();
drawCharacter(x,"girl",34,336,11,{flat:true,smile:true,wave:"right",time:1200});
drawCharacter(x,"boy",560-34-14*11,336,11,{flat:true,smile:true,wave:"left",time:1200});
}
var cols=["#f28ba8","#f2c14e","#6fb7c9","#6fae6a","#d63a4e"];
for(var i=0;i<30;i++){drawBead(x,42+i*16.4,42,11.5,cols[i%5],1);drawBead(x,42+i*16.4,518,11.5,cols[(i+2)%5],1)}
for(var j2=0;j2<27;j2++){drawBead(x,42,70+j2*16.4,11.5,cols[(j2+1)%5],1);drawBead(x,518,70+j2*16.4,11.5,cols[(j2+3)%5],1)}
x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle="#6d4c2a";
fitCardText(x,CONFIG.names+" \u00b7 2027.01.01",492,33,"700",'"Songti SC","STSong","SimSun",serif');
x.fillText(CONFIG.names+" \u00b7 2027.01.01",280,574);
x.fillStyle="#d63a4e";x.font="24px serif";
x.fillText("\u2665 \u2665 \u2665",280,602);
x.fillStyle="#97744c";
var sub=selfie?"\u65b0\u5e74\u7684\u7b2c\u4e00\u5f20\u5408\u7167\uff0c\u71a8\u597d\u4e86 \u00b7 \u4e0b\u4e00\u5e74\uff0c\u8fd8\u8981\u4e00\u8d77"
:(meta?meta.label+" \u00b7 "+meta.place+" \u00b7 \u4e0b\u4e00\u5e74\uff0c\u8fd8\u8981\u4e00\u8d77"
:"\u8fd9\u91cc\u7559\u7ed9\u6211\u4eec\u65b0\u5e74\u7684\u7b2c\u4e00\u5f20\u5408\u7167");
fitCardText(x,sub,492,24,"400",'"KaiTi","STKaiti","Kaiti SC",serif');
x.fillText(sub,280,630);
if(dexCount()>=3){x.font='18px "KaiTi","STKaiti",serif';x.fillStyle="#c98a3f";
x.fillText("\u70eb\u6cd5\u56fe\u9274\u96c6\u9f50 \u00b7 \u4eae\u9762 \u5e03\u7eb9 \u95ea\u7c89",280,652)}
$("blankImg").src=cv.toDataURL("image/jpeg",.88);
$("blankHint").textContent=selfie?"\u957f\u6309\u5b58\u8fdb\u76f8\u518c \u00b7 2027 \u7b2c\u4e00\u5f20":"\u957f\u6309\u5b58\u8fdb\u76f8\u518c";
}
