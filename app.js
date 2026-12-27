document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',()=>{
const P=[
 {id:'216817466',s:'S',t:'S · синий, углы',n:'Чемодан размер S, ручная кладь, усиленные углы',d:'54 × 34 × 20 см, 2,2 кг. Подходит под ручную кладь большинства авиакомпаний.',c:'Синий / коричневый',col:['blue'],b:'hard',f:['corner','carry'],w:2.2,r:4.9,rc:2649,p:3915,o:15000,k:5},
 {id:'1298507436',s:'S',t:'S · молочный ABS',n:'Чемодан S, ручная кладь, ABS-пластик',d:'53 × 30 × 22 см, 2,4 кг, 28,3 л. Проходит в ручную кладь 55 × 40 × 20 см. Встроенный кодовый замок.',c:'Молочный / коричневый',col:['milk'],b:'hard',f:['carry','lock'],w:2.4,r:4.9,rc:3300,p:3978,o:15000,k:4},
 {id:'708565422',s:'M',t:'M · красный',n:'Чемодан размер M, средний, полипропилен',d:'66 × 45 × 24 см, 3,3 кг. Кодовый замок, водостойкий корпус.',c:'Красный',col:['red'],b:'hard',f:['lock'],w:3.3,r:4.8,rc:2218,p:3888,o:18000,k:4},
 {id:'1094978286',s:'M',t:'M · чёрный, углы',n:'Чемодан размер M, средний, усиленные углы',d:'64 × 44 × 25 см, 3,1 кг. Бамперы на всех четырёх углах.',c:'Чёрный / коричневый',col:['black'],b:'hard',f:['corner'],w:3.1,r:4.9,rc:1330,p:4698,o:18000,k:4},
 {id:'1298827011',s:'M',t:'M · бежевый',n:'Чемодан размер M, средний',d:'63 × 39 × 25 см, 3,2 кг. Карман на молнии и ремни внутри.',c:'Бежевый / коричневый',col:['beige'],b:'hard',f:[],w:3.2,r:4.9,rc:2116,p:5194,o:18000,k:4},
 {id:'608928971',s:'M',t:'M · тканевый',n:'Чемодан тканевый, размер M',d:'64 × 43 × 26 см, 2,8 кг. Прорезиненные колёса, усиленное дно и углы, кодовый замок.',c:'Чёрный',col:['black'],b:'soft',f:['lock','corner'],w:2.8,r:4.9,rc:576,p:6318,o:18000,k:4},
 {id:'216851006',s:'L',t:'L · синий, углы',n:'Чемодан размер L, большой, усиленные углы',d:'74 × 46 × 28 см, 4,1 кг. Для долгих поездок и семейного багажа.',c:'Синий / коричневый',col:['blue'],b:'hard',f:['corner'],w:4.1,r:4.9,rc:293,p:7128,o:22000,k:4},
 {id:'890998794',s:'S',sz:'XS',t:'XS · чёрный',n:'Чемодан на колесах ручная кладь XS 40×30×20',d:'45 × 30 × 20 см, 2,2 кг, 24 л. ABS-пластик, съёмные колёса, ручная кладь.',c:'Чёрный / коричневый',col:['black'],b:'hard',f:['carry'],w:2.2,r:4.9,rc:3238,p:3715,o:null,k:4},
 {id:'890951713',s:'S',t:'S · чёрный, расширение',n:'Чемодан на колесах размер S ручная кладь с расширением',d:'53 × 30 × 22 см, 2,4 кг, 35 л. ABS-пластик, с расширением, ручная кладь.',c:'Чёрный / коричневый',col:['black'],b:'hard',f:['carry'],w:2.4,r:4.9,rc:null,p:4659,o:null,k:4},
 {id:'59491907',s:'S',t:'S · фиолетовый',n:'Чемодан на колесах размер S ручная кладь полипропилен',d:'55 × 39 × 20 см, 2,5 кг, 33,7 л. Полипропилен, выдвижная ручка, ручная кладь.',c:'Жёлтый / фиолетовый',col:['yellow','purple'],b:'hard',f:['carry'],w:2.5,r:4.8,rc:null,p:5304,o:null,k:4},
 {id:'216861309',s:'S',t:'S · зелёный',n:'Чемодан на колесах S, ручная кладь 55×40×20',d:'55 × 35 × 20 см, 2,5 кг, 33,6 л. ABS-пластик и металл, ручная кладь.',c:'Зелёный / красный',col:['green','red'],b:'hard',f:['carry'],w:2.5,r:4.9,rc:null,p:7356,o:null,k:4},
 {id:'549987894',s:'M',t:'M · синий',n:'Чемодан на колесах размер M средний',d:'63 × 39 × 25 см, 3,2 кг, 47,5 л. ABS-пластик, 2 отделения.',c:'Синий / коричневый',col:['blue'],b:'hard',f:[],w:3.2,r:4.9,rc:null,p:8570,o:null,k:4},
 {id:'418096971',s:'L',t:'L · голубой, углы',n:'Чемодан на колесах размер L большой усиленные углы',d:'78 × 51 × 29 см, 4,5 кг, 105 л. PC-поликарбонат и ABS-пластик, усиленные углы, TSA-замок, выдвижная ручка.',c:'Голубой / жёлтый',col:['sky','yellow'],b:'hard',f:['corner','lock'],w:4.5,r:4.8,rc:null,p:4812,o:null,k:4}];
