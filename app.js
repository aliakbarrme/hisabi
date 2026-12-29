{
/* ---------- words ---------- */
const CATS=[
 {k:'food',bn:'খাবার',en:'Food',c:'#e4572e',kw:['khabar','khawa','lunch','dinner','breakfast','nasta','nashta','cha','tea','coffee','biriyani','biryani','restaurant','snack','snacks','pizza','burger','juice','pani','water','food','খাবার','খাওয়া','নাস্তা','চা','কফি','দুপুর','দুপুরের','রাতের','বিরিয়ানি','পানি','ভাত','bhat','vat','singara','সিঙ্গারা','samosa','সমুচা','বিস্কুট','biscuit','cake','কেক']},
 {k:'bazar',bn:'বাজার',en:'Groceries',c:'#f29e4c',kw:['bazar','bazaar','grocery','groceries','chal','rice','dal','tel','oil','mach','mangsho','sobji','shobji','vegetables','dim','egg','eggs','fish','meat','murgi','chicken','dudh','milk','বাজার','চাল','ডাল','তেল','মাছ','মাংস','সবজি','ডিম','মুরগি','দুধ','আলু','alu','potato','পেঁয়াজ','peyaj','onion','fruit','fol','ফল','চিনি','sugar','লবণ','মসলা']},
 {k:'rent',bn:'বাসা ভাড়া',en:'House rent',c:'#8338ec',kw:['basa','house rent','rent','বাসা']},
 {k:'transport',bn:'যাতায়াত',en:'Transport',c:'#2a9d8f',kw:['rickshaw','riksha','rikshaw','bus','cng','uber','pathao','train','fuel','petrol','octane','bike','auto','launch','taxi','গাড়ি','রিকশা','বাস','সিএনজি','ট্রেন','যাতায়াত','ভাড়া','অটো','উবার','পাঠাও','toll','টোল','parking','তেল ভরা']},
 {k:'bills',bn:'বিল ও রিচার্জ',en:'Bills & recharge',c:'#3a86ff',kw:['bill','current','electricity','biddut','gas','wifi','internet','net','recharge','mobile','flexi','বিল','বিদ্যুৎ','গ্যাস','ইন্টারনেট','রিচার্জ','মোবাইল']},
 {k:'family',bn:'পরিবার',en:'Family',c:'#ff006e',kw:['family','abba','amma','baba','ammu','abbu','bou','wife','baby','meye','chele','mother','father','বাড়ি','পরিবার','আব্বা','আম্মা','আম্মার','বাবা','মা','বউ','মেয়ে','ছেলে']},
 {k:'health',bn:'স্বাস্থ্য',en:'Health',c:'#06a77d',kw:['medicine','oshud','osud','oshudh','doctor','hospital','pharmacy','test','ওষুধ','ডাক্তার','হাসপাতাল']},
 {k:'edu',bn:'শিক্ষা',en:'Education',c:'#118ab2',kw:['book','books','boi','course','school','fee','tuition','class','বই','কোর্স','স্কুল','টিউশন']},
 {k:'shopping',bn:'কেনাকাটা',en:'Shopping',c:'#c9184a',kw:['shopping','jama','shirt','pant','dress','shoe','shoes','juta','kapor','panjabi','daraz','gadget','কেনাকাটা','জামা','কাপড়','জুতা','পাঞ্জাবি']},
 {k:'fun',bn:'বিনোদন',en:'Entertainment',c:'#d99a00',kw:['movie','cinema','ghora','tour','trip','netflix','game','বিনোদন','ঘোরা','সিনেমা']},
 {k:'work',bn:'কাজ/ব্যবসা',en:'Work/Business',c:'#3d5a80',kw:['domain','hosting','server','office','client','software','subscription','claude','chatgpt','figma','canva','ads','boost','হোস্টিং','ডোমেইন','অফিস']},
 {k:'gift',bn:'দান/উপহার',en:'Charity/Gifts',c:'#9c6644',kw:['dan','sadaqa','sadaka','gift','zakat','dawat','mosjid','charity','মসজিদ','দান','উপহার','সদকা']},
 {k:'other',bn:'অন্যান্য',en:'Other',c:'#8d99ae',kw:[]}
];
const CAT=Object.fromEntries(CATS.map(c=>[c.k,c]));
const MON={bn:['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='bn';
try{const s=localStorage.getItem('ka_lang');if(s==='en'||s==='bn')lang=s}catch(e){}
const t=(k,v)=>{let s=(L[lang][k]??L.bn[k]??k);if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
const cname=k=>(CAT[k]||CAT.other)[lang];
const cur=()=>lang==='en'?'Tk ':'৳';
const kfmt=n=>cur()+(n>=1000?(+(n/1000).toFixed(1))+'k':n);
const tk=n=>(n<0?'−':'')+cur()+Math.round(Math.abs(n||0)).toLocaleString('en-IN');
const pad=n=>String(n).padStart(2,'0');
const ymOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const ymName=ym=>{const[y,m]=ym.split('-');return MON[lang][+m-1]+' '+y};
const MONS={bn:['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const ymShort=ym=>{const[y,m]=ym.split('-');return MONS[lang][+m-1]+' '+y};
const monShort=ym=>MON[lang][+ym.split('-')[1]-1].slice(0,lang==='en'?3:20);
const dim=ym=>{const[y,m]=ym.split('-').map(Number);return new Date(y,m,0).getDate()};
const prevYm=ym=>{const[y,m]=ym.split('-').map(Number);return ymOf(new Date(y,m-2,1))};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clone=o=>JSON.parse(JSON.stringify(o||{}));
const sum=(a,f)=>(a||[]).reduce((s,x)=>s+(+f(x)||0),0);
const fmtTime=at=>new Date(at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});

let db=null,sample=null,downloads=null,mcp=null,dict=null;
let settings={salary:40000,warnAt:10000,dangerAt:5000,appName:'',photo:'',lang:''};
let months={},loaded=false,seen=false;
let thisYm=ymOf(new Date()),viewYm=thisYm;
let pending=[],filterCat='',q='',autoDone=false,allRows=false,allCats=false;
let ready=false,settingsReady=false;

/* ---------- toast / status ---------- */
let toastT;
function toast(msg,actLabel,act){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';const s=document.createElement('span');s.textContent=msg;d.append(s);if(actLabel){const b=document.createElement('button');b.textContent=actLabel;b.onclick=()=>{d.remove();act()};d.append(b)}document.body.append(d);clearTimeout(toastT);toastT=setTimeout(()=>d.remove(),6000)}
let dbNote='';
function status(msg){const s=$('status');s.textContent=msg||'';s.classList.toggle('hide',!msg)}

/* ---------- data ---------- */
function M(ym){return months[ym]||{ym,credits:[],items:[]}}
function totals(ym){const m=M(ym),cr=m.credits||[];const inc=sum(cr,x=>x.amt),carry=sum(cr.filter(x=>x.carry),x=>x.amt),out=sum(m.items,x=>x.amt);return{inc,carry,earn:inc-carry,out,bal:inc-out,saved:inc-carry-out}}
function catTotals(ym){const o={};for(const it of M(ym).items||[])o[it.cat]=(o[it.cat]||0)+(+it.amt||0);return Object.entries(o).sort((a,b)=>b[1]-a[1])}
const hasData=ym=>!!months[ym]&&((months[ym].items||[]).length||(months[ym].credits||[]).length);
let wq=Promise.resolve();
const busy={},dirty=new Set(); /* months still being written, or whose write failed: the local copy wins until saved */
function push(ym){
  if(!db)return wq;
  busy[ym]=(busy[ym]||0)+1;
  const put=()=>db.doc('months/'+ym).set(clone(months[ym]));
  wq=wq.then(put).catch(()=>new Promise(r=>setTimeout(r,1200)).then(put)).then(()=>{dirty.delete(ym);if(!dirty.size&&dbNote===t('saveFail')){dbNote='';status('')}},()=>{dirty.add(ym);dbNote=t('saveFail');status(dbNote)}).then(()=>{busy[ym]--});
  return wq;
}
function retryDirty(){for(const ym of dirty)if(!busy[ym])push(ym)}
addEventListener('online',retryDirty);
function saveMonth(ym,fn){
  const m=clone(M(ym));m.ym=ym;m.credits=m.credits||[];m.items=m.items||[];
  if(fn(m)===false)return wq;
  m.updatedAt=Date.now();months[ym]=m;render();
  return push(ym);
}

/* ---------- automatic new month with carry-over ---------- */
function rollover(){
  if(!loaded||!db)return;
  const cur=months[thisYm];
  if(cur&&cur.carryFrom!==undefined)return;
  const prev=Object.keys(months).filter(y=>y<thisYm&&hasData(y)).sort().pop();
  if(!prev)return;
  const carry=Math.round(totals(prev).bal);
  if(!months[prev].closed)saveMonth(prev,m=>{m.closed=true;m.closedAt=Date.now()});
  if(!months[prev].report)makeReport(prev,true);
  saveMonth(thisYm,m=>{
    if(m.carryFrom!==undefined)return false;
    m.carryFrom=prev;
    if(carry!==0&&!m.credits.some(c=>c.id==='carry-'+prev)){
      const[y,mo]=thisYm.split('-').map(Number);
      m.credits.unshift({id:'carry-'+prev,amt:carry,carry:true,from:prev,note:'',at:new Date(y,mo-1,1,0,0).getTime()});
    }
  });
  if(viewYm===prev)viewYm=thisYm;
  toast(carry>0?t('newMonthP',{m:ymName(thisYm),p:ymName(prev),x:tk(carry)}):carry<0?t('newMonthM',{m:ymName(thisYm),p:ymName(prev),x:tk(-carry)}):t('newMonth0',{m:ymName(thisYm)}));
}
const creditLabel=c=>c.carry?(c.amt>=0?t('carryPlus'):t('carryMinus')):(!c.note||c.note==='বেতন'||/^salary$/i.test(c.note)?t('salary'):c.note);

/* ---------- local parser ---------- */
const bnd='০১২৩৪৫৬৭৮৯';
const enDigits=s=>s.replace(/[০-৯]/g,d=>bnd.indexOf(d));
const norm=s=>enDigits(String(s||'')).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
for(const c of CATS)c.kw=c.kw.map(k=>k.normalize('NFC'));
const WEAK=['দুপুর','দুপুরের','রাতের'];
/* past entries teach the category: a note he filed before goes to the same place again */
function learned(){const o={};for(const y of Object.keys(months).sort())for(const it of [...(months[y].items||[])].sort((a,b)=>a.at-b.at)){const n=norm(it.note);if(n)o[n]=it.cat}return o}
function guessCat(note,mem){
  const s=norm(note);if(mem&&mem[s])return mem[s];
  if(/বাসা ?ভাড়া|basa ?(vara|bhara)|house ?rent/.test(s))return 'rent';
  const toks=s.split(' ');
  const hit=k=>/^[\x00-\x7f]+$/.test(k)?(' '+s+' ').includes(' '+k+' '):k.includes(' ')?s.includes(k):toks.some(w=>k.length<=2?w===k:w.startsWith(k));
  for(const weak of [false,true])for(const c of CATS)for(const k of c.kw)if(WEAK.includes(k)===weak&&hit(k))return c.k;
  return ''}
const END='(?![\\p{L}\\p{M}])',BEG='(?<![\\p{L}\\p{M}])';
const word=(w,f)=>new RegExp(BEG+'(?:'+w.normalize('NFC')+')'+END,f||'iu');
const UNIT=new RegExp('^\\s*(?:%|(?:'+'kg|kilo|kgs|gm|g|gram|l|ltr|liter|litre|ml|pcs|pc|piece|pieces|ta|ti|din|diner|day|days|jon|gb|mb|dozen|hali|month|months|mash|am|pm|কেজি|গ্রাম|লিটার|টা|টি|দিন|দিনের|জন|জিবি|এমবি|ডজন|হালি|মাস|মাসের|পিস'.normalize('NFC')+')'+END+')','iu');
const KILO=new RegExp('^\\s*(?:k|হাজার|hajar|hazar|thousand)'+END,'iu');
const YDAY=word('gotokal|gotokaal|গতকাল|গতকালের|yesterday'),PDAY=word('porshu|পরশু'),AGO=word('(\\d+)\\s*(?:days? ago|din age|দিন আগে)');
const FILL=word('tk|taka|takar|bdt|yesterday|gotokal|gotokaal|porshu|টাকা|টাকার|গতকাল|গতকালের|পরশু','giu');
const TRICKY=word('দেড়|আড়াই|সাড়ে|সোয়া|পৌনে|der|dersho|arai|sare|শ|শত|লাখ|lakh|lac|তারিখ|tarikh');
const GOT=word('pelam|paisi|peyechi|পেলাম|পেয়েছি|received|got|bonus|বোনাস|income|আয়'),PAY=word('salary|beton|বেতন|joma|জমা'),GAVE=word('dilam|disi|diyechi|দিলাম|দিয়েছি|gave');
/* returns {items, sure}: sure = every amount and category is clear, so it can be saved without asking */
function localParse(text){
  const items=[],mem=learned();let sure=true;
  const src=enDigits(text.normalize('NFC')).replace(/(\d),(?=(?:\d{2},)*\d{3}(?!\d))/g,'$1');
  if(TRICKY.test(src))sure=false;
  for(let part of src.split(/[,\n;।]|\s+(?:ar|and|আর|এবং|o)\s+/i)){
    part=part.trim();if(!part)continue;
    const ago=part.match(AGO),daysAgo=ago?Math.min(31,+ago[1]):YDAY.test(part)?1:PDAY.test(part)?2:0;
    if(ago)part=part.replace(ago[0],' ').trim();
    const am=[];
    for(const m of part.matchAll(/\d+(?:\.\d+)?/g)){
      const rest=part.slice(m.index+m[0].length),k=rest.match(KILO);
      if(!k&&UNIT.test(rest))continue;
      if(/[\p{L}\p{M}]$/u.test(part.slice(0,m.index))&&/^[a-z]/i.test(part.slice(m.index-1,m.index)))sure=false;
      const v=Math.round(parseFloat(m[0])*(k?1000:1));if(v)am.push({v,s:m.index,e:m.index+m[0].length+(k?k[0].length:0)});
    }
    if(!am.length){sure=false;continue}
    const before=norm(part.slice(0,am[0].s).replace(FILL,' '))!=='';
    am.forEach((a,i)=>{
      const raw=am.length===1?part.slice(0,a.s)+' '+part.slice(a.e):before?part.slice(i?am[i-1].e:0,a.s):part.slice(a.e,i+1<am.length?am[i+1].s:undefined);
      const note=raw.replace(FILL,' ').replace(/[৳]/g,' ').replace(/\s+/g,' ').replace(/^[\s\-–:=.]+|[\s\-–:=.]+$/g,'').trim();
      let inc=false;
      if(GOT.test(note))inc=true;else if(PAY.test(note)&&!GAVE.test(note)){inc=true;if(norm(note).split(' ').length>1||/joma|জমা/i.test(note))sure=false}
      const cat=inc?'':guessCat(note,mem);
      if(!note||(!inc&&!cat))sure=false;
      items.push({type:inc?'income':'expense',amount:a.v,cat:cat||(inc?'':'other'),note:note.slice(0,80)||(lang==='en'?'Expense':'খরচ'),daysAgo});
    });
  }
  return{items,sure:sure&&items.length>0};
}
async function aiParse(text){
  if(!sample)return null;
  const r=await sample.json(`You are an expense-entry parser for a Bangladeshi user. The input is Bangla, Banglish (Bangla in Latin letters) or English, possibly from voice dictation, and may contain several entries.
Return ONLY JSON: {"items":[{"type":"expense"|"income","amount":number (BDT, whole taka; "1.5k" or "দেড় হাজার" = 1500),"cat":one of ${CATS.map(c=>c.k).join('|')},"note":"short clear label ${t('noteLang')}","daysAgo":0 or more ("gotokal"/গতকাল/yesterday=1, "porshu"=2)}]}
Category meanings: ${CATS.map(c=>c.k+'='+c.en).join(', ')}. Salary, payment received, bonus = income. Ignore words without an amount.
Input: """${text}"""`,{modelTier:'quick'});
  const items=(r&&r.items||[]).filter(x=>x&&+x.amount>0).map(x=>({type:x.type==='income'?'income':'expense',amount:Math.round(+x.amount),cat:CAT[x.cat]?x.cat:'other',note:String(x.note||'').slice(0,80)||(lang==='en'?'Expense':'খরচ'),daysAgo:Math.max(0,Math.min(31,+x.daysAgo||0))}));
  return items.length?items:null;
}

/* ---------- entry ---------- */
let parsing=false;
async function doParse(){
  const box=$('entryText'),text=box.value.trim();if(!text){box.focus();return}
  if(parsing)return;if(!ready){toast(t('loading'));return}
  const loc=localParse(text);
  if(loc.sure){pending=[];renderPrev();commit(loc.items);return}
  const b=$('parseBtn'),ym=viewYm;parsing=true;b.disabled=true;b.textContent=t('thinking');
  let items=null;
  try{items=await Promise.race([aiParse(text),new Promise(r=>setTimeout(()=>r(null),12000))])}catch(e){if(e&&e.code==='not_granted')sample=null}
  if(!items)items=loc.items;
  parsing=false;b.disabled=false;b.textContent=t('give');
  if(ym!==viewYm)return;
  if(!items.length){toast(t('noAmount'));return}
  pending=items;renderPrev();$('prev').scrollIntoView({block:'nearest'});
}
function renderPrev(){
  const p=$('prev');p.classList.toggle('hide',!pending.length);if(!pending.length){p.innerHTML='';return}
  const opts=c=>CATS.map(x=>`<option value="${x.k}"${x.k===c?' selected':''}>${esc(x[lang])}</option>`).join('')+`<option value="+"${c==='+'?' selected':''}>+ ${esc(t('incomeCat'))}</option>`;
  p.innerHTML=`<div class="mute">${esc(t('check'))}</div>`+pending.map((it,i)=>`<div class="prow${it.type==='income'?' inc':''}" data-i="${i}">
    <input data-f="note" value="${esc(it.note)}" aria-label="${esc(t('note'))}">
    <input data-f="amount" type="number" inputmode="numeric" value="${esc(it.amount)}" aria-label="${esc(t('amount'))}">
    <select data-f="cat" aria-label="${esc(t('category'))}">${opts(it.type==='income'?'+':it.cat)}</select>
    <button class="x" data-x="${i}" aria-label="${esc(t('del'))}">✕</button></div>`).join('')+
    `<div class="erow"><button class="btn-red grow" id="saveBtn">${esc(t('saveN',{n:pending.length}))}</button><button id="cancelBtn">${esc(t('cancel'))}</button></div>`;
}
$('prev').addEventListener('input',e=>{const r=e.target.closest('.prow');if(!r)return;const it=pending[+r.dataset.i],f=e.target.dataset.f,v=e.target.value;if(!it||!f)return;
  if(f==='cat'){it.type=v==='+'?'income':'expense';it.cat=v==='+'?'':v;r.classList.toggle('inc',v==='+')}else it[f]=f==='amount'?Math.round(+v||0):v});
$('prev').addEventListener('click',e=>{
  if(e.target.dataset.x!=null){pending.splice(+e.target.dataset.x,1);renderPrev();return}
  if(e.target.id==='cancelBtn'){pending=[];renderPrev();return}
  if(e.target.id==='saveBtn')commit(pending);
});
function stampFor(ym,daysAgo){
  const now=new Date();
  if(ym===thisYm){const d=new Date(now);d.setDate(d.getDate()-(daysAgo||0));return ymOf(d)===ym?d.getTime():now.getTime()}
  const[y,m]=ym.split('-').map(Number);return new Date(y,m-1,dim(ym),21,0).getTime();
}
function commit(list,keepText){
  const good=list.filter(x=>x.amount>0);if(!good.length)return;
  if(!ready){toast(t('loading'));return}
  const ym=viewYm,before=totals(ym).bal,ids=new Set();
  saveMonth(ym,m=>{for(const it of good){const at=stampFor(ym,it.daysAgo),id=uid();ids.add(id);
    if(it.type==='income')m.credits.push({id,amt:it.amount,note:it.note,at});
    else m.items.push({id,amt:it.amount,cat:it.cat||'other',note:it.note,at});}
    m.items.sort((a,b)=>b.at-a.at);});
  if(!keepText){pending=[];renderPrev();$('entryText').value='';localSet('draft','')}
  const after=totals(ym).bal;
  toast(before>settings.dangerAt&&after<=settings.dangerAt?t('crossDanger',{b:tk(after)}):before>settings.warnAt&&after<=settings.warnAt?t('crossWarn',{b:tk(after)}):t('savedToast',{n:good.length,b:tk(after)}),
    t('undo'),()=>{saveMonth(ym,m=>{m.items=m.items.filter(x=>!ids.has(x.id));m.credits=m.credits.filter(x=>!ids.has(x.id))});toast(t('undone'))});
}
$('parseBtn').onclick=doParse;
$('entryText').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();doParse()}});
$('entryText').addEventListener('input',e=>localSet('draft',e.target.value));
/* what he buys often becomes a one-tap button with the last amount */
let quick=[];
function renderChips(){
  const c={};
  for(const y of Object.keys(months).sort().slice(-3))for(const it of [...(months[y].items||[])].sort((a,b)=>a.at-b.at)){const n=norm(it.note);if(!n)continue;const o=c[n]=c[n]||{n:0};o.n++;o.note=it.note;o.amount=it.amt;o.cat=it.cat}
  quick=Object.values(c).filter(o=>o.n>1).sort((a,b)=>b.n-a.n).slice(0,4);
  $('chips').innerHTML=quick.length?quick.map((o,i)=>`<button class="chip" data-q="${i}">+ ${esc(o.note)} <span class="num">${esc(tk(o.amount))}</span></button>`).join(''):t('chips').map(s=>`<button class="chip" data-t="${esc(s)}">${esc(s)}</button>`).join('');
}
$('chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;
  if(b.dataset.q!=null){const o=quick[+b.dataset.q];if(o)commit([{type:'expense',amount:o.amount,cat:o.cat,note:o.note,daysAgo:0}],true);return}
  const a=$('entryText');a.value=(a.value.trim()?a.value.trim()+', ':'')+b.dataset.t;a.focus()};

/* ---------- voice ---------- */
let listening=false;
$('micBtn').onclick=()=>{
  if(!dict)return;
  if(listening){dict.stop().catch(()=>{});return}
  dict.start().catch(e=>{if(e&&e.code==='not_granted'){$('micBtn').classList.add('hide');toast(t('micDenied'))}});
};

/* ---------- credit ---------- */
$('creditBtn').onclick=()=>{
  const amt=Math.round(+$('creditAmt').value||0);if(amt<=0){$('creditAmt').focus();return}
  if(!ready){toast(t('loading'));return}
  saveMonth(viewYm,m=>{m.credits.push({id:uid(),amt,note:t('salary'),at:stampFor(viewYm,0)})});
  toast(t('creditToast',{m:ymName(viewYm),x:tk(amt)}));
};

/* ---------- edit sheet ---------- */
const dayStr=d=>ymOf(d)+'-'+pad(d.getDate());
function openSheet(kind,id){
  const ym=viewYm,m=M(ym),arr=kind==='in'?m.credits:m.items,it=(arr||[]).find(x=>x.id===id);if(!it)return;
  if(m.closed||it.carry){toast(t('readOnly'));return}
  const sh=document.createElement('div');sh.className='sheet';
  sh.innerHTML=`<div role="dialog" aria-label="${esc(t('editH'))}"><h2>${esc(t('editH'))}</h2>
   <input id="eNote" value="${esc(it.note)}" aria-label="${esc(t('note'))}"><input id="eAmt" type="number" inputmode="numeric" value="${esc(it.amt)}" aria-label="${esc(t('amount'))}">
   ${kind==='in'?'':`<select id="eCat" aria-label="${esc(t('category'))}">${CATS.map(x=>`<option value="${x.k}"${x.k===it.cat?' selected':''}>${esc(x[lang])}</option>`).join('')}</select>`}
   <label class="set"><span>${esc(t('date'))}</span><input id="eDate" type="date" value="${dayStr(new Date(it.at))}" min="${ym}-01" max="${ym===thisYm?dayStr(new Date()):ym+'-'+dim(ym)}"></label>
   <div class="erow"><button class="btn-red grow" id="eSave">${esc(t('save'))}</button><button id="eDel">${esc(t('del'))}</button><button id="eX">${esc(t('close'))}</button></div></div>`;
  document.body.append(sh);
  const close=()=>sh.remove();
  sh.onclick=e=>{if(e.target===sh||e.target.id==='eX')close()};
  sh.querySelector('#eSave').onclick=()=>{const amt=Math.round(+sh.querySelector('#eAmt').value||0);if(amt<=0)return;
    const de=sh.querySelector('#eDate'),nd=de.value&&de.checkValidity()&&de.value!==dayStr(new Date(it.at))?+de.value.slice(8):0;
    const note=sh.querySelector('#eNote').value.trim(),cat=sh.querySelector('#eCat')?.value;
    saveMonth(ym,mm=>{const a=kind==='in'?mm.credits:mm.items,x=a.find(y=>y.id===id);if(x){x.amt=amt;x.note=note||x.note;if(cat)x.cat=cat;if(nd){const d=new Date(x.at);d.setDate(nd);x.at=d.getTime();mm.items.sort((p,q)=>q.at-p.at)}}});close()};
  sh.querySelector('#eDel').onclick=()=>{const copy=clone(it);
    saveMonth(ym,mm=>{if(kind==='in')mm.credits=mm.credits.filter(y=>y.id!==id);else mm.items=mm.items.filter(y=>y.id!==id)});close();
    toast(t('deleted'),t('undo'),()=>saveMonth(ym,mm=>{(kind==='in'?mm.credits:mm.items).push(copy);mm.items.sort((a,b)=>b.at-a.at)}))};
}
$('list').onclick=e=>{const b=e.target.closest('.tx');if(b)openSheet(b.dataset.k,b.dataset.id)};
$('search').oninput=e=>{q=e.target.value.trim().toLowerCase();renderList()};
$('catFilter').onchange=e=>{filterCat=e.target.value;renderCats();renderList()};
$('monthSel').onchange=e=>{viewYm=e.target.value;pending=[];allRows=allCats=false;filterCat='';$('catFilter').value='';q='';$('search').value='';renderPrev();render()};
$('listMore').onclick=()=>{allRows=!allRows;renderList()};
$('catMore').onclick=()=>{allCats=!allCats;renderCats()};
$('cats').onclick=e=>{const b=e.target.closest('.cat');if(!b)return;filterCat=filterCat===b.dataset.c?'':b.dataset.c;$('catFilter').value=filterCat;renderCats();renderList();if(filterCat)$('listCard').scrollIntoView({block:'nearest'})};
const closeSet=()=>{$('setSheet').classList.add('hide');draftPhoto=null;paintSettings();$('gearBtn').focus()};
$('gearBtn').onclick=()=>{paintSettings();$('setSheet').classList.remove('hide');$('sName').focus({preventScroll:true})};
$('sClose').onclick=closeSet;$('setSheet').onclick=e=>{if(e.target.id==='setSheet')closeSet()};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const dyn=[...document.querySelectorAll('.sheet:not(#setSheet)')].pop();if(dyn)dyn.remove();else if(!$('setSheet').classList.contains('hide'))closeSet()});

/* ---------- language & identity ---------- */
function setLang(l,persist){
  lang=l;try{localStorage.setItem('ka_lang',l)}catch(e){}
  document.documentElement.lang=l;
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));
  if(window.HISABI_AI&&$('aiState'))paintAI();
  document.querySelectorAll('[data-ph]').forEach(el=>{el.placeholder=t(el.dataset.ph);el.setAttribute('aria-label',t(el.dataset.ph))});
  $('curSym').textContent=cur().trim();
  $('gearBtn').setAttribute('aria-label',t('setH'));$('gearBtn').title=t('setH');
  $('catFilter').innerHTML=`<option value="">${esc(t('allCats'))}</option>`+CATS.map(c=>`<option value="${c.k}"${c.k===filterCat?' selected':''}>${esc(c[lang])}</option>`).join('');
  $('micBtn').setAttribute('aria-label',t(listening?'micStop':'mic'));$('micBtn').title=t('mic');
  if(persist){settings.lang=l;if(db&&settingsReady)db.doc('app/settings').update({lang:l}).catch(()=>{})}
  paintIdentity();renderPrev();render();
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang,true));
const DEF_ICON='<svg width="22" height="22" viewBox="0 0 26 26" aria-hidden="true"><rect x="3" y="2" width="18" height="22" rx="3" fill="#a4161a"/><rect x="3" y="2" width="5" height="22" rx="2" fill="#f4a300"/><path d="M11 8h7M11 12h7M11 16h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
let draftPhoto=null;
function avHTML(src){return src&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(src)?`<img alt="" src="${src}">`:DEF_ICON}
function paintIdentity(){
  const name=settings.appName||t('brand');
  $('brandName').textContent=name;document.title=name;
  $('av').innerHTML=avHTML(settings.photo);
  $('avBig').innerHTML=avHTML(draftPhoto??settings.photo);
  $('sPhotoX').classList.toggle('hide',!(draftPhoto??settings.photo));
}
$('sPhoto').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const img=new Image(),url=URL.createObjectURL(f);
  img.onload=()=>{URL.revokeObjectURL(url);openCrop(img)};img.onerror=()=>toast(t('photoBad'));img.src=url};
