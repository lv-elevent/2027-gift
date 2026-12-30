function runAuto(){
var phase=0,ironBusy=false;
var order=[3,2,1,0,4,5,6,7];
var timer=setInterval(function(){
if(state!=="iron"&&!(state==="module2"&&!card.revealed))ironBusy=false;
if(state==="place"){placeNextBead()}
else if(state==="iron"&&!ironBusy){
ironBusy=true;
var y1=L.charY+L.charCell*4,y2=L.charY+L.charCell*11;
animateIronPath([[L.girlX+30,y1],[W/2,y2],[L.boyX+L.charCell*11,y1],[W/2,y2],[L.girlX+30,y1],[L.boyX+L.charCell*11,y2]],2600,function(){
ironBusy=false;if(state==="iron")startTear()});
}
else if(state==="tear"){doTear()}
else if(state==="map"&&!walk&&!fxState&&!charmFly){
if(jarPhase==="ready"){startEruption();clearInterval(timer)}
else if(jarPhase==="corner"){
var nxt=-1;
for(var i=0;i<order.length;i++)if(order[i]<stationCount()&&!charmed[order[i]]){nxt=order[i];break}
if(nxt>=0)startWalk(nxt);
}
}
else if(state==="module2"&&!card.revealed&&!card.autoMelt&&!ironBusy){
ironBusy=true;
animateIronPath([[card.x+36,card.y+56],[card.x+card.w-36,card.y+card.h*.34],
[card.x+36,card.y+card.h*.58],[card.x+card.w-36,card.y+card.h*.8],
[card.x+card.w*.5,card.y+card.h-46]],2400,function(){ironBusy=false});
}
else if(state==="module2"&&card.revealed&&!ironBusy){
ironBusy=true;
setTimeout(function(){if(state==="module2"&&card.revealed&&!card.flipped)flipCard()},900);
setTimeout(function(){if(state==="module2"&&card.flipped)flipCard()},2600);
setTimeout(function(){ironBusy=false;if(state==="module2")backToMap()},3400);
}
else if(state==="finale"){clearInterval(timer)}
},650);
}
function runQA(mode){
if(qaPhoto!==null)currentPhoto=qaPhoto;
if(mode==="place1"||mode==="place2"){
placed=mode==="place1"?1:2;placedSlots=mode==="place1"?{2:true}:{0:true,2:true};lastPlaceT=performance.now();
guideUntil=performance.now()+60000;
showBubble(mode==="place1"?"girl":"boy",
mode==="place1"?"还差两颗，别手抖":"最后一颗，我数着呢",60000);
}
if(mode==="paper"||mode==="iron"||mode==="tear"||mode==="alive"){
placed=3;placedSlots={0:true,1:true,2:true};
if(mode!=="paper"){
["girl","boy"].forEach(function(who){
for(var r=0;r<16;r++)for(var c=0;c<14;c++)
setHeat(who,c,r,mode==="alive"?1:clamp(.25+((c+r)%5)*.16,0,1))});
charHeat.heart={0:.8,1:.7,2:.9};
}
if(mode==="paper"){state="paper";paperT=.99;setHint("把小熨斗贴上去，熨暖这一天")}
if(mode==="iron"){state="iron";paperT=1;ironDragged=false;ironManualDist=0;setHint(ironHintText());
setIron(W/2,L.charY+L.charCell*8,6);showIron(true);
spawnSteam(W/2,L.charY+L.charCell*7,26,120)}
if(mode==="tear"){state="tear";paperT=1;tearProgress=.45;setHint("捏住纸角，慢慢往左上揭",true)}
if(mode==="alive"){state="alive";aliveT=2.25;paperT=0;
showBubble("girl","挣脱啦！刘海没卷吧",60000);
$("hint").style.opacity=0}
}
var qaOrder=[3,2,1,0,4,5,6,7];
function qaCharms(n){
for(var i=0;i<n&&i<qaOrder.length;i++){
revealedSet[qaOrder[i]]=true;charmed[qaOrder[i]]=true}
walkedTrail=[];
var a=mapPt(PLAZA),b=mapPt(stationGeo(3).stop),c=mapPt(stationGeo(2).stop);
for(var k=0;k<=20;k++)walkedTrail.push({x:lerp(a.x,b.x,k/20),y:lerp(a.y,b.y,k/20)+Math.sin(k)*3});
for(var k2=0;k2<=20;k2++)walkedTrail.push({x:lerp(b.x,c.x,k2/20),y:lerp(b.y,c.y,k2/20)+Math.sin(k2)*3});
if(n>=2)flowersT=1;if(n>=4)bridgeT=1;if(n>=6)scarfT=1;
if(n>=8){goldSweep=.45;jarGlow=1;fullFade=1}
updateMapHint();
}
function qaWalkTo(idx,frac){
qaCharms(0);startWalk(idx);
if(!walk)return;
var target=walk.total*frac,acc=0;
for(var i=1;i<walk.pts.length;i++){
var a=walk.pts[i-1].p,b=walk.pts[i].p;
var seg=Math.hypot(b.x-a.x,b.y-a.y);
if(acc+seg>=target){
walk.seg=i;walk.segT=seg?(target-acc)/seg:0;
charPos={x:lerp(a.x,b.x,walk.segT),y:lerp(a.y,b.y,walk.segT)};
break;
}
acc+=seg;
}
qaFreeze=true;
var keepWalk=walk;
setInterval(function(){walk=keepWalk},50);
}
if(mode==="map"||mode==="mapWalk"||mode==="mapWalk2"||mode==="mapWalk3"||
mode==="mapFx"||mode==="mapReroute"||mode==="full"||mode==="absorb"||mode==="rise"||
mode==="ready"||mode==="shake"||mode==="erupt"||
/^map[0-9]$/.test(mode)||mode==="finale"||mode==="finaleClimb"||mode==="letter"){
enterMap();
if(/^map[0-9]$/.test(mode))qaCharms(parseInt(mode.slice(3),10));
if(mode==="mapWalk")qaWalkTo(0,.55);
if(mode==="mapWalk2")qaWalkTo(4,.62);
if(mode==="mapWalk3")qaWalkTo(6,.58);
if(mode==="mapReroute"){
qaCharms(0);startWalk(2);
var tgt=walk.total*.45,acc2=0;
for(var ri=1;ri<walk.pts.length;ri++){
var ra=walk.pts[ri-1].p,rb=walk.pts[ri].p;
var rseg=Math.hypot(rb.x-ra.x,rb.y-ra.y);
if(acc2+rseg>=tgt){walk.seg=ri;walk.segT=rseg?(tgt-acc2)/rseg:0;
charPos={x:lerp(ra.x,rb.x,walk.segT),y:lerp(ra.y,rb.y,walk.segT)};break}
acc2+=rseg;
}
var fromPos={x:charPos.x,y:charPos.y};
startWalk(1);
window.__reroute={from:fromPos,target:walk.target,
pts:walk.pts.map(function(q){return{x:Math.round(q.p.x),y:Math.round(q.p.y),node:q.node}})};
qaFreeze=true;
var keepReroute=walk;
setInterval(function(){walk=keepReroute},50);
}
if(mode==="mapFx"){qaCharms(0);charPos=mapPt(stationGeo(3).stop);
previewLit=3;startStationFx(3);fxState.dur=60;fxState.t=.85}
if(mode==="full"){qaCharms(8);jarPhase="full";jarPhaseT=1;qaFreeze=true;
charPos=mapPt(stationGeo(7).stop);updateMapHint()}
if(mode==="absorb"){qaCharms(8);startAbsorb();jarPhaseT=.9;qaFreeze=true;
absorbFx.forEach(function(f){f.t=f.dur*.42});
charPos=mapPt(stationGeo(7).stop)}
if(mode==="rise"){qaCharms(8);
for(var ai=0;ai<8;ai++)absorbed[ai]=true;
jarPhase="rise";jarPhaseT=.62;qaFreeze=true;
charPos=mapPt(stationGeo(7).stop)}
if(mode==="ready"||mode==="shake"){qaCharms(8);
for(var aj=0;aj<8;aj++)absorbed[aj]=true;
jarPhase="ready";jarPhaseT=0;
if(mode==="shake"){jarPress=1.45;qaFreeze=true}
charPos=mapPt(stationGeo(7).stop);updateMapHint()}
if(mode==="erupt"){qaCharms(8);
for(var ak=0;ak<8;ak++)absorbed[ak]=true;
jarPhase="ready";startEruption();jarPhaseT=.72;corkT=.9;qaFreeze=true;
burstFirework(W*.3,H*.2);burstFirework(W*.72,H*.16);
charPos=mapPt(stationGeo(7).stop)}
if(mode==="finale"||mode==="finaleClimb"||mode==="letter"){qaCharms(8);enterFinale();
finaleT=mode==="finaleClimb"?1.55:3.2;qaFreeze=true;
burstFirework(W*.24,H*.15);burstFirework(W*.78,H*.12);
if(mode==="letter")setTimeout(function(){$("letterBtn").click()},300)}
}
if(mode==="bead"||mode==="reveal"||mode==="revealed"||mode==="back"||mode==="savecard"){
enterModule2(qaPhoto!==null?qaPhoto:CONFIG.defaultPhoto);
if(mode==="reveal"){
setTimeout(function(){
if(!card.grid)return;
var cc=cardCell();
for(var r=0;r<card.rows;r++)for(var c=0;c<card.cols;c++){
var x=(c+.5)*cc.cw,y=(r+.5)*cc.ch;
var d=Math.hypot(x-card.w*.32,y-card.h*.4);
card.heat[r][c]=clamp(1.15-d/(card.w*.62),0,1);
}
drawCardBeads();
setIron(card.x+card.w*.55,card.y+card.h*.52,7);showIron(true);
spawnSteam(card.x+card.w*.5,card.y+card.h*.44,24,110);
},350);
}
if(mode==="revealed"||mode==="back"||mode==="savecard"){
setTimeout(function(){finishReveal();
if(mode==="back")setTimeout(flipCard,250);
if(mode==="savecard"){setTimeout(flipCard,250);setTimeout(flipCard,650)}},350);
}
}
}