const G=[
 {k:'s',t:'Размер',o:[['S','S — ручная кладь'],['M','M — средний'],['L','L — большой']],m:(p,v)=>p.s===v},
 {k:'b',t:'Корпус',o:[['hard','Жёсткий'],['soft','Тканевый']],m:(p,v)=>p.b===v},
 {k:'c',t:'Цвет',o:[['blue','Синий','blue'],['milk','Молочный','milk'],['red','Красный','red'],['black','Чёрный','black'],['beige','Бежевый','beige'],['yellow','Жёлтый','yellow'],['purple','Фиолетовый','purple'],['green','Зелёный','green'],['sky','Голубой','sky']],m:(p,v)=>p.col.includes(v)},
 {k:'p',t:'Цена',o:[['a','до 4 000 ₽'],['b','4 000 – 5 000 ₽'],['c','от 5 000 ₽']],m:(p,v)=>v==='a'?p.p<4000:v==='b'?p.p>=4000&&p.p<=5000:p.p>5000},
 {k:'w',t:'Вес',o:[['a','до 3 кг'],['b','3–4 кг'],['c','больше 4 кг']],m:(p,v)=>p.w!=null&&(v==='a'?p.w<3:v==='b'?p.w>=3&&p.w<=4:p.w>4)},
 {k:'f',t:'Особенности',o:[['carry','Для ручной клади'],['corner','Усиленные углы'],['lock','Кодовый замок']],m:(p,v)=>p.f.includes(v)}];
const fmt=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,' ');
const SRC=k=>'imgw/'+k+'.webp';
const $=q=>document.querySelector(q),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const safeId=id=>/^\d+$/.test(String(id))?String(id):'';
const im=(p,i)=>SRC(safeId(p.id)+'_'+i);
const wb=id=>{const n=safeId(id);return n?'https://www.wildberries.ru/catalog/'+n+'/detail.aspx':'#catalog'};
const el=(tag,props,kids)=>{const n=document.createElement(tag);if(props)for(const [k,v] of Object.entries(props)){if(v==null||v===false)continue;if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else if(k==='dataset')Object.assign(n.dataset,v);else n.setAttribute(k,v===true?'':v)}if(kids)for(const c of kids)if(c)n.append(c);return n};