function openCrop(img){
  const S=560;let zoom=1,ox=0,oy=0,rot=0;
  const sh=document.createElement('div');sh.className='sheet';
  sh.innerHTML=`<div role="dialog" aria-label="${esc(t('cropH'))}"><h2>${esc(t('cropH'))}</h2>
   <canvas width="${S}" height="${S}" class="cropc" aria-label="${esc(t('cropHint'))}"></canvas>
   <label class="zoomr"><span>${esc(t('zoom'))}</span><input type="range" min="1" max="4" step="0.01" value="1"></label>
   <p class="mute" style="margin:0;text-align:center">${esc(t('cropHint'))}</p>
   <div class="erow"><button id="cRot">↻ ${esc(t('rotate'))}</button><button class="btn-red grow" id="cUse">${esc(t('usePhoto'))}</button><button id="cX">${esc(t('cancel'))}</button></div></div>`;
  document.body.append(sh);
  const cv=sh.querySelector('canvas'),cx=cv.getContext('2d'),zr=sh.querySelector('input[type=range]');
  const paint=(ctx,size)=>{const k=size/S,rw=rot%180?img.height:img.width,rh=rot%180?img.width:img.height,s=S/Math.min(rw,rh)*zoom;
    const mx=(rw*s-S)/2,my=(rh*s-S)/2;ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy));
    ctx.save();ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.translate(size/2+ox*k,size/2+oy*k);ctx.rotate(rot*Math.PI/180);
    ctx.drawImage(img,-img.width*s*k/2,-img.height*s*k/2,img.width*s*k,img.height*s*k);ctx.restore()};
  const draw=()=>{paint(cx,S);cx.fillStyle='rgba(0,0,0,.55)';cx.beginPath();cx.rect(0,0,S,S);cx.arc(S/2,S/2,S/2-6,0,Math.PI*2,true);cx.fill('evenodd');
    cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(S/2,S/2,S/2-6,0,Math.PI*2);cx.stroke()};
  let drag=null;
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const f=S/cv.getBoundingClientRect().width;ox+=(e.clientX-drag.x)*f;oy+=(e.clientY-drag.y)*f;drag={x:e.clientX,y:e.clientY};draw()});
  cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
  cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(1,Math.min(4,zoom*(e.deltaY<0?1.08:1/1.08)));zr.value=zoom;draw()},{passive:false});
  cv.tabIndex=0;cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(d){e.preventDefault();ox+=d[0];oy+=d[1];draw()}});
  zr.oninput=()=>{zoom=+zr.value;draw()};
  sh.querySelector('#cRot').onclick=()=>{rot=(rot+90)%360;ox=oy=0;draw()};
  sh.querySelector('#cX').onclick=()=>sh.remove();
  sh.onclick=e=>{if(e.target===sh)sh.remove()};
  sh.querySelector('#cUse').onclick=()=>{const o=document.createElement('canvas');o.width=o.height=192;paint(o.getContext('2d'),192);draftPhoto=o.toDataURL('image/jpeg',.88);sh.remove();paintIdentity();toast(t('photoReady'))};
  draw();
}
$('sPhotoX').onclick=()=>{draftPhoto='';paintIdentity()};
function paintSettings(){$('sSalary').value=settings.salary;$('sWarn').value=settings.warnAt;$('sDanger').value=settings.dangerAt;$('sName').value=settings.appName||'';paintIdentity()}
$('sSave').onclick=async()=>{
  if(db&&!settingsReady){toast(t('loading'));return}
  const n=(id,d)=>{const v=$(id).value;return v===''||!(+v>=0)?d:Math.round(+v)};
  const warnAt=n('sWarn',settings.warnAt);
  settings={...settings,salary:n('sSalary',settings.salary),warnAt,dangerAt:Math.min(warnAt,n('sDanger',settings.dangerAt)),appName:$('sName').value.trim().slice(0,30),photo:draftPhoto??settings.photo,lang};
  $('creditAmt').value='';closeSet();render();
  try{if(db)await db.doc('app/settings').set(clone(settings));toast(t('setSaved'))}catch(e){toast(t('saveFail'))}};
