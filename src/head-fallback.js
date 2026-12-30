/* 首屏小人已内嵌进 HTML（零图片请求）；旧内核解不了 webp 时换内嵌 jpg，再不行换拼豆剪影，绝不空白 */
window.__heroErr=function(el){
if(el.dataset&&el.dataset.fb){var fb=el.dataset.fb;el.removeAttribute("data-fb");
el.dataset.jpgFb="1";el.classList.add("jpgFb");el.src=fb;return}
el.onerror=null;
var girl=el.id==="heroGirl";
var svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 340'>"
+"<circle cx='100' cy='86' r='58' fill='"+(girl?"#f2a7bb":"#dcc09a")+"'/>"
+"<path d='M42 92a58 58 0 0 1 116 0l-6-34a58 46 0 0 0-104 0z' fill='#4a3428'/>"
+"<circle cx='80' cy='92' r='6' fill='#4a3428'/><circle cx='120' cy='92' r='6' fill='#4a3428'/>"
+"<path d='M84 116q16 12 32 0' stroke='#4a3428' stroke-width='5' fill='none' stroke-linecap='round'/>"
+(girl?"<path d='M100 150 L52 268 Q100 288 148 268 Z' fill='#f28ba8'/>"
      :"<rect x='58' y='148' width='84' height='92' rx='16' fill='#dcc09a'/><rect x='66' y='238' width='28' height='62' fill='#34343a'/><rect x='106' y='238' width='28' height='62' fill='#34343a'/>")
+"<text x='100' y='326' text-anchor='middle' font-size='21' fill='#8a6238' font-family='sans-serif'>小人马上到</text></svg>";
el.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
};
