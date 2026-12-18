'use strict';
/* TissuePaper App — vanilla JS, local-only data, no tracking, no affiliate links. */
const SNAPSHOT='Research snapshot supplied Dec 2026 — estimates, verify at retailer before buying.';
const PRODUCTS=[
{id:'qn-ultra-plush',name:'Quilted Northern Ultra Plush',brand:'Georgia-Pacific',cat:'toilet',ply:3,rolls:24,sheets:null,price:null,eco:false,septic:true,commercial:false,note:'3-ply, 24 Mega Rolls. Snapshot notes “3X thicker”, reduced lint; 70K+ monthly purchases (estimate).'},
{id:'angel-soft',name:'Angel Soft',brand:'Georgia-Pacific',cat:'toilet',ply:2,rolls:18,sheets:null,price:14.05,eco:false,septic:true,commercial:false,note:'18 Mega Rolls, soft-and-strong positioning; ~100K monthly units (estimate).'},
{id:'scott-comfortplus',name:'Scott ComfortPlus',brand:'Kimberly-Clark',cat:'toilet',ply:1,rolls:12,sheets:null,price:5.68,eco:false,septic:true,commercial:false,note:'12 Triple Rolls; snapshot calls it a top Amazon US seller (Oct 2026 estimate).'},
{id:'cottonelle-ultra-clean',name:'Cottonelle Ultra Clean',brand:'Kimberly-Clark',cat:'toilet',ply:2,rolls:24,sheets:null,price:null,eco:false,septic:true,commercial:false,note:'24 Family Mega Rolls, textured cleaning ripples, septic-safe formulation.'},
{id:'charmin-ultra-soft',name:'Charmin Ultra Soft',brand:'Procter & Gamble',cat:'toilet',ply:2,rolls:null,sheets:null,price:null,eco:false,septic:true,commercial:false,note:'Premium softness line from P&G; check pack size and ply on the listing.'},
{id:'caboo',name:'Caboo Tree Free',brand:'Caboo',cat:'toilet',ply:2,rolls:null,sheets:null,price:null,eco:true,septic:true,commercial:false,note:'100% bamboo, PFAS-free claim, septic safe (snapshot). Verify certifications on pack.'},
{id:'eco-boom',name:'ECO BOOM Bamboo',brand:'ECO BOOM',cat:'toilet',ply:2,rolls:null,sheets:null,price:null,eco:true,septic:true,commercial:false,note:'Bamboo eco option; snapshot monthly purchases in the 1K–10K range (estimate).'},
{id:'reel',name:'Reel Premium Bamboo',brand:'Reel',cat:'toilet',ply:2,rolls:null,sheets:null,price:null,eco:true,septic:true,commercial:false,note:'Premium bamboo positioning; compare cost per sheet, not per roll.'},
{id:'scott-pt-choose',name:'Scott Paper Towels Choose-A-Sheet',brand:'Kimberly-Clark',cat:'towels',ply:1,rolls:6,sheets:108,price:null,eco:false,septic:false,commercial:false,note:'6 Double Rolls, 108 sheets/roll; 100K+ monthly purchases (estimate).'},
{id:'sparkle-pick',name:'Sparkle Pick-A-Size',brand:'Georgia-Pacific',cat:'towels',ply:2,rolls:null,sheets:null,price:null,eco:false,septic:false,commercial:false,note:'2-ply, selectable sheet size; 100K+ monthly purchases (estimate).'},
{id:'bounty-pt',name:'Bounty Paper Towels',brand:'Procter & Gamble',cat:'towels',ply:2,rolls:null,sheets:null,price:null,eco:false,septic:false,commercial:false,note:'Premium absorbency line; compare sheets per roll across pack labels.'},
{id:'brawny',name:'Brawny Paper Towels',brand:'Georgia-Pacific',cat:'towels',ply:2,rolls:null,sheets:null,price:null,eco:false,septic:false,commercial:false,note:'Strength-positioned kitchen roll; check tear-a-size sheet dimensions.'},
{id:'scott-pro-tp',name:'Scott Professional Toilet Paper (case)',brand:'Kimberly-Clark',cat:'commercial',ply:2,rolls:80,sheets:473,price:null,eco:false,septic:true,commercial:true,note:'Bulk case format: snapshot range 40–80 rolls, 400–473 sheets/roll, dispenser compatible.'},
{id:'cottonelle-pro',name:'Cottonelle Professional (case)',brand:'Kimberly-Clark',cat:'commercial',ply:2,rolls:60,sheets:451,price:null,eco:false,septic:true,commercial:true,note:'Commercial line for offices/restaurants; individually wrapped options exist — verify SKU.'},
{id:'multifold',name:'Multifold Towels — 16 × 250',brand:'Scott / Kleenex Professional class',cat:'commercial',ply:1,rolls:null,sheets:4000,price:null,eco:false,septic:false,commercial:true,note:'4,000 sheets/case. Universal multifold dispenser in restrooms.'},
{id:'cfold',name:'C-Fold Towels — 12 × 200',brand:'Commercial class',cat:'commercial',ply:1,rolls:null,sheets:2400,price:null,eco:false,septic:false,commercial:true,note:'2,400 sheets/case. Commercial restrooms; check dispenser fold compatibility.'},
{id:'hardroll',name:'Hard Roll Towels — 6 × 600–1,000 ft',brand:'Commercial class',cat:'commercial',ply:1,rolls:6,sheets:null,price:null,eco:false,septic:false,commercial:true,note:'High-traffic restrooms, fewer refills. Match roll width/core to dispenser.'},
{id:'slimfold',name:'Slimfold Towels — 24 × 90',brand:'Commercial class',cat:'commercial',ply:1,rolls:null,sheets:2160,price:null,eco:false,septic:false,commercial:true,note:'2,160 sheets/case. Space-constrained dispensers.'},
{id:'bounty-napkins',name:'Bounty Paper Napkins 200 ct',brand:'Procter & Gamble',cat:'napkins',ply:1,rolls:null,sheets:200,price:3.19,eco:false,septic:false,commercial:false,note:'Asinsight Jun 2026 estimate: ~100K monthly sales, 4.8 rating.'},
{id:'ab-napkins',name:'Amazon Basics Everyday Napkins 400 ct',brand:'Amazon Basics',cat:'napkins',ply:1,rolls:null,sheets:400,price:4.99,eco:false,septic:false,commercial:false,note:'Asinsight Jun 2026 estimate: ~50K monthly sales, 4.5 rating. Private-label value pick.'},
{id:'vf-200',name:'Vanity Fair Everyday 200 ct',brand:'Georgia-Pacific',cat:'napkins',ply:2,rolls:null,sheets:200,price:5.99,eco:false,septic:false,commercial:false,note:'Asinsight Jun 2026 estimate: ~40K monthly sales, 4.8 rating.'},
{id:'vf-100',name:'Vanity Fair Everyday 100 ct',brand:'Georgia-Pacific',cat:'napkins',ply:2,rolls:null,sheets:100,price:2.88,eco:false,septic:false,commercial:false,note:'Asinsight Jun 2026 estimate: ~30K monthly sales, 4.8 rating.'},
{id:'kleenex-facial',name:'Kleenex Facial Tissues',brand:'Kimberly-Clark',cat:'facial',ply:2,rolls:null,sheets:null,price:null,eco:false,septic:false,commercial:false,note:'Facial tissue category leader; lotion vs. ultra-soft variants — check ply/count.'},
{id:'puffs-facial',name:'Puffs Facial Tissues',brand:'Procter & Gamble',cat:'facial',ply:2,rolls:null,sheets:null,price:null,eco:false,septic:false,commercial:false,note:'P&G facial line; compare tissues per box, not boxes per pack.'},
{id:'cocktail-napkins',name:'Cocktail / Party Napkins (segment)',brand:'Various',cat:'napkins',ply:3,rolls:null,sheets:100,price:9.99,eco:false,septic:false,commercial:false,note:'Snapshot example: gold-stamped cocktail napkins ~$9.99/100 — differentiation segment, not everyday value.'}
];
const CATS={toilet:'Toilet paper',towels:'Paper towels',napkins:'Napkins',facial:'Facial tissue',commercial:'Commercial / bulk'};
/* --- pure calculator math (unit-tested) --- */
function costPerSheet(price,totalSheets){return (price>0&&totalSheets>0)?price/totalSheets:null;}
function costPer100(price,totalSheets){const c=costPerSheet(price,totalSheets);return c===null?null:c*100;}
function costPer1000(price,totalSheets){const c=costPerSheet(price,totalSheets);return c===null?null:c*1000;}
function rollEquivalent(rolls,factor){return (rolls>0&&factor>0)?rolls*factor:null;} /* Mega≈4 regular (label varies) */
function household(people,rollsPerPersonWeek,pricePerRoll,rollsOnHand){
  const weekly=people*rollsPerPersonWeek, monthly=weekly*52/12;
  const weeksLeft=weekly>0?rollsOnHand/weekly:0;
  return {weekly,monthlyRolls:monthly,monthlyCost:monthly*pricePerRoll,daysLeft:weeksLeft*7};}