$('jsonBtn').onclick=async()=>{if(!downloads)return;try{await downloads.save({filename:'hisabi-backup-'+thisYm+'.json',data:JSON.stringify({app:'hisabi',version:1,settings,months},null,1)})}catch(e){}};

/* ---------- render ---------- */
function render(){
  const ym=viewYm,m=M(ym),T=totals(ym),hasSalary=(m.credits||[]).some(c=>!c.carry),hasAny=(m.credits||[]).length>0,isNow=ym===thisYm;
  const yms=[...new Set([...Object.keys(months).filter(hasData),thisYm,ym])].sort().reverse();
  $('monthSel').innerHTML=yms.map(y=>`<option value="${y}"${y===ym?' selected':''}>${esc(ymShort(y))}${months[y]?.closed?' ✓':''}</option>`).join('');
  $('monthSel').classList.toggle('hide',yms.length<2);
  const live=isNow&&!m.closed,now=new Date(),daysLeft=isNow?dim(ym)-now.getDate()+1:0;
  $('balLabel').textContent=t(live?'balNow':'balEnd')+' · '+ymName(ym);
  if(isNow&&now.getDate()===dim(ym)&&now.getHours()>=22&&!m.report&&(m.items||[]).length&&loaded&&!autoDone){autoDone=true;setTimeout(()=>makeReport(ym,true).then(()=>toast(t('autoRep'))),0)}
  status(dbNote);
  if(!seen){$('creditCard').classList.add('hide');$('repCard').classList.add('hide');$('sixCard').classList.add('hide');$('list').innerHTML=$('cats').innerHTML=`<div class="empty">${esc(t('loading'))}</div>`;renderChips();return}
  $('bal').innerHTML=(T.bal<0?'−':'')+'<small>'+esc(cur().trim())+'</small>'+esc(Math.round(Math.abs(T.bal)).toLocaleString('en-IN'));
  $('stIn').textContent=tk(T.inc);$('stOut').textContent=tk(T.out);
  $('stDaysW').classList.toggle('hide',!live);$('stDays').textContent=String(daysLeft);
  const pct=T.inc>0?Math.min(100,T.out/T.inc*100):(T.out?100:0);
  $('meterSp').style.width=pct+'%';$('meterBox').setAttribute('aria-label',t('meterAria',{a:Math.round(pct)}));
  for(const[id,v]of[['notch',settings.warnAt],['notch2',settings.dangerAt]]){$(id).style.left=(T.inc>0?Math.max(0,Math.min(100,(T.inc-v)/T.inc*100)):0)+'%';$(id).classList.toggle('hide',!(v>0&&T.inc>v))}
  /* today's room: the balance this morning shared over the days left, minus what today already took */
  const key=now.toDateString(),spentToday=sum((m.items||[]).filter(x=>new Date(x.at).toDateString()===key),x=>x.amt),room=live?(T.bal+spentToday)/daysLeft-spentToday:0;
  const td=!hasAny?esc(t('startHint')):live?(T.bal<=0?esc(t('broke')):t(room>=0?'todayLeft':'todayOver',{x:esc(tk(Math.floor(Math.abs(room))))})):t(T.saved>=0?'savedM':'overM',{x:esc(tk(Math.abs(T.saved)))});
  $('today').innerHTML=td;$('today').classList.toggle('hide',!td);
  const f=live&&hasAny&&T.bal>0?forecast(m,T,now,daysLeft):null;
  $('fore').classList.toggle('hide',f===null);if(f!==null)$('fore').innerHTML=t(f>=0?'foreOk':'foreBad',{x:esc(tk(Math.round(Math.abs(f)/100)*100))});
  const low=hasAny&&T.bal<=settings.warnAt&&!m.closed,danger=low&&T.bal<=settings.dangerAt;
  $('warn').classList.toggle('hide',!low);$('warn').classList.toggle('danger',danger);
  $('warnText').textContent=T.bal<=0?t('warn0'):danger?t('danger',{b:tk(T.bal),d:tk(settings.dangerAt)}):t('warn',{b:tk(T.bal),w:tk(settings.warnAt)});
  $('creditCard').classList.toggle('hide',hasSalary||!!m.closed);
  $('creditTitle').textContent=t('creditTitle',{m:ymName(ym)});
  if(!$('creditAmt').value&&document.activeElement!==$('creditAmt'))$('creditAmt').value=settings.salary;
  const cc=(m.credits||[]).find(c=>c.carry);
  $('carryInfo').classList.toggle('hide',!cc);
  if(cc)$('carryInfo').textContent=cc.amt>=0?t('carryInfoP',{x:tk(cc.amt),p:ymName(cc.from||prevYm(ym))}):t('carryInfoM',{x:tk(-cc.amt),p:ymName(cc.from||prevYm(ym))});
  $('entryCard').classList.toggle('hide',!!m.closed);
  $('repCard').classList.toggle('hide',!hasData(ym)||(live&&!m.report&&now.getDate()<25));
  renderChips();renderCats();renderList();renderReport();renderSix();
}
/* month-end guess from everyday spending; rent and bills come once, so they don't set the pace */
function forecast(m,T,now,daysLeft){
  const its=m.items||[];if(its.length<5)return null;
  const first=Math.min(...its.map(x=>new Date(x.at).getDate())),span=now.getDate()-first+1;if(span<5)return null;
  return T.bal-sum(its.filter(x=>x.cat!=='rent'&&x.cat!=='bills'),x=>x.amt)/span*(daysLeft-1);
}
function renderCats(){
  const ct=catTotals(viewYm),out=totals(viewYm).out,N=5,cut=ct.length>N+1;
  $('catCard').classList.toggle('hide',!ct.length);
  $('cats').innerHTML=(cut&&!allCats?ct.slice(0,N):ct).map(([k,v])=>{const c=CAT[k]||CAT.other,p=out?v/out*100:0;
    return `<button class="cat" data-c="${esc(c.k)}" aria-pressed="${filterCat===c.k}"><span class="n"><span class="dot" style="background:${c.c}"></span>${esc(c[lang])}</span><span class="v num">${esc(tk(v))}</span><span class="p num">${Math.round(p)}%</span>
    <span class="bar"><i style="width:${p.toFixed(1)}%;background:${c.c}"></i></span></button>`}).join('');
  $('catMore').classList.toggle('hide',!cut);$('catMore').textContent=allCats?t('showLess'):t('showAll',{n:ct.length});
}
function renderList(){
  const m=M(viewYm),all=[...(m.credits||[]).map(x=>({...x,k:'in'})),...(m.items||[]).map(x=>({...x,k:'out'}))].sort((a,b)=>b.at-a.at);
  const N=8,find=q||filterCat;let rows=all;
  if(filterCat)rows=rows.filter(r=>r.k==='out'&&(CAT[r.cat]?r.cat:'other')===filterCat);
  if(q){const nq=enDigits(q).normalize('NFC');rows=rows.filter(r=>(r.k==='in'?creditLabel(r):r.note||'').normalize('NFC').toLowerCase().includes(nq)||String(r.amt).includes(nq))}
  $('listTools').classList.toggle('hide',all.length<=N&&!find);
  const cut=!find&&rows.length>N+2;
  $('listMore').classList.toggle('hide',!cut);$('listMore').textContent=allRows?t('showLess'):t('showAll',{n:rows.length});
  if(!rows.length){$('list').innerHTML=`<div class="empty">${esc(t(all.length?'noMatch':'noEntries'))}</div>`;return}
  const dayOf=at=>dayStr(new Date(at)),dayOut={};for(const r of rows)if(r.k==='out')dayOut[dayOf(r.at)]=(dayOut[dayOf(r.at)]||0)+(+r.amt||0);
  const groups={};for(const r of cut&&!allRows?rows.slice(0,N):rows)(groups[dayOf(r.at)]=groups[dayOf(r.at)]||[]).push(r);
  $('list').innerHTML=Object.entries(groups).map(([key,rs])=>{const d=new Date(rs[0].at);
    return `<div class="day"><div class="dayh"><span>${d.getDate()} ${esc(MON[lang][d.getMonth()])}, ${esc(d.toLocaleDateString(lang==='bn'?'bn-BD':'en-GB',{weekday:'long'}))}</span><span class="num">${dayOut[key]?esc(t('dayOut',{x:tk(dayOut[key])})):''}</span></div>`+
    rs.map(r=>{const isIn=r.k==='in',c=isIn?{c:r.amt<0?'var(--neg)':'var(--ok)'}:(CAT[r.cat]||CAT.other),neg=isIn&&r.amt<0;
      return `<button class="tx${isIn?(neg?' neg':' in'):''}" data-k="${r.k}" data-id="${esc(r.id)}"><span class="dot" style="background:${c.c}"></span><span><span>${esc(isIn?creditLabel(r):r.note)}</span><br><span class="t">${esc(isIn?t('incomeCat'):c[lang])} · ${esc(fmtTime(r.at))}</span></span><span class="a num">${isIn?(neg?'':'+')+esc(tk(r.amt)):'−'+esc(tk(r.amt))}</span></button>`}).join('')+'</div>'}).join('');
}

