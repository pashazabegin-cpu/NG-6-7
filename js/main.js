/* Сцены, переходы, панель задач */
let E=0; // на сколько сцена вытянута по высоте, если экран не широкий
const root=document.documentElement,desk=$('#desk'),N=SCENES.length;
let S=null,idx=-1,ending=null;
const IMGS={},load=n=>n?IMGS[n]||(IMGS[n]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=A(`img/${n}.webp`)})):Promise.resolve(null);

class Scene{
 constructor(c){this.c=c;this.T=[];this.K=[];this.off=[];this.pos=(c.pos||'50% 50%').split(' ').map(v=>parseFloat(v)/100);
  this.el=el(`<section class="scene${c.black?' black':''}" aria-label="${c.name}"><div class="bg"></div><div class="stage"></div></section>`);
  this.bg=$('.bg',this.el);this.stage=$('.stage',this.el);
  if(c.bg)this.el.style.background=c.bg;
  if(c.img){this.bg.style.setProperty('--pos',c.pos||'50% 50%');this.bg.style.setProperty('--mt',(c.mt??18)+'%');this.img=el(`<img alt="" src="${A(`img/${c.img}.webp`)}" draggable="false">`);this.bg.append(this.img)}
  if(this.img)load(c.img).then(i=>{if(!i||!COMPACT)return;try{const k=document.createElement('canvas'),g=k.getContext('2d',{willReadFrequently:true});k.width=7;k.height=1;const[x,,w]=this.crop();g.drawImage(i,x*i.naturalWidth,0,w*i.naturalWidth,14,0,0,7,1);const d=g.getImageData(0,0,7,1).data;this.bg.style.background='linear-gradient(90deg,'+[0,1,2,3,4,5,6].map(q=>`rgb(${d[q*4]},${d[q*4+1]},${d[q*4+2]})`)+')'}catch(e){}});
  if(c.video){const v=el(`<video src="${c.video}" muted loop playsinline autoplay></video>`);this.bg.append(v)}}
 later(f,ms){const t=setTimeout(()=>this.dead||f(),ms);this.T.push(t);return t}
 every(f,ms){const t=setInterval(()=>this.dead?clearInterval(t):f(t),ms);this.K.push(t);return t}
 raf(f){let l=performance.now();const s=n=>{if(this.dead)return;const d=Math.min(.05,(n-l)/1000);l=n;if(document.hidden||f(d,n/1000)!==false)requestAnimationFrame(s)};requestAnimationFrame(s)}
 // холст во весь экран: под окнами (z=1) или поверх (z=20). Возвращает {c,g,w,h}
 canvas(z=1){const c=el('<canvas class="fxc" aria-hidden="true"></canvas>');c.style.zIndex=z;c.style.pointerEvents='none';z<3?this.bg.after(c):this.el.append(c);const o={c,g:c.getContext('2d')},f=()=>{const d=Math.min(devicePixelRatio||1,2);o.w=this.el.clientWidth;o.h=this.el.clientHeight;c.width=o.w*d;c.height=o.h*d;o.g.setTransform(d,0,0,d,0,0)};f();this.onsize=f;return o}
 // точка картинки (0…1) ↔ точка экрана
 crop(){const i=this.img,W=i.clientWidth||1,H=i.clientHeight||1,k=Math.max(W/(i.naturalWidth||1920),H/(i.naturalHeight||1080)),w=W/k/(i.naturalWidth||1920),h=H/k/(i.naturalHeight||1080);return[(1-w)*this.pos[0],(1-h)*this.pos[1],w,h,W,H]}
 map(u,v){const[x,y,w,h,W,H]=this.crop();return[(u-x)/w*W+this.bg.offsetLeft,(v-y)/h*H+this.bg.offsetTop+this.img.offsetTop]}
 unmap(a,b){const[x,y,w,h,W,H]=this.crop();return[(a-this.bg.offsetLeft)/W*w+x,(b-this.bg.offsetTop-this.img.offsetTop)/H*h+y]}
 win(o){return openWin(this,o)}
 icon(n,label,f,go){if(!this.icons){this.icons=el(`<div class="icons${this.c.side?' side':''}"></div>`);this.stage.append(this.icons)}const b=el(`<button class="ico${go?' go':''}"><img src="${ico(n)}" alt=""><span>${label}</span></button>`);b.onclick=()=>{Snd.click();f()};this.icons.append(b);return b}
 // окно-прикол: на компьютере открывается само, на телефоне по ярлыку
 gag(n,label,open,wait=1500){let w=null;const f=()=>{if(w&&!w.gone&&w.isConnected){w.front();return}w=open()};this.icon(n,label,f,true);if(!COMPACT)this.later(f,wait);return f}
 // фото: на компьютере окно открывается само, на телефоне сразу видна карточка, по тапу она раскрывается
 photo(n,label,o,wait){const f=()=>photo(this,o);if(!COMPACT)return this.gag(n,label,f,wait);if(!this.minis){this.minis=el('<div class="minis"></div>');this.stage.append(this.minis)}const b=el(`<button class="mini"><i>${o.t}</i><img src="${A(`img/${o.img}.webp`)}" alt="${o.alt}">${o.sub?`<span>${o.sub}</span>`:''}</button>`);b.onclick=()=>{Snd.click();f()};this.minis.append(b)}
 show(){if(this.shown||this.dead)return;this.shown=1;const c=this.c,W=el('<div class="words"></div>');let d=0;
  const add=(q,lab)=>{const n=word(q,d,lab);this.later(()=>Snd.whoosh(),d*1000);d+=.22;return n};
  if(c.label)W.append(add([c.label,90,66,0,'drop'],1));
  let pair=null;(c.words||[]).forEach(q=>{const n=add(q);if(COMPACT&&/^ni[267]$/.test(q[0])){if(!pair){pair=el('<div class="pairs"></div>');W.append(pair)}n.classList.add('pair');pair.append(n)}else W.append(n)});
  this.stage.append(W);this.words=W;
  if(c.cap)this.caption(c.cap,c.at,d*1000+250);
  (c.yt||[]).forEach((v,i)=>this.icon('film',v[3]||'мем.avi',()=>openVideo(this,v,i)));
  void this.el.offsetWidth;this.el.classList.add('on');
  if(this.img)load(c.img).then(()=>!this.dead&&S===this&&this.img.decode().catch(()=>{}).then(()=>!this.dead&&!c.video&&Live.start(this.bg,this.img,c,this.pos)));
  if(GAGS[c.id])GAGS[c.id](this);this.fit()}
 // на маленьком экране уменьшаем надписи и карточки, пока всё не поместится
 fit(){if(!COMPACT||!this.words)return;const s=this.stage,land=innerWidth>innerHeight,k=parseFloat(root.style.getPropertyValue('--k'));let f=1;const set=()=>{s.style.setProperty('--k',k*f+'px');s.style.setProperty('--mf',f)},end=n=>n.offsetTop+n.offsetHeight,bad=()=>{if(!land)return[...s.children].some(n=>getComputedStyle(n).position!=='absolute'&&end(n)>s.clientHeight-4);const c=$('.cap,.win.flow:not(.hero):not(.loop)',this.el);return end(this.words)+34*k*f>(c?c.offsetTop:s.clientHeight)};set();while(bad()&&f>.36){f-=.04;set()}}
 caption(t,[x,y,w],wait){const n=this.win({t:this.c.name.toLowerCase().replace(': ','_')+'.txt',i:'notepad',cls:'cap still',flow:1,quiet:1,max:1,x,y,w,html:'<span></span><s></s>'});n.body.setAttribute('aria-label',t);const[a,b]=n.body.children;b.textContent=t;if(RM){a.textContent=t;b.textContent='';return}let k=0;this.later(()=>this.every(h=>{k=Math.min(t.length,k+2);a.textContent=t.slice(0,k);b.textContent=t.slice(k);if(k%6==0)Snd.tick();if(k>=t.length)clearInterval(h)},28),wait)}
 leave(){this.dead=1;this.T.forEach(clearTimeout);this.K.forEach(clearInterval);this.off.forEach(f=>f());$$('iframe,video',this.el).forEach(f=>f.remove())}
 kill(){this.leave();this.el.remove()}
}
// надпись WordArt: [id, x, y, поворот, как влетает, масштаб]
function word([id,x,y,r=0,a='zoom',z=1],d,lab){const[w,h,t,txt]=WA[id];if(COMPACT)z=Math.min(z,950/w);const n=el(`<div class="word${lab?' label':''}" data-id="${id}" style="--x:${x};--y:${y};--w:${w+120};--h:${h+60+t};--t:${t};--r:${r};--z:${z};--d:${d}s;--in-anim:in-${a};--idle:${rnd(3.2,5.5).toFixed(2)}s"><img src="${A(`img/wa/${id}.svg`)}" alt="${txt}" draggable="false">${lab?'':'<b></b>'}</div>`);if(!lab)grab(n);return n}
// надписи можно таскать, а по клику они выделяются, как объект WordArt
function grab(n){let ox=0,oy=0;const sel=()=>{$$('.word.sel').forEach(x=>x!==n&&x.classList.remove('sel'));n.classList.toggle('sel');Snd.pop();n.animate&&!RM&&n.animate([{scale:1},{scale:1.12},{scale:.95},{scale:1}],{duration:320})};
 if(COMPACT){n.style.touchAction='auto';n.onclick=sel;return}
 let bx=0,by=0;drag(n,n,{tap:sel,start(){bx=ox;by=oy;n.classList.add('sel')},move(dx,dy){ox=bx+dx;oy=by+dy;n.style.translate=`${ox}px ${oy}px`}})}

