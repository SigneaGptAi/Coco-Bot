const catalogs = [
  {name:"Abbigliamento",desc:"T-shirt e felpe",icon:"👔",url:"https://coco-txu.x.yupoo.com/albums"},
  {name:"Borse",desc:"Collezione borse",icon:"👜",url:"https://huzha.x.yupoo.com/categories/"},
  {name:"Scarpe",desc:"Calzature e sneakers",icon:"👟",url:"https://huang1603.x.yupoo.com/categories/"},
  {name:"Orologi",desc:"Catalogo orologi",icon:"⌚",url:"https://coco-watch.x.yupoo.com/"},
  {name:"Occhiali",desc:"Occhiali e montature",icon:"🕶️",url:"https://huzha.x.yupoo.com/categories/5110531"},
  {name:"Gioielli",desc:"Accessori e gioielli",icon:"💎",url:"https://huzha.x.yupoo.com/categories/5110474"},
  {name:"Uomo",desc:"Abbigliamento uomo",icon:"🚹",url:"https://coco-man.x.yupoo.com/categories"},
  {name:"Catalogo uomo completo",desc:"Collezione completa uomo",icon:"🧥",url:"https://shop00288483.wgstores.com"},
  {name:"Catalogo donna completo",desc:"Collezione completa donna",icon:"👗",url:"https://ladycoco.wgstores.com"}
];
const grid=document.getElementById("catalogGrid");
const section=document.getElementById("viewerSection");
const frame=document.getElementById("catalogFrame");
const title=document.getElementById("viewerTitle");
const external=document.getElementById("openExternal");
const fallback=document.getElementById("fallbackLink");
catalogs.forEach((item,index)=>{
  const button=document.createElement("button");
  button.className="catalog-card";
  button.type="button";
  button.innerHTML=`<div class="card-top"><span class="card-icon">${item.icon}</span><span class="card-number">0${index+1}</span></div><div><h3>${item.name}</h3><span class="card-desc">${item.desc}</span></div><span class="card-arrow">↗</span>`;
  button.addEventListener("click",()=>openCatalog(item));
  grid.appendChild(button);
});
function openCatalog(item){
  title.textContent=item.name;
  frame.src=item.url;
  external.href=item.url;
  fallback.href=item.url;
  section.hidden=false;
  section.scrollIntoView({behavior:"smooth",block:"start"});
}
document.getElementById("closeViewer").addEventListener("click",()=>{
  frame.src="about:blank"; section.hidden=true;
  document.getElementById("cataloghi").scrollIntoView({behavior:"smooth"});
});
document.getElementById("year").textContent=new Date().getFullYear();

let deferredPrompt;
const installBtn=document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault(); deferredPrompt=event; installBtn.hidden=false;
});
installBtn.addEventListener("click",async()=>{
  if(!deferredPrompt)return;
  deferredPrompt.prompt(); await deferredPrompt.userChoice;
  deferredPrompt=null; installBtn.hidden=true;
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
