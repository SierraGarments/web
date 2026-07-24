const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('.menu-toggle').addEventListener('click',()=>$('.nav').classList.toggle('open'));
const observer=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.1});$$('.reveal').forEach(el=>observer.observe(el));

// ============================================================
// ZONA DE INVENTARIO — AGREGA TUS PRENDAS AQUÍ
// Agrega o edita objetos dentro de seedProducts.
// styles define qué cortes puede elegir el cliente sin cambiar el diseño.
// ============================================================
const seedProducts=[
{name:'Sierra Dividida',price:470,category:'PIEZA ÚNICA · 1 DE 1',image:'assets/sierra-dividida-ultima-pieza.png',styles:['Oversize'],description:'Modelo estrella dividido en negro y rojo con silueta de montaña. Existe una sola pieza y este diseño no se volverá a fabricar.',stock:1,featured:true},
{name:'Midnight Motion',price:349,category:'PIEZA ÚNICA · 1 DE 1',image:'assets/midnight-motion-crop.png',styles:['Cuello redondo','Oversize'],stock:1,description:'Pieza artesanal de diseño nocturno. Existe una sola y no habrá reposición.'},
{name:'Sin Miedo',price:379,category:'PIEZA ÚNICA · 1 DE 1',image:'assets/sin-miedo-crop.png',styles:['Cuello redondo','Oversize'],stock:1,description:'Pieza única con gráfico frontal y trasero. Cuando se venda, el diseño se retira para siempre.'},
{name:'Echo Line',price:429,category:'PIEZA ÚNICA · 1 DE 1',image:'assets/echo-line-polo-crop.png',styles:['Cuello redondo','Oversize','Polo'],stock:1,description:'Pieza única de diseño lineal. No se producirán copias ni reposiciones.'},
{name:'Noche Fina',price:429,category:'PIEZA ÚNICA · 1 DE 1',image:'assets/noche-fina-polo-crop.png',styles:['Cuello redondo','Oversize','Polo'],stock:1,description:'Pieza única con mariposa y detalles lila. Un solo diseño, una sola dueña.'}
];
let products=JSON.parse(localStorage.getItem('sg-products-v6')||'null')||seedProducts;
const styleExtra={'Cuello redondo':0,'Oversize':70,'Polo':110};
function renderProducts(){
  $('#productGrid').innerHTML=products.map((p,i)=>`<article class="product-card ${p.featured?'featured-product':''}" tabindex="0" role="button" data-product="${i}"><div class="product-image-wrap"><span class="stock-badge"><i></i> PIEZA ÚNICA · 1 DE 1</span><img src="${p.image}" alt="${p.name}"></div><div class="product-info"><span class="eyebrow">${p.category}</span><h3>${p.name}</h3><p>Desde $${Number(p.price).toLocaleString('es-MX')} MXN</p><span class="product-more">Ver detalles →</span></div></article>`).join('');
  $$('.product-card').forEach(card=>{card.addEventListener('click',()=>openProduct(+card.dataset.product));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(+card.dataset.product)}})});
}
let modalProduct=0,modalStyle='Cuello redondo';
function openProduct(i){modalProduct=i;const p=products[i];modalStyle=p.styles[0];$('#modalImage').src=p.image;$('#modalCategory').textContent=p.category;$('#modalName').textContent=p.name;$('#modalDescription').textContent=p.description||'';$('#modalStyles').innerHTML=p.styles.map((s,n)=>`<button type="button" class="modal-style ${n===0?'active':''}" data-style="${s}">${s}</button>`).join('');$('#modalSizes').value='M';updateModalPrice();$('#productModal').classList.add('open');document.body.classList.add('modal-open');$$('.modal-style').forEach(b=>b.addEventListener('click',()=>{$$('.modal-style').forEach(x=>x.classList.remove('active'));b.classList.add('active');modalStyle=b.dataset.style;updateModalPrice()}));}
function updateModalPrice(){const p=products[modalProduct];$('#modalPrice').textContent=`$${(Number(p.price)+(styleExtra[modalStyle]||0)).toLocaleString('es-MX')} MXN`;}
function closeProduct(){ $('#productModal').classList.remove('open');document.body.classList.remove('modal-open'); }
$('#modalClose').addEventListener('click',closeProduct);$('#productModal').addEventListener('click',e=>{if(e.target.id==='productModal')closeProduct()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProduct()});
renderProducts();