/* ---------- month report ---------- */
function stats(ym){
  const m=M(ym),T=totals(ym),ct=catTotals(ym),days=new Set((m.items||[]).map(i=>new Date(i.at).getDate())).size||1;
  return{ym,month:ymName(ym),income:T.earn,carriedIn:T.carry,spent:T.out,saved:T.saved,balance:T.bal,saveRate:T.earn?Math.round(T.saved/T.earn*100):0,entries:(m.items||[]).length,
    dailyAvg:Math.round(T.out/Math.max(1,ym===thisYm?new Date().getDate():dim(ym))),activeDays:days,
    byCategory:ct.map(([k,v])=>({cat:cname(k),amount:v,pct:T.out?Math.round(v/T.out*100):0})),
    biggest:[...(m.items||[])].sort((a,b)=>b.amt-a.amt).slice(0,8).map(i=>({note:i.note,amt:i.amt,cat:cname(i.cat)}))};
}
async function makeReport(ymArg,quiet){
  const ym=typeof ymArg==='string'?ymArg:viewYm,s=stats(ym);
  if(!s.entries&&!s.income){toast(t('repEmpty'));return}
  const b=$('repBtn');b.disabled=true;b.textContent=t('repWorking');
  const prev=[prevYm(ym),prevYm(prevYm(ym))].filter(hasData).map(y=>({month:ymName(y),spent:totals(y).out,byCategory:catTotals(y).map(([k,v])=>({cat:cname(k),amount:v}))}));
  let ai=null;
  if(sample){try{ai=await sample.json(`You are a warm, practical personal-finance coach for a freelancer in Bangladesh. Write in ${t('aiLang')}. Here is one month of his spending (amounts in BDT; "income" excludes money carried over from last month): ${JSON.stringify(s)}. Previous months for comparison: ${JSON.stringify(prev)}.
Return ONLY JSON: {"headline":"one encouraging sentence summing up the month","praise":"one thing he did well","advice":[3 to 5 items {"title":"short action","detail":"1-2 sentences, specific to his categories and numbers","save":estimated monthly BDT he could save by doing it (number)}],"nextMonthGoal":"one concrete savings goal for next month with an amount"}
Be specific (name categories and amounts), realistic for Bangladesh prices, never preachy.`,{modelTier:'default'})}catch(e){if(e&&e.code==='not_granted')sample=null}}
  if(!ai||!Array.isArray(ai.advice)){
    const top=s.byCategory.find(c=>c.cat!==cname('rent')&&c.cat!==cname('bills')),en=lang==='en';
    ai={headline:s.saved>=0?(en?`You saved ${tk(s.saved)} this month — ${s.saveRate}% of income.`:`এই মাসে ${tk(s.saved)} সঞ্চয় হয়েছে — আয়ের ${s.saveRate}%।`):(en?`You spent ${tk(-s.saved)} more than you earned this month.`:`এই মাসে আয়ের চেয়ে ${tk(-s.saved)} বেশি খরচ হয়েছে।`),
      praise:en?'You recorded every expense — that is the first step to saving.':'প্রতিটা খরচ লিখে রেখেছেন — এটাই সঞ্চয়ের প্রথম ধাপ।',
      advice:top?[{title:en?`Watch ${top.cat}`:`${top.cat} খাতে নজর দিন`,detail:en?`${top.cat} was your biggest everyday spend (${tk(top.amount)}, ${top.pct}% of total). Aim to cut it by 15% next month.`:`রোজকার খরচের মধ্যে সবচেয়ে বেশি ${top.cat}-এ (${tk(top.amount)}, মোটের ${top.pct}%)। পরের মাসে এখানে ১৫% কমানোর লক্ষ্য রাখুন।`,save:Math.round(top.amount*.15)},
        {title:en?'Set savings aside first':'মাসের শুরুতেই সঞ্চয় আলাদা করুন',detail:en?'As soon as the salary arrives, move 10–20% to a separate account and live on the rest.':'বেতন পেয়েই আয়ের ১০–২০% আলাদা অ্যাকাউন্টে রেখে দিন, বাকিটা দিয়ে মাস চালান।',save:Math.round(s.income*.1)}]:[],
      nextMonthGoal:en?`Aim to save at least ${tk(Math.max(2000,s.income*.15))} next month.`:`পরের মাসে কমপক্ষে ${tk(Math.max(2000,s.income*.15))} সঞ্চয়ের লক্ষ্য রাখুন।`};
  }
  const report={...s,headline:String(ai.headline||''),praise:String(ai.praise||''),advice:ai.advice.slice(0,5).map(a=>({title:String(a.title||''),detail:String(a.detail||''),save:Math.round(+a.save||0)})),nextMonthGoal:String(ai.nextMonthGoal||''),lang,generatedAt:Date.now(),by:'app'};
  await saveMonth(ym,m=>{m.report={...(m.report||{}),...report}});
  b.disabled=false;toast(t('repDone'));render();
}
function renderReport(){
  const m=M(viewYm),r=m.report;
  $('repBtn').textContent=t(r?'repAgain':'repBtn');
  $('pdfBtn').classList.toggle('hide',!r||!downloads);
  $('driveBtn').classList.toggle('hide',!r||!mcp);
  $('shareBtn').classList.toggle('hide',!r||!navigator.share);
  $('repHint').classList.toggle('hide',!!r);
  if(!r){$('repBody').innerHTML='';return}
  const saveSum=sum(r.advice,a=>a.save),v=stats(viewYm);
  $('repBody').innerHTML=`<p style="font-size:18px;font-weight:600;margin:0 0 10px">${esc(r.headline)}</p>
   <div class="kpis"><div class="kpi">${esc(t('kIn'))}<b class="num">${esc(tk(v.income))}</b></div><div class="kpi">${esc(t('kOut'))}<b class="num">${esc(tk(v.spent))}</b></div><div class="kpi">${esc(t('kSaved'))}<b class="num" style="color:${v.saved>=0?'var(--ok)':'var(--neg)'}">${esc(tk(v.saved))}</b></div></div>
   <p class="mute" style="margin:8px 0 0">${esc(t('meta',{a:tk(v.dailyAvg),n:v.entries}))}${r.backedUpAt?esc(t('backed')):''}</p>
   ${r.praise?`<h3>${esc(t('praiseH'))}</h3><p style="margin:0">${esc(r.praise)}</p>`:''}
   <h3>${esc(t('advH'))}${saveSum?esc(t('possible',{x:tk(saveSum)})):''}</h3>
   <ul class="adv">${(r.advice||[]).map(a=>`<li><b>${esc(a.title)}${a.save?` — <span class="num">${esc(tk(a.save))}</span>`:''}</b>${esc(a.detail)}</li>`).join('')}</ul>
   ${r.nextMonthGoal?`<h3>${esc(t('goalH'))}</h3><p style="margin:0">${esc(r.nextMonthGoal)}</p>`:''}`;
}
$('repBtn').onclick=()=>makeReport();
$('shareBtn').onclick=async()=>{const b=$('shareBtn'),ym=viewYm;b.disabled=true;
  try{const blob=await buildPdf(ym);const f=new File([blob],pdfName(ym),{type:'application/pdf'});
    if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:pdfName(ym)});else toast(t('shareNo'))}catch(e){}
  b.disabled=false};
