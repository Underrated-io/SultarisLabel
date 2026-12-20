const WHATSAPP_NUMBER = '2349022847540';
const A = n => './assets/' + n;
const photos = {
  male1:A('New-Wave-Black-Front.jpg'),male1_alt:A('New-Wave-Black-Back.jpg'),male2:A('New-Wave-Acid-Wash-Front.jpg'),male2_alt:A('New-Wave-Acid-Wash-Back.jpg'),
  male3:A('New-Wave-Shirt.jpg'),male3_alt:A('New-Wave-Shirt-Trouser.jpg'),male4:A('New-Wave-White-Front.jpg'),male4_alt:A('New-Wave-White-Back.jpg'),male5:A('New-Wave-Joggers.jpg'),
  female1:A('Expression-1-Top.jpg'),female1_alt:A('Expression-1-Full.jpg'),female2:A('Expression-Jorts-Front.jpg'),female2_alt:A('Expression-Jorts-Back.jpg'),
  female3:A('Expression-2-Top.jpg'),female3_alt:A('Expression-2-Full-Front.jpg'),female4:A('Expression-3-Top.jpg'),female4_alt:A('Expression-3-Pant.jpg'),female5:A('Expression-Joggers.jpg'),
  hero1:A('New-Wave-Model-2.jpg'),hero2:A('Expression-Model-2.jpg'),hero3:A('New-Wave-Model-3.jpg')
};
// Size guides in cm. Check these against your real garments and edit freely.
const CHARTS = {
  tee:{h:['Chest','Length'],r:{S:[96,68],M:[102,70],L:[108,72],XL:[114,74],XXL:[120,76]}},
  jogger:{h:['Waist','Hip','Inseam'],r:{S:[74,100,76],M:[80,106,78],L:[86,112,80],XL:[92,118,82]}},
  top:{h:['Bust','Waist','Hip'],r:{XS:[82,64,88],S:[86,68,92],M:[90,72,96],L:[96,78,102],XL:[102,84,108]}},
  pant:{h:['Waist','Hip','Inseam'],r:{XS:[64,92,74],S:[68,96,75],M:[72,100,76],L:[78,106,77],XL:[84,112,78]}},
  jort:{h:['Waist','Hip','Length'],r:{XS:[62,88,36],S:[66,92,37],M:[70,96,38],L:[76,102,39],XL:[82,108,40]}}
};
const catalog = [
  {id:'nw01',name:'New Wave Black Tee',brand:'New Wave',price:35000,images:[photos.male1,photos.male1_alt],tag:'NEW',type:'tee'},
  {id:'nw02',name:'New Wave Acid Wash Tee',brand:'New Wave',price:35000,images:[photos.male2,photos.male2_alt],tag:'NEW',type:'tee'},
  {id:'nw03',name:'New Wave - The Ultimate Wave',brand:'New Wave',price:40000,images:[photos.male3,photos.male3_alt],tag:'NEW',type:'tee'},
  {id:'nw04',name:'New Wave White Tee',brand:'New Wave',price:35000,images:[photos.male4,photos.male4_alt],tag:'NEW',type:'tee'},
  {id:'nw05',name:'New Wave Joggers',brand:'New Wave',price:18000,images:[photos.male5],tag:'NEW',type:'jogger'},
  {id:'ex01',name:'Expression - 1',brand:'Expression',price:45000,images:[photos.female1,photos.female1_alt],tag:'NEW',type:'top'},
  {id:'ex02',name:'Expression - Jort',brand:'Expression',price:18000,images:[photos.female2,photos.female2_alt],tag:'NEW',type:'jort'},
  {id:'ex03',name:'Expression - Ivory Muse',brand:'Expression',price:45000,images:[photos.female3,photos.female3_alt],tag:'NEW',type:'top'},
  {id:'ex04',name:'Expression - Royal Instinct',brand:'Expression',price:45000,images:[photos.female4,photos.female4_alt],tag:'NEW',type:'top'},
  {id:'ex05',name:'Expression - Joggers',brand:'Expression',price:18000,images:[photos.female5],tag:'NEW',type:'pant'}
];
// Lookbook groups
const COLLECTIONS = [
  {key:'nw-campaign',name:'New Wave Campaign',cover:A('New-Wave-Model-1.jpg')},
  {key:'ex-campaign',name:'Expression Campaign',cover:A('Expression-Model-1.jpg')},
  {key:'nw-pieces',name:'New Wave Pieces',cover:photos.male3},
  {key:'ex-pieces',name:'Expression Pieces',cover:photos.female1_alt}
];
const GALLERY = [
  ['New-Wave-Model-1.jpg','Urban Classic','nw-campaign'],['New-Wave-Model-2.jpg','Signature Everyday','nw-campaign'],['New-Wave-Model-3.jpg','Own the Wave','nw-campaign'],
  ['Expression-Model-1.jpg','The Essential','ex-campaign'],['Expression-Model-2.jpg','Modern Fit','ex-campaign']
].map(([f,t,c])=>({src:A(f),title:t,col:c})).concat(
  catalog.filter(p=>p.brand==='New Wave').flatMap(p=>p.images.map(s=>({src:s,title:p.name,col:'nw-pieces'}))),
  catalog.filter(p=>p.brand==='Expression').flatMap(p=>p.images.map(s=>({src:s,title:p.name,col:'ex-pieces'})))
);
const NAV=[['index.html','Home'],['new-wave.html','New Wave · Men'],['expression.html','Expression · Women'],['gallery.html','Lookbook Gallery']];
const money = n => '₦' + n.toLocaleString('en-NG');
const $ = id => document.getElementById(id);
const pageOf = () => (location.pathname.split('/').pop() || 'index.html');
let cart = {}; try { cart = JSON.parse(localStorage.getItem('sultaris-cart-v2') || '{}'); } catch (e) {}
let lightIndex = 0, lightPhotos = [], pmSize = '', pmProd = null;

