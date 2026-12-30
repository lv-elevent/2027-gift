var CONFIG={
names:"林屿 & 苏晚",
girl:{hair:"ponytail",hairColor:"#33261f",topColor:"#fff3df",dressColor:"#f28ba8",glasses:false,pet:null},
boy:{hair:"short",hairColor:"#2e2420",topColor:"#dcc09a",pantsColor:"#34343a",glasses:false,pet:null},
photos:[
{src:"assets/sel01-train-v1229z.webp",motif:"train",label:"1月 · 出发",place:"城东火车站",whisper:"抱了很久，广播喊了三遍才松手。下次见面，不许再隔这么久了。",bubble:["girl","再抱一分钟"]},
{src:"assets/sel02-milktea-v1229z.webp",motif:"milktea",label:"3月 · 奶茶店",place:"学校后门那家小店",whisper:"你那杯永远比我的甜。后来每次点单，我都先尝你的。",bubble:["boy","碰一下"]},
{src:"assets/sel03-hotpot-v1229z.webp",motif:"hotpot",label:"4月 · 火锅亭",place:"宿舍楼下的老火锅",whisper:"毛肚涮八秒是你教的，冰饮碰杯也是你先举的。",bubble:["boy","八秒，好了"]},
{src:"assets/sel04-cinema-v1229z.webp",motif:"cinema",label:"5月 · 电影院",place:"老城区的单厅影院",whisper:"电影演了什么我忘了，就记得爆米花你一桶我一桶。",bubble:["girl","你一桶我一桶"]},
{src:"assets/sel05-beach-v1229z.webp",motif:"beach",label:"7月 · 海边",place:"坐了两小时车的那片海",whisper:"日落的时候你没说话，就把手牵紧了一点。我懂了。",bubble:["girl","看，日落"]},
{src:"assets/sel06-park-v1229z.webp",motif:"park",label:"10月 · 公园",place:"河边步道",whisper:"你走路总晃手，晃着晃着，就把我手晃进你手里了。",bubble:["girl","牵紧点"]},
{src:"assets/sel07-snownight-v1229z.webp",motif:"cabin",label:"12月 · 雪夜",place:"山脚下那间木屋",whisper:"雪下得那么大，你把我帽子上的雪拍掉，又抱得更紧了。",bubble:["boy","冷不冷"]},
{src:"assets/sel08-newyear-v1229z.webp",motif:"city",label:"12月31日 · 跨年夜",place:"跨年夜的江边",whisper:"烟花亮起来的时候我许了愿，没告诉你。其实就是明年还这样。",bubble:["boy","新年快乐"]}
],
defaultPhoto:3,
keepsakePhoto:3,
premium:{voiceLetter:"",finalLetter:"苏晚：\n这一年攒下的，\n不只是一张张照片。\n是你那杯更甜的奶茶，\n雪夜里拍掉帽子上的雪，\n还有每次牵手，你都牵紧一点。\n2027 的第一张合照，\n位置我留好了。\n下一年，还要一起。",keepsakeCard:true}
};
/* 配置页分享链接：#c=<base64url(JSON)>，无 hash 时行为与原版完全一致 */
try{var __m=location.hash.match(/#c=([A-Za-z0-9\-_]+)/);
if(__m){var __b=__m[1].replace(/-/g,"+").replace(/_/g,"/");
while(__b.length%4)__b+="=";
var __cfg=JSON.parse(decodeURIComponent(escape(atob(__b))));
if(__cfg&&typeof __cfg==="object"){
if(typeof __cfg.names==="string"&&__cfg.names)CONFIG.names=__cfg.names;
["girl","boy"].forEach(function(w){if(__cfg[w])Object.keys(CONFIG[w]).forEach(function(k){if(__cfg[w][k]!==undefined)CONFIG[w][k]=__cfg[w][k]})});
if(Array.isArray(__cfg.photos)&&__cfg.photos.length)CONFIG.photos=__cfg.photos.slice(0,8).map(function(ph,i){
var base=CONFIG.photos[i]||CONFIG.photos[0];ph=ph||{};
return{src:ph.src||base.src,motif:ph.motif||base.motif,label:ph.label||base.label,place:ph.place||base.place,
whisper:ph.whisper!==undefined?ph.whisper:base.whisper,bubble:Array.isArray(ph.bubble)?ph.bubble:base.bubble}});
if(typeof __cfg.defaultPhoto==="number")CONFIG.defaultPhoto=Math.max(0,Math.min(CONFIG.photos.length-1,__cfg.defaultPhoto));
if(typeof __cfg.keepsakePhoto==="number")CONFIG.keepsakePhoto=Math.max(0,Math.min(CONFIG.photos.length-1,__cfg.keepsakePhoto));
if(__cfg.premium&&typeof __cfg.premium.finalLetter==="string")CONFIG.premium.finalLetter=__cfg.premium.finalLetter;
}}}catch(e){}
