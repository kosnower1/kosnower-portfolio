const mobileLayout=matchMedia('(max-width: 960px), (pointer: coarse) and (max-height: 600px)');
function bindWords(text, language) {
 const words = language === 'ru'
  ? /(?<![\p{L}\p{N}-])(а|без|близ|в|во|вдоль|вместо|вне|внутри|вокруг|для|до|за|и|из|из-за|из-под|или|к|как|ко|кроме|либо|между|на|над|надо|но|о|об|обо|около|от|ото|перед|передо|по|под|подо|после|при|про|против|ради|с|со|среди|то|у|через|что|чтобы)\s+(?=\S)/giu
  : /\b(a|an|the|and|or|but|as|at|by|for|from|in|into|of|on|to|with)\s+(?=\S)/gi;
 return text.replace(words, '$1\u00a0');
}
const C=SITE_CONFIG,$=s=>document.querySelector(s),u=n=>'calc('+n+' * var(--u))';
let lang='ru',current=0,busy=false,opened=null;
try{lang=localStorage.getItem('lang')||'ru'}catch(e){}
const B=(ru,en,cl='',extra='')=>`<a class="btn ${cl}" ${extra}><span class="br">[</span><span class="tx" data-ru="${ru}" data-en="${en}">${bindWords(lang==='ru'?ru:en,lang)}</span><span class="br">]</span></a>`;
const pos=(x,y,w,h)=>`left:${u(x)};top:${u(y)};${w?'width:'+u(w)+';':''}${h?'height:'+u(h)+';':''}`;
const tag=(ru,en,x=1451,y=219)=>`<div class="tag reveal" style="${pos(x,y)}" data-ru="[ ${ru} ]" data-en="[ ${en} ]"></div>`;
const screen=(id,html,cl='')=>`<section class="screen${cl?' '+cl:''}" id="${id}"><div class="stage">${html}</div></section>`;
const nav=[['about','о себе','about'],['project-1','проекты','projects'],['collab','сотрудничество','collaboration'],['contacts','контакты','contacts']];
$('nav').innerHTML=nav.map(([id,ru,en])=>B(ru,en,'',`href="#${id}"`)).join('');
let html=screen('about',`<div class="photo reveal"><img src="assets/foto.webp" alt="Константин Исаев"></div>${tag('о себе','about',517)}<div class="hello reveal"><span data-ru="салют!" data-en="hi there!"></span><br><span data-ru="меня зовут" data-en="my name is"></span> <b data-ru="Константин Исаев." data-en="Konstantin Isaev."></b><br><span data-ru="я многопрофильный дизайнер с 7-летним опытом, специализируюсь на:" data-en="I'm a multidisciplinary designer with 7 years of experience, specializing in:"></span></div><div class="skills">${C.skills.map(([k,ic,ru,title,en])=>`<div class="skill reveal"><img src="assets/${ic}.svg" alt="">${B(ru,en,'',`href="#" data-popup="${k}"`)}</div>`).join('')}</div><div class="more reveal">${B('подробнее о себе','more about me','white','href="#" data-popup="about"')}</div>`);
const ep=[['International media\nmovement “Kibery”','since 2022'],['All-Russian ethnic\nfestival “Deystviye”','annually since 2023'],['Historical reconstruction\n“The Victory Cause”','May 2025'],['International festival\n“Kibery”','annually since 2025'],['All-Russian project\n“SVOI”','since 2022'],['Rebranding of the\nVolgograd high-speed tram','April—June 2025'],['“M+. History of metro\ndesign in former\nUSSR countries”','October—December 2024'],['AESSA — Association for\nEconomic Cooperation\nwith African Countries','since 2026']];
ep.push(['“Krasnaya” — a student project dedicated to the Sokolnicheskaya metro line','2023']);
C.projects.forEach(([title,date,cat,label],i)=>{
 const imgs=C.projectImages[i]||[];const slides=imgs.length?imgs.map((src,j)=>`<div class="slide"><img src="${src}" alt="" decoding="async"${j?' loading="lazy"':''}></div>`).join(''):'<div class="slide"></div>'.repeat(3);
 const D=C.projectDetails[i]||{stats:[],tasks:[]},link=C.projectLinks[i]||'#',catEn=(C.projectCats||{})[cat]||cat;
 const lines=(a,l)=>bindWords(a.join('\n'),l).split('\n').map(x=>`<div>${x}</div>`).join('');
 const stats=D.stats.map(([r,e])=>`<div class="stat"><span class="ru">${lines(r,'ru')}</span><span class="en">${lines(e,'en')}</span></div>`).join('');
 const tasks=D.tasks.map(([r,e])=>`<li><span class="ru">${bindWords(r,'ru')}</span><span class="en">${bindWords(e,'en')}</span></li>`).join('');
 html+=screen('project-'+(i+1),`<div class="slider"><div class="track">${slides}</div><div class="shade l"></div><div class="shade r"></div><button class="arrow prev" aria-label="Предыдущий"><img src="assets/strelka_vlevo.svg" alt=""></button><button class="arrow next" aria-label="Следующий"><img src="assets/strelka_vpravo.svg" alt=""></button></div>${tag('проекты','projects',1451,219)}${tag(cat,catEn,1451,262)}<div class="ptitle reveal"><span data-ru="${title}" data-en="${ep[i][0]}"></span><br><span class="date" data-ru="(${date})" data-en="(${ep[i][1]})"></span></div>${label ? `<div class="pbtn reveal" style="top:${u(368)}">${B(label,label==='видеоотчёт'?'video report':label==='сайт проекта'?'project website':'behance','blue',`href="${link}" target="_blank" rel="noopener"`)}</div>` : ''}<div class="pbtn reveal" style="top:${u(447)}">${B('подробнее','learn more','white toggle','href="#" data-toggle')}</div><div class="pdet"><div class="pstats ${D.stats.length>3?'two':''}">${stats}</div><ul class="pdesc">${tasks}</ul></div>`,label?'project':'project details-only');
});
html+=screen('collab',`<img class="logos reveal" src="assets/10_sotrudnichestvo.svg" alt="">${tag('сотрудничество','collaboration')}`);
html+=`<section class="screen" id="contacts"><div class="band"></div><div class="stage">${tag('контакты','contacts')}<div class="cell reveal" style="${pos(50,219,419,450)}"><img src="assets/foto-contacts.webp" alt="" loading="lazy" decoding="async"></div><div class="reveal" style="position:absolute;${pos(517,220)}">${B('резюме hh.ru','resume hh.ru','',`href="${C.resumeLink}" target="_blank" rel="noopener"`)}</div><a class="reveal" style="position:absolute;${pos(517,589)}" href="tel:+79096634318">+7 (909) 663-43-18</a><a class="reveal" style="position:absolute;${pos(517,640)}" href="mailto:konstantin.isaev@iqdam.ae">konstantin.isaev@iqdam.ae</a><div class="reveal" style="position:absolute;${pos(50,961)}" data-ru="буду рад знакомству и сотрудничеству! — ваш kosnower" data-en="looking forward to meeting and working together! — your kosnower"></div><div class="reveal" style="position:absolute;${pos(1451,961)}">${B('в начало','back to top','','href="#about"')}</div></div></section>`;
$('main').innerHTML=html;$('.photo').style.setProperty('--photo-scale',C.photoScale||1);
function setLang(l){lang=l;document.documentElement.lang=l;document.querySelectorAll('[data-ru]').forEach(e=>e.textContent=bindWords(e.dataset[l],l));document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===l));try{localStorage.setItem('lang',l)}catch(e){}if(opened)drawPopup(opened);if(typeof fitTitles==='function')requestAnimationFrame(fitTitles)}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));setLang(lang);
const screens=[...document.querySelectorAll('.screen')],main=$('main');
function show(){screens.forEach((s,i)=>s.classList.toggle('in',i===current))}
function collapse(sc){sc.classList.remove('open');const t=sc.querySelector('.toggle .tx');if(t){t.dataset.ru='подробнее';t.dataset.en='learn more';t.textContent=bindWords(t.dataset[lang],lang)}}
function collapseAll(){document.querySelectorAll('.project.open').forEach(collapse)}
function toggleProject(sc){if(sc.classList.contains('open')){collapse(sc);return}sc.classList.add('open');const t=sc.querySelector('.toggle .tx');t.dataset.ru='к проектам';t.dataset.en='back to projects';t.textContent=bindWords(t.dataset[lang],lang)}
function fitTitles(){if(mobileLayout.matches)return;const k=Math.min(innerWidth/1920,innerHeight/1080);document.querySelectorAll('.ptitle').forEach(t=>{t.style.setProperty('--dy',(601*k-t.offsetHeight)+'px');const sc=t.closest('.project');if(sc)sc.style.setProperty('--bd',Math.max(0,t.offsetHeight+35*k-149*k)+'px')})}
function closePopup(){opened=null;$('.overlay').hidden=true;$('.panel').innerHTML=''}
function go(i){if(mobileLayout.matches){closePopup();screens[i]?.scrollIntoView({block:'start'});return}i=Math.max(0,Math.min(screens.length-1,i));closePopup();if(i!==current)collapseAll();if(busy||i===current)return;busy=true;const a=main.scrollTop,z=i*innerHeight,t=performance.now();current=i;show();function step(now){const p=Math.min(1,(now-t)/1100),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;main.scrollTop=a+(z-a)*e;if(p<1)requestAnimationFrame(step);else setTimeout(()=>busy=false,100)}requestAnimationFrame(step)}
addEventListener('wheel',e=>{if(mobileLayout.matches)return;e.preventDefault();if(!opened&&!busy&&Math.abs(e.deltaY)>8)go(current+(e.deltaY>0?1:-1))},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(opened)closePopup();else collapseAll()}if(opened||mobileLayout.matches)return;if(['ArrowDown','PageDown'].includes(e.key)){e.preventDefault();go(current+1)}if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(current-1)}if(e.key==='Home')go(0);if(e.key==='End')go(screens.length-1)});
addEventListener('resize',()=>{if(!mobileLayout.matches){main.scrollTop=current*innerHeight;fitTitles()}});
let ty=0;addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});addEventListener('touchend',e=>{if(opened||mobileLayout.matches)return;let d=ty-e.changedTouches[0].clientY;if(Math.abs(d)>50)go(current+(d>0?1:-1))});
document.addEventListener('click',e=>{const sk=e.target.closest('.skill');if(sk&&!e.target.closest('a')){const l=sk.querySelector('a[data-popup]');if(l){e.preventDefault();opened=l.dataset.popup;drawPopup(opened);return}}const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();if(a.dataset.popup){opened=a.dataset.popup;drawPopup(opened);return}if(a.hasAttribute('data-toggle')){toggleProject(a.closest('.screen'));return}const id=a.getAttribute('href').slice(1);if(id){const i=screens.findIndex(s=>s.id===id);if(i>=0)go(i)}});
$('.logo').onclick=()=>{const b=$('.logo');b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin');go(0)};
function carousel(tr,onChange){
 const n=tr.children.length;
 if(n>1){tr.appendChild(tr.children[0].cloneNode(true));tr.insertBefore(tr.children[n-1].cloneNode(true),tr.children[0])}
 let p=1,busy=false,tm=0;
 const place=(q,anim)=>{tr.style.transition=anim?'':'none';tr.style.transform=`translateX(${-q*100}%)`;if(!anim){void tr.offsetWidth;tr.style.transition=''}};
 const finish=()=>{clearTimeout(tm);if(!busy)return;busy=false;if(p===n+1){p=1;place(p,false)}else if(p===0){p=n;place(p,false)}};
 tr.addEventListener('transitionend',e=>{if(e.target===tr&&e.propertyName==='transform')finish()});
 place(1,false);
 return{
  go(d){if(n<2||busy)return;busy=true;p+=d;place(p,true);onChange&&onChange(((p-1)%n+n)%n);tm=setTimeout(finish,900)},
  to(i){if(n<2||busy)return;p=i+1;place(p,true);onChange&&onChange(i)}
 }
}
const autoSliders=[],reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.slider').forEach(s=>{const o={s,el:0};o.c=carousel(s.querySelector('.track'));autoSliders.push(o);const step=d=>{o.el=0;o.c.go(d)};s.querySelector('.prev').onclick=()=>step(-1);s.querySelector('.next').onclick=()=>step(1);swipe(s,step)});
const visibility=new IntersectionObserver(entries=>{for(const entry of entries){autoSliders.find(o=>o.s===entry.target).visible=entry.isIntersecting}},{root:main,threshold:0.5});autoSliders.forEach(o=>visibility.observe(o.s));
if(!reduceMotion)setInterval(()=>{if(document.hidden)return;autoSliders.forEach(o=>{if(mobileLayout.matches ? !o.visible : !o.s.closest('.screen').classList.contains('in')){o.el=0;return}o.el+=200;if(o.el>=4000){o.el=0;o.c.go(1)}})},200);
function swipe(el,fn){let x;el.addEventListener('pointerdown',e=>x=e.clientX);el.addEventListener('pointerup',e=>{if(x!==undefined&&Math.abs(e.clientX-x)>50)fn(e.clientX<x?1:-1);x=undefined})}
const links={pres:[['смотреть примеры','view examples',883,'https://drive.google.com/drive/folders/1ElNbw0U15-uBD4IQ8SbsZnf8f8V5blFq?usp=sharing']],motion:[['смотреть шоурил','watch showreel',883,'https://kinescope.io/a6RPsLfV9Fa5HE5MkiB199']],web:[['сайт «АЭССА»','AESSA website',802,'https://aessa.ru/'],['сайт «Действие»','Deystviye website',883,'https://xn--b1addboe0di.xn--p1ai/']]};
function drawPopup(k){
 const skill=k==='about'?['about','','','подробнее о себе','more about me']:C.skills.find(s=>s[0]===k);let h=`<div class="mtitle" id="mtitle">[ ${bindWords(lang==='ru'?skill[3]:skill[4],lang)} ]</div><div class="mtext">${(lang==='ru'?C.texts[k]:C.englishTexts[k]).map(t=>`<p>${bindWords(t,lang)}</p>`).join('')}</div>`;
 (C.layout[k]||[]).forEach(([x,y,w,hh],i)=>{const im=C.popupImages[k][i];h+=`<div class="cell" style="${pos(x-517,y-219,w,hh)}${k==='smm'?'background:white;':''}">${im?`<img src="${im}" alt="">`:''}</div>`});
 (links[k]||[]).forEach(([ru,en,y,url])=>h+=B(ru,en,'white mbtn',`href="${url}" target="_blank" rel="noopener" style="${pos(468,y-219,847,66)}"`));
 if(k==='motion'){const v=C.video;h+=`<iframe class="video" title="Шоурил" style="${pos(467,36,848,477)}" src="https://kinescope.io/embed/${v.id}?background=1&seek=${v.seek}&duration=${v.duration}" allow="autoplay;fullscreen;picture-in-picture;encrypted-media" allowfullscreen></iframe>`}
 if(k==='poster'){
 const n=Math.ceil(Math.max(18,C.posters.length)/2);let p='';for(let i=0;i<n;i++){p+='<div class="pair">';for(let j=0;j<2;j++){const src=C.posters[i*2+j];p+=`<div class="poster">${src?`<img src="${src}" alt="" loading="lazy" decoding="async">`:''}</div>`}p+='</div>'}
 h+=`<div class="posterView"><div class="track">${p}</div></div><button class="parrow pp" style="left:${u(467)}" aria-label="Предыдущие плакаты"><img src="assets/strelka_vlevo.svg" alt=""></button><button class="parrow pn" style="left:${u(1300)}" aria-label="Следующие плакаты"><img src="assets/strelka_vpravo.svg" alt=""></button><input class="range" type="range" min="0" max="${n-1}" value="0" step="1" aria-label="Пара плакатов">`;
 }
 $('.panel').innerHTML=h;$('.panel').classList.toggle('light',k==='about');$('.overlay').hidden=false;
 if(k==='poster'){const tr=$('.posterView .track'),range=$('.range');const c=carousel(tr,v=>range.value=v);$('.pp').onclick=()=>c.go(-1);$('.pn').onclick=()=>c.go(1);range.oninput=()=>c.to(+range.value);swipe($('.posterView'),d=>c.go(d))}
}
$('.close').onclick=closePopup;
$('.overlay').onclick=e=>{if(!e.target.closest('.panel'))closePopup()};
function start(){fitTitles();document.body.classList.add('ready','intro');requestAnimationFrame(()=>requestAnimationFrame(show));setTimeout(()=>document.body.classList.remove('intro'),3400)}
Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,900))]).then(start);