function commercialCalc(cases,sheetsPerCase,pricePerCase){
  const total=cases*sheetsPerCase;
  return {totalSheets:total,totalCost:cases*pricePerCase,per1000:costPer1000(pricePerCase,sheetsPerCase)};}
if(typeof module!=='undefined'&&module.exports){module.exports={PRODUCTS,CATS,SNAPSHOT,costPerSheet,costPer100,costPer1000,rollEquivalent,household,commercialCalc};}


/* ================================================================
   Browser app — modules in one file, no framework, no external
   requests, local-only data. Sections: store · utils · toast ·
   art · state/URL · finder · compare · list · calculators ·
   quiz · share/inquiry · theme/install/SW · chrome (nav/reveal)
   ================================================================ */
if(typeof document!=='undefined'){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const debounce=(fn,ms)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms);};};

/* --- store: versioned localStorage with migration + guards --- */
const STORE_V=2;
const store={
  get(k,d){try{const raw=localStorage.getItem('tpa-'+k);if(raw===null)return d;
    const v=JSON.parse(raw);return (v&&v.__v===STORE_V)?v.data:v;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem('tpa-'+k,JSON.stringify({__v:STORE_V,data:v}));}catch(e){/* private mode / quota: app still works in-memory */}}
};
/* favorites migrate: v1 was an array of ids -> v2 is {id: qty} */
function loadFavs(){const raw=store.get('favs',[]);
  if(Array.isArray(raw))return Object.fromEntries(raw.map(id=>[id,1]));
  return (raw&&typeof raw==='object')?raw:{};}