function paintAI(){const on=!!HISABI_AI.getKey();$('aiState').textContent=t(on?'aiStateOn':'aiStateOff');$('gOff').classList.toggle('hide',!on);$('gKey').placeholder=on?'••••••••••••':'AIza…';$('gKey').value=''}
$('gSave').onclick=async()=>{const k=$('gKey').value.trim();if(!k){$('gKey').focus();return}
  const b=$('gSave');b.disabled=true;b.textContent=t('aiTesting');HISABI_AI.setKey(k);
  try{await HISABI_AI.test();sample=await claude.use('sample');toast(t('aiOk'))}
  catch(e){const c=e&&e.code;if(c==='bad_key'){HISABI_AI.setKey('');sample=null}toast(t(c==='bad_key'?'aiBad':c==='rate_limited'?'aiLimit':c==='offline'?'aiNet':'aiBad'));if(c!=='bad_key')sample=await claude.use('sample')}
  b.disabled=false;b.textContent=t('aiOn');paintAI();render()};
$('gOff').onclick=()=>{HISABI_AI.setKey('');sample=null;paintAI();render()};
$('importIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const o=JSON.parse(await f.text());if(!o||typeof o.months!=='object')throw 0;const st={};
    for(const k in o.months)if(/^\d{4}-\d{2}$/.test(k))st['months/'+k]=o.months[k];
    st['app/settings']={...settings,...(o.settings||{}),photo:(o.settings&&o.settings.photo)||settings.photo};
    db._replace(st);toast(t('importOk'))}catch(x){toast(t('importBad'))}};

