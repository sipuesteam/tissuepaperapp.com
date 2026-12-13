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
if(typeof module!=='undefined'&&module.exports){module.exports={PRODUCTS,costPerSheet,costPer100,costPer1000,rollEquivalent,household,commercialCalc};}

/* --- browser app --- */
if(typeof document!=='undefined'){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('tpa-'+k))??d}catch(e){return d}},set(k,v){localStorage.setItem('tpa-'+k,JSON.stringify(v))}};
let favs=new Set(store.get('favs',[])), list=store.get('list',[]), compare=[];
const money=n=>n===null||n===undefined?'—':'$'+Number(n).toFixed(2);
const searchUrl=p=>'https://www.amazon.com/s?k='+encodeURIComponent(p.name);
function totalSheets(p){return p.sheets?(p.cat==='commercial'&&p.rolls?p.rolls*p.sheets:p.sheets):null;}
function card(p){
 const ts=totalSheets(p), per100=p.price&&ts?costPer100(p.price,ts):null;
 return `<article class="card" data-id="${p.id}">
  <div class="badges"><span>${CATS[p.cat]}</span>${p.ply?`<span>${p.ply}-ply</span>`:''}${p.eco?'<span>Eco / bamboo</span>':''}${p.septic?'<span>Septic-safe*</span>':''}${p.commercial?'<span>Commercial</span>':''}</div>
  <h3>${p.name}</h3><p class="muted">${p.brand}${p.rolls?` · ${p.rolls} rolls`:''}${p.sheets?` · ${p.sheets.toLocaleString()} sheets${p.rolls&&p.cat==='commercial'?'/roll':''}`:''}</p>
  <p>${p.note}</p>
  <p class="price">${p.price?money(p.price)+' <small>snapshot</small>':'No snapshot price — check retailer'}${per100?` · ${money(per100)} / 100 sheets`:''}</p>
  <p class="snap">${SNAPSHOT}</p>
  <div class="row">
   <a class="btn" href="${searchUrl(p)}" target="_blank" rel="noopener noreferrer">Search on Amazon</a>
   <button data-act="fav" aria-pressed="${favs.has(p.id)}">${favs.has(p.id)?'★ Saved':'☆ Save'}</button>
   <button data-act="list">+ List</button>
   <button data-act="cmp" aria-pressed="${compare.includes(p.id)}">Compare</button>
  </div></article>`;}
function render(){
 const q=($('#q').value||'').toLowerCase(), cat=$('#f-cat').value, ply=$('#f-ply').value;
 let rows=PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(!ply||String(p.ply)===ply)
   &&(!$('#f-eco').checked||p.eco)&&(!$('#f-septic').checked||p.septic)&&(!$('#f-comm').checked||p.commercial)
   &&(!q||(p.name+' '+p.brand+' '+CATS[p.cat]).toLowerCase().includes(q)));
 const sort=$('#f-sort').value;
 if(sort==='price-asc')rows.sort((a,b)=>(a.price??1e9)-(b.price??1e9));
 if(sort==='price-desc')rows.sort((a,b)=>(b.price??-1)-(a.price??-1));
 if(sort==='name')rows.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==='per100')rows.sort((a,b)=>((a.price&&totalSheets(a)?costPer100(a.price,totalSheets(a)):1e9)-(b.price&&totalSheets(b)?costPer100(b.price,totalSheets(b)):1e9)));
 $('#results').innerHTML=rows.length?rows.map(card).join(''):'<p>No matches — clear a filter.</p>';
 $('#count').textContent=rows.length+' of '+PRODUCTS.length+' products';
 renderCompare(); renderList();}
function renderCompare(){
 const el=$('#compare'); if(!compare.length){el.innerHTML='<p class="muted">Add up to 3 products with “Compare”.</p>';return;}
 el.innerHTML=compare.map(id=>{const p=PRODUCTS.find(x=>x.id===id),ts=totalSheets(p);
  return `<div class="card"><h3>${p.name}</h3><ul class="spec">
  <li>Category: ${CATS[p.cat]}</li><li>Brand owner: ${p.brand}</li><li>Ply: ${p.ply||'—'}</li>
  <li>Rolls: ${p.rolls||'—'}</li><li>Sheets: ${ts?ts.toLocaleString():'—'}</li>
  <li>Snapshot price: ${p.price?money(p.price):'—'}</li>
  <li>Cost / 100 sheets: ${p.price&&ts?money(costPer100(p.price,ts)):'—'}</li>
  <li>Eco: ${p.eco?'Yes':'No'} · Septic-safe*: ${p.septic?'Yes':'No'} · Commercial: ${p.commercial?'Yes':'No'}</li></ul>
  <button data-uncmp="${p.id}">Remove</button></div>`;}).join('')
  +`<p class="snap">${SNAPSHOT} *Verify septic/FSC/PFAS claims on the actual pack.</p>`;}