/* Переходы */
const MASKS=()=>{const w=64,h=36,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),th=Array.from({length:w*h/4},Math.random),out=[];for(let k=1;k<9;k++){g.clearRect(0,0,w,h);for(let i=0;i<th.length;i++)if(th[i]>k/9)g.fillRect(i%(w/2)*2,(i/(w/2)|0)*2,2,2);out.push(`url(${c.toDataURL()})`)}return out};
function go(i,o={}){i=clamp(i,0,N-1);if(i===idx&&!o.force)return;if(ending)ending();const back=i<idx,c=SCENES[i],prev=S,n=new Scene(c);S=n;idx=i;menu(false);marks();if(!o.nohash&&!o.pop&&location.hash!=='#'+c.id)try{history[prev?'pushState':'replaceState'](null,'','#'+c.id)}catch(e){}
 Promise.all([load(c.img),...(c.words||[]).map(q=>new Promise(r=>{const m=new Image();m.onload=m.onerror=r;m.src=A(`img/wa/${q[0]}.svg`)}))]).then(()=>{if(S!==n)return;Live.stop();if(prev)prev.leave();
  let t=RM?'fade':back?'wipe':(o.tr||c.tr);if(!prev)t='none';const top={suck:1,roll:1,off:1,dissolve:1,crash:1}[t],T={none:0,spin:850,cube:900,checker:950,roll:900,off:560,crash:620,dissolve:760,fade:400}[t]??860;
  if(top)desk.prepend(n.el);else desk.append(n.el);
  if(t!=='none'){t==='drop'?setTimeout(()=>Snd.thud(),740):Snd.whoosh();if(top){prev.el.classList.add('o-'+t)}else{n.el.classList.add('tr','t-'+t);if(t==='cube')prev.el.classList.add('o-cube')}
   if(t==='dissolve'){const m=MASKS();m.forEach((u,k)=>setTimeout(()=>{prev.el.style.webkitMask=prev.el.style.mask=u+' 0 0/100% 100%'},k*85))}}
  let done=0;const end=()=>{if(done)return;done=1;clearTimeout(tm);ending=null;if(prev)prev.kill();n.el.classList.remove('tr','t-'+t);n.show()},tm=setTimeout(end,T+20);ending=end;if(!T)end();
  const x=SCENES[i+1];if(x)setTimeout(()=>{load(x.img);(x.words||[]).forEach(q=>new Image().src=A(`img/wa/${q[0]}.svg`))},900)})}