const ring=$('#ring'),MOB=innerWidth<700;const items=MOB?P.map(p=>[p,1]):P.flatMap(p=>[[p,1],[p,2]]);
const floor=el('div',{class:'floor'});
const cyl=el('div',{class:'cyl',id:'cyl'});
for(const [p,i] of items){
 const a=el('a',{href:'#p'+safeId(p.id),'aria-label':p.n,draggable:'false'},[
  el('img',{src:im(p,i),alt:'',draggable:'false',decoding:'async'}),
  el('i',{class:'dim'})
 ]);
 cyl.append(a);
}
ring.replaceChildren(floor,cyl);
const N=items.length,faces=[...cyl.children];let ang=0,base=RM?0:-0.12,vel=base,drag=null,moved=0,R=0;
const lay=()=>{const cw=Math.min(230,Math.max(140,innerWidth*.16));cyl.style.setProperty('--cw',cw+'px');R=(cw/2)/Math.tan(Math.PI/N)+20;faces.forEach((a,i)=>{a.dataset.a=i*360/N;a.style.transform=`rotateY(${i*360/N}deg) translateZ(${R}px)`})};
lay();addEventListener('resize',lay);
const dims=faces.map(a=>a.querySelector('.dim'));
let previousTime;
const spin=time=>{
 const frames=previousTime===undefined?1:Math.min(3,(time-previousTime)*.06);
 previousTime=time;
 if(!drag){
  ang+=vel*frames;
  vel=base+(vel-base)*Math.pow(.965,frames);
 }
 cyl.style.transform=`translateZ(${-R}px) rotateX(-7deg) rotateY(${ang}deg)`;
 faces.forEach((face,i)=>{
  const distance=Math.abs(((+face.dataset.a+ang)%360+540)%360-180);
  dims[i].style.opacity=Math.min(.72,distance/180*.9);
 });
};
let spinFrame;
function rotateRing(time){
 spin(time);
 spinFrame=requestAnimationFrame(rotateRing);
}
new IntersectionObserver(([entry])=>{
 cancelAnimationFrame(spinFrame);
 previousTime=undefined;
 if(entry.isIntersecting)spinFrame=requestAnimationFrame(RM?spin:rotateRing);
}).observe(ring);
if(RM)addEventListener('resize',()=>spin(performance.now()));
ring.addEventListener('pointercancel',()=>{drag=null;vel=base});
ring.addEventListener('pointerdown',e=>{drag={x:e.clientX,a:ang};moved=0;ring.setPointerCapture(e.pointerId)});
ring.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));const na=drag.a+dx*.25;vel=RM?0:na-ang;ang=na;if(RM)spin(performance.now())});
ring.addEventListener('pointerup',e=>{const was=drag;drag=null;if(was&&moved<6){ring.releasePointerCapture(e.pointerId);const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest('a');const href=hit&&hit.getAttribute('href');if(href&&/^#p\d+$/.test(href))document.getElementById(href.slice(1))?.scrollIntoView({behavior:RM?'auto':'smooth'})}});
ring.addEventListener('click',e=>{if(e.detail) e.preventDefault()});

const grid=$('#grid');
for(const p of P){
 const id=safeId(p.id);if(!id)continue;
 const track=el('div',{class:'track',tabindex:'0','aria-label':'Фото: '+p.n});
 for(let i=0;i<p.k;i++){
  track.append(el('div',{class:'slide'},[el('img',{'data-k':id+'_'+(i+1),alt:p.n+', фото '+(i+1),decoding:'async',width:'450',height:'600'})]));
 }
 const bar=el('div',{class:'bar'});
 for(let i=0;i<p.k;i++)bar.append(el('i',{'data-i':String(i)}));
 const gal=el('div',{class:'gal'},[
  track,
  el('button',{class:'arr prev',type:'button','aria-label':'Предыдущее фото',text:'←'}),
  el('button',{class:'arr next',type:'button','aria-label':'Следующее фото',text:'→'}),
  el('span',{class:'count tiny',text:'1 / '+p.k}),
  bar
 ]);
 const tags=el('div',{class:'tag tiny'},[
  el('span',{text:'Размер '+(p.sz||p.s)}),
  el('span',{text:p.b==='soft'?'Тканевый':'Жёсткий'}),
  el('span',{text:p.c})
 ]);
 const priceKids=[el('b',{text:fmt(p.p)+' ₽'})];
 if(p.o!=null)priceKids.push(el('s',{text:fmt(p.o)+' ₽'}));
 const rateText='★ '+String(p.r).replace('.',',')+(p.rc==null?'':' · '+fmt(p.rc)+' оценок');
 const info=el('div',{class:'info'},[
  tags,
  el('h3',{text:p.t}),
  el('p',{class:'name',text:p.n}),
  el('p',{class:'desc',text:p.d}),
  el('div',{class:'price'},priceKids),
  el('p',{class:'tiny rate',text:rateText}),
  el('div',{class:'go'},[
   el('span',{class:'tiny art',text:'Арт. '+id}),
   el('a',{href:wb(id),target:'_blank',rel:'noopener noreferrer',text:'Открыть на WB ↗'})
  ])
 ]);
 grid.append(el('article',{class:'card reveal',id:'p'+id},[gal,info,el('span',{class:'glare'})]));
}

const loadImg=img=>{if(!img.src&&img.dataset.k)img.src=SRC(img.dataset.k)};
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const imgs=e.target.querySelectorAll('img');loadImg(imgs[0]);setTimeout(()=>imgs.forEach(loadImg),600);lio.unobserve(e.target)}}),{rootMargin:'400px 0px'});
for(const card of grid.children){lio.observe(card);const tr=card.querySelector('.track'),sl=[...tr.children],bars=[...card.querySelectorAll('.bar i')],cnt=card.querySelector('.count');
 const go=i=>{sl.forEach(s=>loadImg(s.firstElementChild));tr.scrollTo({left:clamp(i,0,sl.length-1)*tr.clientWidth,behavior:RM?'auto':'smooth'})};
 const cur=()=>Math.round(tr.scrollLeft/tr.clientWidth);
 let raf=0;const fx=()=>{raf=0;const pos=tr.scrollLeft/tr.clientWidth;if(!RM)sl.forEach((s,i)=>{const o=clamp(i-pos,-1,1),img=s.firstElementChild;if(Math.abs(i-pos)>1.2)return;img.style.transformOrigin=o>0?'0% 50%':'100% 50%';img.style.transform=o?`translateX(${o*-12}%) rotateY(${o*-62}deg) translateZ(${-Math.abs(o)*80}px) scale(${1-Math.abs(o)*.08})`:'';img.style.opacity=1-Math.abs(o)*.6});
  bars.forEach((b,i)=>b.style.setProperty('--p',(clamp(pos-i+1,0,1)*100)+'%'));cnt.textContent=`${clamp(Math.round(pos),0,sl.length-1)+1} / ${sl.length}`};
 tr.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(fx)},{passive:true});tr.addEventListener('touchstart',()=>sl.forEach(s=>loadImg(s.firstElementChild)),{passive:true,once:true});fx();
 card.querySelector('.prev').onclick=()=>go(cur()-1);card.querySelector('.next').onclick=()=>go(cur()+1);
 bars.forEach((b,i)=>b.onclick=()=>go(i));
 tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
 if(!RM&&matchMedia('(hover:hover)').matches){card.addEventListener('pointermove',e=>{if(card.dataset.rev!=='1')return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.transform=`perspective(1200px) rotateY(${(x-.5)*6}deg) rotateX(${(.5-y)*4}deg)`;card.style.setProperty('--gx',x*100+'%');card.style.setProperty('--gy',y*100+'%')});card.addEventListener('pointerleave',()=>{if(card.dataset.rev==='1')card.style.transform=''})}}