let favs=loadFavs();
let list=Array.isArray(store.get('list',[]))?store.get('list',[]):[];
let compare=[];
const saveFavs=()=>store.set('favs',favs), saveList=()=>store.set('list',list);
const byId=id=>PRODUCTS.find(p=>p.id===id), byName=n=>PRODUCTS.find(p=>p.name===n);
const money=n=>(n===null||n===undefined||!isFinite(n))?'—':'$'+Number(n).toFixed(2);
const searchUrl=p=>'https://www.amazon.com/s?k='+encodeURIComponent(p.name);
function totalSheets(p){return p.sheets?(p.cat==='commercial'&&p.rolls?p.rolls*p.sheets:p.sheets):null;}
function per100(p){const ts=totalSheets(p);return (p.price&&ts)?costPer100(p.price,ts):null;}
/* best value per category, derived only from existing snapshot data */
const BEST={};PRODUCTS.forEach(p=>{const v=per100(p);
  if(v!==null&&(!BEST[p.cat]||v<BEST[p.cat].v))BEST[p.cat]={id:p.id,v};});

/* --- toast --- */
function toast(msg,action){
  const box=$('#toasts');if(!box)return;
  const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');
  const span=document.createElement('span');span.textContent=msg;el.appendChild(span);
  if(action){const b=document.createElement('button');b.type='button';b.textContent=action.label;
    b.addEventListener('click',()=>{action.fn();el.remove();});el.appendChild(b);}
  box.appendChild(el);setTimeout(()=>el.remove(),action?12000:3600);
}

/* --- original product illustrations per category (inline SVG, no logos/photos) --- */
function artFor(p){
  const roll=(cx,cy,r,sh)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#0b6e63" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${Math.round(r*.38)}" fill="#0b6e63"/><path d="M${cx+r} ${cy}h${sh}v${Math.round(r*1.4)}c0 13-20 13-31 5s-20-8-31 0V${cy}z" fill="#fff" stroke="#0b6e63" stroke-width="6"/>`;
  const spark=(x,y,c)=>`<path d="M${x} ${y-16}l4.5 12 12 4.5-12 4.5L${x} ${y+16}l-4.5-12-12-4.5 12-4.5z" fill="${c}"/>`;
  let inner='';
  if(p.cat==='toilet')inner=roll(205,118,80,56)+(p.eco?'<path d="M400 60c26 4 40 20 42 46-26-4-40-20-42-46z" fill="#35a852"/><path d="M404 102c10-14 22-26 36-36" fill="none" stroke="#0b6e63" stroke-width="4"/>':spark(415,72,'#b23c08'));
  else if(p.cat==='towels')inner=roll(200,108,72,68)+'<g stroke="#b23c08" stroke-width="6" stroke-linecap="round"><path d="M292 150h46M292 182h46M292 214h34"/></g>'+spark(420,66,'#0b6e63');
  else if(p.cat==='napkins')inner='<g stroke="#0b6e63" stroke-width="6"><path d="M140 205l110-118 110 118z" fill="#fff"/><path d="M250 87v118" fill="none"/><path d="M140 205h220l-24 34H164z" fill="#e7f4f1"/></g><g stroke="#99d5cc" stroke-width="5" stroke-linecap="round"><path d="M198 168h104M214 142h72"/></g>'+spark(405,80,'#b23c08');
  else if(p.cat==='facial')inner='<path d="M250 34c-30 36-46 58-46 85 0 20 19 31 46 31s46-11 46-31c0-27-16-49-46-85z" fill="#fff" stroke="#0b6e63" stroke-width="6"/><rect x="135" y="142" width="230" height="84" rx="15" fill="#0b6e63"/><ellipse cx="250" cy="145" rx="62" ry="12" fill="#084f47"/><rect x="168" y="176" width="164" height="13" rx="6" fill="#dff2ec"/><rect x="196" y="198" width="108" height="11" rx="5" fill="#99d5cc"/>'+spark(408,72,'#b23c08');
  else inner='<rect x="150" y="42" width="145" height="188" rx="17" fill="#fff" stroke="#0b6e63" stroke-width="6"/><rect x="176" y="70" width="93" height="42" rx="10" fill="#dff2ec"/><path d="M190 150h65v64c0 11-16 11-26 4s-16-7-26 0v-68z" fill="#fff" stroke="#0b6e63" stroke-width="5"/><g><rect x="330" y="158" width="122" height="82" rx="9" fill="#fdf0d2" stroke="#b23c08" stroke-width="5"/><path d="M330 187h122M391 158v82" stroke="#b23c08" stroke-width="4"/></g>'+spark(432,64,'#0b6e63');
  return `<svg class="product-art" viewBox="0 0 500 270" width="500" height="270" role="img" aria-label="Original ${esc(CATS[p.cat].toLowerCase())} illustration for ${esc(p.name)}" loading="lazy">${inner}</svg>`;
}