const next=()=>go(idx+1),prev=()=>go(idx-1);

/* Панель задач */
const mb=$('#months'),pop=el('<div id="pop" hidden></div>');document.body.append(pop);
const inMonth=m=>SCENES.map((c,i)=>c.m===m?i:-1).filter(i=>i>=0);
const line=(i,t,f)=>{const b=el(`<button data-i="${i}"${i===idx?' class="now"':''}><img src="${ico(SCENES[i].icon)}" alt="">${t}</button>`);b.onclick=()=>{Snd.click();f()};return b};
MONTHS.forEach((t,m)=>{const L=inMonth(m);if(!L.length)return;const b=el(`<button class="b" data-m="${m}">${t}<em>${L.map(()=>'<i></i>').join('')}</em></button>`);
 b.onclick=()=>{Snd.click();const was=!pop.hidden&&pop.m===m;if(!L.includes(idx))go(L[0]);pop.hidden=true;if(L.length<2||was)return;pop.m=m;pop.replaceChildren(...L.map(i=>line(i,SCENES[i].s||SCENES[i].name,()=>{pop.hidden=true;go(i)})));pop.hidden=false;const r=b.getBoundingClientRect();pop.style.left=clamp(r.left,4,innerWidth-pop.offsetWidth-4)+'px';clearTimeout(pop.t);pop.t=setTimeout(()=>pop.hidden=true,9000)};mb.append(b)});
