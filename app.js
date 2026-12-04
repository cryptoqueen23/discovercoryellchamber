'use strict';
const en={skip:"Skip to content",county:"CORYELL COUNTY, TEXAS",explore:"Explore",directory:"Directory",calendar:"Events",business:"Business",heroEyebrow:"The heart of Central Texas",heroTitle:"Discover Coryell",brandName:"Discover Coryell",directoryNotice:"Browse businesses including Phoenix Securitas under Insurance. Public-record candidates have unconfirmed operating status.",directoryPreviewTitle:"Find local businesses",directoryPreviewDescription:"Browse Coryell, Bell and Lampasas businesses, including featured listings and public-record candidates. Search by name, category or county.",directoryPreviewLink:"Open Business Directory →",title:"Discover the place behind the map.",intro:"Independent shops, familiar faces and roads worth taking. Start with Coryell County.",browse:"Browse local businesses",ask:"Ask Coryell",art:"Coryell County Courthouse, Gatesville · Photo credit",heritage:"Local roots",roots:"Our roots, your county.",rootsText:"A guide built around the towns, storefronts and open roads that connect us. Start in a place you know, or look a little farther down the road.",exploreAtlas:"Explore the atlas",brandAlt:"Discover Coryell Chamber and Visitors Center",brandNote:"Discover Coryell brand illustration.",field:"The field guide",find:"Find your next stop.",atlas:"The Business Atlas",local:"The county shops local.",directoryIntro:"Search a growing, source-linked directory. Basic listings are free. No membership required.",search:"Search businesses",community:"Community",industry:"Industry",clear:"Clear filters",map:"County map",mapHelp:"Choose a community to filter. Markers show approximate community centers, not business addresses.",schematic:"Schematic map, not for navigation.",concierge:"Your local concierge",askAbout:"Find places, official calendars and county resources. Answers use the sources on this site, not live AI.",question:"What would you like to find?",askButton:"Find answers",dateLabel:"Make a day of it",dateDesc:"Check official calendars before you go. This preview does not display live event dates.",econ:"Grow here",businessTitle:"For the people who build here.",profile:"Add or correct a listing",profileInfo:"Draft a basic public business listing, claim or correction. It stays on your device until you choose to download it. Do not enter private addresses or customer details.",request:"Request type",name:"Public business name",website:"Public website",download:"Download draft",footer:"Independent review prototype. No affiliation with a government agency. No paid memberships or submissions are collected.",home:"Back to top",install:"Install",all:"All",source:"Source",websiteLink:"Business website",nothing:"No listings match these filters.",load:"The directory could not load. Refresh or try serving the preview over localhost.",qPlaceholder:"Name, service or community",draft:"Draft downloaded. Nothing was submitted.",error:"Enter an HTTPS or HTTP public website address.",noAnswer:"No verified match in this preview. Try a place, a type of business or the official resources below.",match:"Matching directory records",suggest:["Coffee in Gatesville","Events in Copperas Cove","Business resources"],requestTypes:["New listing","Claim this business","Correct a listing"],status:{"cross-checked":"Cross-checked","first-party":"Business source","official-source":"Government source","public-record":"Government source"}};
const es={skip:"Saltar al contenido",county:"CONDADO DE CORYELL, TEXAS",explore:"Explorar",directory:"Directorio",calendar:"Eventos",business:"Negocios",heroEyebrow:"El corazón del centro de Texas",heroTitle:"¡Descubre Coryell!",brandName:"Descubre Coryell",directoryNotice:"Explora negocios, incluido Phoenix Securitas en la categoría de seguros. Los registros públicos tienen un estado de operación sin confirmar.",directoryPreviewTitle:"Encuentra negocios locales",directoryPreviewDescription:"Explora negocios de Coryell, Bell y Lampasas, incluidas las fichas destacadas y los registros públicos. Busca por nombre, categoría o condado.",directoryPreviewLink:"Abrir el directorio de negocios →",title:"Descubre lo que hay detrás del mapa.",intro:"Tiendas independientes, caras conocidas y caminos por recorrer. Empieza en el condado de Coryell.",browse:"Explora negocios locales",ask:"Pregunta a Coryell",art:"Palacio de Justicia del Condado de Coryell, Gatesville · Crédito de la foto",heritage:"Raíces locales",roots:"Nuestras raíces, tu condado.",rootsText:"Una guía de las localidades, los comercios y los caminos que nos conectan. Empieza por un lugar conocido o sigue un poco más lejos.",exploreAtlas:"Explora el atlas",brandAlt:"Cámara de Comercio y Centro de Visitantes Discover Coryell",brandNote:"Ilustración de la marca Discover Coryell.",field:"Guía local",find:"Encuentra tu próxima parada.",atlas:"El atlas de negocios",local:"Aquí compramos local.",directoryIntro:"Explora un directorio en crecimiento, con fuentes. Las fichas básicas son gratuitas y no requieren membresía.",search:"Buscar negocios",community:"Localidad",industry:"Sector",clear:"Limpiar",map:"Mapa del condado",mapHelp:"Selecciona una localidad para filtrar. Los puntos muestran centros aproximados, no direcciones de negocios.",schematic:"Mapa esquemático, no apto para navegación.",concierge:"Tu guía local",askAbout:"Encuentra lugares, calendarios oficiales y recursos. Las respuestas usan las fuentes de este sitio, no IA en vivo.",question:"¿Qué te gustaría encontrar?",askButton:"Buscar respuestas",dateLabel:"Planea tu día",dateDesc:"Consulta los calendarios oficiales antes de salir. Esta versión no muestra fechas de eventos en vivo.",econ:"Crece aquí",businessTitle:"Para quienes hacen crecer a Coryell.",profile:"Agrega o corrige una ficha",profileInfo:"Prepara una ficha pública, solicitud de titularidad o corrección. Se queda en tu dispositivo hasta que decidas descargarla. No ingreses direcciones privadas ni datos de clientes.",request:"Tipo de solicitud",name:"Nombre público del negocio",website:"Sitio web público",download:"Descargar borrador",footer:"Prototipo independiente para revisión. No está afiliado a entidades gubernamentales. No se cobran membresías ni se reciben solicitudes.",home:"Volver arriba",install:"Instalar",all:"Todas las opciones",source:"Fuente",websiteLink:"Sitio del negocio",nothing:"Ninguna ficha coincide con estos filtros.",load:"No se pudo cargar el directorio. Actualiza la página o abre la vista previa desde localhost.",qPlaceholder:"Nombre, servicio o localidad",draft:"Se descargó el borrador. No se envió nada.",error:"Ingresa una dirección de sitio público HTTP o HTTPS.",noAnswer:"No hay coincidencias verificadas en este prototipo. Busca una localidad, un tipo de negocio o consulta los recursos oficiales.",match:"Resultados del directorio",suggest:["Café en Gatesville","Eventos en Copperas Cove","Recursos para negocios"],requestTypes:["Ficha nueva","Reclamar este negocio","Corregir una ficha"],status:{"cross-checked":"Contrastada","first-party":"Fuente del negocio","official-source":"Fuente gubernamental","public-record":"Fuente gubernamental"}};
Object.assign(en,storyCopy.en,{navMenu:"Menu",primaryNav:"Main navigation",
 dateDesc:"Check official city and county calendars for current dates, times and cancellations.",
 profile:"Download a business listing draft",profileInfo:"Save a draft for your own records. This form does not send a request, publish a listing or verify ownership. Enter public business information only.",
 footer:"An independent guide to Coryell County. Not a government website. This site does not collect payments or directory submissions.",
 load:"The directory couldn’t load. Try refreshing the page.",
 noAnswer:"No matching source in this guide. Try a town name, a type of business, or one of the examples.",
 requestTypes:["New listing draft","Ownership update draft","Listing correction draft"]});
