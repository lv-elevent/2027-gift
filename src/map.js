var MOTIF_NAMES={train:"火车站",milktea:"奶茶店",hotpot:"火锅亭",cinema:"电影院",
beach:"海边",park:"公园",cabin:"雪夜小木屋",city:"夜晚城市"};
var STATION_GEO={
train:{c:[.275,.310],stop:[.440,.348],r:[.240,.062]},
milktea:{c:[.700,.316],stop:[.665,.375],r:[.220,.064]},
hotpot:{c:[.195,.460],stop:[.292,.500],r:[.205,.058]},
cinema:{c:[.815,.433],stop:[.705,.478],r:[.195,.056]},
beach:{c:[.175,.626],stop:[.215,.602],r:[.215,.060]},
park:{c:[.775,.550],stop:[.658,.558],r:[.195,.053]},
cabin:{c:[.745,.680],stop:[.618,.668],r:[.215,.058]},
city:{c:[.405,.770],stop:[.485,.708],r:[.240,.060]}
};
var EXTRA_GEO=[
{c:[.385,.545],stop:[.422,.556],r:[.085,.030]},
{c:[.615,.545],stop:[.645,.580],r:[.085,.030]},
{c:[.500,.405],stop:[.500,.420],r:[.085,.028]},
{c:[.500,.640],stop:[.528,.632],r:[.085,.028]}];
var PLAZA=[.500,.512];
var ISLAND_POLY=[[.165,.255],[.205,.232],[.285,.228],[.345,.245],[.385,.272],[.425,.252],
[.455,.238],[.505,.232],[.535,.262],[.575,.252],[.615,.218],[.665,.205],[.705,.228],
[.755,.212],[.825,.198],[.895,.212],[.930,.248],[.905,.295],[.845,.322],[.865,.335],
[.945,.365],[.965,.425],[.945,.475],[.885,.495],[.955,.515],[.925,.575],[.865,.585],
[.845,.615],[.925,.645],[.915,.725],[.855,.765],[.755,.780],[.685,.815],[.575,.845],
[.455,.862],[.335,.855],[.255,.838],[.205,.805],[.165,.745],[.105,.725],[.035,.675],[.025,.605],
[.075,.555],[.105,.525],[.045,.485],[.035,.405],[.115,.345],[.025,.360],[.065,.325],
[.085,.295],[.105,.315],[.145,.285],[.165,.255]];
function islandPath(ctx){
ctx.beginPath();
ISLAND_POLY.forEach(function(f,i){var q=mapPt(f);
if(i===0)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y)});
ctx.closePath();
}
var NODES={plaza:PLAZA,rT:[.500,.420],rL:[.372,.465],rR:[.628,.465],rB:[.500,.512],
tA:[.475,.365],tB:[.565,.335],cJ:[.652,.472],bW:[.358,.605],bE:[.500,.608],
sJ:[.528,.632],pJ:[.628,.600],kJ:[.558,.672]};
var EDGES=[
["plaza","rB",[]],
["rT","rL",[[.445,.428],[.398,.445]]],
["rL","rB",[[.398,.492],[.445,.508]]],
["rB","rR",[[.555,.508],[.602,.492]]],
["rR","rT",[[.602,.445],[.555,.428]]],
["rT","tA",[[.478,.395]]],
["tA","train",[[.455,.350]]],
["tA","tB",[[.515,.342]]],
["tB","milktea",[[.615,.348],[.640,.365]]],
["milktea","cJ",[[.628,.395],[.622,.428],[.635,.455]]],
["cJ","rR",[]],
["cJ","cinema",[[.678,.480]]],
["cinema","park",[[.682,.498],[.658,.528]]],
["park","pJ",[[.645,.580]]],
["pJ","cabin",[[.610,.632],[.612,.652]]],
["cabin","kJ",[[.588,.678]]],
["kJ","city",[[.545,.695],[.515,.705]]],
["rL","hotpot",[[.335,.484]]],
["hotpot","beach",[[.272,.530],[.258,.558],[.242,.585]]],
["rB","bW",[[.455,.530],[.430,.550],[.400,.575]]],
["bW","bE",[[.395,.592],[.430,.585],[.465,.592]]],
["bE","sJ",[[.518,.622]]],
["sJ","kJ",[[.548,.652]]]
];
var ICON_ART={
train:["................","..BBBBBBBBBB....",".BWWWWWWWWWWBB..","BWNWNWNWNWNWWWWB","BWWWWWWWWWWWWYWB","RRRRRRRRRRRRRRR.",".KKKKKKKKKKKKK..","..KK..KK..KK....",".KKKKKKKKKKKKKK.","................","................","................"],
milktea:[".........RRR....","........RRR.....",".......RRR......","..PPPPPPPPPPP...",".PPPPPPPPPPPPP..","..FWWWWWWWWF....","..FWWRRRWWWF....","..FWWRRRWWWF....","...FWWWWWWF.....","...FKKKKKKF.....","....FKKKKF......",".....FFFF......."],
hotpot:["...V...V...V....","..V.....V....V..","...V...V...V....",".KKKKKKKKKKKKKK.","KOYGRYOGRYGOYYOK","KRRRRRRRRRRRRRRK",".KRRYRRRRRRYRRK.","..KRRRRRRRRRRK..","...KKKKKKKKKK...","....K..YY..K....","...KK.YYYY.KK...","................"],
cinema:["...YY.YYYY.YY...","..YWWYYYYWWYY...",".YYYYYYYYYYYY...","..RWRWRWRWRWR...","..RWRWRWRWRWR...","...RWRYYYRWR....","...RWRYYYRWR....","....RWRWRWR.....","....RWRWRWR.....","...YYYYYYYYY....","................","................"],
beach:[".......RR.......",".....RRWWRR.....","...RRWWRRWWRR...","..RWWRRWWRRWWR..",".RRWWRRWWRRWWRR.",".......K........",".......K........",".DDDDDDKDDDDDD..","DDDSSSSSSSSSDDD.",".SWWSSWWSSWWSS..","..SSSSSSSSSSSS..","................"],
park:["..NNN....GGGG...",".NYYYN..GGGGGG..",".NYYYN.GGWGGGG..","..NNN..GGGGGGG..","...N....GGGGG...","...N......T.....","...N......T.....","..NNN.....T.....",".NNNNN..TTTTTT..","................","................","................"],
cabin:["..........V.....","....VVVVVVVV....","..VVWWWWWWWWVV..",".VTTTTTTTTTTTTV.","...TTTTTTTTTT.G.","...TYYTTTTYYTGG.","...TYYTTRRTTTG..","...TTTTTRRTTT...","..VVVVVVVVVVVV..","................","................","................"],
city:["..YY......NN....",".Y........NYYN..",".Y........NNNN..","..YY..NN..NYYN..","......NYN.NNNN..","..NN..NNN.NYYN..","..NYN.NYN.NNNN..","..NNN.NNN.NYYN..","..NYN.NYN.NNNN..",".NNNNNNNNNNNNN..","................","................"]
};
var ICON_COL={B:"#2f62a0",W:"#fff8ec",R:"#d63a4e",P:"#ef6f97",K:"#4a2c18",Y:"#f6c453",
G:"#4f9e57",S:"#3d9db8",N:"#1f3f66",A:"#8fd0c2",O:"#f28c4b",F:"#f28ba8",V:"#8fb8d8",T:"#b5763e",D:"#f2d492"};
var iconCache={};
function drawMotifIcon(ctx,motif,cx,cy,size){
var cv=iconCache[motif];
if(!cv){
cv=document.createElement("canvas");cv.width=384;cv.height=288;
var x2=cv.getContext("2d"),art=ICON_ART[motif]||ICON_ART.city,cell=12;
function filled(rr,cc){return rr>=0&&rr<art.length&&cc>=0&&cc<16&&art[rr][cc]&&art[rr][cc]!=="."}
function subFilled(sr,sc){return filled(Math.floor(sr/2),Math.floor(sc/2))}
for(var r0=0;r0<24;r0++)for(var c0=0;c0<32;c0++){
if(!subFilled(r0,c0))continue;
if(subFilled(r0-1,c0)&&subFilled(r0+1,c0)&&subFilled(r0,c0-1)&&subFilled(r0,c0+1))continue;
drawBead(x2,(c0+.5)*cell,(r0+.5)*cell,cell*1.22,"#6b4433",1);
}
for(var r=0;r<24;r++)for(var c=0;c<32;c++){
var ch=(art[Math.floor(r/2)]||"")[Math.floor(c/2)];
if(!ch||ch===".")continue;
drawBead(x2,(c+.5)*cell,(r+.5)*cell,cell*1.05,ICON_COL[ch]||"#ccc",1);
}
iconCache[motif]=cv;
}
ctx.drawImage(cv,cx-size/2,cy-size*.375,size,size*.75);
}var mapImg=new Image(),mapLoadStarted=false;
function startMapLoad(){
if(mapLoadStarted)return;mapLoadStarted=true;
try{mapImg.fetchPriority="low"}catch(e){}
var tries=0;
mapImg.onerror=function(){
if(++tries<=2)setTimeout(function(){mapImg.src="assets/map-island-v1229z.webp?r="+tries},1500*tries);
else mapFailed=true;
};
mapImg.onload=function(){mapFailed=false;mapPatches=null;mapLayerKey=""};
mapImg.src="assets/map-island-v1229z.webp";
}
var MAP={x:0,y:112,w:390,h:520,sy:.17,cropH:.76};
var mapPatches=null,mapDesat=null,mapColor=null,mapLayerKey="";
var charmed={},pendingCharm=-1,previewLit=-1;
var charPos=null,walk=null,fxState=null,mapFx=[],footprints=[],walkedTrail=[];
var charmSwing=[],ropeDip=0,ropeDipV=0,charmFly=null,jarPress=0,jarGlow=0;
var jarPhase="corner",jarPhaseT=0,fullFade=0,absorbed={},absorbFx=[],eruptFx=[];
var lastJarNote=0,lastJarVib=0,corkT=0,qaFreeze=false,finaleVisited=false;
var goldSweep=-1,flowersT=-1,bridgeT=-1,scarfT=-1,rewardBubbleT=0;
var autoWalk=false,autoDelay=0,faceDir=1,mapZoom=1,mapZoomC=null,flashStation=-1,flashT=0;
var ropePress=null,previewIdx=-1,mapIdleT=0,stepPhase=0,lastStepSnd=0;
var scarfLag={girl:{x:0,y:0,vx:0,vy:0},boy:{x:0,y:0,vx:0,vy:0}};
function stationCount(){return Math.min(CONFIG.photos.length,12)}
var GEO_ORDER=["train","milktea","hotpot","cinema","beach","park","cabin","city"];
function stationGeo(i){
var m=CONFIG.photos[i].motif;
if(i<8&&STATION_GEO[m]){
var dup=false;
for(var j=0;j<i;j++)if(CONFIG.photos[j].motif===m)dup=true;
if(!dup)return STATION_GEO[m];
}
var slot=0;
for(var k=0;k<i;k++){
var mk=CONFIG.photos[k].motif,needs=k>=8||!STATION_GEO[mk];
if(!needs)for(var q=0;q<k;q++)if(CONFIG.photos[q].motif===mk)needs=true;
if(needs)slot++;
}
return EXTRA_GEO[slot%4];
}
function geoPatchIndex(i){
var g=stationGeo(i);
var k=GEO_ORDER.indexOf(CONFIG.photos[i].motif);
if(k>=0&&g===STATION_GEO[GEO_ORDER[k]])return 1+k;
return 9+EXTRA_GEO.indexOf(g);
}
function stationMotif(i){return CONFIG.photos[i].motif||"city"}
function mapPt(f){return{x:MAP.x+f[0]*MAP.w,y:MAP.y+((f[1]-MAP.sy)/MAP.cropH)*MAP.h}}
function layoutMap(){
var old={x:MAP.x,y:MAP.y,w:MAP.w,h:MAP.h,sy:MAP.sy,cropH:MAP.cropH};
function toFrac(q){return[(q.x-old.x)/old.w,old.sy+(q.y-old.y)/old.h*old.cropH]}
var charFrac=(charPos&&old.w)?toFrac(charPos):null;
var walkFrac=(walk&&old.w)?walk.pts.map(function(q){return toFrac(q.p)}):null;
MAP.w=W;MAP.x=0;
MAP.cell=clamp(W/80,4.1,5);
MAP.y=H<700?96:108;
MAP.h=Math.min(H-MAP.y-72,W*1.52);
var ratio=MAP.h/MAP.w;
MAP.cropH=Math.max(ratio*(780/1399),.78);
MAP.sy=clamp(.552-MAP.cropH/2,0,1-MAP.cropH);
if(Math.abs(old.w-MAP.w)>.5||Math.abs(old.h-MAP.h)>.5||Math.abs(old.sy-MAP.sy)>.0001||Math.abs(old.cropH-MAP.cropH)>.0001)mapPatches=null;
charPos=charFrac?mapPt(charFrac):mapPt(PLAZA);
if(walk&&walkFrac)walk.pts.forEach(function(q,i){q.p=mapPt(walkFrac[i])});
}
function buildMapLayers(){
if(!mapImg.complete||!mapImg.naturalWidth)return false;
var key=(mapImg.currentSrc||mapImg.src)+"|"+mapImg.naturalWidth+"x"+mapImg.naturalHeight+"|"+Math.round(MAP.w)+"x"+Math.round(MAP.h)+"|"+MAP.sy.toFixed(4)+"|"+MAP.cropH.toFixed(4)+"|"+DPR;
if(mapPatches&&mapLayerKey===key)return true;
mapLayerKey=key;
var SS=clamp(DPR*1.5,2,3);
var dw=Math.round(MAP.w*SS),dh=Math.round(MAP.h*SS);
var srcW=mapImg.naturalWidth,srcH=Math.round(MAP.cropH*mapImg.naturalHeight);
var src=document.createElement("canvas");src.width=srcW;src.height=srcH;
var sx=src.getContext("2d");
sx.drawImage(mapImg,0,MAP.sy*mapImg.naturalHeight,srcW,srcH,0,0,srcW,srcH);
try{
var img=sx.getImageData(0,0,srcW,srcH),d=img.data;
var out=new Uint8ClampedArray(d),K=.62,row=srcW*4;
for(var yy=1;yy<srcH-1;yy++){
var base=yy*row;
for(var xx=1;xx<srcW-1;xx++){
var i=base+xx*4;
for(var ch=0;ch<3;ch++){
var c=d[i+ch];
var avg=(d[i-row+ch]+d[i+row+ch]+d[i-4+ch]+d[i+4+ch])*.25;
out[i+ch]=c+(c-avg)*K;
}
}
}
img.data.set(out);sx.putImageData(img,0,0);
}catch(e){}
function plate(desat){
var cv=document.createElement("canvas");cv.width=dw;cv.height=dh;
var x=cv.getContext("2d");
x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
if("filter" in x)x.filter=desat
?"saturate(.36) brightness(.90) contrast(1.02) hue-rotate(8deg)"
:"saturate(1.09) contrast(1.05) brightness(1.01)";
x.drawImage(src,0,0,dw,dh);
if(desat){x.filter="none";x.fillStyle="rgba(84,104,150,.15)";x.fillRect(0,0,dw,dh);
x.fillStyle="rgba(240,244,255,.09)";x.fillRect(0,0,dw,dh)}
return cv;
}
mapColor=plate(false);mapDesat=plate(true);
mapPatches=[];
function patch(center,r){
var c=mapPt(center),rx=r[0]*MAP.w,ry=(r[1]/MAP.cropH)*MAP.h;
var bx=Math.max(0,c.x-rx),by=Math.max(0,c.y-ry);
var bw=Math.min(MAP.w,c.x+rx)-bx,bh=Math.min(MAP.h,c.y+ry)-by;
var cv=document.createElement("canvas");
cv.width=Math.max(2,Math.round(bw*SS));cv.height=Math.max(2,Math.round(bh*SS));
var x=cv.getContext("2d");x.scale(SS,SS);
x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
x.drawImage(mapColor,(bx-MAP.x)*SS,(by-MAP.y)*SS,bw*SS,bh*SS,0,0,bw,bh);
x.globalCompositeOperation="destination-in";
var g=x.createRadialGradient(c.x-bx,c.y-by,Math.min(rx,ry)*.18,c.x-bx,c.y-by,Math.max(rx,ry));
g.addColorStop(0,"rgba(0,0,0,1)");g.addColorStop(.38,"rgba(0,0,0,1)");g.addColorStop(.72,"rgba(0,0,0,.55)");g.addColorStop(1,"rgba(0,0,0,0)");
x.save();x.translate(c.x-bx,c.y-by);x.scale(1,ry/rx);x.translate(-(c.x-bx),-(c.y-by));
x.fillStyle=g;x.beginPath();x.arc(c.x-bx,c.y-by,rx,0,7);x.fill();x.restore();
return{cv:cv,x:bx,y:by,w:bw,h:bh};
}
mapPatches.push(patch(PLAZA,[.105,.032]));
for(var i=0;i<12;i++){
var g=i<8?STATION_GEO[["train","milktea","hotpot","cinema","beach","park","cabin","city"][i]]:EXTRA_GEO[i-8];
mapPatches.push(patch(g.c,g.r));
}
return true;
}
function patchFor(i){return mapPatches[geoPatchIndex(i)]}
function nodePos(id){
if(NODES[id])return mapPt(NODES[id]);
var order=["train","milktea","hotpot","cinema","beach","park","cabin","city"];
var idx=order.indexOf(id);
if(idx>=0)return mapPt(STATION_GEO[id].stop);
return mapPt(PLAZA);
}
function buildGraph(){
var adj={};
function add(a,b,via){
(adj[a]=adj[a]||[]).push({to:b,via:via});
(adj[b]=adj[b]||[]).push({to:a,via:via.slice().reverse()});
}
EDGES.forEach(function(e){add(e[0],e[1],e[2])});
return adj;
}
var GRAPH=buildGraph();
function routePoints(fromId,toId,avoidFirst){
if(fromId===toId)return[{p:nodePos(fromId),node:fromId}];
var dist={},prev={},seen={};dist[fromId]=0;
while(true){
var cur=null,best=1e12;
Object.keys(dist).forEach(function(id){
if(!seen[id]&&dist[id]<best){best=dist[id];cur=id}});
if(cur===null||cur===toId)break;
seen[cur]=true;
(GRAPH[cur]||[]).forEach(function(e){
if(avoidFirst&&cur===fromId&&e.to===avoidFirst)return;
var pts=[nodePos(cur)];
e.via.forEach(function(f){pts.push(mapPt(f))});
pts.push(nodePos(e.to));
var w=0;for(var i=1;i<pts.length;i++)
w+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
if(dist[e.to]===undefined||dist[cur]+w<dist[e.to]){
dist[e.to]=dist[cur]+w;prev[e.to]={from:cur,via:e.via};
}
});
}
if(dist[toId]===undefined)return null;
var chain=[],n=toId;
while(n!==fromId){chain.unshift({node:n,via:prev[n].via});n=prev[n].from}
var pts=[{p:nodePos(fromId),node:fromId}];
chain.forEach(function(step){
step.via.forEach(function(f){pts.push({p:mapPt(f),node:null})});
pts.push({p:nodePos(step.node),node:step.node});
});
return smoothPts(pts);
}
function smoothPts(pts){
if(pts.length<3)return pts;
var out=[pts[0]];
for(var i=0;i<pts.length-1;i++){
var p0=pts[Math.max(0,i-1)].p,p1=pts[i].p,p2=pts[i+1].p,
p3=pts[Math.min(pts.length-1,i+2)].p;
var segLen=Math.hypot(p2.x-p1.x,p2.y-p1.y);
var n=Math.max(2,Math.min(10,Math.round(segLen/9)));
for(var k=1;k<=n;k++){
var t=k/n,t2=t*t,t3=t2*t;
var x=p1.x+.16*(p2.x-p0.x)*t+(3*(p2.x-p1.x)-.32*(p2.x-p0.x)-.16*(p3.x-p1.x))*t2
+(-2*(p2.x-p1.x)+.16*(p2.x-p0.x)+.16*(p3.x-p1.x))*t3;
var y=p1.y+.16*(p2.y-p0.y)*t+(3*(p2.y-p1.y)-.32*(p2.y-p0.y)-.16*(p3.y-p1.y))*t2
+(-2*(p2.y-p1.y)+.16*(p2.y-p0.y)+.16*(p3.y-p1.y))*t3;
out.push({p:{x:x,y:y},node:k===n?pts[i+1].node:null});
}
}
return out;
}
function ptsLength(pts){var L2=0;for(var i=1;i<pts.length;i++)
L2+=Math.hypot(pts[i].p.x-pts[i-1].p.x,pts[i].p.y-pts[i-1].p.y);return L2}
function nearestNodeId(p){
var best="plaza",bd=1e12;
Object.keys(NODES).concat(["train","milktea","hotpot","cinema","beach","park","cabin","city"])
.forEach(function(id){var q=nodePos(id),d=Math.hypot(q.x-p.x,q.y-p.y);
if(d<bd){bd=d;best=id}});
return best;
}
function currentNodeId(){
if(walk)return walk.targetNode;
return nearestNodeId(charPos);
}
function stopAuto(){
if(autoWalk){autoWalk=false;$("autoBtn").classList.remove("on")}
}
function startWalk(stationIdx){
if(walk&&walk.target===stationIdx)return;
loadPhoto(stationIdx);
if(stationIdx+1<CONFIG.photos.length)setTimeout(function(){loadPhoto(stationIdx+1)},900);
var motif=stationMotif(stationIdx);
var ownGeo=stationGeo(stationIdx)===STATION_GEO[motif];
var targetNode=ownGeo?motif:"plaza";
var dest=ownGeo?nodePos(targetNode):mapPt(stationGeo(stationIdx).stop);
var rerouted=!!walk;
var candidates=[];
function cleanPts(pts){
var out=[];
pts.forEach(function(q){
var last=out[out.length-1];
if(!last||Math.hypot(q.p.x-last.p.x,q.p.y-last.p.y)>1.2)out.push(q);
});
return out;
}
if(walk){
var cum=[0];
for(var i=1;i<walk.pts.length;i++)
cum.push(cum[i-1]+Math.hypot(walk.pts[i].p.x-walk.pts[i-1].p.x,
walk.pts[i].p.y-walk.pts[i-1].p.y));
var segA=walk.pts[walk.seg-1].p,segB=walk.pts[walk.seg].p;
var curDist=cum[walk.seg-1]+walk.segT*
Math.hypot(segB.x-segA.x,segB.y-segA.y);
walk.pts.forEach(function(q,qi){
if(!q.node)return;
var forward=qi>=walk.seg;
var avoid=null;
if(forward){
for(var pk=qi-1;pk>=0;pk--)if(walk.pts[pk].node){avoid=walk.pts[pk].node;break}
if(avoid===targetNode)avoid=null;
}
var rest=routePoints(q.node,targetNode,avoid);
if(!rest)return;
var path=[{p:{x:charPos.x,y:charPos.y},node:null}];
if(forward){
for(var k=walk.seg;k<=qi;k++)path.push(walk.pts[k]);
}else{
for(var k2=walk.seg-1;k2>=qi;k2--)path.push(walk.pts[k2]);
}
rest.slice(1).forEach(function(r2){path.push(r2)});
candidates.push({pts:cleanPts(path),forward:forward,
total:Math.abs(cum[qi]-curDist)+ptsLength(rest)});
});
}else{
var from=nearestNodeId(charPos);
var rest2=routePoints(from,targetNode);
if(rest2){
var pts2=[{p:{x:charPos.x,y:charPos.y},node:null}];
rest2.forEach(function(q){pts2.push(q)});
candidates.push({pts:cleanPts(pts2),total:ptsLength(pts2)});
}
}
if(!candidates.length)candidates.push({pts:[{p:{x:charPos.x,y:charPos.y},node:null},
{p:dest,node:targetNode}],total:1e9});
candidates.sort(function(a2,b2){return a2.total-b2.total});
var bestF=null,bestR=null;
candidates.forEach(function(cd){
if(cd.forward&&!bestF)bestF=cd;
if(!cd.forward&&!bestR)bestR=cd;
});
var chosen=(bestF&&(!bestR||bestR.total>=bestF.total*.62))?bestF
:(bestR||bestF||candidates[0]);
var pts=chosen.pts;
if(!ownGeo)pts.push({p:dest,node:null});
walk={pts:pts,seg:1,segT:0,target:stationIdx,targetNode:targetNode,
total:ptsLength(pts),done:0};
fxState=null;previewLit=-1;
loadPhoto(stationIdx);
if(rerouted){
setHint("好，改道去"+(MOTIF_NAMES[motif]||"那里")+" · 点一下直接到");
showBubble(Math.random()<.5?"girl":"boy","改道啦，跟紧我们",1700);
spawnSparkles(charPos.x,charPos.y-24,8);
}else setHint("陪他们走到"+(MOTIF_NAMES[motif]||"那里")+"…点一下直接到");
AudioFX.click();
}
function arriveStation(idx){
walk=null;
var geo=stationGeo(idx);charPos=mapPt(geo.stop);
previewLit=idx;flashStation=idx;flashT=0;
startStationFx(idx);
var lines={train:["girl","车来了车来了，票在我口袋里"],milktea:["girl","你那杯更甜，我先尝一口"],
hotpot:["boy","哈——辣得耳朵都热了"],cinema:["girl","爆米花先给我抓一把"],
beach:["girl","看，日落了，手别松"],park:["boy","晃着晃着，手就牵上了"],
cabin:["girl","雪好大，帽子都白了"],city:["boy","烟花亮了，新年快乐"]};
var ln=lines[stationMotif(idx)]||["girl","到啦，就是这里"];
showBubble(ln[0],ln[1],2300);
setHint("到啦，"+(CONFIG.photos[idx].place||MOTIF_NAMES[stationMotif(idx)]));
}
function startStationFx(idx){
fxState={idx:idx,t:0,dur:revealedSet[idx]?.45:1.35};
var c=mapPt(stationGeo(idx).c),motif=stationMotif(idx);
spawnSparkles(c.x,c.y,14);
var notes={train:[659,880,659],milktea:[784,988,1175],hotpot:[523,659,784],
cinema:[880,1047,1319],beach:[659,784,988],park:[587,740,880],
cabin:[523,659,880],city:[784,988,1319]};
(notes[motif]||notes.city).forEach(function(f,i){AudioFX.note(f,i*.13,.13)});
if(motif==="train")AudioFX.noise(.7,900,.06,"bandpass",1800);
if(motif==="beach")AudioFX.noise(.9,600,.05,"bandpass",300);
if(motif==="hotpot")AudioFX.steam(true);
if(navigator.vibrate)navigator.vibrate(10);
for(var i=0;i<26;i++)mapFx.push({motif:motif,x:c.x+(Math.random()-.5)*110,
y:c.y+(Math.random()-.5)*54,vx:(Math.random()-.5)*36,vy:-14-Math.random()*30,
life:0,max:1.2+Math.random()*1.1,seed:Math.random()*10});
}
function charmedCount(){var n=0;for(var i=0;i<stationCount();i++)if(charmed[i])n++;return n}
function updateMapHint(){
var n=charmedCount(),total=stationCount();
$("collectText").textContent="已收集 "+n+" / "+total;
if(n>=total){
setHint("");$("hint").style.opacity=0;
}
else if(n===0){$("hint").style.opacity=1;setHint("点一处地方，陪他们走过去")}
else{$("hint").style.opacity=1;setHint("还差 "+(total-n)+" 处，点一处走过去")}
}
function enterMap(){
state="map";transitionT=0;
hideBubbles();showIron(false);AudioFX.steam(false);
$("saveCard").classList.remove("show");
var m2=$("module2");m2.classList.remove("on");m2.style.display="none";
$("finaleUI").classList.remove("show");
$("lightsBtn").classList.remove("show");
$("skipBtn").style.display="none";
$("replayBtn").style.display=devMode?"block":"none";
$("hint").style.opacity=1;
$("mapBar").classList.add("show");$("finishDex").classList.add("show");updateDexUI();
$("plaque").textContent=CONFIG.names+" · 2026";
if(!charPos)charPos=mapPt(PLAZA);
layoutMap();
if(finaleVisited&&charmedCount()>=stationCount()){
finaleVisited=false;absorbed={};absorbFx=[];jarPhase="corner";jarPhaseT=0;
jarGlow=1;jarPress=0;
}else if(charmedCount()>=stationCount()&&jarPhase!=="corner"&&jarPhase!=="ready")
jarPhase="ready";
startMapLoad();startPhotoQueue();
updateMapHint();positionBubbles();
if(!mapIntroShown&&charmedCount()===0){
mapIntroShown=true;
setHint(senderName()+"&"+recipientName()+"这一年的"+stationCount()+"个地方，点一处走过去");
}
}
function backToMap(){
var idx=currentPhoto;
enterMap();
if(pendingCharm===idx&&!charmed[idx]){
pendingCharm=-1;
var c=mapPt(stationGeo(idx).c),slot=ropeSlotPos(idx);
charmFly={idx:idx,t:0,sx:c.x,sy:c.y-16,tx:slot.x,ty:slot.y+charmDrop(idx)};
AudioFX.arpeggio();
}else if(!revealedSet[idx]){
previewLit=-1;
showBubble("girl","还没熨开呢，下次再来",2000);
}
updateMapHint();
}
function grantCharm(idx){
charmed[idx]=true;
ropeDipV+=2.6;
var slot=ropeSlotPos(idx);
spawnSparkles(slot.x,slot.y+charmDrop(idx),12);
AudioFX.note(1319,0,.16);AudioFX.note(1760,.09,.12);
if(navigator.vibrate)navigator.vibrate(14);
[-1,1].forEach(function(d,k){
var j=idx+d;
if(charmSwing[j])setTimeout(function(){charmSwing[j].vel+=(d>0?1:-1)*1.5},k*130);
});
var n=charmedCount(),total=stationCount();
if(n===2){flowersT=0;showBubble("girl","路边的小花都开了",2400)}
else if(n===4){bridgeT=0;showBubble("boy","桥边的灯亮了，水里也有光",2400)}
else if(n===6){scarfT=0;
scarfLag.girl.x=charPos.x;scarfLag.girl.y=charPos.y;
scarfLag.boy.x=charPos.x;scarfLag.boy.y=charPos.y;
showBubble("girl","围巾一对，走路都暖和",2400)}
else if(n>=total){goldSweep=0;jarGlow=1;startFullSequence()}
autoDelay=.6;
updateMapHint();
if(queuedStation>=0&&jarPhase==="corner"){var qs=queuedStation;queuedStation=-1;setTimeout(function(){if(state==="map"&&!walk&&!charmFly)goStation(qs)},60)}
}
function ropeY(x){
var sag=13+charmedCount()*.8+ropeDip;
var t=clamp((x-18)/(W-36),0,1);
return 72+Math.sin(t*Math.PI)*sag;
}
function ropeSlotPos(i){
var total=stationCount();
var x=total===1?W/2:lerp(34,W-34,i/(total-1));
return{x:x,y:ropeY(x)};
}
function charmDrop(i){return 31+(i%2?10:0)}
function jarCornerPos(){return{x:W-50,y:H-(L.bp||0)-(H<700?88:118)}}
function jarCenterPos(){return{x:W/2,y:H*.455}}
function jarPos(){
if(jarPhase==="rise"){
var k=easeOut(clamp(jarPhaseT/1.15,0,1)),a=jarCornerPos(),b=jarCenterPos();
return{x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k)-Math.sin(k*Math.PI)*46};
}
if(jarPhase==="ready"||jarPhase==="erupt")return jarCenterPos();
return jarCornerPos();
}
function jarScale(){
var base=H<700?.92:1.12;
if(jarPhase==="absorb")return base+clamp(jarPhaseT/1.7,0,1)*.34;
if(jarPhase==="rise")return lerp(base+.34,1.92,easeOut(clamp(jarPhaseT/1.15,0,1)));
if(jarPhase==="ready"||jarPhase==="erupt")return 1.92;
return base;
}
function startFullSequence(){
if(jarPhase!=="corner")return;
jarPhase="full";jarPhaseT=0;goldSweep=0;
showBubble("girl","这一年，全都亮起来了",3000);
AudioFX.arpeggio();setTimeout(function(){AudioFX.arpeggio()},380);
if(navigator.vibrate)navigator.vibrate([14,40,14,40,20]);
for(var i=0;i<stationCount();i++){
var c=mapPt(stationGeo(i).c);
spawnSparkles(c.x,c.y-24,10);
}
updateMapHint();
}
function startAbsorb(){
jarPhase="absorb";jarPhaseT=0;absorbFx=[];
showBubble("boy","挂件都飞进豆罐里啦",2600);
for(var i=0;i<stationCount();i++){
var slot=ropeSlotPos(i),c=mapPt(stationGeo(i).c);
absorbFx.push({kind:"charm",idx:i,sx:slot.x,sy:slot.y+charmDrop(i),t:-i*.14,dur:1.05,done:false});
for(var j=0;j<5;j++)
absorbFx.push({kind:"dot",idx:i,sx:c.x+(Math.random()-.5)*70,sy:c.y-16+(Math.random()-.5)*44,
t:-.15-i*.13-j*.05,dur:.95,done:false,
color:["#ffd166","#f28ba8","#8fd0c2","#a9c6e8"][j%4]});
}
AudioFX.noise(1.1,700,.05,"bandpass",2600);
}
function startEruption(){
if(jarPhase!=="ready")return;
jarPhase="erupt";jarPhaseT=0;corkT=0;eruptFx=[];jarPress=0;pointer.jarHold=false;
hideBubbles();setHint("");
$("mapBar").classList.remove("show");$("finishDex").classList.remove("show");$("hint").style.opacity=0;
var jp=jarPos();
burstFirework(jp.x,jp.y-120);
AudioFX.noise(.5,500,.09,"bandpass",2400);AudioFX.arpeggio();
if(navigator.vibrate)navigator.vibrate([20,40,20,40,60]);
var fl=$("flash");fl.style.transition="none";fl.style.opacity=.55;
requestAnimationFrame(function(){fl.style.transition="opacity 1.2s";fl.style.opacity=0});
}
function suggestedStation(){
if(charmedCount()===0){
for(var c=0;c<stationCount();c++)
if(!charmed[c]&&stationMotif(c)==="cinema")return c;
}
var best=-1,bd=1e12;
for(var i=0;i<stationCount();i++){
if(charmed[i])continue;
var p=mapPt(stationGeo(i).stop);
var d=Math.hypot(p.x-charPos.x,p.y-charPos.y);
if(d<bd){bd=d;best=i}
}
return best;
}
function updateMap(dt,t){
if(mapCharHopT>0)mapCharHopT=Math.max(0,mapCharHopT-dt*1.6);
for(var i=0;i<12;i++){
if(!charmSwing[i])charmSwing[i]={ang:0,vel:0};
var s=charmSwing[i];
s.vel+=(-s.ang*95-s.vel*4.2)*dt;s.ang+=s.vel*dt;
}
ropeDipV+=(-ropeDip*60-ropeDipV*5)*dt;ropeDip+=ropeDipV*dt;
if(flowersT>=0&&flowersT<1)flowersT=Math.min(1,flowersT+dt*.5);
if(bridgeT>=0&&bridgeT<1)bridgeT=Math.min(1,bridgeT+dt*.7);
if(scarfT>=0&&scarfT<1)scarfT=Math.min(1,scarfT+dt*.8);
if(goldSweep>=0){goldSweep+=dt*.55;if(goldSweep>1.6)goldSweep=-1}
if(flashT<1)flashT=Math.min(1,flashT+dt*1.4);
if(walk&&qaFreeze){stepPhase+=dt*7.4;positionBubbles()}
else if(walk){
var speed=RM?300:Math.min(320,Math.max(140,walk.total/2.5)),remain=speed*dt;
while(remain>0&&walk&&walk.seg<walk.pts.length){
var a=walk.pts[walk.seg-1].p,b=walk.pts[walk.seg].p;
var segLen=Math.hypot(b.x-a.x,b.y-a.y);
var cur=walk.segT*segLen;
var step=Math.min(remain,segLen-cur);
cur+=step;remain-=step;walk.done+=step;
walk.segT=segLen?cur/segLen:1;
charPos={x:lerp(a.x,b.x,walk.segT),y:lerp(a.y,b.y,walk.segT)};
if(walk.segT>=1){walk.seg++;walk.segT=0}
}
stepPhase+=dt*7.4*Math.min(speed/74,2);
var lastTrail=walkedTrail[walkedTrail.length-1];
if(!lastTrail||Math.hypot(charPos.x-lastTrail.x,charPos.y-lastTrail.y)>7){
walkedTrail.push({x:charPos.x,y:charPos.y});
if(walkedTrail.length>320)walkedTrail.shift();
}
if(t-lastStepSnd>330/Math.min(speed/74,2)){lastStepSnd=t;AudioFX.noise(.045,1500,.016,"bandpass");
footprints.push({x:charPos.x+(footprints.length%2?5:-5),y:charPos.y+3,life:0});
if(footprints.length>26)footprints.shift();
}
positionBubbles();
if(walk&&walk.seg>=walk.pts.length){
var idx=walk.target;arriveStation(idx);
}
}else{
mapIdleT+=dt;
}
if(fxState){
fxState.t+=dt;
if(fxState.t>=fxState.dur){
var fidx=fxState.idx;fxState=null;AudioFX.steam(false);
if(state==="map")enterModule2(fidx);
}
}
if(charmFly){
charmFly.t+=dt*1.15;
if(charmFly.t>=1){var ci=charmFly.idx;charmFly=null;grantCharm(ci)}
}
if(charmedCount()>=stationCount()&&fullFade<1){
fullFade=Math.min(1,fullFade+dt*.55);
if(Math.random()<.5)spawnSparkles(Math.random()*W,MAP.y+Math.random()*MAP.h*.8,2);
}
if(jarPhase==="full"){
if(!qaFreeze)jarPhaseT+=dt;
if(jarPhaseT>=2.4)startAbsorb();
}else if(jarPhase==="absorb"){
if(!qaFreeze)jarPhaseT+=dt;
var jpA=jarPos();
absorbFx.forEach(function(f){
if(!qaFreeze)f.t+=dt;
if(!f.done&&f.t>=f.dur){f.done=true;
if(f.kind==="charm"){absorbed[f.idx]=true;AudioFX.note(1180+f.idx*90,0,.10);
spawnSparkles(jpA.x,jpA.y-34,7);
if(navigator.vibrate)navigator.vibrate(10)}}
});
if(jarPhaseT>=2.35){
jarPhase="rise";jarPhaseT=0;absorbFx=[];
AudioFX.noise(.9,600,.045,"bandpass",1800);
}
}else if(jarPhase==="rise"){
if(!qaFreeze)jarPhaseT+=dt;
if(Math.random()<.6){var jpR=jarPos();spawnSparkles(jpR.x+(Math.random()-.5)*60,jpR.y+44,1)}
if(jarPhaseT>=1.2){
jarPhase="ready";jarPhaseT=0;
showBubble("girl","点一下豆罐，放烟花啦",3200);
AudioFX.arpeggio();updateMapHint();
}
}else if(jarPhase==="erupt"){
if(!qaFreeze)jarPhaseT+=dt;corkT=clamp(jarPhaseT/.8,0,1);
var jpE=jarPos();
for(var ei=0;ei<7;ei++){
var ea=-Math.PI/2+(Math.random()-.5)*.85,esp=240+Math.random()*300;
eruptFx.push({x:jpE.x,y:jpE.y-58,vx:Math.cos(ea)*esp,vy:Math.sin(ea)*esp,
life:0,max:1+Math.random()*.7,
color:["#ffd166","#f28ba8","#8fd0c2","#a9c6e8","#f6a35c"][ei%5],r:3+Math.random()*3.4});
}
if(jarPhaseT>.5&&jarPhaseT-dt<=.5)burstFirework(jpE.x-86,jpE.y-170);
if(jarPhaseT>.95&&jarPhaseT-dt<=.95)burstFirework(jpE.x+92,jpE.y-196);
if(jarPhaseT>=1.6){enterFinale();return}
}
for(var ej=eruptFx.length-1;ej>=0;ej--){var ep=eruptFx[ej];ep.life+=dt;
ep.vy+=340*dt;ep.x+=ep.vx*dt;ep.y+=ep.vy*dt;
if(ep.life>=ep.max)eruptFx.splice(ej,1)}
if(ropePress&&!ropePress.swiped&&previewIdx<0&&t-ropePress.startT>450){
previewIdx=ropePress.idx;AudioFX.click();
if(navigator.vibrate)navigator.vibrate(8);
}
if(autoDelay>0)autoDelay-=dt;
if(autoWalk&&autoDelay<=0&&state==="map"&&!walk&&!fxState&&!charmFly&&jarPhase==="corner"){
var nxt=suggestedStation();
if(nxt>=0)startWalk(nxt);
else autoWalk=false;
}
var zoomTarget=(walk||fxState)?1.035:1;
mapZoom=lerp(mapZoom,zoomTarget,.05);
mapZoomC=charPos;
for(var j=mapFx.length-1;j>=0;j--){mapFx[j].life+=dt;
if(mapFx[j].life>mapFx[j].max)mapFx.splice(j,1)}
for(var k=footprints.length-1;k>=0;k--){footprints[k].life+=dt;
if(footprints[k].life>2.6)footprints.splice(k,1)}
}
function drawFabric(ctx,t){
ctx.drawImage(getLayer("fabric"+W+"x"+H,W,H,renderFabric),0,0,W,H);
}
function renderFabric(ctx){
var g=ctx.createLinearGradient(0,0,0,H);
g.addColorStop(0,"#f8ecd4");g.addColorStop(.5,"#f4e3c6");g.addColorStop(1,"#eed9b6");
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
ctx.strokeStyle="rgba(170,128,78,.07)";ctx.lineWidth=1;
for(var y=0;y<H;y+=5){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
[0,H-16].forEach(function(by){
ctx.save();ctx.beginPath();ctx.rect(0,by,W,16);ctx.clip();
ctx.fillStyle="#f7d9dc";ctx.fillRect(0,by,W,16);
ctx.fillStyle="rgba(242,125,157,.30)";
for(var x=0;x<W;x+=22)ctx.fillRect(x,by,10,16);
ctx.fillRect(0,by+5,W,6);ctx.restore();
ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle="rgba(214,58,78,.5)";ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(0,by+(by===0?19:-3));ctx.lineTo(W,by+(by===0?19:-3));ctx.stroke();ctx.restore();
});
}
function drawStar(ctx,x,y,r,color){
ctx.save();ctx.fillStyle=color;ctx.beginPath();
for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;
var px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;
if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}
ctx.closePath();ctx.fill();ctx.restore();
}
function drawRope(ctx,t){
var total=stationCount();
function ropePath(dy){
ctx.beginPath();
for(var x=18;x<=W-18;x+=8){
var y=ropeY(x)+dy;
if(x===18)ctx.moveTo(x,y);else ctx.lineTo(x,y);
}
ctx.lineTo(W-18,ropeY(W-18)+dy);
}
ctx.save();ctx.lineCap="round";
ctx.strokeStyle="rgba(110,72,30,.20)";ctx.lineWidth=4.4;ropePath(2.6);ctx.stroke();
ctx.strokeStyle="#b02338";ctx.lineWidth=3.9;ropePath(0);ctx.stroke();
ctx.strokeStyle="#e8607a";ctx.lineWidth=1.6;
ctx.setLineDash([5,4.4]);ctx.lineDashOffset=-t*.008;ropePath(-.7);ctx.stroke();
ctx.setLineDash([]);
ctx.strokeStyle="rgba(255,214,220,.75)";ctx.lineWidth=.9;ropePath(-1.3);ctx.stroke();
[24,W-24].forEach(function(bx){
ctx.save();ctx.translate(bx,ropeY(bx)-1);ctx.scale(.82,.82);
ctx.fillStyle="#d63a4e";
ctx.beginPath();ctx.ellipse(-8,-4,9,5,-.6,0,7);ctx.fill();
ctx.beginPath();ctx.ellipse(8,-4,9,5,.6,0,7);ctx.fill();
ctx.beginPath();ctx.ellipse(-6,7,3.8,7.6,.5,0,7);ctx.fill();
ctx.beginPath();ctx.ellipse(6,7,3.8,7.6,-.5,0,7);ctx.fill();
ctx.fillStyle="#b02338";ctx.beginPath();ctx.arc(0,0,4,0,7);ctx.fill();
ctx.fillStyle="rgba(255,255,255,.55)";ctx.beginPath();ctx.arc(-1.3,-1.3,1.4,0,7);ctx.fill();
ctx.restore();
});
for(var gi=0;gi<total-1;gi++){
var gx=(ropeSlotPos(gi).x+ropeSlotPos(gi+1).x)/2;
drawStar(ctx,gx,ropeY(gx)+1,4.6,"#e3b34e");
}
ctx.restore();
for(var i2=0;i2<total;i2++){
var slot=ropeSlotPos(i2);
var sweep=goldSweep>=0?clamp(1-Math.abs(goldSweep*1.25-i2/Math.max(1,total-1))*3.2,0,1):0;
if(!charmed[i2]&&!(charmFly&&charmFly.idx===i2)){
drawStar(ctx,slot.x,slot.y+4,7.5+sweep*3,"#e3b34e");
continue;
}
if(charmFly&&charmFly.idx===i2)continue;
if(absorbed[i2]){
drawStar(ctx,slot.x,slot.y+4,7.5,"#e3b34e");continue;
}
var sw=charmSwing[i2]?charmSwing[i2].ang:0;
ctx.save();ctx.translate(slot.x,slot.y);ctx.rotate(sw);
ctx.strokeStyle="#c9973f";ctx.lineWidth=2.7;
ctx.beginPath();ctx.arc(0,8,5.4,0,7);ctx.stroke();
ctx.strokeStyle="rgba(255,236,190,.8)";ctx.lineWidth=1;
ctx.beginPath();ctx.arc(0,8,5.4,Math.PI*1.05,Math.PI*1.55);ctx.stroke();
drawBead(ctx,0,1.5,7,"#f2c14e",1);
var iconSize=clamp(W/7.5,44,52),drop=charmDrop(i2);
ctx.strokeStyle="#c9973f";ctx.lineWidth=2.2;
ctx.beginPath();ctx.moveTo(0,12);ctx.lineTo(0,drop-iconSize*.34);ctx.stroke();
ctx.save();ctx.shadowColor="rgba(110,72,30,.30)";ctx.shadowBlur=8;ctx.shadowOffsetY=3;
ctx.fillStyle="#fffdf6";ctx.beginPath();
for(var b=0;b<14;b++){
var ba=b/14*Math.PI*2;
var bx2=Math.cos(ba)*iconSize*.50,by2=drop+Math.sin(ba)*iconSize*.44;
if(b===0)ctx.moveTo(bx2,by2);
else{
var pa=(b-.5)/14*Math.PI*2;
ctx.quadraticCurveTo(Math.cos(pa)*iconSize*.56,drop+Math.sin(pa)*iconSize*.50,bx2,by2);
}
}
ctx.closePath();ctx.fill();ctx.restore();
ctx.save();ctx.setLineDash([3.4,3]);ctx.strokeStyle="rgba(242,125,157,.55)";ctx.lineWidth=1.2;
ctx.beginPath();ctx.ellipse(0,drop,iconSize*.46,iconSize*.40,0,0,7);ctx.stroke();ctx.restore();
if(sweep>0){ctx.save();ctx.shadowColor="rgba(255,205,90,.95)";
ctx.shadowBlur=22*sweep;drawMotifIcon(ctx,stationMotif(i2),0,drop,iconSize+sweep*5);ctx.restore()}
else drawMotifIcon(ctx,stationMotif(i2),0,drop,iconSize);
ctx.restore();
}
if(charmFly){
var k=easeOut(clamp(charmFly.t,0,1));
var fx2=lerp(charmFly.sx,charmFly.tx,k);
var fy2=lerp(charmFly.sy,charmFly.ty,k)-Math.sin(k*Math.PI)*130;
ctx.save();ctx.shadowColor="rgba(255,205,90,.8)";ctx.shadowBlur=16;
drawMotifIcon(ctx,stationMotif(charmFly.idx),fx2,fy2,46+Math.sin(k*Math.PI)*14);
ctx.restore();
if(Math.random()<.5)spawnSparkles(fx2,fy2,1);
}
}
function drawPreview(ctx){
if(previewIdx>=0){
var meta=CONFIG.photos[previewIdx];
var px=clamp(ropeSlotPos(previewIdx).x,92,W-92),py=234;
ctx.save();
ctx.shadowColor="rgba(110,72,30,.3)";ctx.shadowBlur=16;ctx.shadowOffsetY=6;
rr(ctx,px-88,py-42,176,92,16);ctx.fillStyle="rgba(255,250,238,.97)";ctx.fill();
ctx.shadowColor="transparent";
ctx.strokeStyle="rgba(185,138,78,.42)";ctx.lineWidth=1.2;
rr(ctx,px-82,py-36,164,80,12);ctx.stroke();
drawMotifIcon(ctx,stationMotif(previewIdx),px-54,py+2,56);
ctx.fillStyle="#6d4c2a";ctx.textAlign="left";ctx.textBaseline="middle";
function fitLine(text,y,size,weight,family){
var fs=size;
ctx.font=weight+" "+fs+"px "+family;
while(ctx.measureText(text).width>104&&fs>10){fs-=.5;
ctx.font=weight+" "+fs+"px "+family}
ctx.fillText(text,px-22,y);
}
fitLine(MOTIF_NAMES[stationMotif(previewIdx)]||"",py-16,15,"700",'"Songti SC","STSong",serif');
ctx.fillStyle="#97744c";
fitLine(meta.label,py+6,14,"400",'"KaiTi","STKaiti",serif');
fitLine(meta.place,py+27,14,"400",'"KaiTi","STKaiti",serif');
ctx.restore();
}
}
function drawMapChars(ctx,t){
var walking=!!walk;
var hopIdle=Math.abs(Math.sin(t*.0026))*2.4;
var tieHop=mapCharHopT>0?Math.abs(Math.sin(mapCharHopT*Math.PI*2.2))*13*mapCharHopT:0;
var hop=(walking?Math.abs(Math.sin(stepPhase))*6:hopIdle)+tieHop;
var cell=MAP.cell;
var flank=(jarPhase==="rise"||jarPhase==="ready"||jarPhase==="erupt");
var flankK=jarPhase==="rise"?easeOut(clamp(jarPhaseT/1.15,0,1)):(flank?1:0);
var squeeze=walking?Math.sin(stepPhase)*1.1:Math.sin(t*.0026)*.7;
var gx=lerp(charPos.x-15+squeeze*.4,W/2-96,flankK);
var bx=lerp(charPos.x+15-squeeze*.4,W/2+96,flankK);
var ground=lerp(charPos.y,H*.455+62,flankK),y=ground-16*cell-hop;
ctx.save();ctx.fillStyle="rgba(90,60,28,.26)";
ctx.beginPath();ctx.ellipse((gx+bx)/2,ground+4,34,6.5,0,0,7);ctx.fill();
ctx.restore();
var lean=walking?.10:.095;
drawCharacter(ctx,"girl",gx-7*cell,y,cell,
{flat:true,smile:true,tilt:lean,noShadow:true,time:t,domFallback:true,
wave:jarPhase==="ready"?"left":null});
drawCharacter(ctx,"boy",bx-7*cell,y,cell,
{flat:true,smile:true,tilt:-lean,noShadow:true,time:t,domFallback:true,
wave:jarPhase==="ready"?"right":null});
if(!flank){
var handY=ground-6.1*cell+
(walking?Math.abs(Math.sin(stepPhase))*2.4:hopIdle*.55);
drawBead(ctx,charPos.x-2.6,handY,cell*1.5,"#ffdcba",1);
drawBead(ctx,charPos.x+2.6,handY+1.2,cell*1.5,"#ffd2ae",1);
ctx.save();
ctx.globalAlpha=.72+.28*Math.sin(t*.0032);
drawHeartBead(ctx,charPos.x,handY-14-Math.sin(t*.005)*2.2,15.5,0);
ctx.restore();
}
if(scarfT>=0){
var vx=0;
if(walk&&walk.seg<walk.pts.length)
vx=clamp((walk.pts[walk.seg].p.x-charPos.x)/40,-1,1);
[["girl",gx,y+7.7*cell],["boy",bx,y+7.7*cell]].forEach(function(pair){
var lag=scarfLag[pair[0]];
var tx=pair[1]-vx*10,ty=pair[2]+13;
if(Math.hypot(tx-lag.x,ty-lag.y)>90){lag.x=tx;lag.y=ty}
lag.x=lerp(lag.x,tx,.14);lag.y=lerp(lag.y,ty,.14);
ctx.save();ctx.globalAlpha=clamp(scarfT,0,1);
ctx.strokeStyle="#d63a4e";ctx.lineWidth=cell*1.5;ctx.lineCap="round";
ctx.beginPath();ctx.moveTo(pair[1]-cell*2.7,pair[2]);
ctx.quadraticCurveTo(pair[1],pair[2]+cell*1.1,pair[1]+cell*2.7,pair[2]);ctx.stroke();
ctx.lineWidth=cell*1.25;
ctx.beginPath();ctx.moveTo(pair[1]+cell*2.0,pair[2]+2);
ctx.quadraticCurveTo(pair[1]+cell*2.7,lag.y-6,lag.x+cell*2.0,lag.y);ctx.stroke();
ctx.strokeStyle="#f2c14e";ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(lag.x+cell*1.8,lag.y+3);ctx.lineTo(lag.x+cell*3.4,lag.y+3);ctx.stroke();
ctx.restore();
});
}
}
function drawStationFx(ctx,t){
if(!fxState)return;
var idx=fxState.idx,motif=stationMotif(idx),k=fxState.t;
var c=mapPt(stationGeo(idx).c);
ctx.save();
if(motif==="train"){
var tx=lerp(c.x-150,c.x+150,clamp(k/1.5,0,1));
ctx.save();ctx.translate(tx,c.y+16);
ctx.shadowColor="rgba(90,60,28,.3)";ctx.shadowBlur=10;ctx.shadowOffsetY=4;
rr(ctx,-52,-15,104,27,13);ctx.fillStyle="#fff8ec";ctx.fill();
ctx.shadowColor="transparent";
rr(ctx,-52,-15,104,11,6);ctx.fillStyle="#3a6ea5";ctx.fill();
ctx.fillStyle="#d63a4e";ctx.fillRect(-52,6,104,4);
ctx.fillStyle="#274b73";
for(var i=0;i<6;i++){rr(ctx,-40+i*15,-1,10,7,2);ctx.fill()}
ctx.restore();
if(Math.random()<.6)spawnSteam(tx-44,c.y+2,1,18);
}else if(motif==="cinema"){
for(var i2=0;i2<14;i2++){
var lx=c.x-58+i2*9,ly=c.y-24+Math.sin(i2*.9)*2;
var on=k*7>i2;
ctx.save();if(on){ctx.shadowColor="rgba(255,205,90,.95)";ctx.shadowBlur=13}
ctx.fillStyle=on?"#ffd166":"rgba(180,150,110,.5)";
ctx.beginPath();ctx.arc(lx,ly,3.4,0,7);ctx.fill();ctx.restore();
}
for(var j=0;j<9;j++){
var ph=clamp(k*1.5-j*.07,0,1);
var bounce=Math.abs(Math.sin(ph*Math.PI*2))*(1-ph*.55);
var px=c.x-30+j*8+Math.sin(j*7)*4,py=c.y-34-bounce*34+ph*16;
drawBead(ctx,px,py,9,j%2?"#fff3d6":"#f6c453",1);
}
}else if(motif==="beach"){
for(var i3=0;i3<3;i3++){
var ph2=(k*.7+i3/3)%1;
ctx.strokeStyle="rgba(255,255,255,"+(.85*(1-ph2))+")";ctx.lineWidth=3.4;ctx.lineCap="round";
ctx.beginPath();
ctx.arc(c.x-6,c.y+30,16+ph2*52,Math.PI*1.08,Math.PI*1.72);ctx.stroke();
}
var gx=lerp(c.x-90,c.x+96,clamp(k/1.9,0,1)),gy=c.y-52+Math.sin(k*5)*6;
ctx.strokeStyle="#5b7a8c";ctx.lineWidth=2.6;ctx.lineCap="round";
var flap=Math.sin(k*16)*5;
ctx.beginPath();ctx.moveTo(gx-13,gy+flap);
ctx.quadraticCurveTo(gx-4,gy-6,gx,gy);
ctx.quadraticCurveTo(gx+4,gy-6,gx+13,gy+flap);ctx.stroke();
}else if(motif==="park"){
var lamp=mapPt([.692,.535]);
var g=ctx.createRadialGradient(lamp.x,lamp.y,2,lamp.x,lamp.y,64);
g.addColorStop(0,"rgba(255,220,140,.75)");g.addColorStop(1,"rgba(255,220,140,0)");
ctx.fillStyle=g;ctx.beginPath();ctx.arc(lamp.x,lamp.y,64,0,7);ctx.fill();
}else if(motif==="cabin"){
var win=mapPt([.735,.692]);
var g2=ctx.createRadialGradient(win.x,win.y,2,win.x,win.y,56);
g2.addColorStop(0,"rgba(255,196,110,.65)");g2.addColorStop(1,"rgba(255,196,110,0)");
ctx.fillStyle=g2;ctx.beginPath();ctx.arc(win.x,win.y,56,0,7);ctx.fill();
if(Math.random()<.5)spawnSteam(c.x+22,c.y-30,1,16);
}else if(motif==="city"){
var moonY=lerp(c.y-8,c.y-52,easeOut(clamp(k/1.6,0,1)));
ctx.save();ctx.shadowColor="rgba(255,236,190,.85)";ctx.shadowBlur=24;
ctx.fillStyle="#f7ead0";ctx.beginPath();ctx.arc(c.x+34,moonY,13,0,7);ctx.fill();ctx.restore();
ctx.fillStyle="rgba(38,44,84,.9)";ctx.beginPath();ctx.arc(c.x+41,moonY-5,11,0,7);ctx.fill();
for(var r=0;r<3;r++)for(var cc=0;cc<7;cc++){
if(k*9<r*7+cc)continue;
ctx.save();ctx.shadowColor="rgba(255,214,150,.9)";ctx.shadowBlur=8;
ctx.fillStyle="#ffd98a";
ctx.fillRect(c.x-52+cc*16,c.y-6+r*15,6,8);ctx.restore();
}
if(k>.9&&Math.random()<.06)burstFirework(c.x+(Math.random()-.5)*110,c.y-66);
}else if(motif==="hotpot"){
if(Math.random()<.42)spawnSteam(c.x+(Math.random()-.5)*36,c.y+2,1,26);
for(var b=0;b<7;b++){
var bp=(k*1.4+b/7)%1;
ctx.fillStyle="rgba(255,240,210,"+(.9*(1-bp))+")";
ctx.beginPath();ctx.arc(c.x-26+b*9,c.y+12-bp*16,2.6+bp*2.4,0,7);ctx.fill();
}
}else if(motif==="milktea"){
for(var p2=0;p2<6;p2++){
var pp=(k*1.8+p2/6)%1;
drawBead(ctx,c.x-14+p2*6,c.y-30-Math.abs(Math.sin(pp*Math.PI))*20,7.5,"#5f3620",1);
}
}
ctx.restore();
mapFx.forEach(function(p){
var age=p.life/p.max;
var px=p.x+p.vx*p.life+Math.sin(p.seed+p.life*3)*7;
var py=p.y+p.vy*p.life+(p.motif==="cabin"||p.motif==="milktea"?p.life*26:0);
ctx.save();ctx.globalAlpha=clamp(1-age,0,1)*.92;
if(p.motif==="milktea"){
ctx.fillStyle="#f7a8bc";ctx.translate(px,py);ctx.rotate(p.seed+p.life*2);
ctx.beginPath();ctx.ellipse(0,0,5.5,3.4,0,0,7);ctx.fill();
}else if(p.motif==="cabin"){
ctx.fillStyle="#ffffff";ctx.beginPath();ctx.arc(px,py,2.8,0,7);ctx.fill();
}else if(p.motif==="park"){
ctx.shadowColor="rgba(255,230,150,.95)";ctx.shadowBlur=11;
ctx.fillStyle="#ffe9a8";ctx.beginPath();ctx.arc(px,py,2.6,0,7);ctx.fill();
}else{
drawStar(ctx,px,py,4.6,"#ffd166");
}
ctx.restore();
});
}
function drawRewards(ctx,t){
if(flowersT>=0&&walkedTrail.length>4){
var cols=["#f28ba8","#f6c453","#ffffff","#f27d9d"];
var n=Math.min(26,Math.floor(walkedTrail.length/6));
for(var i=0;i<n;i++){
var p=walkedTrail[Math.floor(i/n*walkedTrail.length)];
var bloom=clamp(flowersT*1.6-i/n*.6,0,1);
if(bloom<=0)continue;
var ox=((i*37)%17)-8,oy=((i*23)%13)-4;
ctx.save();ctx.translate(p.x+ox,p.y+oy);ctx.scale(bloom,bloom);
for(var pt=0;pt<5;pt++){var a=pt/5*Math.PI*2;
ctx.fillStyle=cols[i%4];
ctx.beginPath();ctx.arc(Math.cos(a)*3.6,Math.sin(a)*3.6,2.9,0,7);ctx.fill()}
ctx.fillStyle="#f6c453";ctx.beginPath();ctx.arc(0,0,2.2,0,7);ctx.fill();
ctx.restore();
}
}
if(bridgeT>=0){
var b=mapPt([.440,.600]);
[-46,46].forEach(function(dx){
var lx=b.x+dx,ly=b.y-4;
var g=ctx.createRadialGradient(lx,ly,2,lx,ly,34*bridgeT+4);
g.addColorStop(0,"rgba(255,220,140,"+(.8*bridgeT)+")");
g.addColorStop(1,"rgba(255,220,140,0)");
ctx.fillStyle=g;ctx.beginPath();ctx.arc(lx,ly,36,0,7);ctx.fill();
ctx.fillStyle="#5b4a38";ctx.fillRect(lx-1.6,ly,3.2,12);
ctx.save();ctx.shadowColor="rgba(255,214,150,.95)";ctx.shadowBlur=12*bridgeT;
ctx.fillStyle="#ffe2a0";ctx.beginPath();ctx.arc(lx,ly-3,4.4,0,7);ctx.fill();ctx.restore();
ctx.strokeStyle="rgba(255,220,150,"+(.55*bridgeT)+")";ctx.lineWidth=2.4;ctx.lineCap="round";
for(var r=0;r<3;r++){
var wob=Math.sin(t*.003+r*1.7+dx)*4;
ctx.beginPath();ctx.moveTo(lx-7+wob,ly+20+r*8);
ctx.lineTo(lx+7+wob,ly+20+r*8);ctx.stroke();
}
});
}
}
function stationLabel(i,ctx){
var meta=CONFIG.photos[i],c=mapPt(stationGeo(i).c);
var month=(meta.label||"").split("·")[0].trim();
var name=MOTIF_NAMES[stationMotif(i)]||meta.place||"";
var text=(month?month+" ":"")+name;
var w=(ctx?ctx.measureText(text).width:text.length*12.5)+22;
return{x:clamp(c.x,w/2+6,W-w/2-6),y:c.y+34,w:w,text:text};
}
function drawStationLabels(ctx,t){
labelRects=[];
var suggest=suggestedStation();
ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";
ctx.font='700 12.5px "Songti SC","STSong","SimSun",serif';
for(var i=0;i<stationCount();i++){
var r=labelRects[i]=stationLabel(i,ctx),pw=r.w,ph=21,lx=r.x,ly=r.y;
var isSuggest=i===suggest&&!walk&&!charmed[i];
if(isSuggest)ly+=Math.sin(t*.004)*1.6;
ctx.save();
ctx.shadowColor="rgba(110,72,30,.28)";ctx.shadowBlur=7;ctx.shadowOffsetY=2.5;
rr(ctx,lx-pw/2,ly-ph/2,pw,ph,ph/2);
ctx.fillStyle=charmed[i]?"rgba(255,244,214,.97)":"rgba(255,252,244,.94)";ctx.fill();
ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
ctx.strokeStyle=isSuggest?"rgba(214,58,78,.85)":"rgba(185,138,78,.45)";
ctx.lineWidth=isSuggest?1.7:1.1;ctx.stroke();
ctx.fillStyle=charmed[i]?"#a03a2e":"#66452a";
ctx.fillText(r.text,lx+4,ly+.5);
if(charmed[i])drawStar(ctx,lx-pw/2+11,ly,4.6,"#e3b34e");
if(stationFinish[i]){
var bx=lx+pw/2-1,by=ly-ph/2+1;
ctx.beginPath();ctx.arc(bx,by,8,0,7);
ctx.fillStyle=stationFinish[i]==="glitter"?"#e8a13a":(stationFinish[i]==="towel"?"#d98ba0":"#d63a4e");ctx.fill();
ctx.strokeStyle="#fffdf4";ctx.lineWidth=1.6;ctx.stroke();
ctx.fillStyle="#fffdf4";ctx.font='700 9.5px "KaiTi","STKaiti",serif';
ctx.fillText(stationFinish[i]==="glitter"?"闪":(stationFinish[i]==="towel"?"巾":"亮"),bx,by+.5);
}
else{
ctx.fillStyle=isSuggest?"#d63a4e":"#d9a0ae";
ctx.beginPath();ctx.arc(lx-pw/2+11,ly,3.1,0,7);ctx.fill();
}
ctx.restore();
}
ctx.restore();
}
function drawMap(ctx,t){
drawFabric(ctx,t);
if(!mapPatches)buildMapLayers();
ctx.save();
if(mapZoom!==1&&mapZoomC){
ctx.translate(mapZoomC.x,mapZoomC.y);ctx.scale(mapZoom,mapZoom);
ctx.translate(-mapZoomC.x,-mapZoomC.y);
}
if(mapDesat){
ctx.save();ctx.translate(0,9);
ctx.shadowColor="rgba(110,72,30,.30)";ctx.shadowBlur=18;
islandPath(ctx);ctx.fillStyle="rgba(120,90,55,.35)";ctx.fill();ctx.restore();
ctx.save();islandPath(ctx);ctx.clip();
ctx.drawImage(mapDesat,MAP.x,MAP.y,MAP.w,MAP.h);
if(fullFade>0){
ctx.save();ctx.globalAlpha=fullFade;
ctx.drawImage(mapColor,MAP.x,MAP.y,MAP.w,MAP.h);ctx.restore();
ctx.save();ctx.globalAlpha=fullFade*.14;
var wg=ctx.createRadialGradient(W/2,MAP.y+MAP.h*.45,40,W/2,MAP.y+MAP.h*.45,MAP.w*.72);
wg.addColorStop(0,"rgba(255,224,150,.9)");wg.addColorStop(1,"rgba(255,224,150,0)");
ctx.fillStyle=wg;ctx.fillRect(MAP.x,MAP.y,MAP.w,MAP.h);ctx.restore();
}
var plaza=mapPatches[0];
ctx.save();ctx.globalAlpha=.68;
ctx.drawImage(plaza.cv,plaza.x,plaza.y,plaza.w,plaza.h);ctx.restore();
var suggest=suggestedStation();
for(var i=0;i<stationCount();i++){
var patch=patchFor(i);
var lit=charmed[i]||previewLit===i;
if(lit){
ctx.save();
if(previewLit===i&&!charmed[i])ctx.globalAlpha=.55+.45*flashT;
ctx.drawImage(patch.cv,patch.x,patch.y,patch.w,patch.h);
ctx.restore();
}else if(i===suggest&&!walk){
ctx.save();ctx.globalAlpha=.10+.06*Math.sin(t*.0032);
ctx.drawImage(patch.cv,patch.x,patch.y,patch.w,patch.h);ctx.restore();
}
if(charmed[i]){
var stop=mapPt(stationGeo(i).stop);
drawStar(ctx,stop.x+24,stop.y-8,6.5,"#e3b34e");
}
if(flashStation===i&&flashT<1){
var c=mapPt(stationGeo(i).c);
ctx.save();ctx.globalAlpha=(1-flashT)*.30;
var g=ctx.createRadialGradient(c.x,c.y,4,c.x,c.y,58);
g.addColorStop(0,"rgba(255,232,170,.95)");g.addColorStop(1,"rgba(255,232,170,0)");
ctx.fillStyle=g;ctx.beginPath();ctx.arc(c.x,c.y,58,0,7);ctx.fill();ctx.restore();
}
}
if(suggest>=0&&!walk&&!fxState&&fullFade<1){
var sc=mapPt(stationGeo(suggest).c);
var starOff={train:-52,milktea:-58,hotpot:-48,cinema:-52,beach:-42,park:-34,cabin:-48,city:-40};
var bobY=sc.y+(starOff[stationMotif(suggest)]||-44)+Math.sin(t*.004)*3.5;
var starX=sc.x+(stationMotif(suggest)==="park"?-30:0);
ctx.save();ctx.shadowColor="rgba(255,205,90,.9)";ctx.shadowBlur=13;
drawStar(ctx,starX,bobY,9+Math.sin(t*.004)*1.4,"#f2c14e");ctx.restore();
}
footprints.forEach(function(f){
ctx.save();ctx.globalAlpha=clamp(.5-f.life*.18,0,.5);
ctx.fillStyle="#a9744a";
ctx.beginPath();ctx.ellipse(f.x,f.y,3.4,4.6,.3,0,7);ctx.fill();ctx.restore();
});
drawRewards(ctx,t);
drawStationFx(ctx,t);
if(qaFreeze&&walk&&walk.pts.length>1){
ctx.save();ctx.setLineDash([2,7]);ctx.lineCap="round";
ctx.strokeStyle="rgba(214,58,78,.85)";ctx.lineWidth=3.4;
ctx.beginPath();ctx.moveTo(charPos.x,charPos.y);
for(var qi2=walk.seg;qi2<walk.pts.length;qi2++)
ctx.lineTo(walk.pts[qi2].p.x,walk.pts[qi2].p.y);
ctx.stroke();ctx.setLineDash([]);
var destP=walk.pts[walk.pts.length-1].p;
ctx.fillStyle="#d63a4e";ctx.beginPath();ctx.arc(destP.x,destP.y,5,0,7);ctx.fill();
ctx.restore();
}
plantedFlowers.forEach(function(fl){
ctx.save();ctx.translate(fl.x,fl.y);
ctx.strokeStyle="rgba(90,140,80,.85)";ctx.lineWidth=2;ctx.lineCap="round";
ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(2,-7,0,-13);ctx.stroke();
for(var pi=0;pi<5;pi++){var pa=pi/5*Math.PI*2-Math.PI/2;
drawBead(ctx,Math.cos(pa)*6,-16+Math.sin(pa)*6,7.5,fl.color,1)}
drawBead(ctx,0,-16,6.5,"#f6c453",1);
ctx.restore();
});
var bp2=mapPt([.440,.600]);
var bridgeNear=clamp(1-Math.hypot(charPos.x-bp2.x,(charPos.y-bp2.y)*1.5)/64,0,1);
if(bridgeNear>0){
ctx.save();ctx.globalAlpha=bridgeNear;
for(var bi=0;bi<=20;bi++){
var bk=bi/20,bx=lerp(bp2.x-44,bp2.x+44,bk);
var by=bp2.y+12-Math.sin(bk*Math.PI)*13;
drawBead(ctx,bx,by,6.2,bi%2?"#a9744a":"#c08d58",1);
if(bi%4===0)drawBead(ctx,bx,by+7,5.6,"#8d5c36",1);
}
ctx.restore();
}
ctx.restore();
islandPath(ctx);
ctx.strokeStyle="rgba(150,110,64,.28)";ctx.lineWidth=2;ctx.stroke();
}else if(mapFailed){
ctx.save();islandPath(ctx);ctx.fillStyle="rgba(255,248,232,.75)";ctx.fill();
ctx.strokeStyle="rgba(150,110,64,.4)";ctx.lineWidth=2;ctx.stroke();ctx.restore();
ctx.save();ctx.textAlign="center";ctx.fillStyle="#66452a";
ctx.font='700 15px "Songti SC","STSong",serif';
ctx.fillText("地图没加载出来，点地点名字也能去",W/2,MAP.y+18);
var rw=Math.min(W-70,250);mapRetryRect={x:(W-rw)/2,y:MAP.y+30,w:rw,h:38};
rr(ctx,mapRetryRect.x,mapRetryRect.y,rw,38,19);ctx.fillStyle="#d63a4e";ctx.fill();
ctx.fillStyle="#fffdf4";ctx.font='16px "KaiTi","STKaiti",serif';ctx.textBaseline="middle";
ctx.fillText("重试加载地图",W/2,mapRetryRect.y+20);ctx.restore();
}else{
ctx.save();
ctx.globalAlpha=.7+.3*Math.sin(t*.004);
drawHeartBead(ctx,W/2,H/2-46,54,0);
for(var di3=0;di3<3;di3++){
ctx.globalAlpha=.35+.55*Math.abs(Math.sin(t*.004+di3*1.05));
drawBead(ctx,W/2+(di3-1)*24,H/2-2,11,"#e75480",0);
}
ctx.restore();
ctx.fillStyle="#8a6238";ctx.font='17px "KaiTi","STKaiti",serif';
ctx.textAlign="center";ctx.fillText("地图正在熨平…",W/2,H/2+38);
}
if(mapDesat||mapFailed)drawStationLabels(ctx,t);
ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
drawRope(ctx,t);ctx.restore();
if(mapDesat||mapFailed)drawMapChars(ctx,t);
ctx.restore();
drawPreview(ctx);
var jp=jarPos(),js=jarScale();
var full=charmedCount()>=stationCount();
if(jarPhase==="ready")jp={x:jp.x,y:jp.y+Math.sin(t*.0022)*5};
if(full||jarGlow>0){
var gr=(jarPhase==="ready"||jarPhase==="erupt"?150:74);
var gg=ctx.createRadialGradient(jp.x,jp.y,4,jp.x,jp.y,gr);
gg.addColorStop(0,"rgba(255,220,140,"+(.42+.18*Math.sin(t*.003))+")");
gg.addColorStop(1,"rgba(255,220,140,0)");
ctx.fillStyle=gg;ctx.beginPath();ctx.arc(jp.x,jp.y,gr,0,7);ctx.fill();
}
drawJar(ctx,jp.x,jp.y,js,t,full,
{shake:0,cork:jarPhase==="erupt"?corkT:0,
fill:jarPhase==="corner"?-6:-16});
if(jarPhase==="absorb"){
absorbFx.forEach(function(f){
if(f.done||f.t<0)return;
var k=clamp(f.t/f.dur,0,1),e=k*k*(3-2*k);
var mx=(f.sx+jp.x)/2+(f.sy-jp.y)*.16,my=(f.sy+jp.y-40)/2-70;
var fx3=lerp(lerp(f.sx,mx,e),lerp(mx,jp.x,e),e);
var fy3=lerp(lerp(f.sy,my,e),lerp(my,jp.y-40,e),e);
if(f.kind==="charm"){
ctx.save();ctx.shadowColor="rgba(255,205,90,.85)";ctx.shadowBlur=14;
drawMotifIcon(ctx,stationMotif(f.idx),fx3,fy3,46*(1-e*.72));
ctx.restore();
}else{
ctx.save();ctx.shadowColor=f.color;ctx.shadowBlur=10;
drawBead(ctx,fx3,fy3,9*(1-e*.4),f.color,1);ctx.restore();
}
});
}
if(jarPhase==="ready"){
drawTapPrompt(ctx,t,"点一下豆罐，放烟花迎 2027",Math.max(168,jp.y-52*js-46));
}else if(full&&jarPhase==="corner"){
drawTapPrompt(ctx,t,"点一下豆罐，放烟花迎 2027",H*.30);
}
if(jarPhase==="erupt"){
ctx.save();ctx.fillStyle="rgba(18,14,38,"+clamp(jarPhaseT*.62,0,.84)+")";
ctx.fillRect(0,0,W,H);ctx.restore();
drawJar(ctx,jp.x,jp.y,js,t,true,{shake:clamp(1-jarPhaseT,0,1)*.7,cork:corkT,fill:-16});
eruptFx.forEach(function(ep){
var a=clamp(1-ep.life/ep.max,0,1);
ctx.save();ctx.globalAlpha=a;ctx.shadowColor=ep.color;ctx.shadowBlur=12;
drawBead(ctx,ep.x,ep.y,ep.r*2.1,ep.color,1);ctx.restore();
});
drawFireworks(ctx,1/60);
}
}
function goStation(idx){
stopAuto();
var stop=mapPt(stationGeo(idx).stop);
if(!walk&&Math.hypot(charPos.x-stop.x,charPos.y-stop.y)<14){
previewLit=idx;flashStation=idx;flashT=0;startStationFx(idx);
showBubble("girl","就在这儿，再看一眼",1800);
}else startWalk(idx);
}
function mapTap(p){
if(jarPhase==="ready"){startEruption();return}
if(walk){arriveStation(walk.target);return}
if(mapFailed&&mapRetryRect&&p.x>=mapRetryRect.x&&p.x<=mapRetryRect.x+mapRetryRect.w&&p.y>=mapRetryRect.y&&p.y<=mapRetryRect.y+mapRetryRect.h){
mapFailed=false;mapLoadStarted=false;mapPatches=null;startMapLoad();AudioFX.click();return}
var px=p.x,py=p.y,labelIdx=-1,bestIdx=-1,bestD=64;
if(mapZoom!==1&&mapZoomC){
px=mapZoomC.x+(p.x-mapZoomC.x)/mapZoom;
py=mapZoomC.y+(p.y-mapZoomC.y)/mapZoom;
}
for(var i=0;i<stationCount();i++){
var r=labelRects[i]||stationLabel(i),c=mapPt(stationGeo(i).c);
var d=Math.hypot(px-c.x,(py-c.y)*1.35);
if(d<bestD){bestD=d;bestIdx=i}
if(Math.abs(px-r.x)<=r.w/2+4&&Math.abs(py-r.y)<=15.5){labelIdx=i;break}}
if(charmFly){var q=labelIdx>=0?labelIdx:bestIdx;if(q>=0){queuedStation=q;setHint("挂好就去"+(MOTIF_NAMES[stationMotif(q)]||"那里"))}return}
if(jarPhase==="full"||jarPhase==="absorb"||jarPhase==="rise"||jarPhase==="erupt")return;
var jp=jarPos();
if(Math.hypot(p.x-jp.x,p.y-jp.y)<56){
if(charmedCount()>=stationCount())startFullSequence();
else showBubble("boy","还差 "+(stationCount()-charmedCount())+" 枚挂件呢",2200);
return}
if(p.y>52&&p.y<162){
var best=-1,bd=1e12;
for(var i=0;i<stationCount();i++){
var slot=ropeSlotPos(i);
var d=Math.hypot(p.x-slot.x,p.y-(slot.y+charmDrop(i)));
if(d<bd){bd=d;best=i}
}
ropePress={idx:best,startT:performance.now(),startX:p.x,startY:p.y,swiped:false,lastX:p.x};
return;
}
if(labelIdx>=0){goStation(labelIdx);return}
if(!walk&&charPos&&Math.hypot(p.x-charPos.x,p.y-(charPos.y-26))<54){
tieTieCount++;mapCharHopT=1;
spawnSparkles(charPos.x,charPos.y-52,16);
AudioFX.pop();if(navigator.vibrate)navigator.vibrate(12);
var lines=[["girl","贴贴！再摸一下也行"],["boy","她一贴贴，我就没办法"],["girl","这一年，谢谢你陪我们走"],["boy","2027 也这样贴着走"]];
var ln=lines[(tieTieCount-1)%lines.length];showBubble(ln[0],ln[1],2300);
return}
if(bestIdx>=0){
goStation(bestIdx);
}else if(py>MAP.y&&py<MAP.y+MAP.h){
var inIsland=false;
for(var ii=0,jj=ISLAND_POLY.length-1;ii<ISLAND_POLY.length;jj=ii++){
var a2=mapPt(ISLAND_POLY[ii]),b2=mapPt(ISLAND_POLY[jj]);
if((a2.y>py)!==(b2.y>py)&&px<(b2.x-a2.x)*(py-a2.y)/(b2.y-a2.y)+a2.x)inIsland=!inIsland;
}
if(!inIsland){showBubble("girl","种在岛上才开花哦",1700);return}
if(plantedFlowers.length>=28){if(!flowerCapShown){flowerCapShown=true;showBubble("girl","花园满啦，28 朵刚刚好",2000)}return}
var fcols=["#f28ba8","#f2c14e","#b9a7d9","#8fd0c2","#e75480"];
plantedFlowers.push({x:px,y:py,color:fcols[plantedFlowers.length%5]});
spawnSparkles(px,py-14,10);AudioFX.pop();
if(navigator.vibrate)navigator.vibrate(10);
if(plantedFlowers.length===1)showBubble("girl","这朵豆豆花，种在这一年里",2400);
else if(plantedFlowers.length===5)showBubble("boy","路边都开满啦，像我们走过的路",2400);
else if(plantedFlowers.length===10)showBubble("girl","十朵啦，2027 的花园先开张",2400);
}
}
function mapPointerMove(p){
if(ropePress){
var dx=p.x-ropePress.lastX;ropePress.lastX=p.x;
if(Math.abs(p.x-ropePress.startX)>22)ropePress.swiped=true;
if(ropePress.swiped){
previewIdx=-1;
for(var i=0;i<stationCount();i++){
if(!charmed[i])continue;
var slot=ropeSlotPos(i);
var fall=clamp(1-Math.abs(p.x-slot.x)/130,0,1);
if(fall>0&&charmSwing[i])charmSwing[i].vel+=dx*.034*fall;
}
}else if(previewIdx>=0){
var best=-1,bd=1e12;
for(var j=0;j<stationCount();j++){
if(!charmed[j])continue;
var d=Math.abs(p.x-ropeSlotPos(j).x);
if(d<bd){bd=d;best=j}
}
if(best>=0&&best!==previewIdx){previewIdx=best;ropePress.idx=best;AudioFX.click()}
}
}
}
function mapPointerUp(p){
pointer.jarHold=false;
if(ropePress){
var rp=ropePress;ropePress=null;
var wasPreview=previewIdx>=0;previewIdx=-1;
if(rp.swiped||wasPreview)return;
var idx=rp.idx;
if(idx>=0&&charmed[idx]){
stopAuto();
flashStation=idx;flashT=0;
if(charmSwing[idx])charmSwing[idx].vel+=1.6;
var stop=mapPt(stationGeo(idx).stop);
if(!walk&&Math.hypot(charPos.x-stop.x,charPos.y-stop.y)<14){
previewLit=idx;startStationFx(idx);
}else startWalk(idx);
}else if(idx>=0&&absorbed[idx]){
showBubble("girl","这枚已经收进豆罐啦",1700);
}else if(idx>=0){
showBubble("girl","这枚还没收集到呢",1700);
}
}
}
