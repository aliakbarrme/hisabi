/* ---------- Hisabi standalone runtime: everything stays on this device ---------- */
window.HISABI_STANDALONE=true;
(()=>{
  const KEY='hisabi_db_v1';
  let store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){store={}}
  const subs=[];
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){throw {code:'quota_exceeded'}}};
  const cp=o=>o==null?o:JSON.parse(JSON.stringify(o));
  const dsnap=p=>({id:p.split('/').pop(),exists:p in store,data:()=>cp(store[p]),metadata:{fromCache:false,hasPendingWrites:false}});
  const qsnap=c=>{const docs=Object.keys(store).filter(p=>p.slice(0,p.lastIndexOf('/'))===c).sort().map(dsnap);return{docs,size:docs.length,empty:!docs.length,docChanges:()=>[],metadata:{fromCache:false,hasPendingWrites:false}}};
  const emit=()=>{for(const s of subs.slice())setTimeout(()=>s.fire(),0)};
  window.addEventListener('storage',e=>{if(e.key===KEY){try{store=JSON.parse(e.newValue||'{}')||{}}catch(x){}emit()}});
  const doc=p=>({id:p.split('/').pop(),path:p,
    get:async()=>dsnap(p),
    set:async d=>{store[p]=cp(d);save();emit()},
    update:async d=>{if(!(p in store))throw{code:'invalid_argument'};store[p]={...store[p],...cp(d)};save();emit()},
    delete:async()=>{delete store[p];save();emit()},
    onSnapshot:(next)=>{const s={fire:()=>next(dsnap(p))};subs.push(s);setTimeout(s.fire,0);return()=>{const i=subs.indexOf(s);if(i>=0)subs.splice(i,1)}},
    collection:c=>col(p+'/'+c)});
  const col=c=>({path:c,doc:id=>doc(c+'/'+(id||Date.now().toString(36))),get:async()=>qsnap(c),
    onSnapshot:(next)=>{const s={fire:()=>next(qsnap(c))};subs.push(s);setTimeout(s.fire,0);return()=>{const i=subs.indexOf(s);if(i>=0)subs.splice(i,1)}}});
  const db={doc,collection:col,_all:()=>cp(store),_replace:o=>{store=cp(o)||{};save();emit()}};
  // voice: the phone's own speech recognition (Chrome on Android, Edge, Safari)
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  let dict=null;
  if(SR){let rec=null,on={p:()=>{},f:()=>{},s:()=>{}};
    dict={onPartial:f=>on.p=f,onFinal:f=>on.f=f,onState:f=>on.s=f,
      start:()=>new Promise((res,rej)=>{try{rec=new SR();rec.lang=document.documentElement.lang==='en'?'en-US':'bn-BD';rec.interimResults=true;rec.continuous=false;
        rec.onresult=e=>{let fin='',part='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)fin+=r[0].transcript;else part+=r[0].transcript}if(part)on.p({text:part});if(fin)on.f({text:fin.trim()})};
        rec.onerror=e=>{on.s({state:'idle',reason:e.error});if(e.error==='not-allowed')rej({code:'not_granted'})};
        rec.onend=()=>on.s({state:'idle',reason:'stopped'});
        rec.start();on.s({state:'listening'});res()}catch(e){rej({code:'dismissed'})}}),
      stop:async()=>{try{rec&&rec.stop()}catch(e){}}};}
  const downloads={save:async({filename,data})=>{const blob=data instanceof Blob?data:new Blob([data]);const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return{status:'saved'}}};
  // AI: the user's own Gemini API key, kept only on this phone
  const GK='hisabi_gemini_key';
  const MODELS=['gemini-3.5-flash-lite','gemini-3.8-flash'];
  const getKey=()=>{try{return localStorage.getItem(GK)||''}catch(e){return ''}};
  async function gem(prompt){
    const key=getKey();if(!key)throw{code:'not_granted'};
    let last;
    for(const m of MODELS){
      const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'POST',
        headers:{'Content-Type':'application/json','x-goog-api-key':key},
        body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json'}})}).catch(()=>null);
      if(!r){last={code:'offline'};continue}
      if(r.status===400||r.status===401||r.status===403){const j=await r.json().catch(()=>({}));const msg=JSON.stringify(j);
        if(/API_KEY|api key|PERMISSION/i.test(msg))throw{code:'bad_key'};last={code:'bad_request'};continue}
      if(r.status===404){last={code:'no_model'};continue}
      if(r.status===429){throw{code:'rate_limited'}}
      if(!r.ok){last={code:'unavailable'};continue}
      const j=await r.json();const txt=((j.candidates||[])[0]?.content?.parts||[]).map(x=>x.text||'').join('');
      return {text:txt};
    }
    throw last||{code:'unavailable'};
  }
  const sample=Object.assign(async(input)=>gem(typeof input==='string'?input:input.map(x=>x.content).join('\n\n')),{
    json:async(prompt)=>{const {text}=await gem(prompt+'\n\nReply with JSON only.');const s=text.replace(/^```(json)?\s*|\s*```$/g,'').trim();return JSON.parse(s.slice(s.search(/[\[{]/)))},
    limits:async()=>({images:false})});
  window.HISABI_AI={getKey,setKey:k=>{try{k?localStorage.setItem(GK,k):localStorage.removeItem(GK)}catch(e){}},test:()=>gem('Reply with {"ok":true}')};
  window.claude={use:async n=>n==='db'?db:n==='dictation'?dict:n==='downloads'?downloads:n==='sample'?(getKey()?sample:null):null};
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  if('serviceWorker' in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