Object.assign(es,storyCopy.es,{navMenu:"Menú",primaryNav:"Navegación principal",
 dateDesc:"Consulta los calendarios oficiales de las ciudades y del condado para conocer fechas, horarios y cancelaciones.",
 profile:"Descarga un borrador de ficha comercial",profileInfo:"Guarda un borrador para tus archivos. Este formulario no envía solicitudes, publica fichas ni verifica la titularidad. Incluye solo información pública del negocio.",
 footer:"Una guía independiente del condado de Coryell. No es un sitio gubernamental. Este sitio no recibe pagos ni solicitudes para el directorio.",
 load:"No se pudo cargar el directorio. Intenta actualizar la página.",
 noAnswer:"No hay fuentes que coincidan en esta guía. Prueba con una localidad, un tipo de negocio o uno de los ejemplos.",
 requestTypes:["Borrador de ficha nueva","Borrador de cambio de titularidad","Borrador de corrección"]});
Object.assign(en,{verifiedTitle:"Business directory",verifiedDescription:"Browse approved listings and clearly labeled unconfirmed public-record candidates.",verifiedLink:"Explore the business directory"});
Object.assign(es,{verifiedTitle:"Directorio de negocios",verifiedDescription:"Consulta fichas aprobadas y registros públicos sin confirmación, claramente identificados.",verifiedLink:"Explorar el directorio de negocios"});
Object.assign(en,{coveDetails:"Itinerary, photos and local history",gatesDetails:"Places to visit and courthouse photo",countyDetails:"Small towns and outdoor stops",brandDetails:"Chamber emblem",atlasResults:"Business listings, A–Z",atlasMap:"Community map and filters",calendarDetails:"Official community calendars",businessDetails:"Business resources and listing draft"});
Object.assign(es,{coveDetails:"Itinerario, fotos e historia local",gatesDetails:"Lugares para visitar y foto del palacio de justicia",countyDetails:"Pueblos pequeños y espacios al aire libre",brandDetails:"Emblema de la Cámara",atlasResults:"Fichas de negocios, A–Z",atlasMap:"Mapa y filtros de localidades",calendarDetails:"Calendarios oficiales de la comunidad",businessDetails:"Recursos empresariales y borrador de ficha"});
const categories={"Dining":"Gastronomía","Shopping":"Compras","Arts & entertainment":"Arte y entretenimiento","Home & trade services":"Hogar y oficios","Pet services":"Servicios para mascotas","Health":"Salud","Financial services":"Servicios financieros","Agriculture":"Agricultura","Tourism & lodging":"Turismo y alojamiento","Personal services":"Servicios personales"};
const words={
 Dining:/\b(?:coffee|cafes?|cafe|comida|foods?|restaurants?|restaurantes?|dining|gastronomia|pizza|eat|comer|tacos?)\b/,
 Shopping:/\b(?:shopping|shops?|stores?|tiendas?|buy|compras?|comprar|books?|bookstores?|librerias?|libros?)\b/,
 Agriculture:/\b(?:agriculture|agricultura|farms?|granjas?)\b/,
 Health:/\b(?:health|salud|clinics?|clinicas?)\b/,
 "Pet services":/\b(?:mascotas?|pets?|dogs?|perros?)\b/,
 "Tourism & lodging":/\b(?:hotels?|hoteles?|lodging|sleep|alojamiento|hospedaje)\b/,
 "Financial services":/\b(?:banks?|bancos?|finance|financial|finanzas|financieros?)\b/,
 "Arts & entertainment":/\b(?:entertainment|entretenimiento|arts?|arte|museums?|museos?)\b/,
 "Home & trade services":/\b(?:plumbers?|plumbing|plomeros?|plomeria|electricians?|electricistas?|contractors?|contratistas)\b/,
 "Personal services":/\b(?:haircuts?|barbers?|barberias?|peluquerias?|salons?|salones)\b/
};
const g=[
["OUTDOORS","Mother Neff State Park","Walk the trails above the Leon River valley. Check park alerts before visiting.","AL AIRE LIBRE","Parque Estatal Mother Neff","Recorre los senderos del valle del río Leon. Consulta los avisos antes de ir.","https://tpwd.texas.gov/state-parks/mother-neff"],
["COUNTY RESOURCES","More communities","Use Coryell County’s own directory for links to area resources and smaller communities.","RECURSOS DEL CONDADO","Más localidades","Consulta el directorio del condado para encontrar recursos y enlaces de las localidades más pequeñas.","https://coryellcountytx.gov/county-wide-area-information/"]];
const cal=[
["OFFICIAL CITY CALENDAR","Copperas Cove","Find posted municipal meetings and events.","CALENDARIO OFICIAL","Copperas Cove","Consulta reuniones y eventos anunciados por la ciudad.","https://www.copperascovetx.gov/calendar.aspx"],
["OFFICIAL CITY CALENDAR","Gatesville","Check the city's own notices and upcoming activities.","SITIO OFICIAL","Gatesville","Consulta avisos y próximas actividades de la ciudad.","https://www.gatesvilletx.com/departments/communications/community_events.php"],
["COUNTY NOTICES","Coryell County","Browse information and updates from county offices.","AVISOS DEL CONDADO","Condado de Coryell","Consulta información y avisos de las oficinas del condado.","https://coryellcountytx.gov/"]];
const res=[
["START HERE","Texas business basics","State guidance on starting a business and finding resources.","PRIMER PASO","Cómo emprender en Texas","Orientación oficial para iniciar un negocio y encontrar recursos.","https://gov.texas.gov/business/page/start-a-business"],
["PUBLIC FILINGS","Coryell County assumed names","The county clerk explains when and how to file an assumed name.","REGISTROS PÚBLICOS","Nombres comerciales en Coryell","La oficina del condado explica cuándo y cómo registrar un nombre comercial.","https://coryellcountyclerk.com/assumed-name-certificate/"],
["MEMBERSHIP","Free directory access","A basic listing is free and does not require Chamber membership. This site does not accept membership applications.","MEMBRESÍA","Acceso gratuito al directorio","La ficha básica es gratuita y no requiere membresía. Este sitio no recibe solicitudes de membresía.","#directory"]];
const $=(id)=>document.getElementById(id);const $all=(q)=>[...document.querySelectorAll(q)];const norm=(s)=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const towns = {};
let lang="en",dict=en,data={businesses:[],communities:[]},loaded=false,waiting=true,asked="",installEvent;
try{const preferred=new URL(location.href).searchParams.get("lang");if(preferred==="es"||preferred==="en"){lang=preferred;localStorage.setItem("dc-lang",lang)}else if(localStorage.getItem("dc-lang")==="es")lang="es"}catch{}
function node(tag,content,cls){const n=document.createElement(tag);if(content)n.textContent=content;if(cls)n.className=cls;return n}
function link(content,url){const n=node("a",content);try{const u=new URL(url,location.href);if(/^https?:$/.test(u.protocol)||String(url).startsWith("#"))n.href=url}catch{}return n}
function place(s){return s.city??s.community??""}
function source(s){return s.source??s.source_url??s.sourceUrl}
function web(s){return s.url??s.website}
function cats(s){return s.category??s.industry??""}
function cityList(){return [...new Set([...Object.keys(towns),...data.communities.map(c=>typeof c==="string"?c:c.name),...data.businesses.map(place)])].filter(Boolean).sort()}
function typeLabel(x){return lang==="es"?(categories[x]??x):x}
function rowOf(arr){const i=lang==="es"?3:0;return [arr[i],arr[i+1],arr[i+2],arr[6]]}
function cards(container,list){$(container).replaceChildren(...list.map(item=>{const [label,title,desc,url]=rowOf(item);const article=node("article",null,"card");const more=lang==="en"?"Learn more":"Más información";const anchor=link(more,url);anchor.setAttribute("aria-label",more+": "+title);article.append(node("div",label,"eyebrow"),node("h3",title),node("p",desc),anchor);return article}))}
function options(selector,items,label){const s=$(selector),selected=s.value;s.replaceChildren(...items.map((x,i)=>{const n=node("option",label(x,i));n.value=x;return n}));if(items.includes(selected))s.value=selected}
function getResults(q,city,cat){const key=norm(q).trim();return data.businesses.filter(s=>(!city||place(s)===city)&&(!cat||cats(s)===cat)&&(!key||norm([s.name,place(s),cats(s),categories[cats(s)],/book/.test(norm(s.name))?"books book store bookstore libreria libros":"",/coffee|cafe/.test(norm(s.name))?"coffee cafe cafetería":"",/taco/.test(norm(s.name))?"tacos taquería":""].join(" ")).includes(key))).sort((a,b)=>String(a.name).localeCompare(String(b.name),lang))}
function record(s){const li=node("li",null,"record");li.append(node("strong",s.name),node("small",[place(s),typeLabel(cats(s))].filter(Boolean).join(" · ")));
const url=source(s);if(url&&typeof url==="string")li.append(link(dict.source,url));if(web(s)&&web(s)!==url)li.append(link(dict.websiteLink,web(s)));const tiers=lang==="en"?{cross_checked:"Cross-checked",official_site:"Business source",public_source_only:"Discovery only · not independently verified",public_record:"Public record · operating status not confirmed"}:{cross_checked:"Contrastada",official_site:"Fuente del negocio",public_source_only:"Referencia inicial · sin verificación independiente",public_record:"Registro público · actividad no confirmada"};li.append(node("small",[tiers[s.verification],s.checked_on].filter(Boolean).join(" · ")));li.append(link(lang==="es"?"Ver en el directorio":"Open directory listing","./directory.html?lang="+lang+"&q="+encodeURIComponent(s.name)));if(s.secondary_source)li.append(link(lang==="en"?"Second source":"Segunda fuente",s.secondary_source));return li}
function resultView(){
 const city=$("city").value,cat=$("category").value,q=$("query").value,results=getResults(q,city,cat);
 const showOwner=!city&&(!cat||cat==="Financial services")&&ownerBusinessMatches(q);
 const visible=results.slice(0,100).map(s=>[s.name,record(s)]);
 if(showOwner){const li=node("li",null,"record");li.id="phoenix-securitas";renderOwnerBusiness(li,lang);visible.push([ownerBusiness.name,li]);}
 const order=new Intl.Collator(lang,{sensitivity:"base",numeric:true});visible.sort((a,b)=>order.compare(a[0],b[0]));
 $("results").replaceChildren(...visible.map(([,el])=>el));if(results.length>100)$("results").append(node("li",lang==="es"?"Mostrando los primeros 100 resultados. Filtra por nombre o comunidad.":"Showing first 100 results. Filter by name or community.","record"));
 const locations=waiting?(lang==="en"?"Loading directory…":"Cargando directorio…"):!loaded?dict.load:results.length?(lang==="en"?results.length+" matching locations":results.length+" ubicaciones encontradas"):showOwner?(lang==="en"?"0 matching locations":"0 ubicaciones encontradas"):dict.nothing;
 $("count").textContent=locations+(showOwner?" · "+ownerBusiness.copy[lang].matching:"");
$all(".towns button").forEach(b=>b.setAttribute("aria-pressed",String(b.value===city)));$all(".marker").forEach(m=>{const active=m.getAttribute("data-town")===city;m.classList.toggle("active",active);m.parentElement.setAttribute("aria-pressed",String(active))})}
function townButtons(){const svg=$("map-svg");svg.querySelectorAll(".marker-control").forEach(x=>x.remove());const cities=cityList();const choose=city=>{$("city").value=$("city").value===city?"":city;$("atlas-results").open=true;resultView()};$("towns").replaceChildren(...cities.map(city=>{const li=node("li"),b=node("button",city);b.type="button";b.value=city;b.addEventListener("click",()=>choose(city));li.append(b);return li}));const pairs=data.communities.filter(c=>c&&Number.isFinite(c.lat)&&Number.isFinite(c.lon));const points=pairs.length?pairs.map(c=>[c.name,[44+(c.lon+98.18)*400,44+(31.66-c.lat)*470]]):Object.entries(towns);points.forEach(([name,[x,y]])=>{const ns="http://www.w3.org/2000/svg",pin=document.createElementNS(ns,"g"),c=document.createElementNS(ns,"circle"),hit=document.createElementNS(ns,"circle"),t=document.createElementNS(ns,"text");for(const [k,v] of Object.entries({cx:x,cy:y,r:5,class:"marker","data-town":name}))c.setAttribute(k,v);for(const [k,v] of Object.entries({cx:x,cy:y,r:16,fill:"transparent"}))hit.setAttribute(k,v);for(const [k,v] of Object.entries({x:x+8,y:y-6,class:"map-label"}))t.setAttribute(k,v);t.textContent=name;pin.classList.add("marker-control");pin.setAttribute("aria-label",name);pin.setAttribute("role","button");pin.setAttribute("tabindex","0");pin.addEventListener("click",()=>choose(name));pin.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();choose(name)}});pin.append(c,hit,t);svg.append(pin)})}
function reply(q){
 asked=q;
 const t=norm(q).replace(/[^a-z0-9]+/g," ").trim(),a=$("answer");
 a.replaceChildren();
 const cove="Copperas Cove",gates="Gatesville";
 const towns=[...new Set([cove,gates,"Evant","Oglesby","Jonesboro","Turnersville","Flat",...cityList()])];
 const city=towns.find(name=>(" "+t+" ").includes(" "+norm(name)+" "))||"";
 let selected=[];
 if(/\b(?:events?|eventos?|calendars?|calendarios?|meetings?|reuniones?)\b/.test(t)){
  selected=city?(city===cove?[cal[0]]:city===gates?[cal[1]]:[]):cal;
 }else if(/\b(?:permits?|permisos?|licen[cs]es?|licencias?|business resources?|recursos para negocios?|llc|incorporation|dba)\b/.test(t)){
  selected=res.slice(0,2);
 }else if(/\b(?:parks?|parques?|trails?|senderos?|courthouses?|justicia|museums?|museos?|stagecoach|diligencia|ogletree)\b/.test(t)){
  const choices=[
   [cove,coveStories[0],"stagecoach diligencia ogletree park parque"],
   [cove,coveStories[1],"park parks parque parques trail trails sendero senderos"],
   [cove,coveStories[2],"ogletree park parque trails trail sendero senderos"],
   [gates,gatesStories[0],"courthouse justice justicia"],
   [gates,gatesStories[1],"museum museums museo museos"],
   [gates,gatesStories[2],"park parks parque parques trail trails sendero senderos"],
   ["",g[0],"park parks parque parques trail trails sendero senderos"]
  ];
  selected=choices.filter(([town,,terms])=>(!city||town===city)&&terms.split(" ").some(word=>(" "+t+" ").includes(" "+word+" "))).map(([,item])=>item);
 }
 if(selected.length){
  for(const item of selected){const [,title,,url]=rowOf(item);const p=node("p");p.append(link(title,url));a.append(p)}
  return;
 }
 const insuranceSearch=/\b(?:life insurance|health insurance|accident insurance|insurance|seguro de vida|seguro de salud|seguro medico|seguro de accidentes|seguros de vida|seguros de salud|seguros de accidentes|seguros)\b/.test(t);
 if(insuranceSearch){
  const ul=node("ul",null,"records");const li=node("li",null,"record");li.classList.add("featured-insurance-result");
  li.append(node("small",lang==="es"?"Ficha destacada · Información proporcionada por el negocio":"Featured listing · Owner-provided information"),node("strong","Phoenix Securitas"));
  li.append(node("small",lang==="es"?"Seguro de vida, seguro médico privado y seguro complementario de accidentes. Consulta disponibilidad y condiciones.":"Life insurance, private health insurance and supplemental accident insurance. Confirm availability and terms."));
  li.append(link(lang==="es"?"Ver sitio del negocio":"Visit business website","https://www.phoenixsecuritas.com/"),link(lang==="es"?"Ver ficha en el directorio":"View directory listing","./directory.html?lang="+lang+"&q="+encodeURIComponent("Phoenix Securitas")));
  ul.append(li);a.append(node("p",lang==="es"?"Resultado destacado (no es una clasificación independiente)":"Featured result (not an independent ranking)"),ul);return;
 }
 const cat=Object.keys(words).find(k=>words[k].test(t))||"";
 const browseCity=city&&(norm(city)===t||/\b(?:businesses|negocios|lugares|places|services|servicios)\b/.test(t));
 let rows=getResults(q.trim(),"","");
 if(!rows.length&&/\b(?:book|books|bookstores?|librerias?|libros?)\b/.test(t))rows=getResults("book",city,"Shopping");
 else if(!rows.length&&/\b(?:coffee|cafe|cafes?)\b/.test(t))rows=getResults("coffee",city,"Dining");
 else if(!rows.length&&(cat||browseCity))rows=getResults("",city,cat);
 const supported=rows.filter(s=>s.verification!=="public_source_only");
 if(supported.length){
  const ul=node("ul",null,"records");supported.slice(0,4).forEach(s=>ul.append(record(s)));
  a.append(node("p",dict.match),ul);
 }else{
  const directoryLink=link(lang==="es"?"Buscar en el directorio de negocios":"Search the business directory","./directory.html?lang="+lang+"&q="+encodeURIComponent(q.trim()));a.append(node("p",dict.noAnswer),directoryLink);
 }
}
function render(){dict=lang==="en"?en:es;document.documentElement.lang=lang;document.title=lang==="en"?"Discover Coryell | Copperas Cove and beyond":"Descubre Coryell | Copperas Cove y sus alrededores";$all("[data-t]").forEach(e=>e.textContent=dict[e.dataset.t]);$all("[data-alt]").forEach(e=>e.alt=dict[e.dataset.alt]);$all("[data-label]").forEach(e=>e.setAttribute("aria-label",dict[e.dataset.label]));$("language").textContent=lang==="en"?"Español":"English";$("language").lang=lang==="en"?"es":"en";$("language").setAttribute("aria-label",lang==="en"?"Español":"English");$("query").placeholder=dict.qPlaceholder;$("verified-directory-link").href="./directory.html?lang="+lang;document.querySelector(".directory-preview-link").href="./directory.html?lang="+lang;$("photo-credits-link").href="./photography.html?lang="+lang;$("map-svg").setAttribute("aria-label",lang==="en"?"Approximate community positions":"Posiciones aproximadas de las localidades");
for(const [x,list] of [["guides",g],["cove-stories",coveStories],["gates-stories",gatesStories],["county-stories",countyStories],["events",cal],["resources",res]])cards(x,list);options("city",["",...cityList()],x=>x||dict.all);options("category",["",...new Set([...Object.keys(categories),...data.businesses.map(cats).filter(Boolean)])],x=>x?typeLabel(x):dict.all);options("requestType",["new","claim","correction"],(_,i)=>dict.requestTypes[i]);$("suggestions").replaceChildren(...dict.suggest.map(q=>{const b=node("button",q);b.type="button";b.onclick=()=>{$("question").value=q;reply(q)};return b}));townButtons();resultView();renderDestinations();if(asked)reply(asked)}