/* --- finder --- */
function card(p){
  const ts=totalSheets(p), v=per100(p), isBest=BEST[p.cat]&&BEST[p.cat].id===p.id;
  return `<article class="card" data-id="${p.id}">
  ${artFor(p)}
  <div class="badges"><span>${CATS[p.cat]}</span>${p.ply?`<span>${p.ply}-ply</span>`:''}
  ${isBest?'<span class="best">Best value / 100 sheets*</span>':''}
  ${p.eco?'<span class="eco">Eco / bamboo</span>':''}${p.septic?'<span>Septic-safe*</span>':''}
  ${p.commercial?'<span>Commercial</span>':''}</div>
  <h3>${esc(p.name)}</h3>
  <p class="muted">${esc(p.brand)}${p.rolls?` · ${p.rolls} rolls`:''}${p.sheets?` · ${p.sheets.toLocaleString()} sheets${p.rolls&&p.cat==='commercial'?'/roll':''}`:''}</p>
  <p>${esc(p.note)}</p>
  <p class="price">${p.price?money(p.price)+' <small>snapshot</small>':'No snapshot price — check retailer'}${v!==null?` <span class="per">· ${money(v)} / 100 sheets</span>`:''}</p>
  <p class="snap">${SNAPSHOT}</p>
  <div class="row">
   <a class="btn" href="${searchUrl(p)}" target="_blank" rel="noopener noreferrer">Search on Amazon</a>
   <button type="button" data-act="fav" aria-pressed="${p.id in favs}" aria-label="Save ${esc(p.name)} to favorites">${p.id in favs?'★ Saved':'☆ Save'}</button>
   <button type="button" data-act="list" aria-label="Add ${esc(p.name)} to shopping list">+ List</button>
   <button type="button" data-act="cmp" aria-pressed="${compare.includes(p.id)}" aria-label="Compare ${esc(p.name)}">Compare</button>
  </div></article>`;
}
function currentFilters(){return{q:$('#q').value.trim(),cat:$('#f-cat').value,ply:$('#f-ply').value,
  eco:$('#f-eco').checked,septic:$('#f-septic').checked,comm:$('#f-comm').checked,sort:$('#f-sort').value};}
function render(){
  const f=currentFilters(), q=f.q.toLowerCase();
  let rows=PRODUCTS.filter(p=>(!f.cat||p.cat===f.cat)&&(!f.ply||String(p.ply)===f.ply)
    &&(!f.eco||p.eco)&&(!f.septic||p.septic)&&(!f.comm||p.commercial)
    &&(!q||(p.name+' '+p.brand+' '+CATS[p.cat]).toLowerCase().includes(q)));
  if(f.sort==='price-asc')rows=[...rows].sort((a,b)=>(a.price??1e9)-(b.price??1e9));
  if(f.sort==='price-desc')rows=[...rows].sort((a,b)=>(b.price??-1)-(a.price??-1));
  if(f.sort==='name')rows=[...rows].sort((a,b)=>a.name.localeCompare(b.name));
  if(f.sort==='per100')rows=[...rows].sort((a,b)=>(per100(a)??1e9)-(per100(b)??1e9));
  const box=$('#results');
  box.setAttribute('aria-busy','false');
  box.innerHTML=rows.length?rows.map(card).join(''):
    `<div class="empty"><svg width="72" height="72" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="96" fill="#dff2ec"/><circle cx="216" cy="216" r="118" fill="#fff" stroke="#0b6e63" stroke-width="14"/><circle cx="216" cy="216" r="46" fill="#0b6e63"/></svg>
     <h3>No matches</h3><p class="muted">Nothing fits those filters yet — try clearing one.</p>
     <button type="button" id="empty-clear" class="primary">Clear all filters</button></div>`;
  const ec=$('#empty-clear');if(ec)ec.addEventListener('click',clearFilters);
  $('#count').textContent=rows.length+' of '+PRODUCTS.length+' products'+(f.cat?' · '+CATS[f.cat]:'');
  renderCompare();renderList();syncUrl();
}
function clearFilters(){
  $('#q').value='';$('#f-cat').value='';$('#f-ply').value='';$('#f-sort').value='';
  ['f-eco','f-septic','f-comm'].forEach(id=>{$('#'+id).checked=false;});
  render();toast('Filters cleared — showing all '+PRODUCTS.length+' products.');
}

/* --- URL state (shareable finder + compare links) --- */
const syncUrl=debounce(()=>{
  try{const f=currentFilters(),u=new URLSearchParams();
    if(f.q)u.set('q',f.q);if(f.cat)u.set('cat',f.cat);if(f.ply)u.set('ply',f.ply);
    if(f.eco)u.set('eco','1');if(f.septic)u.set('septic','1');if(f.comm)u.set('comm','1');
    if(f.sort)u.set('sort',f.sort);if(compare.length)u.set('cmp',compare.join(','));
    history.replaceState(null,'',u.toString()?'?'+u.toString()+location.hash:location.pathname+location.hash);
  }catch(e){/* file:// etc. */}
},250);
function loadUrlState(){
  try{const u=new URLSearchParams(location.search);
    if(u.get('q'))$('#q').value=u.get('q');
    if(u.get('cat')&&CATS[u.get('cat')])$('#f-cat').value=u.get('cat');
    if(u.get('ply'))$('#f-ply').value=u.get('ply');
    $('#f-eco').checked=u.get('eco')==='1';$('#f-septic').checked=u.get('septic')==='1';
    $('#f-comm').checked=u.get('comm')==='1';
    if(u.get('sort'))$('#f-sort').value=u.get('sort');
    compare=(u.get('cmp')||'').split(',').filter(id=>byId(id)).slice(0,3);
  }catch(e){/* ignore malformed state */}
}