/* ---------- shared shell (header, footer, cart, modals) ---------- */
(function shell(){
  const pg = pageOf();
  document.body.insertAdjacentHTML('afterbegin', `<div class="topbar">Order directly on WhatsApp</div>
  <header><a href="index.html" aria-label="Sultaris Label home"><img class="logo" src="assets/sultaris.png" alt="Sultaris Label logo"></a>
  <nav class="nav" id="nav">${NAV.map(([h,t])=>`<a href="${h}" ${h===pg?'class="active"':''}>${t}</a>`).join('')}</nav>
  <div style="display:flex;gap:20px;align-items:center"><button class="cartbtn" onclick="toggleCart(true)" aria-label="Open shopping bag">♧<span class="count" id="count">0</span></button>
  <button class="menu" aria-label="Menu" onclick="$('nav').classList.toggle('open')">☰</button></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer class="footer"><div><img src="assets/sultaris.png" alt="Sultaris Label"><p>Distinctive style. Unapologetic expression. Fashion for every version of you.</p></div>
  <div><h3>Explore</h3>${NAV.map(([h,t])=>`<a href="${h}">${t.split(' ·')[0]}</a>`).join('')}</div>
  <div><h3>Customer Care</h3><p>Order directly through WhatsApp.<br>Delivery and payment details confirmed with our team.</p></div></footer>
  <div class="copyright">© <span id="year"></span> Sultaris Label. All rights reserved.</div>
  <div class="shade" id="shade" onclick="toggleCart(false)"></div>
  <aside class="drawer" id="drawer"><div class="drawerhead"><h2>Your Bag</h2><button onclick="toggleCart(false)" aria-label="Close">×</button></div>
  <div class="cartitems" id="cartitems"></div><div class="cartfoot"><div class="total"><span>Subtotal</span><strong id="total">₦0</strong></div>
  <button class="btn" onclick="checkout()">Checkout on WhatsApp ↗</button><small>You'll be redirected to WhatsApp with your order details. Shipping and payment are arranged with Sultaris Label.</small></div></aside>
  <div class="overlay lightbox" id="lightbox" onclick="if(event.target===this)closeLightbox()"><button class="close" onclick="closeLightbox()" aria-label="Close">×</button>
  <button class="lightnav prev" onclick="moveLight(-1)" aria-label="Previous">‹</button><img id="lightimg" alt="Expanded fashion photograph"><div class="lcap" id="lcap"></div>
  <button class="lightnav next" onclick="moveLight(1)" aria-label="Next">›</button></div>
  <div class="overlay" id="pmodal" onclick="if(event.target===this)closeProduct()"><div class="pm" id="pm"></div></div><div class="toast" id="toast"></div>`);
})();

/* ---------- reveal on scroll ---------- */
function reveal(){
  const els = document.querySelectorAll('.sectionintro,.brandtile,.about,.product,.colcard:not(.in)');
  els.forEach(e => e.classList.add('reveal'));
  const items = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) return items.forEach(e => e.classList.add('in'));
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold:.12});
  items.forEach(e => io.observe(e));
}
function toast(t){ const el=$('toast'); el.textContent=t; el.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove('show'),2200); }

