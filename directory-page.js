"use strict";
const langCopy={
 en:{home:"Discover Coryell home",title:"Business Directory",subtitle:"Independent CHCC directory for Coryell, Bell and Lampasas counties",search:"Search businesses",placeholder:"Business name or service",county:"County",counties:"All counties",category:"Category",categories:"All categories",approved:"Business listings, A–Z",website:"Official business website",loading:"Loading approved listings…",error:"Approved listings are temporarily unavailable.",noMatch:"No approved businesses match these filters.",empty:"Business verification is underway. No businesses have been approved for public display yet.",footer:"CHCC is an independent initiative currently in formation, not yet incorporated as a Texas nonprofit corporation or federally recognized as tax-exempt. No dues, sponsorships or donations are accepted."},
 es:{home:"Inicio de Discover Coryell",title:"Directorio de negocios",subtitle:"Directorio independiente de CHCC para los condados de Coryell, Bell y Lampasas",search:"Buscar negocios",placeholder:"Nombre o servicio",county:"Condado",counties:"Todos los condados",category:"Categoría",categories:"Todas las categorías",approved:"Negocios, A–Z",website:"Sitio oficial del negocio",loading:"Cargando fichas aprobadas…",error:"Las fichas aprobadas no están disponibles en este momento.",noMatch:"No hay negocios aprobados que coincidan con estos filtros.",empty:"La verificación está en curso. Todavía no hay negocios aprobados para publicación.",footer:"CHCC es una iniciativa independiente en formación. Aún no está constituida como corporación sin fines de lucro en Texas ni reconocida como exenta de impuestos federales. No se aceptan cuotas, patrocinios ni donaciones."}
};
const byId=id=>document.getElementById(id),q=byId("q"),county=byId("county"),cat=byId("category"),results=byId("results");
let lang="en",entries=[],publicEntries=[],state="loading",publicState="loading";
const url=new URL(location.href);try{const selected=url.searchParams.get("lang");lang=selected==="en"||selected==="es"?selected:localStorage.getItem("dc-lang")==="es"?"es":"en"}catch{}
function node(tag,txt,cls){const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x}
const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function render(){
 const t=langCopy[lang],term=norm(q.value).trim(),order=new Intl.Collator(lang,{sensitivity:"base",numeric:true});
 const shown=entries.filter(b=>(!term||norm([b.name,b.category,b.city,b.description].join(" ")).includes(term))&&(!county.value||b.county===county.value||b.service_counties?.includes(county.value))&&(!cat.value||b.category===cat.value)).sort((a,b)=>order.compare(a.name,b.name));const featured=shown.filter(b=>b.featured===true);const featuredNames=new Set(entries.filter(b=>b.featured===true).map(b=>norm(b.name)));const regular=shown.filter(b=>b.featured!==true).concat(publicEntries.filter(b=>!featuredNames.has(norm(b.name))&&(!term||norm([b.name,b.category,b.city].join(" ")).includes(term))&&(!county.value||b.county===county.value)&&(!cat.value||b.category===cat.value))).sort((a,b)=>order.compare(a.name,b.name));
 
 byId("count").textContent=state==="ready"&&regular.length?(lang==="es"?regular.length+" negocios":regular.length+" business listings"):"";byId("approved-listings-title").hidden=state==="ready"&&!regular.length;byId("featured-title").hidden=state==="ready"&&!featured.length;
 results.replaceChildren();const featuredResults=byId("featured-results");featuredResults.replaceChildren();
 if(state!=="ready"){results.append(node("div",t[state]||t.error,"empty"));return}if(!featured.length&&!regular.length){results.hidden=true;featuredResults.hidden=true;return}results.hidden=!regular.length;featuredResults.hidden=!featured.length;
 for(const b of featured.concat(regular.slice(0,100))){
  const card=node("article",null,"card"+(b.featured?" featured-business":""));if(b.featured)card.append(node("small",lang==="es"?"NEGOCIO DESTACADO":"FEATURED BUSINESS","featured-label"));const heading=node("h3");if(b.website&&/^https:\/\//i.test(b.website)){const titleLink=node("a",b.name,"business-title-link");titleLink.href=b.website;titleLink.target="_blank";titleLink.rel="noopener noreferrer";heading.append(titleLink);card.classList.add("has-website");card.tabIndex=0;card.setAttribute("role","link");card.setAttribute("aria-label",(lang==="es"?"Abrir sitio web de ":"Visit website for ")+b.name);card.addEventListener("click",e=>{if(e.target.closest("a,button"))return;window.open(b.website,"_blank","noopener,noreferrer")});card.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target===card){e.preventDefault();window.open(b.website,"_blank","noopener,noreferrer")}})}else heading.textContent=b.name;card.append(heading,node("p",[b.category,b.city,lang==="en"?b.county+" County":"Condado de "+b.county].filter(Boolean).join(" · "),"muted"));
  if(b.description)card.append(node("p",b.description,"muted"));if(Array.isArray(b.service_counties)&&b.service_counties.length)card.append(node("p",lang==="es"?"Servicios en "+b.service_counties.join(", ")+" · En línea y por teléfono":"Serving "+b.service_counties.join(", ")+" counties · Online and by phone","muted"));if(b.contact)card.append(node("p",b.contact,"muted"));if(b.phone){const phone=node("a",b.phone);phone.href="tel:"+b.phone.replace(/[^+\d]/g,"");card.append(phone)}if(b.verification_status==="public_record")card.append(node("small",lang==="es"?"Estado operativo sin confirmar":"Operating status not confirmed","tag"));if(b.verification_status==="owner_confirmed")card.append(node("small",lang==="es"?"Información confirmada por el propietario; no verificada independientemente":"Owner-confirmed information; not independently verified","tag"));if(b.website&&/^https:\/\//i.test(b.website)){const link=node("a",t.website);link.href=b.website;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}(b.featured===true?featuredResults:results).append(card);
 }
 if(regular.length>100)results.append(node("p",lang==="es"?"Mostrando 100 de "+regular.length+" negocios. Use los filtros para buscar más.":"Showing 100 of "+regular.length+" businesses. Use search or filters to find more.","muted"));
}
function translate(){
 
 const t=langCopy[lang],old=cat.value;
 document.documentElement.lang=lang;document.title=t.title+" | Discover Coryell";
 document.querySelectorAll("[data-copy]").forEach(e=>e.textContent=t[e.dataset.copy]||({intro:lang==="es"?"Explore negocios por orden alfabético. Las fichas confirmadas por propietarios se identifican claramente.":"Browse businesses alphabetically. Owner-confirmed listings are clearly identified."})[e.dataset.copy]||"");
 q.placeholder=t.placeholder;county.options[0].textContent=t.counties;byId("back").href="./index.html?lang="+lang+"#directory";
 const order=new Intl.Collator(lang,{sensitivity:"base",numeric:true});
 const values=[...new Set([...entries,...publicEntries].map(b=>b.category).filter(Boolean))].sort(order.compare);
 cat.replaceChildren(new Option(t.categories,""),...values.map(v=>new Option(v,v)));cat.value=values.includes(old)?old:"";
 const button=byId("language");button.lang=lang==="en"?"es":"en";button.textContent=lang==="en"?"Español":"English";button.hidden=false;
 render();
}
byId("language").onclick=()=>{lang=lang==="en"?"es":"en";try{localStorage.setItem("dc-lang",lang);url.searchParams.set("lang",lang);history.replaceState(null,"",url)}catch{}translate()};
[q,county,cat].forEach(el=>el.addEventListener("input",render));
translate();
fetch("./data/approved-businesses.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Data unavailable");return r.json()}).then(d=>{
 entries=Array.isArray(d.businesses)?d.businesses.filter(b=>b&&b.public_approved===true&&["verified","owner_confirmed","public_source_confirmed"].includes(b.verification_status)&&typeof b.name==="string"&&b.name.trim()&&["Coryell","Bell","Lampasas"].includes(b.county)):[];
 state="ready";translate();
}).catch(()=>{state="error";render()});


fetch("./data/public-records.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Public records unavailable");return r.json()}).then(d=>{publicEntries=Array.isArray(d.businesses)?d.businesses.filter(b=>b&&b.public_approved===true&&b.verification_status==="public_record"&&b.operating_status==="unconfirmed"&&typeof b.name==="string"&&b.name.trim()&&["Coryell","Bell","Lampasas"].includes(b.county)):[];publicState="ready";translate()}).catch(()=>{publicState="error";render()});