/* --- compare: stacked cards, best-in-row highlighted --- */
function renderCompare(){
  const el=$('#compare');
  if(!compare.length){el.innerHTML='<p class="muted">Add up to 3 products with “Compare” — best value in each row gets highlighted, and the link above shares your comparison.</p>';return;}
  const ps=compare.map(byId).filter(Boolean);
  const bestOf=(fn,dir)=>{let bi=-1,bv=null;ps.forEach((p,i)=>{const v=fn(p);
    if(v!==null&&v!==undefined&&(bv===null||(dir==='min'?v<bv:v>bv))){bv=v;bi=i;}});return ps.length>1?bi:-1;};
  const bPrice=bestOf(p=>p.price,'min'),bPer=bestOf(per100,'min'),
        bSheets=bestOf(totalSheets,'max'),bPly=bestOf(p=>p.ply,'max');
  const li=(label,val,best)=>`<li${best?' class="best"':''}>${label}: ${val}</li>`;
  el.innerHTML=ps.map((p,i)=>{const ts=totalSheets(p),v=per100(p);
    return `<div class="card">${artFor(p)}<h3>${esc(p.name)}</h3><ul class="spec">
    ${li('Category',CATS[p.cat])}${li('Brand owner',esc(p.brand))}
    ${li('Ply',p.ply||'—',i===bPly)}${li('Rolls',p.rolls||'—')}
    ${li('Sheets',ts?ts.toLocaleString():'—',i===bSheets)}
    ${li('Snapshot price',p.price?money(p.price):'—',i===bPrice)}
    ${li('Cost / 100 sheets',v!==null?money(v):'—',i===bPer)}
    <li>Eco: ${p.eco?'Yes':'No'} · Septic-safe*: ${p.septic?'Yes':'No'} · Commercial: ${p.commercial?'Yes':'No'}</li></ul>
    <div class="row"><a class="btn" href="${searchUrl(p)}" target="_blank" rel="noopener noreferrer">Search on Amazon</a>
    <button type="button" data-uncmp="${p.id}">Remove</button></div></div>`;}).join('')
    +`<p class="snap">${SNAPSHOT} *Verify septic/FSC/PFAS claims on the actual pack.</p>`;
}

/* --- favorites + shopping list: quantities + snapshot-estimated totals --- */
function estimatedTotal(items){ /* items: [{price|null, qty}] */
  let total=0,known=0,unknown=0;
  items.forEach(it=>{if(it.price){total+=it.price*it.qty;known++;}else unknown++;});
  return{total,known,unknown};
}
function totalLine(t){
  if(!t.known)return t.unknown?'No snapshot prices for these items — check retailer.':'';
  return `Estimated total: ${money(t.total)} (snapshot prices${t.unknown?`, ${t.unknown} item${t.unknown>1?'s':''} without a snapshot price not included`:''}) — verify at retailer.`;
}
function renderList(){
  const favIds=Object.keys(favs).filter(id=>byId(id));
  $('#fav-list').innerHTML=favIds.map(id=>{const p=byId(id);
    return `<li>${esc(p.name)}${p.price?' · '+money(p.price)+' snapshot':''}
     <span class="qty"><button type="button" data-favdec="${id}" aria-label="Decrease quantity of ${esc(p.name)}">−</button>
     <strong aria-label="Quantity">${favs[id]}</strong>
     <button type="button" data-favinc="${id}" aria-label="Increase quantity of ${esc(p.name)}">+</button></span>
     <button type="button" data-unfav="${id}">Remove</button></li>`;}).join('')
    ||'<li class="muted">No favorites yet — tap ☆ Save on any product.</li>';
  $('#fav-total').textContent=totalLine(estimatedTotal(favIds.map(id=>({price:byId(id).price,qty:favs[id]}))));
  $('#shop-list').innerHTML=list.map((it,i)=>{const p=byName(it.name);
    return `<li><label class="check"><input type="checkbox" data-done="${i}" ${it.done?'checked':''}> ${esc(it.name)}${p&&p.price?' · '+money(p.price)+' snapshot':''}</label>
     <span class="qty"><button type="button" data-listdec="${i}" aria-label="Decrease quantity">−</button>
     <strong>${it.qty}</strong><button type="button" data-listinc="${i}" aria-label="Increase quantity">+</button></span>
     <button type="button" data-dellist="${i}">Remove</button></li>`;}).join('')
    ||'<li class="muted">Shopping list is empty — tap + List on any product.</li>';
  $('#shop-total').textContent=totalLine(estimatedTotal(list.map(it=>{
    const p=byName(it.name);return{price:p?p.price:null,qty:it.qty};})));
  const r=store.get('reorder','');
  if(r)$('#reorder-out').textContent='Reorder reminder (stored on this device): '+r;
}