/* ---------- cart (keyed by product + size) ---------- */
function save(){ localStorage.setItem('sultaris-cart-v2', JSON.stringify(cart)); updateCart(); }
function addCart(id, size){ const k=id+'|'+size; cart[k]=(cart[k]||0)+1; save(); closeProduct(); toggleCart(true); }
function adjust(k,d){ cart[k]=(cart[k]||0)+d; if(cart[k]<=0) delete cart[k]; save(); }
function removeCart(k){ delete cart[k]; save(); }
const split = k => { const [id,size]=k.split('|'); return [catalog.find(p=>p.id===id), size]; };
function updateCart(){
  const es = Object.entries(cart).filter(([k])=>split(k)[0]);
  if ($('count')) $('count').textContent = es.reduce((s,[,q])=>s+q,0);
  $('cartitems').innerHTML = es.length ? es.map(([k,q])=>{ const [p,size]=split(k);
    return `<div class="cartitem"><img src="${p.images[0]}" alt="${p.name}"><div style="flex:1"><h4>${p.name}</h4><em>SIZE ${size}</em><p>${money(p.price)}</p>
    <div class="qty"><button onclick="adjust('${k}',-1)">−</button>${q}<button onclick="adjust('${k}',1)">+</button><button class="remove" onclick="removeCart('${k}')">Remove</button></div></div></div>`;
  }).join('') : '<div class="empty">Your shopping bag is empty.<br><br>Discover something you love.</div>';
  $('total').textContent = money(es.reduce((s,[k,q])=>s+split(k)[0].price*q,0));
}
function toggleCart(open){ $('drawer').classList.toggle('open',open); $('shade').classList.toggle('show',open); }
function checkout(){
  const es = Object.entries(cart).filter(([k])=>split(k)[0]);
  if (!es.length) return toast('Your bag is empty. Choose a piece first.');
  const lines = es.map(([k,q])=>{ const [p,size]=split(k); const pg=p.brand==='New Wave'?'new-wave.html':'expression.html';
    return `${q} × ${p.name} (${p.brand}) — Size ${size} — ${money(p.price*q)}\nProduct photo: ${new URL(p.images[0],location.href).href}\nProduct page: ${location.origin}/${pg}`; });
  const total = es.reduce((s,[k,q])=>s+split(k)[0].price*q,0);
  const msg = `Hello Sultaris Label! I'd like to place an order:\n\n${lines.join('\n\n')}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery and payment details.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
}

/* ---------- product cards + modal with sizes ---------- */
function generateProductCard(p){
  const m=p.images.length>1;
  return `<article class="product" id="product-card-${p.id}"><div class="pic" data-swipe="card" data-id="${p.id}" onclick="if(swiped){swiped=false;return}openProduct('${p.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openProduct('${p.id}')">
  ${p.images.map((s,i)=>`<img loading="lazy" class="${i?'':'on'}" src="${s}" alt="${p.name}" draggable="false">`).join('')}${p.tag?`<span class="tag">${p.tag}</span>`:''}
  ${m?`<button class="pnav prev" aria-label="Previous photo" onclick="event.stopPropagation();cardGo('${p.id}',-1)">‹</button><button class="pnav next" aria-label="Next photo" onclick="event.stopPropagation();cardGo('${p.id}',1)">›</button><div class="pdots">${p.images.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}
  <span class="quick">Select size</span></div>
  <div class="pinfo"><small>${p.brand}</small><h3>${p.name}</h3><span class="price">${money(p.price)}</span><span class="sizes-hint">${Object.keys(CHARTS[p.type].r).join(' · ')}</span></div></article>`;
}
/* image change: swipe on touch screens, arrow buttons on desktop */
let swiped = false, sx = 0, pmIdx = 0;
function cardGo(id, d){
  const el=$('product-card-'+id), im=[...el.querySelectorAll('.pic img')], dt=[...el.querySelectorAll('.pdots i')];
  if(im.length<2) return;
  const n=(im.findIndex(x=>x.classList.contains('on'))+d+im.length)%im.length;
  im.forEach((x,i)=>x.classList.toggle('on',i===n)); dt.forEach((x,i)=>x.classList.toggle('on',i===n));
}
function pmGo(d){
  const n=pmProd.images.length; pmIdx=(pmIdx+d+n)%n; $('pmimg').src=pmProd.images[pmIdx];
  document.querySelectorAll('.pm-th img').forEach((x,i)=>x.classList.toggle('on',i===pmIdx));
}
document.addEventListener('touchstart',e=>{ if(e.target.closest('[data-swipe]')){ sx=e.touches[0].clientX; swiped=false; } },{passive:true});
document.addEventListener('touchend',e=>{
  const t=e.target.closest('[data-swipe]'); if(!t) return;
  const d=e.changedTouches[0].clientX-sx; if(Math.abs(d)<40) return;
  swiped=true; t.dataset.swipe==='card' ? cardGo(t.dataset.id,d<0?1:-1) : pmGo(d<0?1:-1);
});
function renderProducts(el, list){ $(el).innerHTML = list.map(generateProductCard).join(''); reveal(); }
function openProduct(id){
  const p = catalog.find(x=>x.id===id), c = CHARTS[p.type]; pmProd = p; pmSize = ''; pmIdx = 0;
  $('pm').innerHTML = `<button class="pm-x" onclick="closeProduct()" aria-label="Close">×</button>
  <div class="pm-gal"><div class="mainwrap" data-swipe="modal"><img class="main" id="pmimg" src="${p.images[0]}" alt="${p.name}" draggable="false" onclick="if(swiped){swiped=false;return}openLightSet(pmProd.images.map(s=>({src:s,title:pmProd.name})),pmIdx)">
  ${p.images.length>1?`<button class="pnav prev" aria-label="Previous photo" onclick="pmGo(-1)">‹</button><button class="pnav next" aria-label="Next photo" onclick="pmGo(1)">›</button>`:''}</div>
  ${p.images.length>1?`<div class="pm-th">${p.images.map((s,i)=>`<img src="${s}" class="${i?'':'on'}" alt="View ${i+1}" onclick="pmGo(${i}-pmIdx)">`).join('')}</div>`:''}</div>
  <div class="pm-info"><span class="eyebrow">${p.brand}</span><h2>${p.name}</h2><span class="price">${money(p.price)}</span>
  <h4>Select size <button onclick="$('sg').classList.toggle('open')">Size guide</button></h4>
  <div class="sizes" id="sizes">${Object.keys(c.r).map(s=>`<button class="size" onclick="pickSize('${s}')">${s}</button>`).join('')}</div>
  <div class="sg" id="sg"><table><tr><th>Size</th>${c.h.map(h=>`<th>${h} (cm)</th>`).join('')}</tr>${Object.entries(c.r).map(([s,v])=>`<tr data-s="${s}"><td><b>${s}</b></td>${v.map(n=>`<td>${n}</td>`).join('')}</tr>`).join('')}</table>
  <small>Measurements are body sizes in centimetres. Between sizes? Choose the larger for a relaxed fit, or message us on WhatsApp for advice.</small></div>
  <button class="btn" onclick="pmAdd()">Add to bag</button><a class="btn dark" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Sultaris Label! I have a question about '+p.name)}">Ask a question ↗</a></div>`;
  $('pmodal').classList.add('show');
}
function pickSize(s){ pmSize=s; document.querySelectorAll('#sizes .size').forEach(b=>b.classList.toggle('on',b.textContent===s));
  document.querySelectorAll('#sg tr[data-s]').forEach(r=>r.classList.toggle('hl',r.dataset.s===s)); }
function pmAdd(){ if(!pmSize){ const z=$('sizes'); z.classList.remove('err'); void z.offsetWidth; z.classList.add('err'); return toast('Please select a size'); } addCart(pmProd.id, pmSize); }
function closeProduct(){ $('pmodal').classList.remove('show'); }

/* ---------- lightbox ---------- */
function openLightSet(list, i, cap){ lightPhotos = list.map(x=>typeof x==='string'?{src:x,title:cap||''}:x); lightIndex = i; showLight(); }
function openLight(src){ openLightSet([src],0); }
function showLight(){ const it=lightPhotos[lightIndex]; $('lightimg').src=it.src; $('lcap').innerHTML = it.title ? `${it.title}<small>${lightIndex+1} / ${lightPhotos.length}</small>` : '';
  document.querySelectorAll('.lightnav').forEach(b=>b.style.display=lightPhotos.length>1?'':'none'); $('lightbox').classList.add('show'); }
function moveLight(d){ lightIndex=(lightIndex+d+lightPhotos.length)%lightPhotos.length; showLight(); }
function closeLightbox(){ $('lightbox').classList.remove('show'); }
document.addEventListener('keydown', e=>{
  if (e.key==='Escape'){ closeLightbox(); closeProduct(); toggleCart(false); }
  if ($('lightbox').classList.contains('show')){ if(e.key==='ArrowRight')moveLight(1); if(e.key==='ArrowLeft')moveLight(-1); }
});
let tx=0; $('lightbox').addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
$('lightbox').addEventListener('touchend',e=>{ const d=e.changedTouches[0].clientX-tx; if(Math.abs(d)>50) moveLight(d<0?1:-1); });
document.addEventListener('DOMContentLoaded', ()=>{ $('year').textContent=new Date().getFullYear(); updateCart(); reveal(); });
