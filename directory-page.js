"use strict";
const langCopy={
 en:{home:"Discover Coryell home",title:"Business Directory",subtitle:"Independent CHCC directory for Coryell, Bell and Lampasas counties",search:"Search businesses",placeholder:"Business name or service",county:"County",counties:"All counties",category:"Category",categories:"All categories",approved:"Business listings, A–Z",website:"Official business website",loading:"Loading approved listings…",error:"Approved listings are temporarily unavailable.",noMatch:"No approved businesses match these filters.",empty:"Business verification is underway. No businesses have been approved for public display yet.",footer:"CHCC is an independent initiative currently in formation, not yet incorporated as a Texas nonprofit corporation or federally recognized as tax-exempt. No dues, sponsorships or donations are accepted."},
 es:{home:"Inicio de Discover Coryell",title:"Directorio de negocios",subtitle:"Directorio independiente de CHCC para los condados de Coryell, Bell y Lampasas",search:"Buscar negocios",placeholder:"Nombre o servicio",county:"Condado",counties:"Todos los condados",category:"Categoría",categories:"Todas las categorías",approved:"Negocios, A–Z",website:"Sitio oficial del negocio",loading:"Cargando fichas aprobadas…",error:"Las fichas aprobadas no están disponibles en este momento.",noMatch:"No hay negocios aprobados que coincidan con estos filtros.",empty:"La verificación está en curso. Todavía no hay negocios aprobados para publicación.",footer:"CHCC es una iniciativa independiente en formación. Aún no está constituida como corporación sin fines de lucro en Texas ni reconocida como exenta de impuestos federales. No se aceptan cuotas, patrocinios ni donaciones."}
};
const byId=id=>document.getElementById(id),q=byId("q"),county=byId("county"),cat=byId("category"),results=byId("results");
let lang="en",entries=[],publicEntries=[],state="loading",publicState="loading",page=0;const PAGE_SIZE=30;
const url=new URL(location.href);const initialQuery=url.searchParams.get("q");if(initialQuery)byId("q").value=initialQuery.slice(0,180);try{const selected=url.searchParams.get("lang");lang=selected==="en"||selected==="es"?selected:localStorage.getItem("dc-lang")==="es"?"es":"en"}catch{}
function node(tag,txt,cls){const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x}
const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const recordKey=b=>[norm(b.name).replace(/[^a-z0-9]/g,""),norm(b.city),norm(b.county)].join("|");
function render(){
 const t=langCopy[lang],term=norm(q.value).trim(),order=new Intl.Collator(lang,{sensitivity:"base",numeric:true});
 const tokens=term.split(/\s+/).filter(Boolean);
 const matchesFilters=b=>(!county.value||b.county===county.value||b.service_counties?.includes(county.value))&&(!cat.value||b.category===cat.value);
 const matches=b=>{
  const hay=norm([b.name,b.category,b.city,b.county,b.description,b.contact,b.phone,...(b.search_terms||[])].filter(Boolean).join(" "));
  const textMatch=!tokens.length||tokens.every(word=>hay.includes(word));
  return textMatch&&matchesFilters(b);
 };
 const insuranceIntent=/\b(?:insurance|insurances|seguro|seguros)\b/.test(term);
 const insuranceFeatured=insuranceIntent?entries.filter(b=>b.featured===true&&norm(b.name).includes("phoenix securitas")&&matchesFilters(b)):[];
 const approved=entries.filter(matches),featured=[...insuranceFeatured,...approved.filter(b=>b.featured===true&&!insuranceFeatured.includes(b))];
 const approvedKeys=new Set(entries.map(recordKey));
 const regular=approved.filter(b=>b.featured!==true).concat(publicEntries.filter(b=>!approvedKeys.has(recordKey(b))&&matches(b))).sort((a,b)=>order.compare(a.name,b.name));
 const pages=Math.max(1,Math.ceil(regular.length/PAGE_SIZE));page=Math.min(page,pages-1);
 
 byId("count").textContent=state==="ready"&&regular.length?(lang==="es"?regular.length+" negocios":regular.length+" business listings"):"";byId("approved-listings-title").hidden=state==="ready"&&!regular.length;byId("featured-title").hidden=state==="ready"&&!featured.length;
 results.replaceChildren();const featuredResults=byId("featured-results");featuredResults.replaceChildren();
 if(state!=="ready"){results.append(node("div",t[state]||t.error,"empty"));return}if(!featured.length&&!regular.length){results.hidden=false;results.append(node("p",lang==="es"?"No encontramos coincidencias. Prueba con otro servicio, nombre o condado.":"No matching businesses found. Try a different service, business name or county.","empty"));featuredResults.hidden=true;byId("directory-pagination").hidden=true;return}results.hidden=!regular.length;featuredResults.hidden=!featured.length;
 for(const b of featured.concat(regular.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE))){
  const card=node("article",null,"card"+(b.featured?" featured-business":""));
  if(b.featured)card.append(node("small",lang==="es"?"NEGOCIO DESTACADO":"FEATURED BUSINESS","featured-label"));
  const summary=node("button",null,"business-summary");summary.type="button";summary.setAttribute("aria-expanded","false");
  const title=node("strong",b.name),meta=node("span",[b.category,b.city,b.county].filter(Boolean).join(" · "),"muted"),chevron=node("span","⌄","business-chevron");
  summary.append(title,meta,chevron);card.append(summary);
  const detail=node("div",null,"business-detail");detail.hidden=true;
  if(b.description)detail.append(node("p",b.description));
  if(Array.isArray(b.service_counties)&&b.service_counties.length)detail.append(node("p",(lang==="es"?"Atiende: ":"Serves: ")+b.service_counties.join(", ")+" · Online and by phone","muted"));
  if(b.contact&&norm(b.contact)!==norm(b.name))detail.append(node("p",b.contact,"muted"));
  const actions=node("div",null,"business-actions");
  if(b.phone){const a=node("a",lang==="es"?"☎ Llamar":"☎ Call","business-action");a.href="tel:"+b.phone.replace(/[^+\d]/g,"");actions.append(a)}
  const address=b.public_business_address||b.public_address||(b.physical_location_verified===true?b.address:null);
  if(address&&b.physical_location_verified===true){const a=node("a",lang==="es"?"⌖ Mapa":"⌖ Map","business-action");a.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address);a.target="_blank";a.rel="noopener noreferrer";actions.append(a)}
  if(b.website&&b.website.startsWith("https://")){const a=node("a",lang==="es"?"↗ Sitio web":"↗ Website","business-action");a.href=b.website;a.target="_blank";a.rel="noopener noreferrer";actions.append(a)}
  if(!b.website&&b.verification_status==="public_record"){const a=node("a",lang==="es"?"⌕ Buscar en Google":"⌕ Find on Google","business-action");a.href="https://www.google.com/search?q="+encodeURIComponent([b.name,b.city,b.county,"Texas"].filter(Boolean).join(" "));a.target="_blank";a.rel="noopener noreferrer";actions.append(a)}
  if(actions.childElementCount)detail.append(actions);
  if(b.phone)detail.append(node("p",b.phone,"muted"));
  if(b.verification_status==="public_record")detail.append(node("small",lang==="es"?"Estado operativo sin confirmar":"Operating status not confirmed","tag"));
  if(b.verification_status==="owner_confirmed")detail.append(node("small",lang==="es"?"Información proporcionada por el propietario":"Owner-provided information","tag"));
  if(!actions.childElementCount)detail.append(node("p",lang==="es"?"Datos de contacto aún no verificados":"Contact details not yet verified","muted"));
  summary.addEventListener("click",()=>{detail.hidden=!detail.hidden;summary.setAttribute("aria-expanded",String(!detail.hidden))});
  card.append(detail);(b.featured===true?featuredResults:results).append(card);
 }
 const nav=byId("directory-pagination");nav.replaceChildren();nav.hidden=regular.length<=PAGE_SIZE;
 if(regular.length>PAGE_SIZE){
  const previous=node("button",lang==="es"?"Anterior":"Previous","page-button");previous.type="button";previous.disabled=page===0;
  const next=node("button",lang==="es"?"Siguiente":"Next","page-button");next.type="button";next.disabled=page===pages-1;
  const label=node("span",(lang==="es"?"Página ":"Page ")+(page+1)+" / "+pages+" · "+regular.length+(lang==="es"?" negocios":" businesses"),"page-status");
  previous.onclick=()=>{page--;render();byId("approved-listings-title").scrollIntoView({block:"start"})};
  next.onclick=()=>{page++;render();byId("approved-listings-title").scrollIntoView({block:"start"})};
  nav.append(previous,label,next);
 }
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
[q,county,cat].forEach(el=>el.addEventListener("input",()=>{page=0;render()}));
translate();
fetch("./data/approved-businesses.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Data unavailable");return r.json()}).then(d=>{
 entries=Array.isArray(d.businesses)?d.businesses.filter(b=>b&&b.public_approved===true&&["verified","owner_confirmed","public_source_confirmed"].includes(b.verification_status)&&typeof b.name==="string"&&b.name.trim()&&["Coryell","Bell","Lampasas"].includes(b.county)):[];
 state="ready";translate();
}).catch(()=>{state="error";render()});


fetch("./data/public-records.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Public records unavailable");return r.json()}).then(d=>{publicEntries=Array.isArray(d.businesses)?d.businesses.filter(b=>b&&b.public_approved===true&&b.verification_status==="public_record"&&b.operating_status==="unconfirmed"&&typeof b.name==="string"&&b.name.trim()&&["Coryell","Bell","Lampasas"].includes(b.county)):[];publicState="ready";translate()}).catch(()=>{publicState="error";render()});