/* ---------- PDF ---------- */
function loadJS(src){return new Promise((res,rej)=>{if(document.querySelector('script[src="'+src+'"]'))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('lib'));document.head.append(s)})}
async function buildPdf(ym){
  await loadJS('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
  await loadJS('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  const m=M(ym),r=m.report||{},v=stats(ym),ct=catTotals(ym),out=totals(ym).out,name=settings.appName||t('brand');
  const w=$('pdfWrap');
  w.innerHTML=`<div style="background:#fff;color:#1c1416;font:15px/1.5 'Hind Siliguri',sans-serif;padding:0 0 30px">
   <div style="background:#a4161a;color:#fff;padding:28px 40px;display:flex;gap:16px;align-items:center">${settings.photo?`<div style="width:56px;height:56px;border-radius:50%;overflow:hidden;border:2px solid #fff;flex:none">${avHTML(settings.photo).replace('<img','<img style="width:100%;height:100%;object-fit:cover"')}</div>`:''}<div><div style="font-size:15px;opacity:.85">${esc(name)} — ${esc(t('pdfTitle'))}</div><div style="font-size:34px;font-weight:700">${esc(ymName(ym))}</div></div></div>
   <div style="padding:24px 40px">
   <p style="font-size:18px;font-weight:600;margin:0 0 14px">${esc(r.headline||'')}</p>
   <table style="width:100%;border-collapse:collapse;margin-bottom:18px"><tr>${[[t('kIn'),v.income],[t('kOut'),v.spent],[t('kSaved'),v.saved],[t('kBal'),v.balance]].map(([l,v])=>`<td style="border:1px solid #eadfdb;padding:10px"><div style="color:#6f6265">${esc(l)}</div><div style="font-size:22px;font-weight:700">${esc(tk(v))}</div></td>`).join('')}</tr></table>
   <h3 style="margin:0 0 8px">${esc(t('byCat'))}</h3>
   ${ct.map(([k,v])=>{const c=CAT[k]||CAT.other,p=out?v/out*100:0;return `<div data-b style="display:flex;justify-content:space-between"><span>${esc(c[lang])}</span><span>${esc(tk(v))} (${Math.round(p)}%)</span></div><div style="height:8px;background:#f1ebe8;border-radius:4px;margin:3px 0 8px"><div style="height:8px;width:${p.toFixed(1)}%;background:${c.c};border-radius:4px"></div></div>`}).join('')}
   ${(r.advice||[]).length?`<h3 data-b style="margin:18px 0 8px">${esc(t('advice'))}</h3>${r.advice.map(a=>`<div data-b style="border-left:4px solid #f4a300;background:#fbf6f4;padding:8px 12px;margin-bottom:8px"><b>${esc(a.title)}${a.save?' — '+esc(tk(a.save)):''}</b><br>${esc(a.detail)}</div>`).join('')}`:''}
   ${r.nextMonthGoal?`<p data-b><b>${esc(t('goalH'))}:</b> ${esc(r.nextMonthGoal)}</p>`:''}
   <h3 data-b style="margin:18px 0 8px">${esc(t('allTx'))}</h3>
   <table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="background:#a4161a;color:#fff"><th style="text-align:left;padding:6px">${esc(t('thDate'))}</th><th style="text-align:left;padding:6px">${esc(t('note'))}</th><th style="text-align:left;padding:6px">${esc(t('category'))}</th><th style="text-align:right;padding:6px">${esc(t('amount'))}</th></tr>
   ${[...(m.credits||[]).map(x=>({...x,k:'in'})),...(m.items||[])].sort((a,b)=>a.at-b.at).map(x=>{const d=new Date(x.at),isIn=x.k==='in';return `<tr data-b style="border-bottom:1px solid #eee"><td style="padding:5px 6px">${d.getDate()} ${esc(MON[lang][d.getMonth()])}, ${esc(fmtTime(x.at))}</td><td style="padding:5px 6px">${esc(isIn?creditLabel(x):x.note)}</td><td style="padding:5px 6px">${esc(isIn?t('incomeCat'):cname(x.cat))}</td><td style="padding:5px 6px;text-align:right">${isIn?(x.amt<0?'':'+')+esc(tk(x.amt)):'−'+esc(tk(x.amt))}</td></tr>`}).join('')}</table>
   <p style="color:#6f6265;font-size:12px;margin-top:16px">${esc(t('made'))}: ${esc(new Date().toLocaleString('en-GB'))}</p></div></div>`;
  if(document.fonts)await document.fonts.ready;
  const root=w.firstElementChild,y0=root.getBoundingClientRect().top;
  const tops=[...root.querySelectorAll('[data-b]')].map(e=>Math.floor((e.getBoundingClientRect().top-y0)*2)); /* pages break between rows, never through one */
  const canvas=await html2canvas(w.firstElementChild,{scale:2,backgroundColor:'#ffffff'});
  w.innerHTML='';
  const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'pt',format:'a4'});
  const pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),sliceH=Math.floor(canvas.width*ph/pw);
  for(let y=0,i=0,h;y<canvas.height;y+=h,i++){
    h=Math.min(sliceH,canvas.height-y);if(y+h<canvas.height){const b=tops.filter(v=>v>y+sliceH*.5&&v<=y+h).pop();if(b)h=b-y}
    const c=document.createElement('canvas');c.width=canvas.width;c.height=h;
    c.getContext('2d').drawImage(canvas,0,-y);
    if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.82),'JPEG',0,0,pw,c.height*pw/canvas.width);
  }
  return pdf.output('blob');
}
const pdfName=ym=>'Hisabi-'+ym+'.pdf';
$('pdfBtn').onclick=async()=>{const b=$('pdfBtn');b.disabled=true;b.textContent=t('pdfMaking');
  try{const blob=await buildPdf(viewYm);await downloads.save({filename:pdfName(viewYm),data:blob})}
  catch(e){if(e&&e.code!=='declined')toast(t('pdfFail',{e:e.code||e.message}))}
  b.disabled=false;b.textContent=t('pdf')};