const sel={};G.forEach(g=>sel[g.k]=new Set());
const fg=$('#fgroups');
for(const g of G){
 const box=el('div',{class:'f'},[el('h3',{text:g.t})]);
 for(const [v,t,c] of g.o){
  const lab=el('label',{dataset:{g:g.k,v}});
  lab.append(el('input',{type:'checkbox'}),el('span'));
  if(c)lab.append(el('i',{class:'dot dot-'+c}));
  lab.append(document.createTextNode(t),el('em'));
  box.append(lab);
 }
 fg.append(box);
}
const weightPass=p=>{
 if(!sel.w.size)return true;
 if(p.w==null)return sel.w.size===G.find(g=>g.k==='w').o.length;
 return [...sel.w].some(v=>G.find(g=>g.k==='w').m(p,v));
};
const pass=(p,skip)=>G.every(g=>{
 if(g.k===skip||!sel[g.k].size)return true;
 if(g.k==='w')return weightPass(p);
 return [...sel[g.k]].some(v=>g.m(p,v));
});
const cards=Object.fromEntries([...grid.children].map(c=>[c.id.slice(1),c]));
const apply=()=>{const list=P.filter(p=>pass(p));const so=$('#sort').value;
 const light=(a,b)=>{const aw=a.w==null?Infinity:a.w,bw=b.w==null?Infinity:b.w;return aw-bw||a.p-b.p};
 const rc=p=>p.rc==null?0:p.rc;
 const ord=[...P].sort((a,b)=>so==='cheap'?a.p-b.p:so==='exp'?b.p-a.p:so==='rate'?b.r-a.r||rc(b)-rc(a):so==='light'?light(a,b):rc(b)-rc(a));
 ord.forEach(p=>{const c=cards[p.id];c.hidden=!list.includes(p);grid.appendChild(c)});
 $('#found').textContent=`Найдено: ${list.length} из ${P.length}`;$('#empty').hidden=list.length>0;
 fg.querySelectorAll('label').forEach(l=>{const g=G.find(x=>x.k===l.dataset.g),n=P.filter(p=>pass(p,g.k)&&g.m(p,l.dataset.v)).length;l.querySelector('em').textContent=n;l.classList.toggle('off',!n&&!l.querySelector('input').checked)});
 const tot=Object.values(sel).reduce((a,s)=>a+s.size,0);$('#fcount').textContent=tot?`· ${tot}`:'';
 document.querySelectorAll('.trip .chip').forEach(b=>b.setAttribute('aria-pressed',sel.s.size===1&&sel.s.has(b.dataset.trip)))};
