/* Общие мелочи и окна */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pick=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const A=p=>(window.ASSETS&&ASSETS[p])||p; // в однофайловой сборке картинки лежат внутри страницы
const ico=n=>A(`img/icons/${n}.png`);
let COMPACT=false,SCALE=1,zTop=10;

/* Перетаскивание. grip — за что держим, box — что двигаем. В сцене координаты делим на её масштаб */
function drag(grip,box,o={}){
 grip.addEventListener('pointerdown',e=>{const q=e.target.closest('button');if(e.button||(q&&q!==grip))return;const k=COMPACT?1:SCALE,x0=e.clientX,y0=e.clientY,l=box.offsetLeft,t=box.offsetTop;let mv=0;grip.setPointerCapture(e.pointerId);
  const m=ev=>{const dx=(ev.clientX-x0)/k,dy=(ev.clientY-y0)/k;if(!mv&&Math.hypot(dx,dy)<5)return;if(!mv){mv=1;o.start&&o.start()}o.move?o.move(dx,dy,l,t,ev):(box.style.left=l+dx+'px',box.style.top=t+dy+'px')};
  const u=()=>{grip.removeEventListener('pointermove',m);grip.removeEventListener('pointerup',u);grip.removeEventListener('pointercancel',u);if(!mv&&o.tap)o.tap(e);if(mv&&o.end)o.end()};
  grip.addEventListener('pointermove',m);grip.addEventListener('pointerup',u);grip.addEventListener('pointercancel',u)})}

/* Окно. o: {t заголовок, i иконка, x, y, w, html, btn:[[подпись,функция,главная?]], stat:[…], cls, close:функция|false}
   x, y, w — в точках сцены; на телефоне окно встаёт по центру */
function openWin(S,o){
 const w=el(`<div class="win ${o.cls||''}" role="dialog" aria-label="${o.t}"><header>${o.i?`<img src="${ico(o.i)}" alt="">`:''}<span>${o.t}</span>${o.max?'<button class="mi" tabindex="-1" aria-hidden="true"><i></i></button><button class="ma" tabindex="-1" aria-hidden="true"><i></i></button>':''}${o.close===false?'':'<button class="x" aria-label="Закрыть"><i></i></button>'}</header>${o.menu?`<div class="menu" aria-hidden="true">${o.menu.map(m=>`<span>${m}</span>`).join('')}</div>`:''}<div class="body">${o.html||''}</div>${o.stat?`<div class="stat">${o.stat.map(s=>`<span>${s}</span>`).join('')}</div>`:''}</div>`);
 w.body=$('.body',w);w.stat=$$('.stat span',w);
 if(o.text)w.body.append(el(`<div class="row">${o.ic?`<img src="${ico(o.ic)}" alt="">`:''}<p>${o.text}</p></div>`));
 if(o.btn){const b=el('<div class="btns"></div>');o.btn.forEach(([t,f,d])=>{const x=el(`<button class="b${d?' def':''}">${t}</button>`);x.onclick=()=>{Snd.click();f?f(w,x):w.shut()};b.append(x)});w.body.append(b);w.btns=$$('button',b)}
 w.front=()=>{$$('.win.top',S.el).forEach(x=>x.classList.remove('top'));w.classList.add('top');w.style.zIndex=++zTop};
 w.shut=q=>{if(w.gone)return;w.gone=1;if(!q)Snd.close();w.classList.add('shut');setTimeout(()=>w.remove(),RM?0:170);if(o.close)o.close();const n=$$('.win:not(.shut)',S.el).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];if(n)n.front()};
 const x=$('.x',w);if(x)x.onclick=()=>w.shut();
 if(o.big&&!COMPACT){const m=$('.ma',w);let on=0;m.removeAttribute('aria-hidden');m.tabIndex=0;m.setAttribute('aria-label','Развернуть');m.onclick=()=>{on^=1;const[X,Y,B]=on?o.big:[o.x,o.y,o.w];w.style.left=X+'px';w.style.top=Y*(1+E)+'px';w.style.width=B/24+'em';Snd.open()}}
 w.addEventListener('pointerdown',()=>w.front(),true);
 const W=o.w||520;w.style.width=W/24+'em';S.stage.append(w);
 if(COMPACT&&!o.flow){const R=S.stage.getBoundingClientRect(),r=()=>{const n=$$('.win:not(.cap):not(.shut)',S.el).indexOf(w)%5;w.style.left=clamp((R.width-w.offsetWidth)/2+(o.fan?n*9-14:0),2,999)+'px';w.style.top=clamp((R.height-w.offsetHeight)*(o.cy??.45)+(o.fan?n*16-20:0),4,9999)+'px'};r();$$('img',w).forEach(m=>m.complete||m.addEventListener('load',r))}
 else if(!COMPACT){w.style.left=(o.x??(1920-W)/2)+'px';w.style.top=(o.y??300)*(1+E)+'px'}
 drag($('header',w),w);w.front();if(COMPACT&&o.flow){S.fit();$$('img',w).forEach(m=>m.complete||m.addEventListener('load',()=>S.dead||S.fit()))}if(!o.quiet)Snd.open();return w}

/* Мем-видео в окне проигрывателя. Там, где чужие плееры запрещены, показываем ссылку */
let NOFRAME=false;
document.addEventListener('securitypolicyviolation',e=>{if(/frame|child/.test(e.violatedDirective||'')){NOFRAME=true;$$('.vid').forEach(w=>w.plain&&w.plain())}});
function openVideo(S,v,n=0){
 const[id,name,tall]=v,W=tall?430:900,url=(tall?'https://www.youtube.com/shorts/':'https://www.youtube.com/watch?v=')+id;
 const w=S.win({t:name+'.avi',i:'play',cls:'vid'+(tall?' tall':''),x:tall?745+n*60:510,y:tall?70:150,w:W,cy:.2,menu:['Файл','Вид','Мем'],html:'<div class="scr"></div>',stat:['Источник: YouTube',`<a href="${url}" target="_blank" rel="noopener">Открыть там</a>`]});
 const s=$('.scr',w);w.plain=()=>{s.innerHTML=`<div class="link" style="background-image:url(${A(`img/${S.c.img}.webp`)})"><p>${name}</p><a class="b def" href="${url}" target="_blank" rel="noopener">Смотреть на YouTube</a></div>`};
 if(NOFRAME||location.protocol==='file:')w.plain();else s.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="${name}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 return w}