$('driveBtn').onclick=async()=>{const b=$('driveBtn');b.disabled=true;b.textContent=t('driveSending');const ym=viewYm;
  try{const blob=await buildPdf(ym);const lt=await mcp.listTools().catch(()=>({}));
    const content=lt.fileArgs?{$file:{data:blob,name:pdfName(ym),type:'application/pdf'}}:await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.readAsDataURL(blob)});
    const res=await mcp.callTool('Google Drive','create_file',{title:pdfName(ym),contentMimeType:'application/pdf',disableConversionToGoogleType:true,base64Content:content});
    const p=res&&res.payload||{};const id=p.id||(p.file&&p.file.id)||'';
    await saveMonth(ym,m=>{m.report={...(m.report||{}),backedUpAt:Date.now(),driveFileId:String(id)}});
    toast(t('driveOk',{f:pdfName(ym)}));
  }catch(e){const c=e&&e.code;
    toast(t(c==='server_not_connected'||c==='selection_required'?'driveNo':c==='needs_reauth'?'driveRe':c==='approval_required'||c==='not_in_manifest'?'driveAllow':'driveMaybe'))}
  b.disabled=false;b.textContent=t('drive')};

/* ---------- six months ---------- */
function sixData(){return Object.keys(months).filter(y=>(months[y].items||[]).length).sort().slice(-6).map(y=>({ym:y,...totals(y),cats:Object.fromEntries(catTotals(y))}))}
function localGet(k){try{return localStorage.getItem('ka_'+k)}catch(e){return null}}
function localSet(k,v){try{localStorage.setItem('ka_'+k,v)}catch(e){}}
function paintSix(items){$('sixAdv').innerHTML='<ul class="adv" style="margin-top:12px">'+items.map(a=>`<li><b>${esc(a.title)}</b>${esc(a.detail)}</li>`).join('')+'</ul>'}
function renderSix(){
  const d=sixData();$('sixCard').classList.toggle('hide',d.length<2);
  if(d.length<2){$('sixBody').innerHTML=`<div class="empty">${esc(t('sixEmpty'))}</div>`;$('sixBtn').classList.add('hide');$('sixAdv').innerHTML='';return}
  $('sixBtn').classList.toggle('hide',!sample);
  const max=Math.max(...d.map(x=>Math.max(x.earn,x.out)))||1,avg=sum(d,x=>x.out)/d.length;
  const worst=[...d].sort((a,b)=>b.out-a.out)[0];
  const catAvg={};for(const x of d)for(const[k,v]of Object.entries(x.cats))catAvg[k]=(catAvg[k]||0)+v/d.length;
  const over=Object.entries(worst.cats).map(([k,v])=>[k,v-(catAvg[k]||0)]).sort((a,b)=>b[1]-a[1])[0];
  $('sixBody').innerHTML=d.map(x=>`<div class="row"><span>${esc(monShort(x.ym))}</span><div class="trk" role="img" aria-label="${esc(ymName(x.ym)+': '+t('sixRow',{a:tk(x.out),b:tk(x.earn),c:tk(x.saved)}))}"><i class="${x.out<=avg?'ok':''}" style="width:${(x.out/max*100).toFixed(1)}%"></i>${x.earn>0?`<s style="left:${Math.min(99.5,x.earn/max*100).toFixed(1)}%"></s>`:''}</div><span class="lab num">${esc(t('sixRow',{a:tk(x.out),b:tk(x.earn),c:tk(x.saved)}))}</span></div>`).join('')+
   `<p class="mute" style="margin:6px 0 0">${esc(t('sixLegend',{x:tk(avg)}))}</p>`+
   (worst.out>avg?`<p style="margin:10px 0 0">${t('sixWorst',{m:esc(ymName(worst.ym)),x:esc(tk(worst.out-avg))})}${over&&over[1]>0?esc(t('sixCat',{c:cname(over[0]),x:tk(over[1])})):''}${lang==='bn'?'।':'.'}</p>`:'');
  let saved=null;try{saved=JSON.parse(localGet('six_'+lang)||'null')}catch(e){}
  if(saved&&saved.key===d.map(x=>x.ym+x.out).join())paintSix(saved.items);else $('sixAdv').innerHTML='';
}
$('sixBtn').onclick=async()=>{
  const d=sixData(),b=$('sixBtn');b.disabled=true;b.textContent=t('sixWorking');
  try{const r=await sample.json(`You coach a freelancer in Bangladesh on money. In ${t('aiLang')}, look at his last ${d.length} months (BDT): ${JSON.stringify(d.map(x=>({month:ymName(x.ym),income:x.earn,spent:x.out,saved:x.saved,byCategory:Object.fromEntries(Object.entries(x.cats).map(([k,v])=>[cname(k),v]))})))}.
Find which month(s) had extra spending and in which category, and give a SHORT direction on how he could have saved it and what to do going forward. Return ONLY JSON {"items":[3 or 4 {"title":"short","detail":"1-2 sentences with numbers"}]}`,{modelTier:'default'});
    const items=(r&&r.items||[]).slice(0,4).map(a=>({title:String(a.title||''),detail:String(a.detail||'')}));
    paintSix(items);localSet('six_'+lang,JSON.stringify({key:d.map(x=>x.ym+x.out).join(),items}));
  }catch(e){if(e&&e.code==='not_granted'){sample=null;b.classList.add('hide')}else toast(t('sixFail'))}
  b.disabled=false;b.textContent=t('sixBtn');
};

