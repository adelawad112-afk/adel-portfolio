{
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const icons='<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 6C19 16.5 12 21 12 21z"/></svg><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 1 1-3.3-6.5L21 4l-1 4.2A8 8 0 0 1 21 12z"/></svg><svg viewBox="0 0 24 24"><path d="M22 3 11 13M22 3l-7 19-4-9-9-4z"/></svg>';

/* ---- LOGO FOLIO: sizes balanced by optical area ---- */
const logos=[['noril','NORIL',900/298],['torq','TORQ',900/270],['rouh','ROUH AL SHAM',900/656],['adora','ADORA',900/206],
['oudali','OUD ALI',900/630],['next','NEXT',900/268],['salma','SALMA FASHION',900/374],['theqah','THEQAH',873/532],
['lune','LUNE',900/399],['mirakasa','MIRAKASA',856/446],['rabbit','RABBIT',900/284]];
$('#logos').innerHTML=logos.map(([f,n,r],i)=>{let w=Math.min(15,Math.sqrt(52*r));if(w/r>8)w=8*r;return `<div class="lg rv" style="--i:${i%6};--w:${w.toFixed(2)}cqw"><img src="assets/logo-${f}.webp" alt="${n} logo" loading="lazy"><span>${n}</span></div>`}).join('')+'<div class="lg cnt rv" style="--i:5"><b>11</b>SELECTED<br>MARKS</div>';

/* ---- PACKAGING FOLIO ---- */
const pk=[
['SEPTEMBER','سبتمبر','هوية وتغليف فاخر بطابع عربي','Luxury identity and packaging with an Arabic soul, in deep wine and soft gold.','SHOPPING BAGS · ENVELOPES · HANG TAGS',['sep-bags','sep-tags','sep-env'],'radial-gradient(ellipse at 60% 50%,#3c0c12,#1e0609 70%)','#EFE6CF','#d9b98a',0],
['MAJO','ماجو','تغليف مجوهرات بأسلوب بسيط وراقي','Minimal, refined jewellery packaging: black stock, cream type, nothing extra.','RING BOXES · MAILERS · POUCHES',['majo-rings','majo-tower','majo-set'],'#E4DAC6','#141210','#8a6a3d',1],
['OLIMA','أوليما','هوية وتغليف مطعم وجبات سريعة بروح مرحة','A playful fast-food identity with a pattern that runs across every box and cup.','BURGER BOX · FRIES · TAKEAWAY',['olima-burger','olima-set','olima-fries'],'radial-gradient(ellipse at 60% 50%,#1d34b8,#0b166b 75%)','#F6F0C8','#F5A623',0],
['KAO','كاو','هوية وتغليف مخبز بخط عربي هندسي','Bakery identity built on a bold geometric Arabic wordmark.','PAPER BAGS · STICKERS · CARRIERS',['kao-bag','kao-bags','kao-stickers'],'radial-gradient(ellipse at 60% 50%,#0f4f58,#06282d 75%)','#EDE6DA','#c9b79c',0],
['SALMA FASHION','سلمى فاشن','تغليف علامة أزياء، من الشحن إلى التاقات','Fashion packaging, from the shipping mailer to the hang tag.','MAILERS · GARMENT BAG · HANG TAGS',['salma-garment','salma-mailers','salma-tags'],'radial-gradient(ellipse at 60% 50%,#1c2c4f,#0b1326 75%)','#EFE6CF','#E8792B',0]];
$('#packaging').outerHTML=pk.map(([en,ar,l1,l2,tags,im,bg,fg,acc,lt],i)=>`<section class="slide pk${lt?' lt':''}" ${i?'':'id="packaging"'} aria-label="Packaging — ${en}" style="--sbg:${bg};--sfg:${fg};--acc:${acc};--hov:${acc}"><div class="stage"><div class="in">
<div class="fh"><div class="n">Packaging Folio<small>.03</small></div><div class="a">العبوات والتغليف</div><div class="k">03</div></div>
<div class="body"><div class="pi"><span class="no rv">PROJECT ${String(i+1).padStart(2,'0')} / 05</span><h3 class="rv" style="--i:1">${en}</h3><p class="ar1 rv" style="--i:2">${ar} — ${l1}</p><p class="rv" style="--i:3">${l2}</p><span class="tags rv" style="--i:4">${tags}</span></div>
<div class="trio">${im.map((f,j)=>`<img class="lift rv${j==1?' c':''}" style="--i:${j+2}" src="assets/pk-${f}.webp" alt="${en} packaging" loading="lazy">`).join('')}</div></div>
</div></div></section>`).join('');

/* ---- SOCIAL MEDIA FOLIO ---- */
const fh4='<div class="fh"><div class="n">Social Media Folio<small>.04</small></div><div class="a">تصاميم السوشيال ميديا والحملات</div><div class="k">04</div></div>';
const info=(n,en,ar,p,tags)=>`<div class="pi"><span class="no rv">CAMPAIGN ${n} / 04</span><h3 class="rv" style="--i:1">${en}</h3><p class="ar1 rv" style="--i:2">${ar}</p><p class="rv" style="--i:3">${p}</p><span class="tags rv" style="--i:4">${tags}</span></div>`;
const grid=(h,img,i)=>`<div class="ph grid lift rv" style="--i:${i}"><div class="sc"><div class="igh"><span>${h}</span><div class="tb"><i>POSTS</i><span>REELS</span><span>TAGGED</span></div></div><img src="assets/${img}.webp" alt="${h} Instagram grid" loading="lazy"></div></div>`;
const post=(h,img,i,av,st='')=>`<div class="post lift rv" style="--i:${i};--av:${av};${st}"><div class="ph2"><b></b>${h}</div><img src="assets/${img}.webp" alt="${h} post" loading="lazy"><div class="pf">${icons}</div></div>`;
const story=(h,img,i,av,fit)=>`<div class="ph story lift rv" style="--i:${i};--av:${av}"><div class="sc">${fit?`<img class="fill" src="assets/${img}.webp" alt=""><img class="mid" src="assets/${img}.webp" alt="${h} story" loading="lazy">`:`<img src="assets/${img}.webp" alt="${h} story" loading="lazy">`}<div class="bars2"><i></i><i></i><i></i></div><div class="who"><b></b>${h}</div></div></div>`;
const sm=[
['radial-gradient(ellipse at 60% 50%,#4a5230,#22261a 75%)','#EFE8D6','#c9c08f',info('01','ROUH AL SHAM','روح الشام — حملات منتجات بأفكار بصرية جريئة وهوية ثابتة','Product campaigns with bold visual ideas and one consistent look across the feed.','FEED · CAMPAIGNS · PRODUCT ADS'),
 grid('rouh.al.sham.kw','sm-rouh-grid',1)+`<div style="display:flex;flex-direction:column;gap:1.4cqw;width:17cqw">${post('rouh.al.sham.kw','sm-rouh-barrier',2,'#6b7a4b')}</div><div style="width:17cqw;margin-top:8cqw">${post('rouh.al.sham.kw','sm-rouh-karak',3,'#6b7a4b')}</div>`],
['radial-gradient(ellipse at 60% 50%,#5a1a20,#2a0b0e 75%)','#F2E6D8','#e0b98f',info('02','PIBU','بيبو — سلسلة إعلانية لمطعم بطابع سينمائي كلاسيكي','A cinematic vintage-car ad series for a restaurant menu.','STORIES · MENU ADS · ART DIRECTION'),
 story('pibu.ae','sm-pibu-bao',1,'#7a1c22')+story('pibu.ae','sm-pibu-cake',2,'#7a1c22')],
['radial-gradient(ellipse at 60% 50%,#2a070b,#0d0304 75%)','#EFE2DA','#d9a3a3',info('03','NORIL','نوريل — حملة إطلاق لعلامة فاخرة بأجواء غامضة','A teaser launch campaign for a luxury brand: velvet, shadow and few words.','LAUNCH · TEASER · FEED'),
 grid('noril_official','sm-noril-grid',1)+`<div style="display:grid;grid-template-columns:1fr 1fr;gap:1cqw;width:24cqw"><img class="lift rv" style="--i:2;border-radius:.4cqw" src="assets/sm-noril-quote.webp" alt="NORIL post" loading="lazy"><img class="lift rv" style="--i:3;border-radius:.4cqw;margin-top:5cqw" src="assets/sm-noril-door.webp" alt="NORIL post" loading="lazy"></div>`],
['radial-gradient(ellipse at 60% 50%,#4a3618,#1d1408 75%)','#F3E7D3','#F29A4A',info('04','LAFFA','لفّة — منشور إطلاق بفكرة الفضاء','A space-themed launch post for a shawarma brand.','LAUNCH POST · STORY'),
 `<div style="width:26cqw">${post('laffa','sm-laffa-jar',1,'#F29A4A')}</div>`+story('laffa','sm-laffa-jar',2,'#F29A4A',1)]];
$('#social').outerHTML=sm.map(([bg,fg,acc,inf,wall],i)=>`<section class="slide sm" ${i?'':'id="social"'} aria-label="Social media campaign" style="--sbg:${bg};--sfg:${fg};--acc:${acc};--hov:${acc}"><div class="stage"><div class="in">${fh4}<div class="body">${inf}<div class="wall">${wall}</div></div></div></div></section>`).join('');

/* ---- WEB FOLIO ---- */
const fh5='<div class="fh"><div class="n">Web Folio<small>.05</small></div><div class="a">المواقع والواجهات الرقمية</div><div class="k">05</div></div>';
const wi=(n,en,ar,p,tags)=>`<div class="pi"><span class="no rv">SITE ${n} / 03</span><h3 class="rv" style="--i:1">${en}</h3><p class="ar1 rv" style="--i:2">${ar}</p><p class="rv" style="--i:3">${p}</p><span class="tags rv" style="--i:4">${tags}</span><span class="note rv" style="--i:5">Demo content — products, brands and prices for presentation only</span></div>`;
const brw=(u,img,a)=>`<div class="br lift rv" style="--i:1"><div class="bar"><i></i><i></i><i></i><span>${u}</span></div><img src="assets/${img}.webp" alt="${a}" loading="lazy"></div>`;
const phw=(img,a,i,cl='')=>`<div class="ph lift rv ${cl}" style="--i:${i}"><div class="sc"><img src="assets/${img}.webp" alt="${a}" loading="lazy"></div></div>`;
const web=[
['#ECEAE6','#141414','#c8281e',1,wi('01','THANIYA','ثانية — متجر ساعات بقرص اختيار تفاعلي','Watch store where the collection turns on a dial: pick a watch, the hand points to it.','E-COMMERCE · INTERACTION · AR / EN'),
 `<div class="dev">${brw('thaniya — demo','web-thaniya-d','THANIYA desktop homepage')}${phw('web-thaniya-m','THANIYA mobile page',2)}</div>`],
['radial-gradient(ellipse at 60% 50%,#4a1219,#160507 75%)','#F2E6D8','#d9b98a',0,wi('02','ATHAR','أثر — متجر عطور بتجربة عرض فاخرة','Perfume store with a lit product stage, notes and sizes, then the full collection.','E-COMMERCE · PRODUCT STAGE · AR / EN'),
 `<div class="duo">${phw('web-athar-long','ATHAR full mobile page',1,'long')}${phw('web-athar-m','ATHAR product view',2)}<span class="hint">HOVER THE PHONE TO SCROLL THE PAGE</span></div>`],
['#EFE8DD','#1a1612','#9a7746',1,wi('03','MAISON JOUD','ميزون جود — متجر عبايات أنيق مع تفصيل حسب المقاس','Abaya house store: one piece at a time, lengths, and made-to-measure orders.','E-COMMERCE · EDITORIAL · AR / EN'),
 `<div class="dev">${brw('maison joud — demo','web-joud-d','MAISON JOUD desktop page')}${phw('web-joud-m','MAISON JOUD mobile page',2)}</div>`]];
$('#web').outerHTML=web.map(([bg,fg,acc,lt,inf,dev],i)=>`<section class="slide wb${lt?' lt':''}" ${i?'':'id="web"'} aria-label="Web project" style="--sbg:${bg};--sfg:${fg};--acc:${acc};--hov:${acc}"><div class="stage"><div class="in">${fh5}<div class="body">${inf}${dev}</div></div></div></section>`).join('');

/* ---- reveal + rail ---- */
const rail=$$('.rail a'),ids=rail.map(a=>a.hash.slice(1));
const ioRv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');e.target.querySelector('.ph.long')?.classList.toggle('auto',innerWidth<900)}}),{threshold:0,rootMargin:'0px 0px -22% 0px'});
$$('.slide').forEach(s=>ioRv.observe(s));
let order=$$('.slide');
const ioRail=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;let s=e.target,id=s.id;let k=order.indexOf(s);while(!ids.includes(id)&&k>0){k--;id=order[k].id}rail.forEach(a=>a.classList.toggle('on',a.hash==='#'+id))}),{rootMargin:'-45% 0px -50% 0px'});
order.forEach(s=>ioRail.observe(s));
$$('.ph.long').forEach(p=>{const set=()=>p.style.setProperty('--scr',p.querySelector('.sc').clientHeight+'px');new ResizeObserver(set).observe(p)});