let activeView='front',garment='round',selectedColor='#111111';
const states={front:{src:'',name:'',scale:38,x:50,y:28,rotation:0},back:{src:'',name:'',scale:38,x:50,y:28,rotation:0}};
const names={round:'Cuello redondo',oversize:'Oversize',polo:'Polo'},finishNames={'0':'Estándar','45':'Metálico','55':'Reflejante','70':'Dos colores'};
const shirtCard=$('#shirtCard'),frontShirt=$('#shirtFront'),backShirt=$('#shirtBack'),frontBase=$('#frontBase'),backBase=$('#backBase'),empty=$('#emptyDesign');
const garmentBases={round:'round',oversize:'oversize',polo:'polo'};
function colorKey(hex){return hex.replace('#','').toLowerCase()}
function setGarmentBase(){
  const src=`assets/editor-${garmentBases[garment]}-${colorKey(selectedColor)}.webp`;
  [frontShirt,backShirt].forEach(s=>s.className='shirt real-shirt '+garment);
  frontBase.src=src;backBase.src=src;
  frontBase.alt=`${names[garment]} frente`;backBase.alt=`${names[garment]} espalda`;
}
function activeImg(){return activeView==='front'?$('#frontDesign'):$('#backDesign')}
function syncEmpty(){empty.style.display=states[activeView].src?'none':'flex';$('#fileStatus').textContent=states[activeView].src?`${states[activeView].name} · ${activeView==='front'?'frente':'espalda'}`:`Sin archivo en ${activeView==='front'?'el frente':'la espalda'}`}
function syncControls(){const s=states[activeView];$('#designScale').value=s.scale;$('#designX').value=s.x;$('#designY').value=s.y;$('#designRotation').value=s.rotation;applyTransform()}
function applyTransform(){const s=states[activeView],img=activeImg();s.scale=+$('#designScale').value;s.x=+$('#designX').value;s.y=+$('#designY').value;s.rotation=+$('#designRotation').value;img.style.left=s.x+'%';img.style.top=s.y+'%';img.style.width=s.scale+'%';img.style.transform=`translate(-50%,0) rotate(${s.rotation}deg)`;$('#scaleValue').textContent=s.scale+'%';$('#xValue').textContent=s.x+'%';$('#yValue').textContent=s.y+'%';$('#rotationValue').textContent=s.rotation+'°'}
['designScale','designX','designY','designRotation'].forEach(id=>$('#'+id).addEventListener('input',applyTransform));
function loadFile(file){if(!file)return;if(file.size>12*1024*1024){alert('La imagen supera 12 MB. Usa un archivo más ligero.');return}if(!file.type.startsWith('image/')){alert('Selecciona un archivo de imagen válido.');return}const r=new FileReader();r.onerror=()=>alert('No se pudo leer el archivo.');r.onload=()=>{const s=states[activeView];s.src=r.result;s.name=file.name;const img=activeImg();img.onload=()=>{img.style.display='block';syncEmpty();syncControls();updateSummary()};img.onerror=()=>alert('El navegador no pudo mostrar esa imagen.');img.src=r.result};r.readAsDataURL(file)}
$('#designUpload').addEventListener('change',e=>{loadFile(e.target.files&&e.target.files[0]);e.target.value=''});
const zone=$('#uploadZone');['dragenter','dragover'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('dragover')}));['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.remove('dragover')}));zone.addEventListener('drop',e=>loadFile(e.dataTransfer.files&&e.dataTransfer.files[0]));empty.addEventListener('click',()=>$('#designUpload').click());
$$('.view-tab').forEach(btn=>btn.addEventListener('click',()=>{$$('.view-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeView=btn.dataset.view;shirtCard.classList.toggle('show-back',activeView==='back');syncControls();syncEmpty()}));
$('#centerDesign').addEventListener('click',()=>{states[activeView].x=50;states[activeView].y=28;syncControls()});
$('#resetDesign').addEventListener('click',()=>{states[activeView]={src:'',name:'',scale:38,x:50,y:28,rotation:0};const img=activeImg();img.removeAttribute('src');img.style.display='none';syncControls();syncEmpty();updateSummary()});
setGarmentBase();

function showPanel(name){$$('.studio-nav').forEach(b=>b.classList.toggle('active',b.dataset.panel===name));$$('.config-panel').forEach(p=>p.classList.toggle('active',p.dataset.configPanel===name));if(name==='order')updateSummary()}
$$('.studio-nav').forEach(b=>b.addEventListener('click',()=>showPanel(b.dataset.panel)));$$('.next-panel').forEach(b=>b.addEventListener('click',()=>showPanel(b.dataset.next)));
$$('.garment-option').forEach(opt=>opt.addEventListener('click',()=>{$$('.garment-option').forEach(o=>o.classList.remove('active'));opt.classList.add('active');const radio=opt.querySelector('input');radio.checked=true;garment=radio.value;setGarmentBase();updateSummary()}));
$$('.color-chip').forEach(btn=>btn.addEventListener('click',()=>{$$('.color-chip').forEach(b=>b.classList.remove('active'));btn.classList.add('active');selectedColor=btn.dataset.color;setGarmentBase();updateSummary()}));
$$('.finish-card').forEach(c=>c.addEventListener('click',()=>{$$('.finish-card').forEach(x=>x.classList.remove('active'));c.classList.add('active');updateSummary()}));
$('#size').addEventListener('change',updateSummary);
function selectedBase(){return +document.querySelector('input[name="garment"]:checked').dataset.base}function selectedFinish(){return document.querySelector('input[name="finish"]:checked').value}function sides(){return Number(!!states.front.src)+Number(!!states.back.src)}function unitPrice(){return selectedBase()+Number(selectedFinish())+Math.max(0,sides()-1)*85}
function updatePrice(){const q=Math.max(1,+$('#quantity').value||1),u=unitPrice();$('#estimatedPrice').textContent=`$${(q*u).toLocaleString('es-MX')} MXN`;$('#priceBreakdown').textContent=`${q} prenda${q>1?'s':''} × $${u}`}
function updateSummary(){$('#summaryGarment').textContent=names[garment];$('#summarySize').textContent=$('#size').value;$('#summaryFinish').textContent=finishNames[selectedFinish()];$('#summarySides').textContent=`${sides()} lado${sides()===1?'':'s'}`;updatePrice()}
$('#quantity').addEventListener('input',updatePrice);$('#qtyMinus').addEventListener('click',()=>{$('#quantity').value=Math.max(1,+$('#quantity').value-1);updatePrice()});$('#qtyPlus').addEventListener('click',()=>{$('#quantity').value=Math.min(100,+$('#quantity').value+1);updatePrice()});
$('#addToOrder').addEventListener('click',()=>{const q=Math.max(1,+$('#quantity').value||1),total=q*unitPrice();$('#orderEmpty').hidden=true;$('#orderSummary').hidden=false;$('#orderSummary').innerHTML=`<p><strong>${names[garment]}</strong> · talla ${$('#size').value} · ${q} pieza(s)</p><p>${finishNames[selectedFinish()]} · ${sides()} lado(s) personalizado(s)</p><p><strong>Total estimado: $${total.toLocaleString('es-MX')} MXN</strong></p>`;const msg=encodeURIComponent(`Hola, quiero cotizar este pedido de Sierra Garments:\n- Prenda: ${names[garment]}\n- Talla: ${$('#size').value}\n- Cantidad: ${q}\n- Acabado: ${finishNames[selectedFinish()]}\n- Lados personalizados: ${sides()}\n- Estimado: $${total} MXN`);const b=$('#whatsappButton');b.href=`https://wa.me/525625202449?text=${msg}`;b.classList.remove('disabled');b.setAttribute('aria-disabled','false');location.hash='#pedido'});
setGarmentBase();syncControls();syncEmpty();updateSummary();


// Movimiento sutil en tarjetas y hero
const motionOK=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motionOK){
  document.querySelectorAll('.product-card,.contact-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--rx',`${-y*4}deg`);card.style.setProperty('--ry',`${x*5}deg`)});
    card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')});
  });
  window.addEventListener('scroll',()=>document.documentElement.style.setProperty('--scroll',window.scrollY),{passive:true});
}