function renderList(){
 $('#fav-list').innerHTML=[...favs].map(id=>{const p=PRODUCTS.find(x=>x.id===id);return p?`<li>${p.name} <button data-unfav="${id}">Remove</button></li>`:''}).join('')||'<li class="muted">No favorites yet.</li>';
 $('#shop-list').innerHTML=list.map((it,i)=>`<li><label><input type="checkbox" data-done="${i}" ${it.done?'checked':''}> ${it.name} × ${it.qty}</label> <button data-dellist="${i}">Remove</button></li>`).join('')||'<li class="muted">Shopping list is empty.</li>';
 const r=store.get('reorder',''); if(r)$('#reorder-out').textContent='Reorder reminder (stored on this device): '+r;}
document.addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b)return;
 const art=e.target.closest('[data-id]');
 if(b.dataset.uncmp){compare=compare.filter(x=>x!==b.dataset.uncmp);render();return;}
 if(b.dataset.unfav){favs.delete(b.dataset.unfav);store.set('favs',[...favs]);render();return;}
 if(b.dataset.dellist!==undefined&&b.dataset.dellist!==''){list.splice(+b.dataset.dellist,1);store.set('list',list);renderList();return;}
 if(!art)return; const p=PRODUCTS.find(x=>x.id===art.dataset.id);
 if(b.dataset.act==='fav'){favs.has(p.id)?favs.delete(p.id):favs.add(p.id);store.set('favs',[...favs]);render();}
 if(b.dataset.act==='list'){const ex=list.find(x=>x.name===p.name);ex?ex.qty++:list.push({name:p.name,qty:1,done:false});store.set('list',list);renderList();$('#list').scrollIntoView({behavior:'smooth'});}
 if(b.dataset.act==='cmp'){if(compare.includes(p.id))compare=compare.filter(x=>x!==p.id);
   else if(compare.length<3)compare.push(p.id); else{alert('Compare holds up to 3 — remove one first.');return;} render();}
});
document.addEventListener('change',e=>{if(e.target.dataset.done!==undefined){list[+e.target.dataset.done].done=e.target.checked;store.set('list',list);}});
['q','f-cat','f-ply','f-eco','f-septic','f-comm','f-sort'].forEach(id=>$('#'+id).addEventListener('input',render));
$$('[data-cat-jump]').forEach(a=>a.addEventListener('click',()=>{$('#f-cat').value=a.dataset.catJump;render();}));
/* calculators */
function calc(){
 const price=+$('#c-price').value, rolls=+$('#c-rolls').value, sheets=+$('#c-sheets').value, factor=+$('#c-factor').value;
 const total=rolls*sheets;
 $('#c-out').innerHTML=total>0&&price>0?`<li>Total sheets: <strong>${total.toLocaleString()}</strong></li>
  <li>Cost per sheet: <strong>$${costPerSheet(price,total).toFixed(4)}</strong></li>
  <li>Cost per 100 sheets: <strong>${money(costPer100(price,total))}</strong></li>
  <li>Cost per roll: <strong>${money(price/rolls)}</strong></li>
  <li>Regular-roll equivalents (×${factor} label factor): <strong>${rollEquivalent(rolls,factor)}</strong> · cost per equivalent: <strong>${money(price/rollEquivalent(rolls,factor))}</strong></li>`
  :'<li>Enter price, rolls and sheets per roll.</li>';
 const h=household(+$('#h-people').value||0,+$('#h-rpw').value||0,+$('#h-ppr').value||0,+$('#h-onhand').value||0);
 const reorder=new Date(Date.now()+h.daysLeft*864e5);
 $('#h-out').innerHTML=`<li>Usage: <strong>${h.weekly.toFixed(1)} rolls/week</strong> · ${h.monthlyRolls.toFixed(1)}/month</li>
  <li>Estimated monthly cost: <strong>${money(h.monthlyCost)}</strong></li>
  <li>On-hand lasts ~<strong>${Math.round(h.daysLeft)} days</strong> → reorder by <strong>${reorder.toISOString().slice(0,10)}</strong></li>`;
 const cm=commercialCalc(+$('#m-cases').value||0,+$('#m-spc').value||0,+$('#m-ppc').value||0);
 $('#m-out').innerHTML=`<li>Total sheets: <strong>${cm.totalSheets.toLocaleString()}</strong></li>
  <li>Total cost: <strong>${money(cm.totalCost)}</strong></li>
  <li>Cost per 1,000 sheets: <strong>${cm.per1000?money(cm.per1000):'—'}</strong></li>`;
}
$$('.calc input,.calc select').forEach(i=>i.addEventListener('input',calc));
$('#save-reorder').addEventListener('click',()=>{
 const h=household(+$('#h-people').value||0,+$('#h-rpw').value||0,+$('#h-ppr').value||0,+$('#h-onhand').value||0);
 const d=new Date(Date.now()+Math.max(0,h.daysLeft-3)*864e5).toISOString().slice(0,10);
 store.set('reorder',d);renderList();});