fg.addEventListener('change',e=>{const l=e.target.closest('label');if(!l)return;const s=sel[l.dataset.g];e.target.checked?s.add(l.dataset.v):s.delete(l.dataset.v);apply()});
const setSize=v=>{sel.s=new Set(v?[v]:[]);fg.querySelectorAll('label[data-g=s] input').forEach(i=>i.checked=sel.s.has(i.closest('label').dataset.v));apply()};
document.querySelectorAll('.trip .chip').forEach(b=>b.onclick=()=>setSize(b.getAttribute('aria-pressed')==='true'?null:b.dataset.trip));
const reset=()=>{G.forEach(g=>sel[g.k].clear());fg.querySelectorAll('input').forEach(i=>i.checked=false);apply()};
$('#reset').onclick=reset;$('#reset2').onclick=reset;$('#sort').onchange=apply;
document.querySelectorAll('.nav a[data-f]').forEach(a=>a.addEventListener('click',()=>setSize(a.dataset.f)));
const side=$('#side'),shade=$('#shade'),openF=$('#openF');
const sheet=o=>{side.classList.toggle('open',o);shade.classList.toggle('open',o);shade.hidden=!o;document.body.classList.toggle('lock',o);openF.setAttribute('aria-expanded',o?'true':'false');if(o)$('#closeF').focus()};
openF.onclick=()=>sheet(true);$('#closeF').onclick=()=>sheet(false);shade.onclick=()=>sheet(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('open')){sheet(false);openF.focus()}});
apply();
const hp=$('#heroPh'),stage=$('#stage'),word=$('.word.front');let px=0,py=0;
const cut=()=>{const s=stage.getBoundingClientRect(),h=hp.getBoundingClientRect(),c=Math.max(0,(h.left-s.left)/s.width*100);word.style.setProperty('--cut',c.toFixed(2)+'%')};
const place=()=>{hp.style.top=(parseFloat(getComputedStyle($('.word')).top)+$('.word').offsetHeight*.25)+'px'};place();addEventListener('resize',()=>{place();cut()});cut();
if(!RM){addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});
 let heroOn=true;new IntersectionObserver(e=>{heroOn=e[0].isIntersecting;if(heroOn)requestAnimationFrame(loop)}).observe(stage);
 const loop=t=>{if(!heroOn)return;const k=t/1000,sy=scrollY;hp.style.transform=`translateY(${Math.sin(k*1.1)*8-sy*.12}px) rotateY(${px*30+Math.sin(k*.7)*6}deg) rotateX(${-py*14}deg) rotateZ(${Math.sin(k*.5)*1.5}deg)`;requestAnimationFrame(loop)}}
const openP=()=>{if(location.hash==='#privacy'){const d=$('#privacyBox');if(d)d.open=true}};addEventListener('hashchange',openP);openP();$('#plink').addEventListener('click',()=>{$('#privacyBox').open=true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.classList.contains('card'))e.target.dataset.rev='1';io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});
if(!RM)document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%3)*0.07+'s';io.observe(el)});
else document.querySelectorAll('.card').forEach(c=>{c.dataset.rev='1';c.classList.add('in')});
});