function marks(){const c=SCENES[idx];$$('#months .b').forEach(b=>{const m=+b.dataset.m,on=c.m===m;b.classList.toggle('on',on);on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');const L=inMonth(m);$$('em i',b).forEach((x,k)=>x.classList.toggle('f',L[k]<=idx))});
 $('#where').textContent=`${c.id==='beer'?'Рекорд':c.m===undefined||/itog|final/.test(c.id)?c.name:MONTHS[c.m]} ${idx+1}/${N}`;$('#prev').disabled=!idx;$('#next').disabled=idx===N-1;$('#prev').style.opacity=idx?1:.45;$('#next').style.opacity=idx===N-1?.45:1;$('#next').classList.toggle('hey',idx===0);$$('button',pop).forEach(b=>b.classList.toggle('now',b.dataset.i==idx));document.title=idx?c.name+' · Мой 2026 год':'Мой 2026 год'}
$('#next').onclick=()=>{Snd.click();next()};$('#prev').onclick=()=>{Snd.click();prev()};
function sound(v){Snd.set(v);if(S)$$('video',S.el).forEach(x=>x.muted=!v);if(S&&S.onsound)S.onsound(v);$('#snd').setAttribute('aria-pressed',v);$('#snd img').src=ico(v?'sound':'mute');$('#snd').title=v?'Выключить звук':'Включить звук'}
sound(false);$('#snd').onclick=()=>{sound(!Snd.on);Snd.quiet=!Snd.on;Snd.ding()};
const canFull=root.requestFullscreen||root.webkitRequestFullscreen;if(!canFull)$('#full').style.display='none';
const full=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const p=canFull&&canFull.call(root);if(p&&p.catch)p.catch(()=>{$('#full').style.display='none'})}};$('#full').onclick=full;$('#full').title='На весь экран';
const clock=()=>{const d=new Date();$('#clock').textContent=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});$('#clock').title=d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})};clock();setInterval(clock,5000);

/* Меню «Пуск» */
const M=$('#menu');M.append(el('<aside aria-hidden="true">Мой год<b>2026</b></aside>'));const ul=el('<ul></ul>');M.append(ul);
const item=(n,t,f,k)=>{const b=el(`<li><button${k!==undefined?` data-i="${k}"`:''}><img src="${ico(n)}" alt="">${t}</button></li>`);$('button',b).onclick=()=>{Snd.click();menu(false);f()};ul.append(b)};
SCENES.forEach((c,i)=>{if(c.id==='itog')ul.append(el('<li><hr></li>'));item(c.icon,c.name,()=>go(i),i)});
ul.append(el('<li><hr></li>'));item('info','О сайте',about);item('star','Посмотреть заново',()=>go(0));
function menu(v){M.hidden=!v;$('#start').classList.toggle('on',v);$('#start').setAttribute('aria-expanded',v);if(v){pop.hidden=true;$$('button',M).forEach(b=>b.classList.toggle('now',b.dataset.i==idx));const n=$('.now',M);if(n)n.scrollIntoView({block:'center'})}}
$('#where').onclick=()=>{Snd.click();menu(M.hidden)};
$('#start').onclick=()=>{Snd.click();menu(M.hidden)};addEventListener('pointerdown',e=>{if(!M.hidden&&!e.target.closest('#menu,#start,#where'))menu(false);if(!pop.hidden&&!e.target.closest('#pop,#months'))pop.hidden=true});
function about(){if(!S)return;S.win({t:'О сайте',i:'info',x:460,y:90,w:1000,cy:.3,html:`<div class="sunk scroll" style="max-height:26em;overflow:auto;user-select:text;-webkit-user-select:text">${CREDITS.map(([h,l])=>`<p class="gap"><b>${h}</b></p>${l.map(([a,b])=>`<p style="margin:0">${a}: ${b}</p>`).join('')}`).join('')}</div>`,btn:[['Понятно',null,1]]})}