/* quiz */
$('#quiz-form').addEventListener('submit',e=>{e.preventDefault();
 const v=Object.fromEntries(new FormData(e.target));
 const score={value:0,premium:0,eco:0,commercial:0};
 if(v.use==='business')score.commercial+=3; if(v.use==='home')score.value+=1;
 if(v.priority==='soft')score.premium+=3; if(v.priority==='price')score.value+=3;
 if(v.priority==='eco')score.eco+=3; if(v.priority==='bulk')score.commercial+=3;
 if(v.septic==='yes')score.eco+=1; if(v.septic==='unknown')score.value+=1;
 if(v.budget==='low')score.value+=2; if(v.budget==='high')score.premium+=2;
 const win=Object.entries(score).sort((a,b)=>b[1]-a[1])[0][0];
 const rec={value:'Value profile: start with Scott ComfortPlus / Angel Soft class and private-label napkins; judge by cost per 100 sheets.',
  premium:'Premium-soft profile: 3-ply / ultra-soft lines (Quilted Northern Ultra Plush, Charmin Ultra Soft class); accept higher cost per sheet for softness.',
  eco:'Eco profile: bamboo options (Caboo, ECO BOOM, Reel class); verify FSC/PFAS-free and septic claims on the pack.',
  commercial:'Commercial profile: case formats (multifold 16×250, hard roll, slimfold) matched to your dispenser; judge by cost per 1,000 sheets.'}[win];
 $('#quiz-out').textContent=rec+' '+SNAPSHOT;});
/* share / export / inquiry */
async function shareText(text,title){
 if(navigator.share){try{await navigator.share({title,text});return;}catch(e){}}
 try{await navigator.clipboard.writeText(text);alert('Copied to clipboard.');}catch(e){prompt('Copy:',text);}}
$('#share-list').addEventListener('click',()=>shareText('TissuePaper App shopping list:\n'+list.map(i=>`- ${i.name} × ${i.qty}`).join('\n'),'Shopping list'));
$('#gen-inquiry').addEventListener('click',()=>{
 const t=`Hello Cristian Vergara,\n\nI am interested in ${$('#inq-type').value} for TissuePaper App (tissuepaperapp.com / tissuepaper.app).\nName/company: ${$('#inq-name').value||'[your name]'}\nDetails: ${$('#inq-msg').value||'[details]'}\n\nPrice on inquiry — please reply with terms.\n`;
 $('#inq-out').value=t;});
$('#copy-inquiry').addEventListener('click',()=>shareText($('#inq-out').value,'Inquiry'));
/* theme + install */
const theme=store.get('theme',''); if(theme)document.documentElement.dataset.theme=theme;
$('#theme-toggle').addEventListener('click',()=>{
 const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=next;store.set('theme',next);});
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#install-btn').hidden=false;});
$('#install-btn').addEventListener('click',async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$('#install-btn').hidden=true;}});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
render();calc();
}