/* ---------- boot ---------- */
setLang(lang,false);paintSettings();$('entryText').value=localGet('draft')||'';
const loadT=setTimeout(()=>{dbNote=t('slow');status(dbNote)},10000);
(async()=>{
  if(!window.claude){clearTimeout(loadT);dbNote=t('notClaude');ready=seen=true;render();return}
  claude.use('sample').then(s=>{sample=s;render()});
  claude.use('downloads').then(d=>{downloads=d;$('jsonBtn').classList.toggle('hide',!d);render()});
  claude.use('mcp').then(m=>{mcp=m;render()});
  claude.use('dictation').then(d=>{dict=d;if(!d)return;$('micBtn').classList.remove('hide');
    d.onPartial(({text})=>{$('entryText').placeholder=text||t('listening')});
    d.onFinal(({text})=>{const a=$('entryText');a.value=(a.value.trim()+' '+text).trim();a.placeholder=t('entryPh')});
    d.onState(({state})=>{listening=state==='listening';$('micBtn').classList.toggle('on',listening);$('micBtn').setAttribute('aria-label',t(listening?'micStop':'mic'));
      if(!listening&&$('entryText').value.trim()&&!pending.length)doParse()});
  });
  db=await claude.use('db');
  if(!db){clearTimeout(loadT);dbNote=t('noDb');ready=seen=true;render();return}
  db.doc('app/settings').onSnapshot(s=>{if(!s.metadata.fromCache)settingsReady=true;if(!s.exists)return;settings={...settings,...s.data()};
    if(settings.lang&&settings.lang!==lang)setLang(settings.lang,false);if($('setSheet').classList.contains('hide'))paintSettings();else paintIdentity();render()},()=>{});
  db.collection('months').onSnapshot(snap=>{
    if(!snap.metadata.fromCache){clearTimeout(loadT);if(!dirty.size)dbNote=''}
    const next={};for(const d of snap.docs)next[d.id]=clone(d.data());
    for(const k in months)if(busy[k]||dirty.has(k))next[k]=months[k];
    months=next;
    seen=true;
    if(!snap.metadata.fromCache&&!loaded){loaded=ready=true;rollover()}
    render();
  },e=>{clearTimeout(loadT);dbNote=t('loadErr',{e:e.code});status(dbNote)});
})();
let dayKey=new Date().toDateString();
function tick(){const d=new Date(),n=ymOf(d);retryDirty();
  if(d.toDateString()===dayKey){if(d.getHours()>=22&&!autoDone&&d.getDate()===dim(n))render();return}dayKey=d.toDateString();
  if(n!==thisYm){if(viewYm===thisYm)viewYm=n;thisYm=n;rollover()}render()}
setInterval(tick,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
}