/* --- global click/change handling --- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.uncmp){compare=compare.filter(x=>x!==d.uncmp);render();return;}
  if(d.unfav){delete favs[d.unfav];saveFavs();render();toast('Removed from favorites.');return;}
  if(d.favinc){favs[d.favinc]++;saveFavs();renderList();return;}
  if(d.favdec){favs[d.favdec]=Math.max(1,favs[d.favdec]-1);saveFavs();renderList();return;}
  if(d.listinc!==undefined&&d.listinc!==''){list[+d.listinc].qty++;saveList();renderList();return;}
  if(d.listdec!==undefined&&d.listdec!==''){list[+d.listdec].qty=Math.max(1,list[+d.listdec].qty-1);saveList();renderList();return;}
  if(d.dellist!==undefined&&d.dellist!==''){list.splice(+d.dellist,1);saveList();renderList();toast('Removed from shopping list.');return;}
  const art=e.target.closest('[data-id]');if(!art)return;
  const p=byId(art.dataset.id);if(!p)return;
  if(d.act==='fav'){if(p.id in favs){delete favs[p.id];toast('Removed '+p.name+' from favorites.');}
    else{favs[p.id]=1;toast('Saved '+p.name+' to favorites.');}saveFavs();render();}
  if(d.act==='list'){const ex=list.find(x=>x.name===p.name);
    ex?ex.qty++:list.push({name:p.name,qty:1,done:false});saveList();renderList();
    toast('Added '+p.name+' to your shopping list.',{label:'View list',fn:()=>$('#list').scrollIntoView({behavior:'smooth'})});}
  if(d.act==='cmp'){
    if(compare.includes(p.id))compare=compare.filter(x=>x!==p.id);
    else if(compare.length<3){compare.push(p.id);toast(p.name+' added to compare ('+compare.length+' of 3).');}
    else{toast('Compare holds up to 3 — remove one first.');return;}
    render();}
});
document.addEventListener('change',e=>{
  if(e.target.dataset&&e.target.dataset.done!==undefined){
    list[+e.target.dataset.done].done=e.target.checked;saveList();}
});
const renderDebounced=debounce(render,140);
['q'].forEach(id=>$('#'+id).addEventListener('input',renderDebounced));
['f-cat','f-ply','f-eco','f-septic','f-comm','f-sort'].forEach(id=>$('#'+id).addEventListener('input',render));
$$('[data-cat-jump]').forEach(a=>a.addEventListener('click',()=>{$('#f-cat').value=a.dataset.catJump;render();}));
$('#clear-filters').addEventListener('click',clearFilters);
$('#share-view').addEventListener('click',()=>{syncUrl();
  setTimeout(()=>shareText(location.href,'TissuePaper App view'),280);});
$('#share-compare').addEventListener('click',()=>{
  if(!compare.length){toast('Add products to compare first, then share the link.');return;}
  syncUrl();setTimeout(()=>shareText(location.href,'TissuePaper App comparison'),280);});

/* keyboard: / focuses search, Esc clears */
document.addEventListener('keydown',e=>{
  const tag=(e.target.tagName||'').toLowerCase(), typing=['input','textarea','select'].includes(tag);
  if(e.key==='/'&&!typing){e.preventDefault();$('#q').focus();
    $('#finder').scrollIntoView({behavior:'smooth'});}
  if(e.key==='Escape'&&e.target.id==='q'){clearFilters();$('#q').blur();}
});

/* --- calculators with bar visualization --- */
function bars(el,rows){ /* rows: [label, value, display, alt?] scaled to max */
  const max=Math.max(...rows.map(r=>r[1]),0.0001);
  el.innerHTML=rows.map(([label,v,disp,alt])=>
    `<div class="bar-row"><span>${label}</span>
     <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
     <rect class="bar-track" width="100" height="14" rx="7"/>
     <rect class="bar-fill${alt?' alt':''}" width="${Math.max(2,Math.min(100,v/max*100)).toFixed(1)}" height="14" rx="7"/></svg>
     <span>${disp}</span></div>`).join('');
}
function calc(){
  const price=+$('#c-price').value,rolls=+$('#c-rolls').value,
        sheets=+$('#c-sheets').value,factor=+$('#c-factor').value,total=rolls*sheets;
  if(total>0&&price>0){
    $('#c-out').innerHTML=`<li>Total sheets: <strong>${total.toLocaleString()}</strong></li>
    <li>Cost per sheet: <strong>$${costPerSheet(price,total).toFixed(4)}</strong></li>
    <li>Cost per 100 sheets: <strong>${money(costPer100(price,total))}</strong></li>
    <li>Cost per 1,000 sheets: <strong>${money(costPer1000(price,total))}</strong></li>
    <li>Cost per roll: <strong>${money(price/rolls)}</strong></li>
    <li>Regular-roll equivalents (×${factor} label factor): <strong>${rollEquivalent(rolls,factor)}</strong> · cost per equivalent: <strong>${money(price/rollEquivalent(rolls,factor))}</strong></li>`;
    bars($('#c-bars'),[['Per 100 sheets',costPer100(price,total),money(costPer100(price,total))],
      ['Per roll',price/rolls,money(price/rolls),true],
      ['Per equivalent',price/rollEquivalent(rolls,factor),money(price/rollEquivalent(rolls,factor))]]);
  }else{$('#c-out').innerHTML='<li>Enter price, rolls and sheets per roll.</li>';$('#c-bars').innerHTML='';}
  const h=household(+$('#h-people').value||0,+$('#h-rpw').value||0,+$('#h-ppr').value||0,+$('#h-onhand').value||0);
  const reorder=new Date(Date.now()+h.daysLeft*864e5);
  $('#h-out').innerHTML=`<li>Usage: <strong>${h.weekly.toFixed(1)} rolls/week</strong> · ${h.monthlyRolls.toFixed(1)}/month</li>
   <li>Estimated monthly cost: <strong>${money(h.monthlyCost)}</strong> · yearly ≈ <strong>${money(h.monthlyCost*12)}</strong></li>
   <li>On-hand lasts ~<strong>${Math.round(h.daysLeft)} days</strong> → reorder by <strong>${reorder.toISOString().slice(0,10)}</strong></li>`;
  bars($('#h-bars'),[['Days on hand',Math.min(h.daysLeft,180),Math.round(h.daysLeft)+' days'],
    ['Monthly cost',h.monthlyCost,money(h.monthlyCost),true]]);
  const cm=commercialCalc(+$('#m-cases').value||0,+$('#m-spc').value||0,+$('#m-ppc').value||0);
  $('#m-out').innerHTML=`<li>Total sheets: <strong>${cm.totalSheets.toLocaleString()}</strong></li>
   <li>Total cost: <strong>${money(cm.totalCost)}</strong></li>
   <li>Cost per 1,000 sheets: <strong>${cm.per1000?money(cm.per1000):'—'}</strong></li>
   <li>Cost per 100 sheets: <strong>${cm.per1000?money(cm.per1000/10):'—'}</strong></li>`;
  bars($('#m-bars'),[['Per 1,000 sheets',cm.per1000||0,cm.per1000?money(cm.per1000):'—'],
    ['Total cost',cm.totalCost,money(cm.totalCost),true]]);
}
$$('.calc input,.calc select').forEach(i=>i.addEventListener('input',calc));
$('#save-reorder').addEventListener('click',()=>{
  const h=household(+$('#h-people').value||0,+$('#h-rpw').value||0,+$('#h-ppr').value||0,+$('#h-onhand').value||0);
  const d=new Date(Date.now()+Math.max(0,h.daysLeft-3)*864e5).toISOString().slice(0,10);
  store.set('reorder',d);renderList();toast('Reorder reminder saved on this device: '+d);});

