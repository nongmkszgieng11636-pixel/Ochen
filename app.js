const models=[
  {
    "id": "rose",
    "name": "Розовый свитер",
    "category": "jumper",
    "subtitle": "Высокая горловина · свободный силуэт",
    "images": [
      "catalog-55",
      "catalog-53",
      "catalog-60",
      "catalog-59"
    ],
    "description": "Объёмный свитер с высокой горловиной и широкими рукавами.",
    "price": "",
    "composition": "100% меринос",
    "offers": [{"part": "", "work": 8500}]
  },
  {
    "id": "milk-dress",
    "name": "Молочное платье",
    "category": "dress",
    "subtitle": "V-образный вырез · длина миди",
    "images": [
      "catalog-125",
      "catalog-128",
      "catalog-127",
      "catalog-130"
    ],
    "description": "Прямое трикотажное платье с V-образным вырезом. Можно носить свободно или с ремнём. У этой модели ощутимая фактура: если кожа чувствительная, обсудим более нежную пряжу.",
    "price": "",
    "composition": "72% меринос, 18% полиамид, 10% полиэстер",
    "offers": [{"part": "", "ready": [15000, 8000]}]
  },
  {
    "id": "khaki-cardigan",
    "name": "Кардиган хаки",
    "category": "cardigan",
    "subtitle": "V-образный вырез · объёмные рукава",
    "images": [
      "catalog-34",
      "catalog-28",
      "catalog-32",
      "catalog-35"
    ],
    "description": "Свободный кардиган с V-образным вырезом и объёмными рукавами. В галерее показаны варианты с застёжкой и завязанными полочками.",
    "price": "",
    "composition": "30% кидмохер, 40% фиброполиакрил, 30% фиброполиамид",
    "offers": [{"part": "", "work": 9000}]
  },
  {
    "id": "green-cardigan",
    "name": "Зелёный кардиган",
    "category": "cardigan",
    "subtitle": "На магнитных кнопках · объёмные рукава",
    "images": [
      "green-cardigan-1",
      "green-cardigan-2",
      "green-cardigan-3",
      "green-cardigan-4"
    ],
    "description": "Свободный кардиган рельефной вязки с объёмными рукавами. На планке у V-образного выреза фигурная выемка. Кнопки магнитные, на застёгнутом кардигане их не видно. Размеры изделия: ширина 59 см (в обхвате 118 см), длина по спинке 55 см, рукав от манжеты до манжеты через плечи и шею 177 см.",
    "price": "",
    "composition": "100% меринос",
    "offers": [{"part": "", "ready": [16000, 13500]}]
  },
  {
    "id": "ochre-cardigan",
    "name": "Кардиган цвета охры",
    "category": "cardigan",
    "subtitle": "На магнитных кнопках · широкая резинка по низу",
    "images": [
      "ochre-cardigan-1",
      "ochre-cardigan-2",
      "ochre-cardigan-3",
      "ochre-cardigan-4"
    ],
    "description": "Кардиган рельефной вязки с широкой резинкой по низу. На планке у V-образного выреза фигурная выемка. Кнопки магнитные, на застёгнутом кардигане их не видно. Размеры изделия: ширина 56 см (в обхвате 112 см), длина по спинке 54 см, рукав от манжеты до манжеты через плечи и шею 172 см.",
    "price": "",
    "composition": "100% меринос",
    "offers": [{"part": "", "ready": [16000, 13500]}]
  },
  {
    "id": "milk-set",
    "name": "Молочный костюм с юбкой",
    "category": "suit",
    "subtitle": "Свободный джемпер · длинная юбка",
    "images": [
      "catalog-194",
      "catalog-189",
      "catalog-198",
      "catalog-191"
    ],
    "description": "Комплект из свободного джемпера с круглым вырезом и длинной юбки. Обе вещи можно носить вместе или отдельно.",
    "price": "",
    "composition": "80% меринос ягнёнка, 20% полиамид",
    "offers": [{"part": "Джемпер", "ready": [15000, 9300]}, {"part": "Юбка", "ready": [10000, 7000]}]
  },
  {
    "id": "orange-jumper",
    "name": "Оранжевый джемпер",
    "category": "jumper",
    "subtitle": "V-образный вырез · длинный рукав",
    "images": [
      "catalog-224",
      "catalog-218",
      "catalog-211",
      "catalog-214"
    ],
    "description": "Джемпер яркого оранжевого цвета с V-образным вырезом и отделкой резинкой по низу и на манжетах.",
    "price": "",
    "composition": "40% вискоза, 25% меринос, 25% полиамид, 5% кашемир, 5% ангора",
    "offers": [{"part": "", "work": 8500}]
  },
  {
    "id": "black-skirt-set",
    "name": "Антрацитовый костюм с юбкой",
    "category": "suit",
    "subtitle": "Круглый вырез · юбка миди",
    "images": [
      "catalog-111",
      "catalog-102",
      "catalog-108",
      "catalog-107"
    ],
    "description": "Антрацитовый комплект из джемпера с круглым вырезом и юбки миди. Свободный верх и спокойный силуэт.",
    "price": "",
    "composition": "35% суперкидмохер, 35% беби альпака, 30% полиамид",
    "offers": [{"part": "Джемпер", "work": 8500}, {"part": "Юбка", "work": 7500}]
  },
  {
    "id": "beige-dress",
    "name": "Бежевое платье без рукавов",
    "category": ["dress", "summer"],
    "subtitle": "Ажурная вязка · V-образный вырез",
    "images": [
      "catalog-39",
      "catalog-42",
      "catalog-43",
      "catalog-45",
      "catalog-46"
    ],
    "description": "Платье без рукавов с ажурным узором и V-образным вырезом. Крупные планы показывают рисунок вязания и оформление низа.",
    "price": "",
    "composition": "100% лён",
    "offers": [{"part": "", "work": 15000}]
  },
  {
    "id": "black-mesh",
    "name": "Чёрный лонгслив",
    "category": "jumper",
    "subtitle": "Открытая горловина · сетчатая фактура",
    "images": [
      "catalog-50",
      "catalog-48",
      "catalog-47",
      "catalog-49"
    ],
    "description": "Лонгслив с широкой горловиной и мелкой сетчатой фактурой. В галерее можно рассмотреть плечо, спинку и вязание крупным планом.",
    "price": "",
    "composition": "100% мерсеризованный хлопок",
    "offers": [{"part": "", "work": 8500}]
  },
  {
    "id": "soft-grey-set",
    "name": "Серый костюм из альпаки",
    "category": "suit",
    "subtitle": "Свободный джемпер · юбка миди",
    "images": [
      "catalog-118",
      "catalog-120",
      "catalog-122",
      "catalog-115"
    ],
    "description": "Серый комплект из свободного джемпера и юбки миди. Крупный план показывает мягкую ворсистую фактуру.",
    "price": "",
    "composition": "40% беби альпака, 10% меринос экстрафайн, 50% полиамид",
    "offers": [{"part": "Джемпер", "ready": [15000, 13500]}, {"part": "Юбка", "ready": [9000, 7800]}]
  },
  {
    "id": "beige-tee",
    "name": "Бежевая футболка",
    "category": ["tee", "summer"],
    "subtitle": "Короткий рукав · фактурная вязка",
    "images": [
      "catalog-77",
      "catalog-78",
      "catalog-69",
      "catalog-67"
    ],
    "description": "Трикотажная футболка с короткими рукавами и круглым вырезом. На дополнительных фотографиях видны спинка и фактура полотна.",
    "price": "",
    "composition": "100% лён",
    "offers": [{"part": "", "work": 8000}]
  },
  {
    "id": "black-cotton-set",
    "name": "Чёрный хлопковый костюм",
    "category": "suit",
    "subtitle": "Кардиган · широкие брюки",
    "images": [
      "catalog-100",
      "catalog-90",
      "catalog-82",
      "catalog-93",
      "catalog-99"
    ],
    "description": "Хлопковый комплект из кардигана на пуговицах и широких брюк. Фактурное полотно и свободная посадка.",
    "price": "",
    "composition": "100% хлопок",
    "offers": [{"part": "Кардиган", "work": 9000}, {"part": "Брюки", "work": 8000}]
  },
  {
    "id": "khaki-sweater",
    "name": "Свитер хаки",
    "category": "jumper",
    "subtitle": "Высокая горловина · свободная посадка",
    "images": [
      "catalog-144",
      "catalog-153",
      "catalog-146",
      "catalog-151"
    ],
    "description": "Свитер с высокой горловиной, свободными рукавами и отделкой резинкой по низу и на манжетах.",
    "price": "",
    "composition": "30% кидмохер, 40% фиброполиакрил, 30% фиброполиамид",
    "offers": [{"part": "", "work": 8500}]
  },
  {
    "id": "grey-suit",
    "name": "Серый костюм с юбкой",
    "category": "suit",
    "subtitle": "Джемпер и юбка · графитовый оттенок",
    "images": [
      "catalog-138",
      "catalog-136",
      "catalog-134",
      "catalog-135"
    ],
    "description": "Джемпер свободного силуэта и юбка миди. Комплект можно носить вместе или сочетать каждую вещь с другими элементами гардероба.",
    "price": "",
    "composition": "юбка: 10% кашемир, 40% меринос, 25% вискоза, 25% акрил",
    "offers": [{"part": "Джемпер", "work": 8500}, {"part": "Юбка", "work": 7000}]
  },
  {
    "id": "black-lurex",
    "name": "Чёрное платье с люрексом",
    "category": "dress",
    "subtitle": "Длинный рукав · мерцающая нить",
    "images": [
      "catalog-132"
    ],
    "description": "Чёрное трикотажное платье с люрексом и длинными рукавами.",
    "price": "",
    "composition": "47% акрил, 44% хлопок, 9% вискоза",
    "offers": [{"part": "", "work": 12000}]
  },
  {
    "id": "grey-polo",
    "name": "Серое поло",
    "category": ["polo", "jumper"],
    "subtitle": "Отложной воротник · длинный рукав",
    "images": [
      "catalog-225",
      "catalog-226"
    ],
    "description": "Трикотажное поло с открытым вырезом и отложным воротником. Спокойный серый оттенок для повседневных сочетаний.",
    "price": "",
    "composition": "100% хлопок",
    "offers": [{"part": "", "work": 8500}]
  },
  {
    "id": "beige-suit",
    "name": "Бежевый брючный костюм",
    "category": ["suit", "summer"],
    "subtitle": "Поло и брюки · продольная фактура",
    "images": [
      "catalog-161",
      "catalog-158",
      "catalog-157",
      "catalog-160"
    ],
    "description": "Комплект с поло с коротким рукавом и свободными брюками. Продольная фактура объединяет обе вещи.",
    "price": "",
    "composition": "100% лён",
    "offers": [{"part": "Поло", "work": 8500}, {"part": "Брюки", "work": 8000}]
  },
  {
    "id": "khaki-jumper",
    "name": "Джемпер хаки",
    "category": "jumper",
    "subtitle": "Круглый вырез · свободный силуэт",
    "images": [
      "catalog-246",
      "catalog-237",
      "catalog-248",
      "catalog-249"
    ],
    "description": "Свободный джемпер с круглой горловиной. В галерее показаны общий вид, спинка и фактура с отделкой по низу.",
    "price": "",
    "composition": "30% кидмохер, 40% фиброполиакрил, 30% фиброполиамид",
    "offers": [{"part": "", "ready": [15000, 12500]}]
  },
  {
    "id": "dark-trouser-set",
    "name": "Тёмный брючный костюм",
    "category": "suit",
    "subtitle": "Свободный джемпер · широкие брюки",
    "images": [
      "catalog-236",
      "catalog-229",
      "catalog-232",
      "catalog-231"
    ],
    "description": "Комплект из свободного джемпера с круглым вырезом и широких брюк. Дополнительные кадры показывают посадку и фактуру.",
    "price": "",
    "composition": "100% меринос",
    "offers": [{"part": "Джемпер", "work": 8500}, {"part": "Брюки", "work": 8000}]
  },
  {
    "id": "slava",
    "name": "Мужской кардиган «Слава»",
    "category": "men",
    "subtitle": "На пуговицах · контрастная отделка",
    "images": [
      "catalog-7",
      "catalog-16",
      "catalog-21",
      "catalog-22"
    ],
    "description": "Мужской кардиган серо-голубого оттенка с V-образным вырезом, пуговицами и контрастными полосами на рукаве.",
    "price": "",
    "composition": "100% меринос",
    "offers": [{"part": "", "work": 9000}]
  }
];
// Состав: поле "composition" (например, "100% меринос"). Цены: поле "offers", образцы ниже. Без "offers" показывается "price" или «По запросу».
const PHONE='79061545573';
const products=document.querySelector('#products'),pd=document.querySelector('#product-dialog'),zd=document.querySelector('#zoom-dialog');
let current=models[0],photo=0,selectedSize='',currentFilter='all';
const $=sel=>document.querySelector(sel);
const store={get(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch{return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
/* Цены: offers — части модели. ready: [обычная цена, цена со скидкой за готовое в наличии]; work: цена за работу на заказ, без пряжи. На сайте work не показывается, вместо неё ссылка на прайс (#rates) */
const rub=n=>n.toLocaleString('ru-RU').replace(/ /g,' ')+' ₽';
const readyOf=m=>(m.offers||[]).filter(x=>x.ready);
const allReady=m=>readyOf(m).length>0&&readyOf(m).length===m.offers.length;
const total=(list,f)=>list.reduce((a,x)=>a+f(x),0);
/* Подпись на карточке каталога: у готового старая и новая цена, на заказ без цены, под карточкой ссылка на прайс */
function cardPrice(m){const o=m.offers||[],ready=readyOf(m);if(!o.length)return escapeHtml(m.price||'По запросу');
  if(ready.length)return `${allReady(m)?'':escapeHtml(ready.map(x=>x.part).join(', '))+' '}<s>${rub(total(ready,x=>x.ready[0]))}</s> <b>${rub(total(ready,x=>x.ready[1]))}</b>`;
  if(m.partial)return 'Цена по запросу';
  return 'На заказ'}
const readyBadge=m=>allReady(m)?'В наличии':readyOf(m).map(x=>x.part).join(', ')+' в наличии';
function priceRows(m){const o=m.offers||[];if(!o.length)return [['Стоимость',escapeHtml(m.price||'По запросу')]];const rows=[];
  o.forEach(x=>{const name=x.part?x.part+' · ':'';
    if(x.ready)rows.push([name+'в наличии',`<s>${rub(x.ready[0])}</s> <b>${rub(x.ready[1])}</b>`])});
  const work=o.filter(x=>x.work),parts=rows.length?work.map(x=>x.part).filter(Boolean).join(', '):'';
  if(work.length)rows.push([(parts?parts+' · ':'')+'на заказ по меркам','<a class="price-link" href="#rates" data-goto="rates">Смотреть прайс</a>']);
  return rows.map(([a,b])=>[a.charAt(0).toUpperCase()+a.slice(1),b])}
const escapeHtml=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Избранное: кнопка в карточке модели, вкладка появляется, когда есть отложенные */
let favs=new Set(store.get('ochen-favs',[]).filter(id=>models.some(m=>m.id===id)));
function syncFav(){const n=favs.size;$('#fav-count').textContent=n;$('#fav-filter').hidden=n===0;
  const d=$('#detail-fav'),on=favs.has(current.id);d.classList.toggle('on',on);d.setAttribute('aria-pressed',String(on));d.textContent=on?'♥ В избранном':'♡ В избранное';
  if(currentFilter==='fav'&&n===0)setFilter('all');else if(currentFilter==='fav')render('fav')}
function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id);store.set('ochen-favs',[...favs]);syncFav()}
function favMessage(){const names=models.filter(m=>favs.has(m.id)).map(m=>'— '+m.name);const ml=measuresLine();let t='Оксана, здравствуйте! Мне понравились модели:\n'+names.join('\n');if(ml)t+='\nМои мерки: '+ml;return t+'\nПодскажите, пожалуйста, стоимость, наличие и срок изготовления.'}

/* Каталог */
function render(filter='all'){currentFilter=filter;const inCat=(m,c)=>[].concat(m.category).includes(c);const list=models.filter(m=>filter==='all'||(filter==='fav'?favs.has(m.id):filter==='ready'?readyOf(m).length>0:filter==='made'?!allReady(m):inCat(m,filter)));
products.replaceChildren(...list.map(m=>{const card=document.createElement('div');card.className='product-card';card.innerHTML=`<button type="button" class="card-main" aria-label="Открыть модель: ${escapeHtml(m.name)}"><div class="card-image"><img src="assets/${m.images[0]}.webp" alt="${escapeHtml(m.name)}" loading="lazy">${readyOf(m).length?`<span class="card-badge">${escapeHtml(readyBadge(m))}</span>`:''}<span class="card-open" aria-hidden="true">+</span></div><div class="card-text"><h3>${escapeHtml(m.name)}</h3><span>${cardPrice(m)}</span></div><p>${escapeHtml(m.subtitle)}</p>${m.composition?`<p class="card-composition">${escapeHtml(m.composition)}</p>`:''}</button>${(m.offers||[]).some(x=>x.work)?'<a class="price-link" href="#rates">Смотреть прайс</a>':''}`;card.querySelector('.card-main').onclick=()=>openModel(m);return card}));
$('#count').textContent=filter==='ready'?'Готовые вещи есть в одном размере. Напишите Оксане, она подскажет, подойдёт ли он вам.':filter==='made'?'Эти модели вяжутся на заказ по вашим меркам. Цены за работу смотрите в прайсе, пряжа отдельно.':`Показано моделей: ${list.length}. Наличие готовых изделий и возможность повтора уточняйте в мастерской.`;$('#fav-actions').hidden=filter!=='fav'}
function setFilter(name){document.querySelectorAll('[data-filter]').forEach(x=>{const on=x.dataset.filter===name;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});render(name)}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));