// Experiencia premium Sierra Garments
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('siteLoader')?.classList.add('done'),1050);
  setTimeout(()=>document.querySelector('.mountain-intro')?.classList.add('draw'),1180);
});
const customCursor=document.getElementById('customCursor');
if(customCursor){document.addEventListener('mousemove',e=>{customCursor.style.left=e.clientX+'px';customCursor.style.top=e.clientY+'px'});document.querySelectorAll('a,button,.product-card,.contact-card').forEach(el=>{el.addEventListener('mouseenter',()=>customCursor.classList.add('active'));el.addEventListener('mouseleave',()=>customCursor.classList.remove('active'))})}
const spotlight=document.querySelector('.spotlight-zone');
if(spotlight){spotlight.addEventListener('mousemove',e=>{const r=spotlight.getBoundingClientRect();spotlight.style.setProperty('--mx',`${e.clientX-r.left}px`);spotlight.style.setProperty('--my',`${e.clientY-r.top}px`)})}
const statObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting||entry.target.dataset.done)return;entry.target.dataset.done='1';const target=+entry.target.dataset.count;const duration=1200,start=performance.now();const tick=now=>{const p=Math.min(1,(now-start)/duration);const eased=1-Math.pow(1-p,3);entry.target.textContent=Math.round(target*eased).toLocaleString('es-MX');if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.5});document.querySelectorAll('[data-count]').forEach(el=>statObserver.observe(el));

// Pedido directo exclusivamente por WhatsApp
(() => {
  const directForm = document.getElementById('pedido-directo');
  directForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('directName').value.trim();
    const type = document.getElementById('directType').value;
    const idea = document.getElementById('directIdea').value.trim();
    const message = encodeURIComponent(`Hola Sierra Garments 👋\n\nMi nombre es ${name}.\nQuiero solicitar: ${type}.\n\nMi idea:\n${idea}\n\nCantidad aproximada:\nFecha deseada:\nTalla(s):\n\nVoy a adjuntar mis imágenes de referencia.`);
    window.open(`https://wa.me/525625202449?text=${message}`, '_blank', 'noopener');
  });
})();