/* Клавиши, свайпы, колесо, мышь */
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key,b=document.activeElement,ui=b&&b!==document.body&&/BUTTON|A|INPUT/.test(b.tagName);if(!$('#boot').hidden)return;
 if(k==='ArrowRight'||k==='PageDown'||(k===' '&&!ui)||(k==='Enter'&&!ui)){e.preventDefault();next()}else if(k==='ArrowLeft'||k==='PageUp'||k==='Backspace'){e.preventDefault();prev()}else if(k==='Home')go(0);else if(k==='End')go(N-1);else if(k==='Escape'){const q=S&&$('.tg:not(.bye)',S.el);if(q)q.click();else if(!M.hidden)menu(false);else{const w=S&&$('.win.top:not(.cap) .x',S.el);w&&w.click()}}else if(/^[fа]$/i.test(k)&&!ui)full();else if(/^[mь]$/i.test(k)&&!ui)$('#snd').click()});
let tx=0,ty=0,tw=null;desk.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;tw=e.touches.length>1||e.target.closest('.win:not(.cap),.noswipe')},{passive:true});
desk.addEventListener('touchend',e=>{if(tw)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.6)dx<0?next():prev()},{passive:true});
let wl=0;addEventListener('wheel',e=>{if(e.ctrlKey||e.target.closest('.scroll,#menu,.win'))return;const n=Date.now(),d=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(d)>28&&n-wl>1100){wl=n;d>0?next():prev()}},{passive:true});
desk.addEventListener('pointermove',e=>{if(!S||e.pointerType==='touch'||RM)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;S.bg.style.transform=`translate(${-x*1.4}%,${-y*1.4}%)`;S.onmove&&S.onmove(e.clientX,e.clientY)});
desk.addEventListener('pointerdown',e=>{if(!S||!S.shown||e.target.closest('.win,.word:not(.label),button,a'))return;$$('.word.sel').forEach(x=>x.classList.remove('sel'));if(S.img)Live.ripple(...S.unmap(e.clientX,e.clientY));S.onbg&&S.onbg(e.clientX,e.clientY,e)});
let rs;function layout(){const w=desk.clientWidth,h=desk.clientHeight,c=w<860||h<470,was=COMPACT;COMPACT=c;document.body.classList.toggle('compact',c);SCALE=c?1:Math.min(w/1920,h/1080);E=c?0:clamp(h/SCALE/1080-1,0,1.2);root.style.setProperty('--e',E);root.style.setProperty('--s',SCALE);root.style.setProperty('--k',(c?(h>w?Math.min(w/1060,h/1500):h/1500):1)+'px');Live.size();if(S&&S.onsize)S.onsize();if(S)S.fit();if(S&&was!==c)go(idx,{force:1,tr:'none'})}
addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(layout,80)});
// «Назад» в браузере возвращает на прошлый экран, а не закрывает сайт
const fromUrl=()=>{const i=location.hash?SCENES.findIndex(c=>'#'+c.id===location.hash):0;if(i>=0&&i!==idx&&$('#boot').hidden)go(i,{pop:1})};addEventListener('popstate',fromUrl);addEventListener('hashchange',fromUrl);

/* Загрузка */
(function(){layout();const B=$('#boot'),h=SCENES.findIndex(c=>'#'+c.id===location.hash),start=i=>{if(B.hidden)return;clearInterval(B.t);removeEventListener('keydown',skip,true);const f=()=>B.hidden=true;if(i<0&&!RM){B.classList.add('gone');setTimeout(f,340)}else f();go(Math.max(0,i),{tr:'none',nohash:i<0})},skip=e=>{e.preventDefault();e.stopPropagation();start(-1)};
 load(SCENES[Math.max(h,0)].img||'me_first');if(h>0)return start(h);
 const L=['<b>ПашаBIOS v6.7</b>, Савона, 2026',' ',`Память о 2026 годе:      ${N} экрана ОК`,'Мемы на диске:           найдены','Работа:                  не найдена','Работа:                  найдена','Семья:                   подключена','Пиво:                    рекордный объём',' ','Запускаю год…'];let i=0;B.onclick=skip;addEventListener('keydown',skip,true);
 B.t=setInterval(()=>{if(i<L.length){B.innerHTML=L.slice(0,++i).join('\n')+'\n<u>█</u>'}else if(++i>L.length+3)start(-1)},RM?40:210)})();
