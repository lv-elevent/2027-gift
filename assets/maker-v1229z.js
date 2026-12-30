/* maker 面板：仅 ?maker=1 时由主页面动态加载，客户版首屏不下载 */
(function(){
var st=document.createElement("style");
st.textContent="#maker{position:absolute;inset:auto 12px calc(12px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))) 12px;z-index:60;max-height:72%;overflow:auto;background:rgba(255,251,240,.97);border-radius:18px;padding:16px;box-shadow:0 24px 50px rgba(90,55,20,.4);display:none;color:#5f4126;font-size:14px}\nbody.maker #maker{display:block}\n#maker h3{margin:0 0 10px;font-family:\"Songti SC\",\"STSong\",\"SimSun\",serif;letter-spacing:.14em}\n#maker label{display:block;margin:9px 0 3px;color:#8a6238}\n#maker input[type=text],#maker textarea,#maker select{width:100%;padding:9px;border:1px solid #d9bd8f;border-radius:10px;background:#fff;font:inherit}\n#maker .row{display:flex;gap:10px}#maker .row>div{flex:1}\n#maker button{margin:12px 8px 0 0;padding:10px 16px;border:0;border-radius:999px;background:#d63a4e;color:#fff;font:inherit;cursor:pointer}\n#maker button.ghost{background:#efe0c4;color:#6d4c2a}\n#makerPreview{max-width:120px;border-radius:10px;margin-top:8px;display:none}";
document.head.appendChild(st);
var wrap=document.createElement("div");
wrap.innerHTML="<div id=\"maker\">\n    <h3>卖家接单 · maker</h3>\n    <label>两人名字（木牌）</label><input type=\"text\" id=\"mkNames\">\n    <label>编辑第几站（逐站换图/文案/地点造型）</label><select id=\"mkPhotoIdx\"></select>\n    <label>地点造型（motif）</label><select id=\"mkMotif\">\n      <option value=\"train\">火车站</option><option value=\"milktea\">奶茶店</option>\n      <option value=\"hotpot\">火锅亭</option><option value=\"cinema\">电影院</option>\n      <option value=\"beach\">海边</option><option value=\"park\">公园</option>\n      <option value=\"cabin\">雪夜小木屋</option><option value=\"city\">夜晚城市</option></select>\n    <div class=\"row\"><div><label>日期签</label><input type=\"text\" id=\"mkLabel\"></div>\n    <div><label>地点</label><input type=\"text\" id=\"mkPlace\"></div></div>\n    <label>悄悄话（这块砖背面）</label><textarea id=\"mkWhisper\" rows=\"2\"></textarea>\n    <label>结尾信</label><textarea id=\"mkLetter\" rows=\"4\"></textarea>\n    <div class=\"row\">\n      <div><label>她的发色</label><input type=\"color\" id=\"mkGirlHair\"></div>\n      <div><label>她的裙色</label><input type=\"color\" id=\"mkGirlDress\"></div>\n      <div><label>他的外套</label><input type=\"color\" id=\"mkBoyTop\"></div>\n    </div>\n    <label>这一站的客户照片（自动压缩预览）</label><input type=\"file\" id=\"mkFile\" accept=\"image/*\">\n    <img id=\"makerPreview\" alt=\"压缩预览\">\n    <label>导入配置 JSON（粘贴导出内容，或选文件）</label>\n    <textarea id=\"mkImportText\" rows=\"4\" placeholder=\"把导出的 JSON 粘贴到这里\"></textarea>\n    <input type=\"file\" id=\"mkImportFile\" accept=\"application/json,.json\">\n    <div id=\"mkStatus\" style=\"margin-top:8px;color:#8a6238\"></div>\n    <div><button id=\"mkApply\">应用预览</button><button id=\"mkImport\">导入并生效</button><button id=\"mkExport\" class=\"ghost\">导出配置 JSON</button><button id=\"mkClose\" class=\"ghost\">收起</button></div>\n  </div>";
document.getElementById("stage").appendChild(wrap.firstElementChild);
/* ================= 卖家 maker ================= */
function initMaker(){
  if(!makerMode)return;
  var mkIdx=currentPhoto;
  function fillPhotoFields(){
    $("mkMotif").value=CONFIG.photos[mkIdx].motif||"city";
    $("mkLabel").value=CONFIG.photos[mkIdx].label;
    $("mkPlace").value=CONFIG.photos[mkIdx].place;
    $("mkWhisper").value=CONFIG.photos[mkIdx].whisper;
  }
  function buildPhotoOptions(){
    var sel=$("mkPhotoIdx");sel.innerHTML="";
    CONFIG.photos.forEach(function(ph,i){
      var o=document.createElement("option");o.value=i;
      o.textContent="第 "+(i+1)+" 站 · "+ph.label;sel.appendChild(o)});
    sel.value=mkIdx;fillPhotoFields();
  }
  $("mkPhotoIdx").addEventListener("change",function(){
    mkIdx=parseInt(this.value,10)||0;fillPhotoFields()});
  $("mkNames").value=CONFIG.names;
  $("mkLetter").value=CONFIG.premium.finalLetter;
  buildPhotoOptions();
  $("mkGirlHair").value=CONFIG.girl.hairColor;
  $("mkGirlDress").value=CONFIG.girl.dressColor;
  $("mkBoyTop").value=CONFIG.boy.topColor;
  $("mkApply").addEventListener("click",function(){
    CONFIG.names=$("mkNames").value||CONFIG.names;
    CONFIG.photos[mkIdx].motif=$("mkMotif").value;
    CONFIG.photos[mkIdx].label=$("mkLabel").value||CONFIG.photos[mkIdx].label;
    CONFIG.photos[mkIdx].place=$("mkPlace").value||CONFIG.photos[mkIdx].place;
    CONFIG.photos[mkIdx].whisper=$("mkWhisper").value;
    CONFIG.premium.finalLetter=$("mkLetter").value;
    buildPhotoOptions();
    CONFIG.girl.hairColor=$("mkGirlHair").value;
    CONFIG.girl.dressColor=$("mkGirlDress").value;
    CONFIG.boy.topColor=$("mkBoyTop").value;
    spriteCache={};charSpriteCache={};charHeatSprite={};charTintCache={};charSampleCache={};if(window.__hideHero)window.__hideHero();
    $("plaque").textContent=CONFIG.names+" · 2026";
    $("backText").textContent=CONFIG.photos[currentPhoto].whisper;
    if(mkIdx===currentPhoto)$("caption").textContent=CONFIG.photos[currentPhoto].label;
    drawCompanions();
    if(state==="place")setHint(recipientName()+"，把最后三颗心放进我们中间");
  });
  $("mkFile").addEventListener("change",function(){
    var file=this.files&&this.files[0];if(!file)return;
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){
      var sc=Math.min(1,900/Math.max(img.naturalWidth,img.naturalHeight));
      var cv=document.createElement("canvas");
      cv.width=Math.round(img.naturalWidth*sc);cv.height=Math.round(img.naturalHeight*sc);
      cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
      var data=cv.toDataURL("image/jpeg",.82);
      var pv=$("makerPreview");pv.src=data;pv.style.display="block";
      CONFIG.photos[mkIdx].src=data;
      var ni=new Image();ni.onload=function(){photoImgs[mkIdx]=ni;delete miniCache[mkIdx+"_bead"];delete miniCache[mkIdx+"_done"];
        if(state==="module2"&&mkIdx===currentPhoto)resetCard(currentPhoto,false)};
      ni.src=data;URL.revokeObjectURL(url);
    };
    img.src=url;
  });
  $("mkExport").addEventListener("click",function(){
    var text=JSON.stringify(CONFIG,null,2);
    $("mkImportText").value=text;
    var blob=new Blob([text],{type:"application/json"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download="pingdou-config.json";a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
    $("mkStatus").textContent="已导出，也已填到导入框，可复制保存";
  });
  function applyConfig(cfg){
    if(!cfg||typeof cfg!=="object")throw new Error("不是配置对象");
    if(typeof cfg.names==="string"&&cfg.names)CONFIG.names=cfg.names;
    ["girl","boy"].forEach(function(who){
      if(cfg[who]&&typeof cfg[who]==="object")
        Object.keys(CONFIG[who]).forEach(function(k){
          if(cfg[who][k]!==undefined)CONFIG[who][k]=cfg[who][k]});
    });
    if(Array.isArray(cfg.photos)&&cfg.photos.length){
      CONFIG.photos=cfg.photos.map(function(ph,i){
        var base=CONFIG.photos[i]||CONFIG.photos[0];
        return {src:ph.src||base.src,motif:ph.motif||base.motif,label:ph.label||base.label,place:ph.place||base.place,
          whisper:ph.whisper||base.whisper,
          bubble:Array.isArray(ph.bubble)?ph.bubble:base.bubble};
      });
      currentPhoto=clamp(currentPhoto,0,CONFIG.photos.length-1);
    }
    if(typeof cfg.defaultPhoto==="number")
      CONFIG.defaultPhoto=clamp(cfg.defaultPhoto,0,CONFIG.photos.length-1);
    if(cfg.premium&&typeof cfg.premium==="object")
      Object.keys(CONFIG.premium).forEach(function(k){
        if(cfg.premium[k]!==undefined)CONFIG.premium[k]=cfg.premium[k]});
    spriteCache={};miniCache={};glowCanvas=null;revealedSet={};charmed={};pendingCharm=-1;
    photoImgs=CONFIG.photos.map(function(){return null});
    $("plaque").textContent=CONFIG.names+" · 2026";
    $("mkNames").value=CONFIG.names;
    $("mkLetter").value=CONFIG.premium.finalLetter;
    mkIdx=clamp(mkIdx,0,CONFIG.photos.length-1);buildPhotoOptions();
    $("mkGirlHair").value=CONFIG.girl.hairColor;
    $("mkGirlDress").value=CONFIG.girl.dressColor;
    $("mkBoyTop").value=CONFIG.boy.topColor;
    charSpriteCache={};charHeatSprite={};charTintCache={};charSampleCache={};
    if(devMode){$("thumbRow").innerHTML="";buildThumbs()}
    preload();
    drawCompanions();
    if(state==="module2")resetCard(currentPhoto,false);
    else if(state==="place")setHint(recipientName()+"，把最后三颗心放进我们中间");
  }
  function importFromText(text){
    try{
      applyConfig(JSON.parse(text));
      $("mkStatus").textContent="导入成功，配置已生效";
      AudioFX.unlock();AudioFX.click();
    }catch(err){
      $("mkStatus").textContent="导入失败："+err.message+"，请检查 JSON";
    }
  }
  $("mkImport").addEventListener("click",function(){
    importFromText($("mkImportText").value);
  });
  $("mkImportFile").addEventListener("change",function(){
    var file=this.files&&this.files[0];if(!file)return;
    var reader=new FileReader();
    reader.onload=function(){
      $("mkImportText").value=String(reader.result||"");
      importFromText($("mkImportText").value);
    };
    reader.onerror=function(){$("mkStatus").textContent="文件读取失败，请粘贴 JSON 导入"};
    reader.readAsText(file);
  });
  $("mkClose").addEventListener("click",function(){document.body.classList.remove("maker")});
}

initMaker();
})();