/* --- quiz: progress + explained result --- */
const quizTouched=new Set();
$$('#quiz-form select').forEach(sel=>sel.addEventListener('change',()=>{
  quizTouched.add(sel.name);
  const n=quizTouched.size;
  $('#quiz-progress-bar').style.width=(n/4*100)+'%';
  $('#quiz-progress').setAttribute('aria-valuenow',n);
  $('#quiz-progress-label').textContent='Answer 4 questions — progress '+n+' of 4'+(n===4?' · ready':'');
}));
$('#quiz-form').addEventListener('submit',e=>{
  e.preventDefault();
  const v=Object.fromEntries(new FormData(e.target));
  const score={value:0,premium:0,eco:0,commercial:0},why=[];
  if(v.use==='business'){score.commercial+=3;why.push('business use favors case formats and fewer refills');}
  if(v.use==='home'){score.value+=1;why.push('home use favors retail packs judged per sheet');}
  if(v.priority==='soft'){score.premium+=3;why.push('softness is your top priority');}
  if(v.priority==='price'){score.value+=3;why.push('lowest cost per sheet is your top priority');}
  if(v.priority==='eco'){score.eco+=3;why.push('sustainability is your top priority');}
  if(v.priority==='bulk'){score.commercial+=3;why.push('bulk / fewer refills is your top priority');}
  if(v.septic==='yes'){score.eco+=1;why.push('a septic system favors septic-safe* and fast-breakdown sheets');}
  if(v.septic==='unknown'){score.value+=1;why.push('septic status unknown — check before buying bulk');}
  if(v.budget==='low'){score.value+=2;why.push('a tight budget favors value and private label');}
  if(v.budget==='high'){score.premium+=2;why.push('a premium budget opens 3-ply / ultra-soft lines');}
  const win=Object.entries(score).sort((a,b)=>b[1]-a[1])[0][0];
  const rec={value:'Value profile: start with Scott ComfortPlus / Angel Soft class and private-label napkins; judge by cost per 100 sheets.',
   premium:'Premium-soft profile: 3-ply / ultra-soft lines (Quilted Northern Ultra Plush, Charmin Ultra Soft class); accept higher cost per sheet for softness.',
   eco:'Eco profile: bamboo options (Caboo, ECO BOOM, Reel class); verify FSC/PFAS-free and septic claims on the pack.',
   commercial:'Commercial profile: case formats (multifold 16×250, hard roll, slimfold) matched to your dispenser; judge by cost per 1,000 sheets.'}[win];
  const labels={value:'Value',premium:'Premium-soft',eco:'Eco',commercial:'Commercial'};
  const max=Math.max(...Object.values(score),1);
  $('#quiz-out').innerHTML=`<p><strong>${esc(rec)}</strong></p>
   <p class="muted">Why: ${esc(why.join('; '))}.</p>
   <div class="score-bars">${Object.entries(score).map(([k,s])=>
     `<div class="bar-row"><span>${labels[k]}</span>
      <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
      <rect class="bar-track" width="100" height="14" rx="7"/>
      <rect class="bar-fill${k===win?'':' alt'}" width="${Math.max(2,s/max*100).toFixed(1)}" height="14" rx="7"/></svg>
      <span>${s} pts</span></div>`).join('')}</div>
   <p class="snap">${SNAPSHOT}</p>
   <p class="row"><button type="button" id="quiz-apply" class="primary">Show matching products</button></p>`;
  $('#quiz-apply').addEventListener('click',()=>{
    clearFiltersSilent();
    if(win==='eco')$('#f-eco').checked=true;
    if(win==='commercial')$('#f-comm').checked=true;
    if(win==='value')$('#f-sort').value='per100';
    if(win==='premium'){$('#f-ply').value='3';}
    render();$('#finder').scrollIntoView({behavior:'smooth'});
    toast('Finder filtered for your '+labels[win].toLowerCase()+' profile.');});
});
function clearFiltersSilent(){
  $('#q').value='';$('#f-cat').value='';$('#f-ply').value='';$('#f-sort').value='';
  ['f-eco','f-septic','f-comm'].forEach(id=>{$('#'+id).checked=false;});
}