/* Меню на телефоне */
const menuBtn=$('#menu-toggle'),siteNav=$('#site-nav');
function setMenu(open){document.body.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')}
menuBtn.onclick=()=>setMenu(!document.body.classList.contains('menu-open'));
siteNav.addEventListener('click',e=>{if(e.target.closest('a,button'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* Мерки: карточки из серии «Шпаргалка · мерки» мастерской */
const measureLabels={height:'Рост',shoulders:'Ширина плеч',chest:'Обхват груди',waist:'Обхват талии',hips:'Обхват бёдер',thigh:'Обхват бедра',arm:'Обхват руки вверху',sleeve:'Длина рукава',length:'Длина изделия',toWaist:'Длина до талии',fromWaist:'Длина от талии',side:'Длина по боку',inseam:'Длина шага',rise:'Высота сиденья',ankle:'Обхват щиколотки',size:'Обычный размер'};
const garments={
  top:{title:'для джемпера',fields:['shoulders','chest','hips','sleeve','length','arm'],cards:[['merki-dzhemper','Как снять мерки для джемпера: ширина плеч, обхват груди, обхват бёдер, длина рукава, длина изделия, обхват руки вверху'],['shema-dzhemper','Размеры изделия: джемпер прямого силуэта с горловиной резинкой'],['shema-dzhemper-v','Размеры изделия: джемпер с V-вырезом']]},
  dress:{title:'для платья',fields:['shoulders','chest','hips','sleeve','toWaist','fromWaist','arm'],cards:[['merki-plate','Как снять мерки для платья: ширина плеч, обхват груди, обхват бёдер, длина рукава, длина до талии, длина от талии, обхват руки вверху']]},
  pants:{title:'для брюк',fields:['waist','hips','thigh','side','inseam','rise','ankle'],cards:[['merki-bryuki','Как снять мерки для брюк: обхват талии, обхват бёдер, обхват бедра, длина по боку, длина шага, высота сиденья, обхват щиколотки'],['shema-bryuki','Размеры изделия: брюки прямого силуэта с поясом на резинке']]}
};
const measureOrder=Object.keys(measureLabels);
function getMeasures(){return store.get('ochen-measures',{})}
function measuresLine(){const m=getMeasures();return measureOrder.filter(k=>m[k]&&String(m[k]).trim()).map(k=>k==='size'?`${measureLabels[k].toLowerCase()} ${m[k]}`:`${measureLabels[k].toLowerCase()} ${m[k]} см`).join(', ')}
function openZoom(src,alt,title='Фактура в деталях'){$('#zoom-title').textContent=title;const im=$('#zoom-image');im.src=src;im.alt=alt;$('#zoom-area').classList.remove('expanded');$('#zoom-toggle').textContent='Увеличить 2×';zd.showModal()}
function measureStatus(){$('#measures-status').textContent=measuresLine()?'Мерки сохранены и будут добавлены в сообщение.':''}
function pressGroup(attr,g){document.querySelectorAll(`[${attr}]`).forEach(b=>{const on=b.getAttribute(attr)===g;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))})}
function renderCards(g){const cfg=garments[g];pressGroup('data-cards',g);
  $('#measure-cards').replaceChildren(...cfg.cards.map(([file,alt],i)=>{const b=document.createElement('button');b.type='button';b.className='measure-card';b.setAttribute('aria-label','Открыть крупно: '+alt);b.innerHTML=`<img src="assets/${file}.webp" alt="${escapeHtml(alt)}" loading="${i?'lazy':'eager'}" width="1080" height="1350">`;b.onclick=()=>openZoom(`assets/${file}.webp`,alt,'Шпаргалка · мерки');return b}))}
function renderGarment(g){const cfg=garments[g];pressGroup('data-garment',g);
  const m=getMeasures();const fields=['height',...cfg.fields,'size'];
  $('#measure-fields').replaceChildren(...fields.map(k=>{const n=cfg.fields.indexOf(k);const l=document.createElement('label');const num=n>=0?`<span class="field-num">${n+1}</span>`:'';l.innerHTML=`<span class="field-label">${num}${measureLabels[k]}</span><input id="m-${k}" name="${k}" inputmode="decimal" placeholder="${k==='size'?'например, 46':'см'}">`;const el=l.querySelector('input');el.value=m[k]||'';el.addEventListener('input',()=>{const cur=getMeasures();cur[k]=el.value.replace(/[^\d.,]/g,'').slice(0,5);if(el.value!==cur[k])el.value=cur[k];store.set('ochen-measures',cur);measureStatus()});return l}));
  measureStatus()}
document.querySelectorAll('[data-garment]').forEach(b=>b.onclick=()=>renderGarment(b.dataset.garment));
document.querySelectorAll('[data-cards]').forEach(b=>b.onclick=()=>renderCards(b.dataset.cards));
$('#measures-clear').onclick=()=>{store.set('ochen-measures',{});document.querySelectorAll('#measure-fields input').forEach(i=>i.value='');$('#measures-status').textContent='Мерки удалены.'};
renderCards('top');
const garmentFor=m=>[].concat(m.category).includes('dress')?'dress':'top';

/* Карточка модели */
const sizes=['42','44','46','48','50','52','54','По меркам'];
function renderSizes(){$('#size-options').replaceChildren(...sizes.map(sz=>{const b=document.createElement('button');b.type='button';b.textContent=sz;b.setAttribute('aria-pressed',String(sz===selectedSize));b.className=sz===selectedSize?'on':'';b.onclick=()=>{selectedSize=selectedSize===sz?'':sz;renderSizes()};return b}))}
function setPhoto(i){const n=current.images.length;photo=(i+n)%n;const img=$('#detail-image');img.src=`assets/${current.images[photo]}.webp`;img.alt=current.name+', ракурс '+(photo+1);$('#photo-count').textContent=n>1?`${photo+1} / ${n}`:'';$('#photo-prev').hidden=$('#photo-next').hidden=n<2;document.querySelectorAll('#thumbs button').forEach((b,j)=>{b.classList.toggle('selected',j===photo);b.setAttribute('aria-pressed',String(photo===j))})}
function setHash(h){try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch{}}
function renderSpecs(m){const hasReady=(m.offers||[]).some(x=>x.ready);const rows=[...priceRows(m),['Состав',escapeHtml(m.composition||'Уточняется')],['Срок на заказ','от 3 до 6 недель'],['Наличие',hasReady?((m.offers||[]).every(x=>x.ready)?'Готовое изделие в одном размере, как на фото':'Готовая часть — в одном размере, как на фото'):'Уточнить в мастерской']];
  $('#specs').innerHTML=rows.map(([a,b])=>`<div><span>${a}</span><span>${b}</span></div>`).join('')+(hasReady?'<p class="specs-note">Цена со скидкой — на готовое изделие из наличия.</p>':'')}
function openModel(m){current=m;$('#product-title').textContent=m.name;$('#product-description').textContent=m.description;renderSpecs(m);$('#enquiry').hidden=true;$('#order-form').hidden=false;$('#share-status').textContent='';$('#order-form').reset();$('#order-email').value=store.get('ochen-email','');selectedSize='';const saved=getMeasures();if(saved.size&&sizes.includes(String(saved.size)))selectedSize=String(saved.size);renderSizes();renderGarment(garmentFor(m));$('#measures-details').open=false;$('#thumbs').replaceChildren(...m.images.map((id,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<img src="assets/${id}.webp" alt="">`;b.setAttribute('aria-label','Ракурс '+(i+1));b.onclick=()=>setPhoto(i);return b}));setPhoto(0);syncFav();if(!pd.open)pd.showModal();pd.scrollTop=0;setHash('model-'+m.id)}
pd.addEventListener('close',()=>{if(location.hash.startsWith('#model-'))setHash('')});
pd.addEventListener('click',e=>{const a=e.target.closest('[data-goto]');if(a){e.preventDefault();pd.close();$('#'+a.dataset.goto).scrollIntoView()}});
$('#photo-prev').onclick=()=>setPhoto(photo-1);$('#photo-next').onclick=()=>setPhoto(photo+1);
pd.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='ArrowLeft')setPhoto(photo-1);if(e.key==='ArrowRight')setPhoto(photo+1)});
(function swipe(){let x0=null;const el=$('.main-photo-wrap');el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});el.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45){setPhoto(photo+(dx<0?1:-1))}},{passive:true})})();
$('#share-model').onclick=async()=>{const url=location.href.split('#')[0]+'#model-'+current.id;try{await navigator.clipboard.writeText(url);$('#share-status').textContent='Ссылка скопирована. Её можно отправить подруге или сохранить.'}catch{$('#share-status').textContent='Ссылка на модель: '+url}};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());[pd,zd].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));

/* Сообщение Оксане */
function buildMessage(){const color=$('#order-color').value.trim(),note=$('#order-note').value.trim(),email=$('#order-email').value.trim(),ml=measuresLine();let t=`Оксана, здравствуйте! Мне понравилась модель «${current.name}».`;const d=[];if(selectedSize)d.push(selectedSize==='По меркам'?'Размер: по моим меркам':`Размер: ${selectedSize}`);if(color)d.push(`Цвет: ${color}`);if(ml)d.push(`Мои мерки: ${ml}`);if(note)d.push(`Пожелания: ${note}`);if(email)d.push(`E-mail для оплаты: ${email}`);if(d.length)t+='\n'+d.join('\n');return t+'\n'+(allReady(current)?'Подскажите, пожалуйста, подойдёт ли мне готовая вещь из наличия и как её получить.':'Подскажите, пожалуйста, стоимость, наличие и срок изготовления.')}
/* СМС с готовым текстом. Кнопки с классом sms видны только на телефоне. iPhone ждёт текст после «&», Android после «?» */
const isPhone=matchMedia('(pointer:coarse)').matches;document.documentElement.classList.toggle('is-phone',isPhone);
const isApple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const smsLink=t=>`sms:+${PHONE}${isApple?'&':'?'}body=${encodeURIComponent(t)}`;
function updateLinks(){const t=$('#message').value;$('#send-sms').href=smsLink(t);$('#send-whatsapp').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`}
function showEnquiry(on){$('#enquiry').hidden=!on;$('#order-form').hidden=on;$(on?'#enquiry':'#order-form').scrollIntoView({block:'start'})}
/* Почта для оплаты: общая для заказа и подписки, хранится только в браузере */
$('#order-email').addEventListener('input',e=>store.set('ochen-email',e.target.value.trim()));
$('#order-form').addEventListener('submit',e=>{e.preventDefault();$('#message').value=buildMessage();updateLinks();$('#copy-status').textContent=`${isPhone?'В СМС и WhatsApp':'В WhatsApp'} текст подставится сам. Для Telegram и Instagram он копируется: вставьте его в переписку.`;showEnquiry(true);$(isPhone?'#send-sms':'#send-max').focus({preventScroll:true})});
$('#enquiry-back').onclick=()=>{showEnquiry(false);$('#size-options button').focus({preventScroll:true})};
$('#message').addEventListener('input',updateLinks);
// Ссылки открываются сами (обычный переход надёжнее во встроенном браузере Instagram), а текст копируется в момент нажатия.
function copyOnClick(id,label,from='#message',to='#copy-status'){$(id).addEventListener('click',()=>{const status=$(to);const text=$(from).value;const fail=()=>{status.textContent=`Не удалось скопировать автоматически. Выделите текст выше, скопируйте и вставьте в ${label}.`};try{navigator.clipboard.writeText(text).then(()=>{status.textContent=`Сообщение скопировано. Вставьте его в переписку в ${label}.`},fail)}catch{fail()}})}
copyOnClick('#send-telegram','Telegram');copyOnClick('#send-instagram','Instagram');
copyOnClick('#registration-telegram','Telegram','#registration-message','#registration-status');copyOnClick('#registration-instagram','Instagram','#registration-message','#registration-status');

$('#main-photo').onclick=()=>openZoom(`assets/${current.images[photo]}-large.jpg`,current.name+', увеличенная фотография');function toggleZoom(){let a=$('#zoom-area');let on=a.classList.toggle('expanded');$('#zoom-toggle').textContent=on?'Уместить целиком':'Увеличить 2×';a.scrollTop=0;a.scrollLeft=0}$('#zoom-toggle').onclick=toggleZoom;$('#zoom-image').onclick=toggleZoom;
$('#detail-fav').onclick=()=>toggleFav(current.id);
$('#fav-sms').addEventListener('click',()=>{$('#fav-sms').href=smsLink(favMessage())});
$('#fav-ask').addEventListener('click',()=>{$('#fav-ask').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(favMessage())}`});
render();syncFav();
/* Открыть модель по ссылке вида #model-rose, готовые вещи по ссылке #ready */
function openFromHash(){const h=location.hash;if(h==='#ready'){setFilter('ready');$('#catalog').scrollIntoView();return}if(!h.startsWith('#model-'))return;const m=models.find(x=>'model-'+x.id===h.slice(1));if(m)openModel(m)}
openFromHash();window.addEventListener('hashchange',openFromHash);

const consentKey='ochen-cookie-consent';
const cookieBanner=document.querySelector('#cookie-banner');
const policyDialog=document.querySelector('#policy-dialog');
let consentSaved=false;
try{consentSaved=localStorage.getItem(consentKey)==='accepted'}catch{}
// Плашка появляется после начала прокрутки, чтобы не закрывать текст первого экрана
if(!consentSaved){const showBanner=()=>{if(scrollY<innerHeight*.3)return;cookieBanner.hidden=false;removeEventListener('scroll',showBanner)};addEventListener('scroll',showBanner,{passive:true});showBanner()}
document.querySelector('#cookie-accept').addEventListener('click',()=>{
  try{localStorage.setItem(consentKey,'accepted')}catch{}
  cookieBanner.hidden=true;
});
function showPolicy(){if(!policyDialog.open)policyDialog.showModal()}
document.querySelector('#cookie-policy').addEventListener('click',showPolicy);
document.querySelector('#open-policy').addEventListener('click',showPolicy);
document.querySelectorAll('[data-close="policy-dialog"]').forEach(button=>button.addEventListener('click',()=>policyDialog.close()));
policyDialog.addEventListener('click',event=>{if(event.target===policyDialog)policyDialog.close()});

const registrationDialog=document.querySelector('#registration-dialog');
const registrationForm=document.querySelector('#registration-form');
const registrationResult=document.querySelector('#registration-result');
const registrationMessage=document.querySelector('#registration-message');
const popupDismissedKey='ochen-discount-popup-dismissed';
const openRegistration=()=>{if(!registrationDialog.open)registrationDialog.showModal()};
document.querySelectorAll('[data-open-registration]').forEach(button=>button.addEventListener('click',openRegistration));
let popupAllowed=false;try{popupAllowed=!sessionStorage.getItem(popupDismissedKey)}catch{}
if(popupAllowed){let shown=false;const tryPopup=()=>{if(shown||document.querySelector('dialog[open]'))return;shown=true;openRegistration()};
  const atelier=document.querySelector('#atelier');if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();setTimeout(tryPopup,1200)}});io.observe(atelier)}
  window.setTimeout(tryPopup,40000)}
registrationDialog.addEventListener('close',()=>{registrationForm.reset();registrationResult.hidden=true;registrationMessage.value='';try{sessionStorage.setItem(popupDismissedKey,'1')}catch{}});
registrationDialog.addEventListener('click',event=>{if(event.target===registrationDialog)registrationDialog.close()});
registrationForm.addEventListener('submit',event=>{
  event.preventDefault();
  if(!registrationForm.reportValidity())return;
  const data=new FormData(registrationForm);
  registrationMessage.value=`Здравствуйте, Оксана! Хочу подписаться на новости мастерской ОЧЕНЬ и получить скидку 10% на первый заказ. Мой e-mail: ${data.get('email')}`;
  $('#registration-sms').href=smsLink(registrationMessage.value);
  store.set('ochen-email',data.get('email').trim());$('#order-email').value=data.get('email').trim();
  registrationResult.hidden=false;
  document.querySelector('#registration-status').textContent='Сайт не отправляет адрес сам. Отправьте это сообщение Оксане, чтобы подтвердить подписку.';
  registrationResult.scrollIntoView({block:'end'});$(isPhone?'#registration-sms':'#registration-copy').focus({preventScroll:true});
});
document.querySelector('#registration-copy').addEventListener('click',async()=>{
  const status=document.querySelector('#registration-status');
  try{await navigator.clipboard.writeText(registrationMessage.value);status.textContent='Сообщение скопировано. Вставьте его в переписку с Оксаной.'}
  catch{registrationMessage.focus();registrationMessage.select();status.textContent='Не удалось скопировать автоматически. Выделите текст, скопируйте его и отправьте Оксане.'}
});
document.querySelector('#registration-policy').addEventListener('click',()=>{registrationDialog.close();policyDialog.showModal()});

const maxDialog=document.querySelector('#max-dialog');
// Если сообщение уже готово (модель, избранное, скидка), его можно скопировать прямо в окне MAX
let maxMessage='';
document.querySelectorAll('[data-open-max]').forEach(button=>button.addEventListener('click',()=>{
  maxMessage=button.id==='send-max'?$('#message').value:button.id==='fav-max'?favMessage():button.closest('#registration-result')?registrationMessage.value:'';
  $('#max-copy-message').hidden=$('#max-message-tip').hidden=!maxMessage;
  $('#max-status').textContent='';maxDialog.showModal()}));
$('#max-copy-message').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(maxMessage);$('#max-status').textContent='Сообщение скопировано. Вставьте его в переписку в MAX.'}
  catch{$('#max-status').textContent='Не удалось скопировать автоматически. Закройте окно, выделите текст сообщения и скопируйте его.'}
});
document.querySelector('#max-copy').addEventListener('click',async()=>{
  const status=document.querySelector('#max-status');
  try{await navigator.clipboard.writeText('+79061545573');status.textContent='Номер скопирован. Откройте MAX и найдите Оксану по номеру.'}
  catch{status.textContent='Скопируйте номер вручную: +7 906 154-55-73.'}
});
