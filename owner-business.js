"use strict";
// Public owner-submitted outreach details; not part of the mapped or approved datasets.
window.ownerBusiness=Object.freeze({
 name:"Phoenix Securitas",contact:"Marimer Cruz-Nieves",website:"https://www.phoenixsecuritas.com/",phone:"512-387-2748",tel:"tel:+15123872748",
 copy:{
  en:{section:"Owner-submitted information",service:"Insurance services",access:"Online and by phone only",person:"Contact",website:"Business website",notice:"Not independently verified. This listing does not indicate CHCC membership or endorsement.",matching:"1 owner-submitted listing",directoryLink:"Explore the verified business directory",approvedNote:"Only independently verified and approved businesses appear in the approved results. Owner submissions shown separately are not approved listings."},
  es:{section:"Información proporcionada por la propietaria",service:"Servicios de seguros",access:"Solo en línea y por teléfono",person:"Contacto",website:"Sitio del negocio",notice:"Sin verificación independiente. Esta ficha no indica membresía ni aval de CHCC.",matching:"1 ficha proporcionada por la propietaria",directoryLink:"Explora el directorio de negocios verificados",approvedNote:"Solo los negocios verificados y aprobados aparecen en los resultados aprobados. Las fichas proporcionadas por propietarios que se muestran por separado no son fichas aprobadas."}
 }
});
window.ownerBusinessMatches=function(query){
 const o=window.ownerBusiness,norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const terms=norm(query).trim().split(/\s+/);
 const known=norm([o.name,o.contact,o.website,o.phone,"5123872748",...Object.values(o.copy).flatMap(c=>[c.service,c.access])].join(" "));
 return terms.every(t=>known.includes(t));
};
window.renderOwnerBusiness=function(card,lang){
 const o=window.ownerBusiness,c=o.copy[lang];card.replaceChildren();
 const put=(tag,msg)=>{const n=document.createElement(tag);n.textContent=msg;card.append(n);return n};
 put("strong",o.name);put("small",c.section);
 put("span",c.service+" · "+c.access);put("span",c.person+": "+o.contact);
 const site=put("a",c.website);site.href=o.website;
 const phone=put("a",o.phone);phone.href=o.tel;
 put("small",c.notice);
};