/* --- share / export / inquiry --- */
async function shareText(text,title){
  if(navigator.share){try{await navigator.share({title,text});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(text);toast('Copied to clipboard.');}
  catch(e){prompt('Copy:',text);}
}
$('#share-list').addEventListener('click',()=>{
  const t=estimatedTotal(list.map(it=>{const p=byName(it.name);return{price:p?p.price:null,qty:it.qty};}));
  shareText('TissuePaper App shopping list:\n'+list.map(i=>`- ${i.done?'[x]':'[ ]'} ${i.name} × ${i.qty}`).join('\n')
    +(t.known?`\n${totalLine(t)}`:'')+'\n'+SNAPSHOT,'Shopping list');});
$('#print-list').addEventListener('click',()=>window.print());
$('#gen-inquiry').addEventListener('click',()=>{
  $('#inq-out').value=`Hello Cristian Vergara,\n\nI am interested in ${$('#inq-type').value} for TissuePaper App (tissuepaperapp.com / tissuepaper.app).\nName/company: ${$('#inq-name').value||'[your name]'}\nDetails: ${$('#inq-msg').value||'[details]'}\n\nPrice on inquiry — please reply with terms.\n`;
  toast('Inquiry text generated — copy or share it to domain@tissuepaperapp.com.');});
$('#copy-inquiry').addEventListener('click',()=>{
  if(!$('#inq-out').value)$('#gen-inquiry').click();
  shareText($('#inq-out').value,'Inquiry');});

/* --- theme --- */
const theme=store.get('theme','');if(theme)document.documentElement.dataset.theme=theme;
$('#theme-toggle').addEventListener('click',()=>{
  const dark=document.documentElement.dataset.theme==='dark'||
    (!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
  const next=dark?'light':'dark';
  document.documentElement.dataset.theme=next;store.set('theme',next);
  toast(next==='dark'?'Dark mode on.':'Light mode on.');});

/* --- install prompt polish --- */
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#install-btn').hidden=false;});
$('#install-btn').addEventListener('click',async()=>{
  if(!deferred){$('#install').scrollIntoView({behavior:'smooth'});
    toast('Use your browser menu: Install app / Add to Home Screen.');return;}
  deferred.prompt();const choice=await deferred.userChoice;deferred=null;
  if(choice&&choice.outcome==='accepted'){$('#install-btn').hidden=true;toast('Installing TissuePaper App — find it on your home screen.');}
});
addEventListener('appinstalled',()=>{$('#install-btn').hidden=true;toast('TissuePaper App installed. It works offline.');});

/* --- service worker: versioned cache + update toast --- */
if('serviceWorker' in navigator)addEventListener('load',async()=>{
  try{
    const reg=await navigator.serviceWorker.register('sw.js');
    reg.addEventListener('updatefound',()=>{
      const nw=reg.installing;if(!nw)return;
      nw.addEventListener('statechange',()=>{
        if(nw.state==='installed'&&navigator.serviceWorker.controller)
          toast('A new version is ready.',{label:'Update',fn:()=>{
            nw.postMessage({type:'SKIP_WAITING'});
            setTimeout(()=>location.reload(),350);}});
      });});
  }catch(e){/* offline support unavailable; site still works */}
});

/* --- chrome: scroll reveal, bottom-nav active, back-to-top --- */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),
    {threshold:0,rootMargin:'0px 0px -4% 0px'} /* tall mobile sections: any visibility reveals */);
  $$('.reveal').forEach(el=>io.observe(el));
}else $$('.reveal').forEach(el=>el.classList.add('in'));
const navLinks=$$('.bottom-nav a');
if('IntersectionObserver' in window){
  const io2=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting)navLinks.forEach(a=>
      a.classList.toggle('active',a.dataset.nav===en.target.id));}),
    {rootMargin:'-38% 0px -52% 0px'});
  ['finder','compare-section','calculators','list','install'].forEach(id=>{
    const el=document.getElementById(id);if(el)io2.observe(el);});
}
const toTop=$('#to-top');
addEventListener('scroll',()=>toTop.classList.toggle('show',scrollY>640),{passive:true});
toTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

/* --- boot (guarded: a render error must not blank the page) --- */
try{loadUrlState();render();calc();}
catch(err){const box=$('#results');
  if(box)box.innerHTML='<div class="empty"><h3>Something hiccuped</h3><p class="muted">The finder could not load — reload the page. Your saved list is untouched.</p></div>';}
}

/* VoiceFlow chat widget loader (2026-12-18) */
(function(){if(window.__vfChatLoader)return;window.__vfChatLoader=true;var s=document.createElement("script");s.src="/assets/chat-widget.js?v=1";s.defer=true;(document.body||document.documentElement).appendChild(s);})();