let compareYear="2026";
function photoCaption(photo,cl){const cap=node(cl||"figcaption");cap.append(link(photo[lang],photo.source),document.createTextNode(" · "+photo.credit+" · "),link(lang==="es"&&photo.licenseEs?photo.licenseEs:photo.license,photo.rights));const note=lang==="es"?photo.noteEs:photo.noteEn;if(note)cap.append(node("span",note,"date-note"));return cap}
function photoFigure(photo){const fig=node("figure",null,"destination-photo");const pic=node("img");pic.src="./"+photo.file;if(photo===heritagePhotos.downtown){pic.srcset="./cove-hero-mobile.webp 840w, ./cove-hero.webp 1800w";pic.sizes="(max-width: 600px) 90vw, (max-width: 1250px) 75vw, 1140px"}pic.alt=photo[lang];pic.loading="lazy";pic.addEventListener("error",()=>fig.remove(),{once:true});fig.append(pic,photoCaption(photo));return fig}
function renderComparison(announce=false){const item=$("compare-view"), photo=compareYear==="2026"?heritagePhotos.downtown:compareYear==="2009"?heritagePhotos.downtown2009:compareYear==="2005"?heritagePhotos.downtown2005:null;item.replaceChildren(node("h4",compareYear));if(photo)item.append(photoFigure(photo));else item.append(node("p",dict["no"+compareYear],"photo-unavailable"));$all("#compare-buttons button").forEach(b=>b.setAttribute("aria-pressed",String(b.value===compareYear)));if(announce)$("compare-status").textContent=(lang==="es"?"Año seleccionado: ":"Selected year: ")+compareYear;}
function renderDestinations(){const credit=photoCaption(heritagePhotos.sunrise);credit.id="visit-photo-credit";$("visit-photo-credit").replaceWith(credit);$("cove-gallery").replaceChildren(...[heritagePhotos.stage,heritagePhotos.skyline,heritagePhotos.downtown].map(photoFigure));$("compare-buttons").replaceChildren(...["1905","2005","2009","2026"].map(year=>{const b=node("button",year,"outline dark");b.type="button";b.value=year;b.setAttribute("aria-controls","compare-view");b.addEventListener("click",()=>{compareYear=year;renderComparison(true)});return b}));renderComparison()}
// Progressive disclosure: without it all five links remain in the document.
function revealCompactTarget(hash,move=false){
 let id;try{id=decodeURIComponent(hash.slice(1))}catch{return}
 let target=id?$(id):null;
 if(!target&&id==="phoenix-securitas"){
  for(const field of ["query","city","category"])$(field).value="";
  resultView();target=$(id);
 }
 if(!target)return;
 const outer={"copperas-cove":"cove-details",gatesville:"gates-details",beyond:"county-details",calendar:"calendar-details",business:"business-details"}[id];
 if(typeof outer==="string")$(outer).open=true;
 for(let el=target;el;el=el.parentElement)if(el.matches("details.page-disclosure"))el.open=true;
 if(move)requestAnimationFrame(()=>target.scrollIntoView({block:"start",behavior:"instant"}));
}
function initCompactNavigation(){
 document.addEventListener("click",e=>{
  const anchor=e.target.closest?.("a[href^='#']");
  if(anchor&&anchor.hash&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey)revealCompactTarget(anchor.hash);
 },true);
 window.addEventListener("hashchange",()=>revealCompactTarget(location.hash,true));
 if(location.hash)revealCompactTarget(location.hash,true);
}
function initNavigation(){
 const button=$("nav-toggle"), nav=$("primary-nav"), language=$("language");
 const media=window.matchMedia("(max-width: 815px)");
 let expanded=false;
 function apply(show){
  expanded=media.matches&&show;
  button.setAttribute("aria-expanded",String(expanded));
  nav.hidden=media.matches&&!expanded;
 }
 function sync(){
  const lastFocus=document.activeElement;
  button.hidden=!media.matches;apply(false);
  if(media.matches&&nav.contains(lastFocus))button.focus();
  if(!media.matches&&lastFocus===button)nav.querySelector("a").focus();
 }
 function close(focusToggle=false){
  apply(false);
  if(focusToggle&&!button.hidden)button.focus({preventScroll:true});
 }
 button.addEventListener("click",()=>apply(!expanded));
 document.addEventListener("keydown",(e)=>{
  if(e.key==="Escape"&&expanded&&(button.contains(document.activeElement)||nav.contains(document.activeElement))){
   e.preventDefault();close(true);
  }
 });
 nav.addEventListener("click",(e)=>{
  const route=e.target.closest("a[href^='#']");
  if(!route||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  const target=document.getElementById(route.hash.slice(1));
  if(!target)return;
  close();
  if(!target.hasAttribute("tabindex"))target.setAttribute("tabindex","-1");
  target.focus({preventScroll:true});
 });
 if(typeof media.addEventListener==="function")media.addEventListener("change",sync);
 else if(typeof media.addListener==="function")media.addListener(sync);
 language.hidden=false;sync();
}
$("language").onclick=()=>{lang=lang==="en"?"es":"en";try{localStorage.setItem("dc-lang",lang)}catch{}try{const next=new URL(location.href);next.searchParams.set("lang",lang);history.replaceState(null,"",next)}catch{}render()};
$("filters").addEventListener("submit",e=>{e.preventDefault();$("atlas-results").open=true;resultView()});$("filters").addEventListener("input",()=>{$("atlas-results").open=true;resultView()});$("filters").addEventListener("reset",()=>setTimeout(resultView,0));$("ask-form").onsubmit=e=>{e.preventDefault();if($("question").value.trim())reply($("question").value.trim())};
$("profile").onsubmit=e=>{e.preventDefault();let url;try{url=new URL($("publicWebsite").value);if(!/^https?:$/.test(url.protocol))throw Error()}catch{$("draft-msg").textContent=dict.error;return}const blob=new Blob([JSON.stringify({type:$("requestType").value,name:$("publicName").value.trim(),publicWebsite:url.href,status:"NOT_SUBMITTED"},null,2)],{type:"application/json"});const path=URL.createObjectURL(blob);const a=link("","");a.href=path;a.download="discover-coryell-draft.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(path),500);$("draft-msg").textContent=dict.draft};
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;$("install").hidden=false});$("install").onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;$("install").hidden=true}};if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
function initLogoMotion(){
 const video=$("hero-video"),stage=video.parentElement;
 const still=stage.querySelector("img");
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
 const supported=Boolean(video.canPlayType('video/mp4; codecs="avc1.4D401F"'));
 let attempt=0;
 function showStill(){stage.classList.remove("video-active")}
 function usePreference(){
  if(reduced.matches||!navigator.onLine){
   ++attempt;
   video.pause();showStill();
   if(video.hasAttribute("src")){video.removeAttribute("src");video.removeAttribute("poster");video.load()}
  }
 }
 async function play(restart=false){
  if(reduced.matches||!supported||!navigator.onLine)return;
  const request=++attempt;
  video.defaultMuted=true;video.muted=true;
  if(!video.hasAttribute("src")||video.error){
   video.poster=still.currentSrc||still.getAttribute("src");
   video.src=video.dataset.src||"./hero-logo.mp4";
  }else if(restart){
   try{video.currentTime=0}catch{}
  }
  try{await video.play()}catch{if(request===attempt)showStill()}
 }
 video.addEventListener("playing",()=>{if(!reduced.matches&&navigator.onLine)stage.classList.add("video-active")});
 video.addEventListener("ended",()=>{if(!reduced.matches&&navigator.onLine)play(true)});
 for(const event of ["error","emptied"])video.addEventListener(event,showStill);
 if(typeof reduced.addEventListener==="function")reduced.addEventListener("change",usePreference);
 else if(typeof reduced.addListener==="function")reduced.addListener(usePreference);
 window.addEventListener("online",usePreference);window.addEventListener("offline",usePreference);
 usePreference();
 if(!reduced.matches&&supported&&navigator.onLine){
  // A network or autoplay failure leaves the responsive still image visible.
  if(still.complete)play();
  else {still.addEventListener("load",()=>play(),{once:true});still.addEventListener("error",()=>play(),{once:true})}
 }
}
render();initCompactNavigation();initNavigation();initLogoMotion();$("ask-form").hidden=false;$("ask-fallback").hidden=true;$("profile").hidden=false;Promise.all([fetch("./data.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Original data unavailable");return r.json()}),fetch("./data/public-records.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Public records unavailable");return r.json()}),fetch("./data/approved-businesses.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Approved feed unavailable");return r.json()})]).then(([d,p,a])=>{if(!Array.isArray(d.businesses)||!Array.isArray(d.communities)||!Array.isArray(p.businesses)||!Array.isArray(a.businesses))throw Error("Invalid directory feed");const approved=a.businesses.filter(b=>b.public_approved===true&&b.verification_status==="verified");const publicRecords=p.businesses.filter(b=>b.public_approved===true&&b.verification_status==="public_record"&&b.operating_status==="unconfirmed"&&["Coryell","Bell","Lampasas"].includes(b.county));const seen=new Set();data={...d,businesses:[...approved,...publicRecords,...d.businesses].filter(b=>{const key=[norm(b.name),norm(place(b)),norm(b.county)].join("|");if(seen.has(key))return false;seen.add(key);return true}).map(b=>b.verification_status==="public_record"?{...b,verification:"public_record"}:b)};loaded=true}).catch(err=>{console.error("Regional directory loading failed",err)}).finally(()=>{waiting=false;render();if(location.hash==="#phoenix-securitas")revealCompactTarget(location.hash)});

