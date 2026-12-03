const respond=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export default {async fetch(req,env){
  const u=new URL(req.url);
  if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
  if (u.pathname!=='/api/v1/listings') return respond({error:'not_found'},404);
  if (req.method!=='GET') return respond({error:'method_not_allowed'},405);
  if (!env.DB) return respond({error:'not_configured'},503);
  const query=(u.searchParams.get('q')||'').normalize('NFC').trim().slice(0,80);
  const city=(u.searchParams.get('city')||'').normalize('NFC').trim().slice(0,50);
  const category=(u.searchParams.get('category')||'').trim().slice(0,50);
  const lang=u.searchParams.get('lang')==='es'?'es':'en';
  const escaped=query.replace(/[\\%_]/g,'\\$&');
  try{
    const result=await env.DB.prepare(`SELECT id,name,city,label_en,label_es,website,address_public,verification,checked_on,source
      FROM directory_public WHERE (?='' OR city=?) AND (?='' OR category_id=?)
      AND (?='' OR name LIKE ? ESCAPE '\\' OR label_en LIKE ? ESCAPE '\\' OR label_es LIKE ? ESCAPE '\\')
      ORDER BY name,city LIMIT 100`).bind(city,city,category,category,query,`%${escaped}%`,`%${escaped}%`,`%${escaped}%`).all();
    return respond({language:lang,results:result.results??[]});
  }catch{return respond({error:'temporarily_unavailable'},503);}
}};