/* ---- loader ---- */
const ld=$('#loader'),pct=$('#pct');let t0=performance.now(),p=0;
const tick=()=>{p=Math.min(100,p+Math.random()*18+6);pct.textContent=String(Math.floor(p)).padStart(2,'0');if(p<100&&!reduce)setTimeout(tick,70)};
if(reduce){ld.classList.add('off')}else{tick();const done=()=>setTimeout(()=>{ld.classList.add('off');startHero()},Math.max(0,1100-(performance.now()-t0)));(document.readyState==='complete')?done():addEventListener('load',done);setTimeout(()=>ld.classList.add('off'),3500)}

/* ---- hero CRT glitch ---- */
const crt=$('#crt'),r=crt.querySelector('.r'),gb=crt.querySelector('.gb'),sl=[...crt.querySelectorAll('.sl')];
let heroVis=true,started=false;
new IntersectionObserver(e=>heroVis=e[0].isIntersecting).observe($('#hero'));
const rnd=(a,b)=>a+Math.random()*(b-a);
function frame(k){const x=rnd(2,9)*k;r.style.transform=`translateX(${-x}px)`;gb.style.transform=`translateX(${x*.6}px)`;
 sl.forEach(s=>{if(Math.random()<.55*k){const t=rnd(0,90);s.style.clipPath=`inset(${t}% 0 ${Math.max(0,100-t-rnd(2,9))}% 0)`;s.style.transform=`translateX(${rnd(-40,40)*k}px)`;s.style.opacity=1}else s.style.opacity=0});
 crt.style.opacity=Math.random()<.18*k?rnd(.55,.85):1;crt.style.filter=Math.random()<.12*k?'brightness(1.6) contrast(1.2)':''}
function clear(){r.style.transform=gb.style.transform='';sl.forEach(s=>s.style.opacity=0);crt.style.opacity=1;crt.style.filter=''}
function burst(ms,k){const end=performance.now()+ms;(function go(){if(performance.now()>end){clear();return}frame(k);setTimeout(go,rnd(40,90))})()}
function idle(){setTimeout(()=>{if(heroVis&&!document.hidden)burst(rnd(140,320),rnd(.35,.7));idle()},rnd(3800,7500))}
function startHero(){if(started||reduce)return;started=true;burst(1500,1);setTimeout(idle,1600)}
if(!reduce){let f=0;setInterval(()=>{if(!heroVis)return;f++;const s=Math.floor(f/25),fr=f%25;$('#tc').textContent=`00:${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}:${String(fr).padStart(2,'0')}`},40)}
}
