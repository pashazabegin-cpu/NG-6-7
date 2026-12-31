/* Приколы внутри сцен. Ключ — id сцены из scenes.js, S — сама сцена (окна, таймеры, холст) */
const GAGS={};
const photo=(S,o)=>S.win({i:'camera',...o,cls:'pic '+(o.cls||''),t:o.t+' — Просмотр',html:`<img class="ph" src="${A(`img/${o.img}.webp`)}" alt="${o.alt}">`+(o.html||'')});
const say=(S,t,text,ic='info',o={})=>S.win({t,i:ic,ic,w:520,cy:.4,text,btn:[['OK',null,1]],...o});
const row=(a,b,cls='')=>el(`<p class="li ${cls}"><span>${a}</span><b>${b}</b></p>`);
const push=(L,n)=>{L.append(n);L.scrollTop=9e9;return n};

// кружок из Телеграма: раскрывается со звуком, по кольцу бежит время, по нажатию или в конце закрывается
const circle=(S,src,cover,name)=>{const was=$('.tg',S.el);if(was)return was.click();
 const b=el(`<button class="tg noswipe" aria-label="${name}. Нажми, чтобы закрыть"><video src="${A(src)}" poster="${A(cover)}" playsinline preload="auto"></video><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.4" pathLength="100"/></svg></button>`),v=$('video',b),c=$('circle',b);
 const end=()=>{if(b.gone)return;b.gone=1;v.pause();Snd.close();b.classList.add('bye');setTimeout(()=>b.remove(),RM?0:240)};b.onclick=end;v.onended=end;S.el.append(b);b.focus({preventScroll:true});
 v.muted=false;const p=v.play();if(p)p.catch(()=>{if(b.gone)return;v.muted=true;v.play().catch(()=>{})});S.raf(()=>{if(b.gone)return false;c.style.strokeDashoffset=100-100*(v.currentTime/(v.duration||1))})};

GAGS.intro=S=>{
 S.later(()=>photo(S,{t:'паша.jpg',img:'me_first',alt:'Паша с бутылкой пива и маленькой собакой',x:90,y:36,w:690,close:false,flow:COMPACT,cls:COMPACT?'hero sm':''}),RM?0:500);
 S.later(()=>S.win({t:'Культурное просвещение',i:'computer',ic:'info',x:860,y:800,w:980,close:false,flow:COMPACT,cls:COMPACT?'flow':'',text:'И немного культурного просвещения: чтобы вы не забывали мемы этого года.',btn:[['Поехали со звуком',()=>{sound(true);Snd.hello();next()},1],['Поехали тихо',()=>next()]]}),RM?0:1100)};

/* Январь: установщик Италии и пингвин, который уходит по нижнему краю */
GAGS.jan=S=>{
 S.photo('camera','пицца.jpg',{sub:'Первая пицца',t:'первая_пицца.jpg',img:'pizza',alt:'Тим держит кусок своей первой итальянской пиццы',x:1430,y:30,w:440,html:`<img class="tag" src="${A('img/wa/pz1.svg')}" alt="Первая пицца">`},800);
 S.gag('case','италия.exe',()=>{
  const F=['чемоданы.zip','документы (1 из 9999)','pasta.dll','espresso.exe','ciao.wav','жесты_руками.drv','море.bmp','словарь_a2.dic','тёплые_куртки.old'],L=['Осталось: 5 минут','Осталось: 3 часа','Осталось: 40 справок','Осталось: 2 года','Осталось: ещё одна справка'];
  const w=S.win({t:'Установка: Италия 2026',i:'case',x:1240,y:610,w:620,html:`<div class="row"><img src="${ico('case')}" alt=""><div><p>Семья переезжает. Не выключайте кофеварку.</p><p class="sm f">Готовлю чемоданы</p></div></div><div class="prog gap"><i></i></div><p class="sm l">Осталось: 5 минут</p>`,btn:[['Отмена',()=>say(S,'Поздно','Отменить нельзя: пицца уже съедена.','warn',{x:1130,y:430})]]});
  const i=$('.prog i',w),f=$('.f',w),l=$('.l',w);let p=0,k=0;
  S.every(h=>{if(w.gone)return clearInterval(h);p=Math.min(99,p+rnd(1,p>70?3:9));i.style.width=p+'%';f.textContent='Копирую: '+F[k++%F.length];l.textContent=L[Math.min(4,p/21|0)];Snd.tick();
   if(p>=99){clearInterval(h);f.textContent='Копирую: burocrazia.sys';l.textContent=L[4];S.later(()=>{if(w.gone)return;w.body.innerHTML=`<div class="row"><img src="${ico('flag')}" alt=""><p>Италия установлена. Культурный шок включён по умолчанию.</p></div>`;const b=el('<div class="btns"><button class="b def">Allora!</button></div>');$('button',b).onclick=()=>w.shut();w.body.append(b);Snd.tada()},2200)}},380);
  return w},2000);
 if(!RM&&!COMPACT){const p=el('<button class="walk" aria-label="Пингвин уходит"></button>');p.style.backgroundImage=`url(${ico('walk')})`;S.el.append(p);let x=-60,d=1;p.onclick=()=>{d*=-1;Snd.pop()};S.raf(t=>{x+=d*t*46;const W=S.el.clientWidth;if(x>W+70||x<-80){d=1;x=-60}p.style.transform=`translateX(${x}px) scaleX(${d})`})}};

/* Февраль: антивирус, который находит садик */
GAGS.feb=S=>S.gag('shield','антивирус',()=>{
 const V=['Сопли.exe','Кашель_ночной.bat','Температура_38.dll','Горло.sys','Отит.ini','Сопли.exe (снова)','Ротавирус.zip','Ветрянка (демо)','Конъюнктивит.jpg','Сопли_финал_2.exe','Насморк_у_папы.exe','Насморк_у_мамы.exe'];let n=0,h=0;
 const w=S.win({t:'Антивирус «Детсад»',i:'shield',x:1280,y:395,w:590,html:`<div class="scan"><img src="${A('img/teddy.webp')}" alt="Плюшевому мишке делают укол"><i></i></div><div class="sunk scroll list gap" style="height:6.4em"></div>`,stat:['Найдено: 0','Вылечено: 0'],btn:[
  ['Лечить',()=>{const r=$('.li:not(.ok)',L);if(!r)return;r.classList.add('ok');$('b',r).textContent='вылечен';h++;Snd.ding();st();S.later(add,500);S.later(add,900)},1],
  ['Отвести в сад',()=>{for(let i=0;i<5;i++)S.later(add,i*160);Snd.err()}]]}),L=$('.list',w),st=()=>{w.stat[0].textContent='Найдено: '+n;w.stat[1].textContent='Вылечено: '+h};
 const add=()=>{if(w.gone)return;push(L,row(V[n++%V.length],'заражён'));Snd.tick();st()};
 for(let i=0;i<4;i++)S.later(add,700+i*650);return w},1300);

/* Апрель: круглое видео первого купания в спасательном круге и поиск Муси */
GAGS.apr=S=>{
 const b=el(`<button class="buoy noswipe" aria-label="Первое купание. Нажми, чтобы включить звук"><span><video src="${A('media/swim.mp4')}" poster="${A('img/swim.webp')}" loop playsinline preload="auto"></video><img class="ring" src="${A('img/buoy.svg')}" alt=""><em>включить звук</em></span><img class="tag" src="${A('img/wa/sw1.svg')}" alt="Первое купание"></button>`),v=$('video',b),e=$('em',b);
 S.stage.append(b);const st=()=>{e.textContent=v.muted?'включить звук':'выключить звук'},play=m=>{v.muted=m;st();const p=v.play();if(p)p.catch(()=>{if(!m)play(true)})};play(!Snd.on);v.onvolumechange=st;
 const tap=()=>{if(v.muted){v.currentTime=0;play(false)}else v.muted=true;Snd.splash()};let ox=0,oy=0,bx,by;
 if(COMPACT)b.onclick=tap;else{drag(b,b,{tap,start(){bx=ox;by=oy},move(dx,dy){ox=bx+dx;oy=by+dy;b.style.translate=`${ox}px ${oy}px`}});b.onclick=q=>{if(!q.detail)tap()}}
 S.icon('find','найти муся',()=>{const R=[['Барсик.jpg','не Муся'],['Диван.jpg','не Муся'],['Муся_2019.jpg','старая Муся'],['Паша_в_море.mp4','не Муся, но похож'],['Тигр.jpg','Муся?']];
  const w=S.win({t:'Найти: Муся',i:'find',x:640,y:300,w:640,html:`<div class="row"><span>Кого ищем:</span><div class="sunk" style="flex:1">Муся</div></div><div class="sunk list gap" style="height:7.4em"></div>`,stat:['Идёт поиск…']}),L=$('.list',w);
  R.forEach((r,i)=>S.later(()=>{if(w.gone)return;push(L,row(...r));Snd.tick();if(i<4)return;w.stat[0].textContent='Найден 1 тигр. Муся, это ты?';Snd.ding();Live.ripple(.55,.62);const q=el('<div class="btns"><button class="b def">Да, это я</button><button class="b">Нет, я тигр</button></div>'),[y,n]=$$('button',q);y.onclick=()=>say(S,'Муся!','Муся, домой. Миска ждёт.','heart',{x:760,y:420});n.onclick=()=>say(S,'Муся','Муся, мы тебя узнали.','warn',{x:760,y:420});w.body.append(q)},600+i*620))})};

/* Ницца: тамагочи с градусником и калькулятор, который знает один ответ */
const DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
GAGS.may_nice=S=>{
 S.gag('tama','тамагочи',()=>{
  const Q=[[38.6,'sick'],[38.7,'sick'],[39.1,'bad'],[38.7,'sick'],[37.2,'meh'],[36.6,'ok']],T=['Сироп выплюнут на папу','Мультики помогли на 11 минут','Круассан съеден, градусник тоже','Сироп выпит со второго раза','Мультики досмотрены до титров'];let k=0,f=0;
  const w=S.win({t:'Тамагочи «Тим»',i:'tama',x:1370,y:90,w:480,html:`<div class="tama"><img src="${ico('tamabig')}" alt="Тамагочи"><canvas width="35" height="25" role="img" aria-label="Экран тамагочи"></canvas></div>`,stat:['Тим болеет. Отпуск в Ницце'],btn:[['Сироп',()=>act(0)],['Мультики',()=>act(1)],['Круассан',()=>act(2)]]}),g=$('canvas',w).getContext('2d');
  const px=(x,y)=>{g.fillStyle='#1d331f';g.fillRect(x,y,1,1)},num=(t,x,y)=>{for(const ch of t){if(ch===','){px(x,y+4);x+=2;continue}[...DIG[ch]].forEach((b,i)=>+b&&px(x+i%3,y+(i/3|0)));x+=4}};
  const face=(m,b)=>{const X=2,Y=6+b;for(let a=0;a<48;a++){const q=a/48*6.283;px(Math.round(X+7+7*Math.cos(q)),Math.round(Y+7+7*Math.sin(q)))}const e=(x,s)=>s.forEach((r,j)=>[...r].forEach((c,i)=>c==='#'&&px(X+x+i,Y+5+j)));
   if(m==='bad'){e(3,['# #',' # ','# #']);e(9,['# #',' # ','# #'])}else if(m==='sick'){e(3,['   ','###']);e(9,['   ','###'])}else{e(4,['#','#']);e(10,['#','#'])}
   if(m==='ok')for(let i=0;i<5;i++)px(X+5+i,Y+(i%4?10:9));else for(let i=0;i<4;i++)px(X+5+i,Y+10);
   if(m==='bad'||m==='sick'){for(let i=0;i<7;i++)px(X+9+i,Y+10-(i>>1));px(X,Y+1-b);px(X+14,Y+b)}};
  const draw=()=>{f^=1;g.fillStyle='#c6ddb8';g.fillRect(0,0,35,25);const[t,m]=Q[k];face(m,f);if(t===38.7&&f)num('67',23,3);else num(String(t).replace('.',','),20,3);const h=clamp(Math.round((t-36)*3.6),1,11);for(let y=0;y<12;y++){px(25,23-y);px(29,23-y);if(y<h){px(26,23-y);px(27,23-y);px(28,23-y)}}px(26,11);px(27,11);px(28,11)};draw();S.every(draw,460);
  const act=i=>{k=(k+1)%Q.length;const[t,m]=Q[k];w.stat[0].textContent=m==='ok'?'36,6! Тим здоров. Отпуск закончился':t===38.7?'38 и 6-7. '+T[i]:T[(k+i)%T.length];draw();if(m==='ok')Snd.tada();else{Snd.n(880,0,.08,'square',.1);Snd.n(660,.09,.1,'square',.1)}};return w},1300);
 S.icon('calc','калькулятор',()=>{const K='7 8 9 / 4 5 6 * 1 2 3 - 0 , + ='.split(' '),Z={'*':'×','/':'÷'};
  const w=S.win({t:'Калькулятор',i:'calc',x:960,y:180,w:345,html:`<div class="sunk disp" aria-live="polite">2+2</div><div class="keys">${K.map(k=>`<button class="b${k==='='?' def':''}">${Z[k]||k}</button>`).join('')}</div>`,stat:['Проверено: 2+2=67']}),d=$('.disp',w);let s='2+2';
  const eq=()=>{s='';d.innerHTML='<b class="a6">6</b><b class="a7">7</b>';Snd.n(660,0,.12,'square',.14);Snd.n(784,.14,.2,'square',.14);S.words.classList.add('six');S.later(()=>S.words.classList.remove('six'),2600)};
  $$('.keys .b',w).forEach((b,i)=>b.onclick=()=>{if(K[i]==='=')return eq();Snd.n(420+i*36,0,.05,'square',.09);s=(s+b.textContent).slice(-9);d.textContent=s});S.later(()=>w.gone||s!=='2+2'||eq(),1500)})};

/* Лев с облаком: настоящий Paint */
GAGS.may2=S=>S.gag('palette','paint.exe',()=>{
 const P=['#000','#808080','#800000','#808000','#008000','#008080','#000080','#800080','#808040','#004040','#0080ff','#004080','#4000ff','#804000','#fff','#c0c0c0','#f00','#ff0','#0f0','#0ff','#00f','#f0f','#ffff80','#00ff80','#80ffff','#8080ff','#ff0080','#ff8040'];
 const TN=['Звезда','Большое облако','Ластик возвращает льва','Заливка','Пипетка','Рык','Карандаш','Кисть','Распылитель облаков','Текст','Линия','Волна','Прямоугольник','Треугольник','Эллипс','Круглый прямоугольник'];
 const w=S.win({t:'лев.bmp — Paint',i:'palette',x:1265,y:56,w:625,big:[905,26,985],max:1,cy:.3,menu:['Файл','Правка','Вид','Рисунок','Справка'],html:`<div class="paint noswipe"><div class="tools">${TN.map((n,i)=>`<button class="b" title="${n}" aria-label="${n}"><i style="background:url(${ico('tools')}) ${i/15*100}% 0/1600% 100%"></i></button>`).join('')}</div><div class="cvb"><canvas width="860" height="600" aria-label="Холст: лев"></canvas></div><div class="pal"><span class="cc"><i></i></span><div>${P.map(c=>`<button style="background:${c}" aria-label="Цвет ${c}" data-c="${c}"></button>`).join('')}</div></div></div>`,stat:['Распыляй облако на льва','860×600'],btn:[['Заново',()=>{base();auto()}],['Сохранить',()=>{try{const a=document.createElement('a');a.download='лев_с_облаком.png';a.href=c.toDataURL('image/png');a.click();w.stat[0].textContent='Сохранено. Лев доволен'}catch(e){w.stat[0].textContent='Сохранено в сердце'}Snd.tada()}]]});
 const c=$('canvas',w),g=c.getContext('2d',{willReadFrequently:true}),B=document.createElement('canvas');B.width=860;B.height=600;const im=new Image();im.src=A('img/lion.webp');let t=8,col='#fff',run=0;
 const base=()=>{const k=im.naturalWidth/1920;B.getContext('2d').drawImage(im,680*k,90*k,1240*k,865*k,0,0,860,600);g.drawImage(B,0,0)};
 const set=i=>{t=i;$$('.tools .b',w).forEach((b,j)=>b.classList.toggle('on',j===i));w.stat[0].textContent=TN[i]},setc=v=>{col=v;$('.cc i',w).style.background=v};
 $$('.tools .b',w).forEach((b,i)=>b.onclick=()=>{Snd.click();if(i===5){Live.ripple(.72,.6);Snd.n(90,0,.9,'sawtooth',.25,46);Snd.noise(0,.8,.3,300,.5,'lowpass');w.stat[0].textContent='Р-р-р';return}set(i)});$$('.pal button',w).forEach(b=>b.onclick=()=>{setc(b.dataset.c);Snd.click()});
 const puff=(x,y,r)=>{const q=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r),W=col==='#fff';q.addColorStop(0,W?'rgba(255,255,255,.98)':col);q.addColorStop(.62,W?'rgba(226,240,255,.9)':col);q.addColorStop(1,W?'rgba(170,205,240,0)':'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()},cloud=(x,y,s=1)=>{for(let i=0;i<4;i++)puff(x+rnd(-26,26)*s,y+rnd(-18,18)*s,rnd(16,40)*s)};
 const auto=()=>{if(RM){for(let a=-3.6;a<.5;a+=.16)cloud(455+290*Math.cos(a),330+245*Math.sin(a),1.15);return}const id=++run;let a=-3.75;S.every(h=>{if(id!==run||w.gone||a>.62)return clearInterval(h);a+=.085;cloud(455+rnd(255,325)*Math.cos(a),330+rnd(215,275)*Math.sin(a),1.15);if(Math.random()<.3)Snd.noise(0,.06,.05,4000,1)},42)};
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*860,(e.clientY-r.top)/r.height*600]};
 const shape=(x0,y0,x,y)=>{g.lineWidth=7;g.lineCap=g.lineJoin='round';g.strokeStyle=col;g.beginPath();const W=x-x0,H=y-y0;if(t===10){g.moveTo(x0,y0);g.lineTo(x,y)}else if(t===11){const L=Math.hypot(W,H)||1;for(let i=0;i<=40;i++){const s=Math.sin(i/40*12.56)*22,px=x0+W*i/40-H/L*s,py=y0+H*i/40+W/L*s;i?g.lineTo(px,py):g.moveTo(px,py)}}else if(t===12)g.rect(x0,y0,W,H);else if(t===13){g.moveTo(x0+W/2,y0);g.lineTo(x,y);g.lineTo(x0,y);g.closePath()}else if(t===14)g.ellipse(x0+W/2,y0+H/2,Math.abs(W/2),Math.abs(H/2),0,0,7);else if(t===15)g.roundRect?g.roundRect(Math.min(x0,x),Math.min(y0,y),Math.abs(W),Math.abs(H),24):g.rect(x0,y0,W,H);g.stroke()};
 const fill=(x,y)=>{x=clamp(x|0,0,859);y=clamp(y|0,0,599);const d=g.getImageData(0,0,860,600),a=d.data,o=(y*860+x)*4,r0=a[o],g0=a[o+1],b0=a[o+2],k=document.createElement('canvas').getContext('2d');k.fillStyle=col;k.fillRect(0,0,1,1);const[r,gg,b]=k.getImageData(0,0,1,1).data,seen=new Uint8Array(516000),st=[y*860+x];while(st.length){const p=st.pop();if(seen[p])continue;const q=p*4;if(Math.abs(a[q]-r0)+Math.abs(a[q+1]-g0)+Math.abs(a[q+2]-b0)>78)continue;seen[p]=1;a[q]=r;a[q+1]=gg;a[q+2]=b;const X=p%860;if(X)st.push(p-1);if(X<859)st.push(p+1);if(p>=860)st.push(p-860);if(p<515140)st.push(p+860)}g.putImageData(d,0,0)};
 c.addEventListener('pointerdown',e=>{e.preventDefault();c.setPointerCapture(e.pointerId);run++;const[x0,y0]=pos(e);let lx=x0,ly=y0,keep=null,down=1;
  if(t===3){fill(x0,y0);Snd.splash();return}if(t===4){const d=g.getImageData(x0|0,y0|0,1,1).data;setc(`rgb(${d[0]},${d[1]},${d[2]})`);Snd.pop();return}
  if(t===1){for(let i=0;i<5;i++)cloud(x0+rnd(-60,60),y0+rnd(-26,26),1.5);Snd.pop();return}
  if(t===0){g.fillStyle=col;g.beginPath();for(let i=0;i<10;i++){const r=i%2?18:44,a=i*Math.PI/5;g.lineTo(x0+r*Math.sin(a),y0-r*Math.cos(a))}g.fill();Snd.ding();return}
  if(t===9){g.fillStyle=col;g.strokeStyle='#000';g.lineWidth=8;g.lineJoin='round';g.font='900 74px "Arial Black",Impact,sans-serif';g.textAlign='center';const s=pick(['6 7','ОБЛАКОЛЕВ','РРР','МЯУ']);g.strokeText(s,x0,y0);g.fillText(s,x0,y0);Snd.pop();return}
  if(t>9)keep=g.getImageData(0,0,860,600);
  const dab=(x,y)=>{if(t===8)cloud(x,y,.9);else if(t===2){const X=clamp(x-26,0,808),Y=clamp(y-26,0,548);g.drawImage(B,X,Y,52,52,X,Y,52,52)}else{g.strokeStyle=col;g.lineWidth=t===6?4:20;g.lineCap='round';g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y+.1);g.stroke()}lx=x;ly=y};if(!keep)dab(x0,y0);
  const m=ev=>{const[x,y]=pos(ev);if(keep){g.putImageData(keep,0,0);shape(x0,y0,x,y)}else dab(x,y)},u=()=>{down=0;c.removeEventListener('pointermove',m);c.removeEventListener('pointerup',u);c.removeEventListener('pointercancel',u)};c.addEventListener('pointermove',m);c.addEventListener('pointerup',u);c.addEventListener('pointercancel',u);if(t===8)S.every(h=>{if(!down)return clearInterval(h);cloud(lx,ly,.9);Snd.noise(0,.05,.04,4000,1)},60)});
 const go=()=>{base();set(8);setc('#fff');S.later(auto,500)};im.complete&&im.naturalWidth?go():im.addEventListener('load',go);return w},1200);

/* Июнь: пух летит в пухосос, турбо засасывает всё */
GAGS.jun=S=>{
 const lpo={t:'linkin_park.jpg',img:'lp',alt:'Паша и Дима на концерте Linkin Park во Флоренции',sub:'(очень скучали по семьям)'};
 if(COMPACT)S.photo('cd','концерт.jpg',lpo);else S.gag('cd','концерт.jpg',()=>{const w=photo(S,{t:'linkin_park.jpg',img:'lp',alt:'Паша и Дима на концерте Linkin Park во Флоренции',x:1350,y:30,w:510,stat:['(очень скучали по семьям)'],html:`<div class="row gap"><button class="b">Орать в толпе</button><div class="eq" aria-hidden="true">${'<i></i>'.repeat(14)}</div></div>`}),b=$('.body .b',w),e=$('.eq',w);let on=0;
  b.onclick=()=>{on=!on;b.textContent=on?'Хватит орать':'Орать в толпе';e.classList.toggle('on',on);if(on&&!Snd.on)sound(true);const lp=()=>{if(on&&!w.gone&&!S.dead)S.later(lp,Snd.riff()*1000)};lp()};w.stat[0].classList.add('big');return w},800);
 const av=S.icon('film','концерт.avi',()=>circle(S,'media/concert.mp4','img/concert.webp','Кружок Паши с концерта Linkin Park'));av.classList.add('round');$('img',av).src=A('img/concert.webp');S.icons.prepend(av);
 let turbo=0,n=0,mx=-999,my=-999;const o=S.canvas(1),F=[],born=()=>({x:rnd(-20,o.w),y:rnd(-20,o.h),r:rnd(2,6),a:rnd(0,6),s:rnd(.4,1)});for(let i=0;i<(COMPACT?46:120);i++)F.push(born());S.onmove=(x,y)=>{mx=x;my=y};
 if(!RM)S.raf((d,t)=>{const g=o.g,[nx,ny]=S.map(.745,.768);g.clearRect(0,0,o.w,o.h);g.fillStyle='rgba(255,250,232,.9)';g.strokeStyle='rgba(255,250,232,.75)';g.lineWidth=1;F.forEach(p=>{const dx=nx-p.x,dy=ny-p.y,L=Math.hypot(dx,dy)||1,f=(turbo?1500:300)/Math.max(L*.02,1)*p.s;p.x+=(dx/L*f*.32+Math.sin(t+p.a)*22)*d;p.y+=(dy/L*f*.32+Math.cos(t*.8+p.a)*16+6)*d;const qx=p.x-mx,qy=p.y-my,Q=Math.hypot(qx,qy);if(Q<90){p.x+=qx/Q*240*d;p.y+=qy/Q*240*d}if(L<16){n++;Object.assign(p,born());Math.random()<.5?p.x=-10:p.y=-10}const r=p.r*(L<120?L/120:1);g.beginPath();for(let k=0;k<5;k++){const a=p.a+k*1.257;g.moveTo(p.x,p.y);g.lineTo(p.x+Math.cos(a)*r*1.5,p.y+Math.sin(a)*r*1.5)}g.stroke();g.beginPath();g.arc(p.x,p.y,r*.5,0,7);g.fill()})});
 S.icon('star','турбо!',()=>{if(turbo||RM)return;turbo=1;Snd.noise(0,2.2,.3,300,.7,'bandpass',2600);const[nx,ny]=S.map(.745,.768),R=S.el.getBoundingClientRect();
  [...$$('.word',S.el),...$$('.win',S.el)].forEach((q,i)=>{const r=q.getBoundingClientRect(),k=COMPACT?1:SCALE,at=`${(nx+R.left-r.left-r.width/2)/k}px ${(ny+R.top-r.top-r.height/2)/k}px`,o0={translate:q.style.translate||'0 0',scale:1,rotate:'0deg'};q.animate([o0,{translate:at,scale:.02,rotate:'620deg',offset:.42,easing:'steps(1)'},{translate:at,scale:.02,rotate:'620deg',offset:.7,easing:'cubic-bezier(.2,1.5,.4,1)'},o0],{duration:2600,delay:i*90,easing:'cubic-bezier(.6,0,.9,.4)',fill:'backwards'})});
  S.later(()=>Snd.pop(),2100);S.later(()=>{turbo=0;say(S,'Пухосос',`Засосано: ${n} пушинок и вся презентация. Вернул как было.`,'info',{x:640,y:380})},3300)},true)};

/* Июль: барабан, а синий экран прячется за ярлыком «работа.exe» */
GAGS.jul1=S=>{
 const d=el(`<div class="demo"><div class="fr"><div class="hand noswipe" role="button" tabindex="0" aria-label="Крутить барабан"><img class="wh" src="${A('img/wheel.svg')}" alt="Барабан, стрелка на секторе «Банкрот»"><i class="vg"></i><i class="pt"></i></div></div><h2>Июль. Сектор «Банкрот»</h2><p>Я потерял работу</p></div>`);S.stage.append(d);
 const w=$('.wh',d),f=$('.hand',d),p=$('p',d),T=['Я потерял работу','Крутим ещё раз. Банкрот','Барабан честный. Почти','Сектор «Приз» выпадет в октябре'];let a=0,n=-1,busy=0;
 const spin=()=>{if(busy)return;busy=1;n++;a+=360*(4+n%2);const ms=RM?10:3600;w.style.transition=`transform ${ms}ms cubic-bezier(.12,.62,.12,1)`;w.style.transform=`rotate(${a}deg)`;for(let i=0;i<34;i++)S.later(()=>Snd.tick(),ms*Math.pow(i/34,2.4));S.later(()=>{busy=0;Snd.sad();p.textContent=T[n%T.length]},ms)};
 f.onclick=spin;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();spin()}};
 const bsod=()=>{if($('.bsod',S.el))return;const b=el(`<div class="bsod"><pre>Обнаружена проблема. Работа завершена, чтобы не повредить сотрудника.

РАБОТА_НЕ_НАЙДЕНА

Если вы видите этот экран впервые, выпейте кофе. Если он появляется снова, проверьте портфолио, отключите рабочие чаты и позвоните друзьям.
Если проблема не исчезнет, езжайте на море.

*** STOP: 0x00000067 (0x07202026, 0x0000000C, 0xУВОЛЕН)

Сохраняю нервы на диск: <span>0</span>%
Нажмите «Так нечестно», чтобы продолжить.</pre></div>`),s=$('span',b);S.el.append(b);Snd.err();let c=0,k=0;S.every(h=>{c=Math.min(100,c+7);s.textContent=c;if(c>=100)clearInterval(h)},260);
 const end=()=>{if(b.gone)return;b.gone=1;$$('.win',S.el).forEach(x=>x.shut(1));b.classList.add('bye');S.later(()=>b.remove(),RM?0:480)};
 const nf=()=>{if(b.gone)return;const i=k++,q=()=>k>3?end():nf();S.win({t:'ТАК НЕЧЕСТНО',fan:1,x:660+[0,260,-330,120][i%4],y:400+[0,150,210,-190][i%4],w:560,cy:.5,ic:'err',text:'так нечестно',btn:[['так нечестно',q,1],['так нечестно',q]]});Snd.err()};
 S.later(nf,RM?200:900);S.later(()=>k===1&&nf(),4600);S.later(end,15000)};
 S.icon('err','работа.exe',bsod);S.later(spin,700)};

/* Июль: драккар и полотенца */
GAGS.jul2=S=>{
 S.stage.append(el(`<img class="ship" src="${A('img/ship.svg')}" alt="Драккар с парусом из пляжного полотенца">`));let n=0,w=null;const R=[[0,'Турист'],[3,'Местный'],[7,'Викинг'],[12,'Король лежаков'],[20,'Это уже Швеция']],rank=()=>R.filter(r=>n>=r[0]).pop()[1];
 const up=()=>{if(!w||w.gone)return;$('.big2',w).textContent=n;w.stat[0].textContent=n?'Звание: '+rank():'Ткни в пляж, положи полотенце'},show=()=>{w=S.win({t:'Захват пляжей',i:'palm',x:1430,y:330,w:430,cy:.3,html:'<div class="sunk big2" aria-live="polite"></div>',stat:['']});up();return w},open=S.gag('palm','захват',show,1500);
 S.onbg=(x,y)=>{n++;const c=pick([['#E3281E','#fff'],['#1E6FE0','#fff'],['#FFD93B','#E3281E'],['#0A8A2A','#fff'],['#F0389A','#FFE94A']]),t=el(`<svg class="towel" viewBox="0 0 120 90" aria-hidden="true"><path d="M14 60L74 40L112 62L50 84Z" fill="${c[1]}" stroke="#140A06" stroke-width="4" stroke-linejoin="round"/><path d="M29 55L44 50L81 73L65 78Z M59 45L74 40L112 62L97 67Z" fill="${c[0]}"/><path d="M60 62V8" stroke="#140A06" stroke-width="5"/><path d="M60 8L98 19L60 32Z" fill="${c[0]}" stroke="#140A06" stroke-width="4" stroke-linejoin="round"/></svg>`);t.style.left=x+'px';t.style.top=y+'px';S.bg.after(t);Snd.splash();if(COMPACT&&n===1)open();up();if(n&&R.some(r=>r[0]===n))Snd.tada()}};

/* Август: почта с ответами */
GAGS.aug=S=>S.gag('mail','почта',()=>{
 const M=[['Рекрутер Марина','Очень необычно, зайка'],['HR-бот','Мы перезвоним, зайка'],['Тимлид','Слишком опытный, зайка'],['Студия','Тестовое на 3 недели, зайка'],['Фаундер','Платим опытом, зайка'],['Агентство','Ищем джуна с опытом 10 лет, зайка'],['Рекрутер Олег','Вакансия закрыта, зайка'],['HR-бот','Вакансия открыта, но не для вас, зайка']];let n=0,k=61,s=0;
 const w=S.win({t:'Входящие',i:'mail',x:1440,y:270,w:440,html:'<div class="sunk scroll list mail" style="height:10.5em"></div>',stat:['Отправлено: 0'],btn:[['Откликнуться',(x,b)=>{b.disabled=true;s++;w.stat[0].textContent='Отправлено: '+s;Snd.whoosh();S.later(()=>{b.disabled=false;add()},900)},1]]}),L=$('.list',w);
 const add=()=>{if(w.gone)return;const m=M[n++%M.length],r=el(`<button class="li new"><span>${m[0]}</span><b>${m[1]}</b></button>`);k++;$('header span',w).textContent=`Входящие (${k})`;r.onclick=()=>{r.classList.remove('new');Snd.click();S.win({t:m[1],i:'mail',x:760,y:330,w:600,cy:.4,html:`<p>От: ${m[0]}</p><div class="sunk gap" style="min-height:5em">Павел, спасибо за отклик!<br><br>${m[1]}.<br><br>Удачи в поиске!</div>`,btn:[['В корзину',null,1]]})};L.prepend(r);Snd.ding()};
 for(let i=0;i<4;i++)S.later(add,500+i*750);return w},1300);

/* Турин: колобок с физикой */
GAGS.aug_turin=S=>{
 S.photo('camera','турин.jpg',{t:'турин_всей_семьёй.jpg',img:'turin_me',alt:'Семейное селфи в Турине: у всех в руках напитки',x:1390,y:26,w:480},800);
 const T=['Я от эйчара ушёл','Я от дедлайна ушёл','Я от созвона ушёл','И от тебя уйду','Поймал? Повезло'],k=el(`<button class="kolo" aria-label="Колобок"><img src="${A('img/ball.svg')}" alt=""></button>`),bub=el('<div class="bub" hidden></div>');S.el.append(k,bub);
 const sz=COMPACT?84:Math.max(110,250*SCALE);k.style.width=k.style.height=sz+'px';let x=-sz,y=80,vx=430,vy=0,a=0,c=0,bt=0,mx=-999,my=-999;S.onmove=(X,Y)=>{mx=X;my=Y};
 const hop=()=>{vx=(vx>0?-1:1)*rnd(420,760);vy=-rnd(520,860);bub.textContent=T[c++%T.length];bub.hidden=false;bt=2.4;Snd.pop();Snd.n(240,0,.25,'sine',.25,620)};k.onpointerdown=e=>{e.preventDefault();hop()};k.onclick=e=>{if(!e.detail)hop()};
 if(RM){k.style.transform=`translate(${S.el.clientWidth*.55}px,${S.el.clientHeight*.62}px)`;return}
 S.raf(d=>{const W=S.el.clientWidth,q=$('.cap',S.el),H=S.el.clientHeight-(COMPACT&&q?q.offsetHeight+16:8),f=H-sz;vy+=1900*d;x+=vx*d;y+=vy*d;if(y>f){y=f;if(vy>240){Snd.n(110,0,.12,'sine',Math.min(.4,vy/2600),60)}vy=vy>240?-vy*.62:0;vx*=1-.35*d}if(x<0&&vx<0)vx*=-.9;if(x>W-sz&&vx>0)vx*=-.9;
  const dx=x+sz/2-mx,dy=y+sz/2-my;if(Math.hypot(dx,dy)<sz*.95){vx+=Math.sign(dx||1)*2600*d;if(y>=f-2&&Math.random()<.05)vy=-520}if(Math.abs(vx)<60&&y>=f-1)vx+=(vx<0?-1:1)*90*d;vx=clamp(vx,-900,900);a+=vx*d/(sz/2);k.style.transform=`translate(${x}px,${y}px) rotate(${a}rad)`;if(bt>0){bt-=d;bub.style.transform=`translate(${clamp(x+sz*.5,90,W-90)}px,${Math.max(40,y-14)}px) translate(-50%,-100%)`;if(bt<=0)bub.hidden=true}})};

/* Август: дозвон до эйчара */
GAGS.aug2=S=>S.gag('phone','звонок hr',()=>{
 const T=['Набираю номер…','Проверяю портфолио…','Читаю эссе…','Делаю тестовое…','Финальный этап…','Тишина…'];let on=0;
 const w=S.win({t:'Соединение с HR',i:'phone',x:1330,y:470,w:540,html:`<div class="dial"><img src="${ico('computer')}" alt="Паша"><i></i><i></i><i></i><i></i><i></i><img src="${ico('phone')}" alt="HR"></div><p class="gap st" aria-live="polite">Линия свободна. Наверное.</p>`,stat:['Скорость ответа: 0 бит/с'],btn:[['Позвонить',(x,b)=>{if(on)return stop('Положил трубку. Гордо.');const id=on=Date.now();b.textContent='Положить трубку';w.classList.add('ring');Snd.modem();T.forEach((t,i)=>S.later(()=>{if(on===id)s.textContent=t},i*950));S.later(()=>{if(on===id){stop('Занято. Пиббл спокоен.');Snd.busy()}},T.length*950+900)},1]]}),s=$('.st',w),stop=t=>{on=0;w.classList.remove('ring');w.btns[0].textContent='Позвонить ещё';s.textContent=t};return w},1300);

/* Сентябрь: переписка тигра с собачкой */
GAGS.sep=S=>S.gag('info','чат',()=>{
 const Q=['Как там с работой?','А деньги?','А отпуск?','Ты вообще ок?','Может, в айти?'],R=['Вот такие дела, собачка.','Дела такие, собачка.','Собачка, вот такие вот дела.','Тёплая вода, собачка. И дела.','Вот. Такие. Дела.'];let n=0,qi=3;
 const w=S.win({t:'Тигр (в сети, в бассейне)',i:'info',x:1330,y:40,w:540,html:'<div class="sunk scroll chat" style="height:10em"></div><div class="btns q"></div>'}),L=$('.chat',w),q=$('.q',w);
 const msg=(t,me)=>push(L,el(`<p class="${me?'me':''}"><b>${me?'Собачка':'Тигр'}:</b> ${t}</p>`)),ask=t=>{msg(t,1);Snd.n(700,0,.06,'square',.08);$$('button',q).forEach(b=>b.disabled=true);S.later(()=>{const m=msg('<i class="dots">печатает…</i>');S.later(()=>{m.remove();msg(R[n++%R.length]);Snd.ding();$$('button',q).forEach(b=>b.disabled=false)},1100)},400)};
 Q.slice(0,3).forEach(t=>{const b=el(`<button class="b">${t}</button>`);b.onclick=()=>{ask(b.textContent);b.textContent=Q[qi++%Q.length]};q.append(b)});S.later(()=>ask('Привет! Как жизнь?'),500);return w},1300);

/* Сентябрь: гирю надо могнуть */
GAGS.sep2=S=>{
 let n=0,w=null,y=0,v=0,hold=0,top=0,fly=0;const K=el(`<button class="kb noswipe" aria-label="Поднять гирю"><img src="${A('img/kettle.svg')}" alt="Гиря" draggable="false"></button>`);S.stage.append(K);
 const M=[[0,'Гиря ждёт'],[1,'Гиря удивлена'],[3,'Гиря сопротивляется'],[6,'Гиря сдаётся'],[10,'Гиря могнута'],[24,'Гиря просит пощады']],m=()=>M.filter(q=>n>=q[0]).pop()[1];
 const open=S.gag('kettle','счётчик',()=>w=S.win({t:'Могнутость',i:'kettle',x:1450,y:60,w:410,cy:.2,html:`<div class="sunk big2" aria-live="polite">${n}</div>`,stat:[n?m():'Тяни гирю вверх или жми']}),1300);
 const hit=()=>{n++;Snd.thud();if(!RM){S.stage.classList.remove('shk');void S.stage.offsetWidth;S.stage.classList.add('shk')}if((!w||w.gone)&&(!COMPACT||n===3))open();if(w&&!w.gone){$('.big2',w).textContent=n;w.stat[0].textContent=m()}if(n>5&&M.some(q=>q[0]===n))Snd.tada()};
 const set=()=>K.style.translate=`0 ${-y}px`,loop=()=>{if(fly)return;fly=1;S.raf(d=>{if(hold){fly=0;return false}v-=3600*d;y+=v*d;if(y<=0){y=0;set();fly=0;if(top>130)hit();top=0;v=0;return false}set()})},jump=()=>{v=COMPACT?1050:1500;top=200;Snd.whoosh();loop()};
 K.addEventListener('pointerdown',e=>{e.preventDefault();K.setPointerCapture(e.pointerId);const y0=e.clientY,b=y,k=COMPACT?1:SCALE,t0=Date.now();hold=1;top=y;const mv=ev=>{y=clamp(b+(y0-ev.clientY)/k,0,560);top=Math.max(top,y);set()},up=()=>{K.removeEventListener('pointermove',mv);K.removeEventListener('pointerup',up);K.removeEventListener('pointercancel',up);hold=0;v=0;Date.now()-t0<260&&top<30?jump():loop()};K.addEventListener('pointermove',mv);K.addEventListener('pointerup',up);K.addEventListener('pointercancel',up)});
 K.addEventListener('click',e=>{if(!e.detail&&!fly)jump()})};

/* Нетворкинг: 200 человек и визитки */
GAGS.sep_net=S=>S.gag('net','сеть',()=>{
 const C=[['Лена','коуч коучей'],['Марко','крипта и вино'],['Игорь','тоже ищет'],['Оля','SMM всего'],['Джованни','зашёл за спритцем'],['Катя','недвижимость'],['Стас','стартап про стартапы'],['Нина','переводы'],['Луиджи','не понял, где он'],['Паша','дизайнер'],['Артём','айти'],['Вика','фото и свадьбы']];let n=0,c=0,t=180;
 const w=S.win({t:'Сетевое окружение',i:'net',x:50,y:425,w:530,html:'<div class="sunk ppl"></div><p class="gap">Расскажи о себе. Осталось: <b class="tm">3:00</b></p>',stat:['Найдено: 0','Визиток: 0'],btn:[['Нетворкнуть',()=>{for(let i=0;i<3;i++)S.later(card,i*140)},1]]}),P=$('.ppl',w),tm=$('.tm',w);
 S.every(h=>{if(w.gone||n>=200)return clearInterval(h);n=Math.min(200,n+4);if(P.children.length<36)P.append(el(`<img src="${ico('people')}" alt="">`));w.stat[0].textContent='Найдено: '+n;if(n%12===0)Snd.tick()},60);
 S.every(h=>{if(w.gone)return clearInterval(h);t=t>0?t-1:180;tm.textContent=t?`${t/60|0}:${String(t%60).padStart(2,'0')}`:'следующий!';if(!t)Snd.err()},90);
 const card=()=>{const[a,b]=C[c++%C.length],q=el(`<div class="vc"><b>${a}</b><span>${b}</span></div>`),W=S.el.clientWidth,H=S.el.clientHeight;S.el.append(q);q.style.left=rnd(W*.06,W*.94-q.offsetWidth)+'px';q.style.top=rnd(H*.24,H*.7)+'px';q.style.rotate=rnd(-18,18)+'deg';if(!RM)q.animate([{transform:`translate(${pick([-1,1])*W}px,${rnd(-300,300)}px) rotate(700deg)`},{transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.8,.3,1)'});Snd.whoosh();w.stat[1].textContent=`Визиток: ${c}. Имён помню: ${Math.min(2,c)}`;const L=$$('.vc',S.el);if(L.length>16)L[0].remove()};return w},1300);

/* Октябрь: оффер и пасьянс победы */
GAGS.oct=S=>{let done=0;
 const deal=()=>{const o=S.canvas(3),W=COMPACT?58:96,H=W*1.42,mk=(s,v,red)=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=W*2;c.height=H*2;g.scale(2,2);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.roundRect?g.roundRect(1,1,W-2,H-2,6):g.rect(1,1,W-2,H-2);g.fill();g.stroke();g.fillStyle=red?'#d8000c':'#000';g.font=`700 ${W*.27}px Px98,Arial`;g.fillText(v,W*.08,W*.29);g.font=`${W*.52}px Arial`;g.textAlign='center';g.fillText(s,W/2,H*.66);g.font=`700 ${W*.17}px Px98,Arial`;g.fillText('ОФФЕР',W/2,H*.9);return c},D=[];['♥','♠','♦','♣'].forEach((s,i)=>['Т','К','Д','В','10','6','7'].forEach(v=>D.push(mk(s+'\uFE0E',v,i%2===0))));
  let i=0,p=null;Snd.tada();S.raf(d=>{if(!p){if(i>=(COMPACT?16:22)){S.later(()=>{o.c.style.transition='opacity 1.2s';o.c.style.opacity=0;S.later(()=>o.c.remove(),1300)},900);return false}p={c:D[i*5%D.length],x:o.w*(.12+.76*((i*.37)%1)),y:-H*.4,vx:pick([-1,1])*rnd(150,430),vy:rnd(-60,120)};i++;Snd.tick()}for(let k=0;k<2;k++){const h=d*.9;p.vy+=1500*h;p.x+=p.vx*h;p.y+=p.vy*h;if(p.y>o.h-H){p.y=o.h-H;p.vy*=-.8}o.g.drawImage(p.c,p.x,p.y,W,H)}if(p.x<-W||p.x>o.w)p=null})};
 const yes=x=>{if(x&&x.shut)x.shut();done=1;RM?Snd.tada():deal()};let w=null;
 S.gag('cert','оффер',()=>w=S.win({t:'Новое письмо',i:'mail',ic:'cert',x:1250,y:610,w:600,text:'Павел, мы рады предложить вам работу. Зайкой никто не называет.',btn:[['Принять',yes,1],['Принять',yes]]}),1500);
 if(!COMPACT)S.later(()=>done||yes(w),9000)};

/* Ноябрь: подключилась родня */
GAGS.nov_anya=S=>{
 S.photo('people','родня.jpg',{t:'аня_и_рома.jpg',img:'family',alt:'Паша с женой, Аня и Рома на набережной',x:1190,y:348,w:670},800);
 S.gag('usb','новое устройство',()=>{const T=[['Тапочки','найдены'],['Полотенца','выданы'],['Диван','разложен'],['Экскурсия по Савоне','загружена'],['Чай','закипел']],w=S.win({t:'Обнаружено новое устройство',i:'usb',x:690,y:400,w:580,cy:.5,html:`<div class="row"><img src="${ico('usb')}" alt=""><p>Аня и Рома (USB-родня)</p></div><div class="sunk list gap" style="height:7.4em"></div>`,stat:['Ищу драйверы…']}),L=$('.list',w);
  T.forEach((r,i)=>S.later(()=>{if(w.gone)return;push(L,row(...r));Snd.tick();if(i<4)return;w.stat[0].textContent='Устройства работают и просят чай';Snd.tada();const b=el('<div class="btns"><button class="b def">Налить чай</button><button class="b">Извлечь</button></div>'),[a,c]=$$('button',b);a.onclick=()=>{Snd.gulp();w.stat[0].textContent='Чай налит. Просят ещё'};c.onclick=()=>say(S,'Нельзя извлечь','Устройство используется: смотрит на море.','warn',{x:640,y:330});w.body.append(b)},700+i*700));return w},1900);
 S.onbg=(x,y)=>{const[a,b]=S.map(.2,.72);if(Math.hypot(x-a,y-b)<S.el.clientHeight*.22){Snd.noise(0,.09,.6,1600,.5);Snd.ding();const s=el('<div class="five">ДАЙ ПЯТЬ!</div>');s.style.left=x+'px';s.style.top=y+'px';S.el.append(s);S.later(()=>s.remove(),900)}}};

/* Ноябрь: системные требования и дождь из рублей */
GAGS.nov=S=>{
 S.gag('pad','требования',()=>{const w=S.win({t:'GTA 6: системные требования',i:'pad',x:50,y:215,w:600,html:'<div class="sunk list" style="height:9.4em"></div>',stat:['Проверяю…'],btn:[['Запустить',()=>{Snd.err();say(S,'Не хватает ресурсов','Недостаточно свободного времени. Закройте работу, семью и зал.','err',{x:420,y:380,w:620})},1]]}),L=$('.list',w);[['Процессор','есть'],['Видеокарта','есть'],['Доберман','есть'],['Лодка','есть'],['Рубли','много'],['Свободное время','0 МБ из 100 ч','bad']].forEach((r,i)=>S.later(()=>{if(w.gone)return;push(L,row(...r));Snd.tick();if(i===5){w.stat[0].textContent='Ткни в Майами, будут рубли';Snd.err()}},500+i*420));return w},1300);
 const im=new Image();im.src=ico('money');let o=null,R=[],run=0;S.onbg=(x,y)=>{o=o||S.canvas(3);for(let i=0;i<16;i++)R.push({x,y,vx:rnd(-320,320),vy:rnd(-760,-260),a:rnd(0,6),w:rnd(-7,7),s:rnd(34,72)});Snd.n(1200,0,.05,'square',.1);Snd.n(1600,.06,.12,'square',.1);if(run)return;run=1;S.raf(d=>{o.g.clearRect(0,0,o.w,o.h);R=R.filter(p=>p.y<o.h+80);R.forEach(p=>{p.vy+=900*d;p.vx*=1-.6*d;p.x+=p.vx*d;p.y+=p.vy*d;p.a+=p.w*d;o.g.save();o.g.translate(p.x,p.y);o.g.rotate(p.a*.4);o.g.scale(1,Math.cos(p.a));o.g.drawImage(im,-p.s/2,-p.s/2,p.s,p.s);o.g.restore()});if(!R.length){run=0;return false}})}};

/* Декабрь: снег засыпает окна, гирлянда мигает */
GAGS.dec=S=>{
 const L=el(`<div class="garl" aria-hidden="true">${Array.from({length:COMPACT?9:22},(_,i)=>`<i style="--c:${['#e8202a','#ffe84a','#38e04a','#5db4f2','#ff6eb4'][i%5]};--y:${Math.round(10+16*Math.sin(i/(COMPACT?8:21)*Math.PI*(COMPACT?2:5))**2)}px"></i>`).join('')}</div>`);S.el.append(L);
 S.photo('camera','дед мороз.jpg',{t:'дед_мороз.jpg',img:'moroz',alt:'Паша с семьёй, Дед Мороз и Снегурочка',x:1290,y:80,w:560},700);
 S.photo('star','утренник.jpg',{t:'снежинка_тим.jpg',img:'snowtim',alt:'Тим на утреннике в костюме снежинки',x:905,y:230,w:410},1500);
 if(RM)return;const o=S.canvas(12),F=[],born=y=>({x:rnd(0,o.w),y:y??-8,r:rnd(1.4,4.4),v:rnd(34,92),a:rnd(0,6)});for(let i=0;i<(COMPACT?70:170);i++)F.push(born(rnd(-o.h,o.h)));const H=new Map(),Q=5,floor=new Float32Array(2000);
 S.raf((d,t)=>{const g=o.g,B=$$('.win:not(.shut)',S.el).map(w=>{const r=w.getBoundingClientRect(),n=Math.ceil(r.width/Q);let h=H.get(w);if(!h||h.length!==n)H.set(w,h=new Float32Array(n));if(h.px!==undefined&&Math.abs(h.px-r.left)+Math.abs(h.py-r.top)>9){for(let i=0;i<n;i+=2)if(h[i]>2)F.push({x:r.left+i*Q,y:r.top-h[i],r:rnd(1.5,4),v:rnd(120,220),a:0,once:1});h.fill(0)}h.px=r.left;h.py=r.top;return{r,h,z:+w.style.zIndex||0}});
  g.clearRect(0,0,o.w,o.h);g.fillStyle='#fff';
  for(let k=F.length;k--;){const p=F[k];p.y+=p.v*d;p.x+=Math.sin(t*.9+p.a)*16*d;let hit=0;for(const b of B){const i=(p.x-b.r.left)/Q|0;if(p.x>=b.r.left&&i<b.h.length&&p.y>b.r.top-b.h[i]-2&&p.y<b.r.top+7){const l=i?b.h[i-1]:99,r=i<b.h.length-1?b.h[i+1]:99,j=l<b.h[i]-1&&l<=r?i-1:r<b.h[i]-1?i+1:i;b.h[j]=Math.min(COMPACT?13:24,b.h[j]+p.r*.55);hit=1;break}}
   if(!hit){const i=p.x/Q|0;if(p.y>o.h-(floor[i]||0)){if(i>=0&&i<2000)floor[i]=Math.min(COMPACT?20:38,(floor[i]||0)+p.r*.3);hit=1}}if(hit){p.once?F.splice(k,1):Object.assign(p,born());continue}
   if(B.some(b=>p.x>b.r.left&&p.x<b.r.right&&p.y>b.r.top&&p.y<b.r.bottom))continue;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}
  const pile=(h,x,y,n)=>{g.beginPath();g.moveTo(x,y);for(let i=0;i<n;i++)g.lineTo(x+i*Q,y-((h[i-1]||h[i])+h[i]+(h[i+1]||h[i]))/3);g.lineTo(x+(n-1)*Q,y);g.fill()};B.forEach(b=>{if(!B.some(c=>c.z>b.z&&c.r.left<b.r.right&&c.r.right>b.r.left&&c.r.top<b.r.top&&c.r.bottom>b.r.top))pile(b.h,b.r.left,b.r.top+1,b.h.length)});pile(floor,0,o.h+1,Math.ceil(o.w/Q)+1)})};

/* Декабрь: защита работы от Паттинсона */
GAGS.dec2=S=>{
 const J=['Паша, дизайнер','Тигр Муся','Пиббл','Колобок','Котёнок-рыцарь','Пухосос','Дед Мороз','Барс Мэй-Мэй','Ты, который это читает','Пингвин','Эйчар','Снегурочка'];
 const start=S.gag('fw','защита',()=>{let c=0,h=0,k=0,over=0;const N=10,m=S.win({t:'Защита работы',i:'fw',x:1090,y:50,w:500,cy:.06,html:'<p>Паттинсон.exe пробует заменить всех. Жми «Запретить».</p><div class="prog red gap"><i></i></div>',stat:['Отбито: 0 из '+N]}),b=$('.prog i',m);
  const spawn=()=>{if(over||m.gone)return;const q=S.win({t:'Внимание',i:'warn',ic:'fw',fan:1,x:rnd(60,1330),y:rnd(335,520),w:500,cy:.62,quiet:1,text:`Паттинсон.exe хочет заменить: ${J[k++%J.length]}`,btn:[['Запретить',x=>{if(over)return;x.shut(1);c++;Snd.pop();m.stat[0].textContent=`Отбито: ${c} из ${N}`;if(c>=N)end(1)},1]]});q.enemy=1;Snd.n(330,0,.1,'square',.12)};
  const end=v=>{over=1;$$('.win',S.el).forEach(x=>x.enemy&&x.shut(1));m.shut(1);v?Snd.tada():Snd.sad();S.win({t:v?'Работа защищена':'Заменён',i:v?'star':'err',ic:v?'star':'err',x:640,y:330,w:640,cy:.4,text:v?'Все остались на местах. Роберт вернулся на кухню.':'Паттинсон заменил всех, даже этот сайт. Но он тут новенький, можно отыграться.',btn:[['Ещё раз',x=>{x.shut(1);start()},1],['Хватит']]})};
  spawn();S.every(i=>{if(over||m.gone)return clearInterval(i);spawn()},COMPACT?1150:900);S.every(i=>{if(over||m.gone)return clearInterval(i);const e=$$('.win:not(.shut)',S.el).filter(x=>x.enemy).length;h=clamp(h+(e>2?e*.55:-1.2),0,100);b.style.width=h+'%';if(h>=100)end(0)},120);return m},1500)};

/* Итоги: дефрагментация года */
GAGS.itog=S=>S.gag('cert','итоги',()=>{
 const T=['Новые классные знакомые и друзья','Классная страна','Работа нашлась','Документы делаются','Переезду супер рады'],w=S.win({t:'Проверка года на ошибки',i:'find',x:110,y:375,w:960,cy:.55,html:`<canvas class="defr" width="640" height="104" aria-hidden="true"></canvas><div class="list big3 gap">${T.map(t=>`<p class="li ck"><i></i><span>${t}</span></p>`).join('')}</div>`,stat:['Проверяю 2026…']}),g=$('canvas',w).getContext('2d'),L=$$('.ck',w),C=Array.from({length:240},()=>Math.random()<.55?pick(['#e3281e','#e3281e','#ff8040']):'#000080');
 const draw=()=>{g.fillStyle='#fff';g.fillRect(0,0,640,104);C.forEach((c,i)=>{g.fillStyle=c;g.fillRect(i%40*16+2,(i/40|0)*17+3,13,13)})};draw();let p=0;
 S.every(h=>{if(w.gone)return clearInterval(h);for(let i=0;i<3&&p<240;i++)C[p++]=pick(['#0a8a2a','#0a8a2a','#38e04a']);draw();if(p%24<3)Snd.tick();L.forEach((l,i)=>{if(i<(p/48|0)&&!l.classList.contains('ok')){l.classList.add('ok');Snd.ding()}});if(p>=240){clearInterval(h);w.stat[0].textContent='Ошибок не обнаружено. Всё хорошо';Snd.tada()}},RM?8:55);return w},700);

/* Пивосос: экран наполняется пивом */
GAGS.beer=S=>{
 const o=S.canvas(1);let L=0,G=0,n=0,B=[],w=null,live=0;const run=()=>{if(live)return;live=1;S.raf((d,t)=>{const g=o.g;L+=(G-L)*Math.min(1,d*1.6);g.clearRect(0,0,o.w,o.h);if(L<.004&&G===0){live=0;return false}const y=o.h*(1-L),q=g.createLinearGradient(0,y,0,o.h);q.addColorStop(0,'rgba(255,196,40,.86)');q.addColorStop(1,'rgba(190,96,6,.9)');const s=x=>y+Math.sin(x*.012+t*2.4)*7+Math.sin(x*.027-t*1.7)*4;g.fillStyle=q;g.beginPath();g.moveTo(0,o.h);for(let x=0;x<=o.w+12;x+=12)g.lineTo(x,s(x));g.lineTo(o.w+12,o.h);g.fill();
  if(B.length<70&&Math.random()<.6)B.push({x:rnd(0,o.w),y:o.h+6,r:rnd(1.5,5),v:rnd(60,190)});g.strokeStyle='rgba(255,248,214,.75)';g.lineWidth=1.4;B=B.filter(b=>b.y>s(b.x)+4);B.forEach(b=>{b.y-=b.v*d;b.x+=Math.sin(t*4+b.r*9)*.5;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.stroke()});g.fillStyle='#fffaf0';for(let x=0;x<o.w+30;x+=26){g.beginPath();g.arc(x,s(x)-3,15+7*Math.sin(x*1.7),0,7);g.fill()}})};
 const up=()=>{$('.prog i',w).style.width=G*100+'%';w.stat[0].textContent='Кружек: '+n};
 S.gag('beer','налить',()=>w=S.win({t:'Пивосос 2026',i:'beer',x:60,y:560,w:520,html:`<p>Личный рекорд идёт. Помоги добить.</p><div class="prog beer gap"><i style="width:${G*100}%"></i></div>`,stat:['Кружек: '+n],btn:[['Налить',()=>{G=Math.min(1,G+.2);n++;Snd.noise(0,.7,.25,700,.8,'bandpass',1500);up();if(G>.98){Snd.tada();w.stat[0].textContent='Рекорд побит. Пухосос нервно курит'}run()},1],['Выпить',()=>{G=Math.max(0,G-.4);Snd.gulp();up();run()}]]}),1300)};

/* Финал: отсчёт до 2027 и салют */
GAGS.final=S=>{
 S.later(()=>photo(S,{t:'паша_в_конце_года.jpg',img:'me_final',alt:'Паша держит ведро с бутылками пива',x:1190,y:40,w:660,close:false,flow:COMPACT,cls:COMPACT?'hero sm':''}),RM?0:600);
 const hit=()=>{if(!RM)$$('.word',S.words).forEach((n,i)=>n.animate([{scale:1},{scale:1.16},{scale:1}],{duration:460,delay:[0,800,1650,2450][i],easing:'cubic-bezier(.2,1.4,.4,1)'}))},mosh=v=>{if(!RM)S.words.classList.toggle('mosh',v)};
 // фоновая музыка: кусок песни из media/ сам поднимается из тишины и уходит в ноль. phrase и drop — секунды фразы и удара в файле
 const M=S.c.music;if(M){let auto=0,sung=0;const o=M[1]||{},on=()=>{if(!Music.now)Music.play(M[0],o)};S.onsound=v=>v&&on();
  if(Snd.on)on();else if(!Snd.quiet){auto=1;sound(true)}
  S.off.push(()=>{Music.stop(.6);if(auto)setTimeout(()=>Snd.on&&S.dead&&idx!==N-1&&sound(false),700)});
  S.every(()=>{const t=Snd.on?Music.time():-1;if(o.phrase!=null){if(t<o.phrase)sung=0;else if(!sung){sung=1;hit()}}if(o.drop!=null)mosh(t>=o.drop&&t<(o.end||1e9))},80)}
 // откуда кусок: живая съёмка по ярлыку, как мемы на других экранах
 S.icon('film','mercy.avi',()=>openLoop(S,[['sDAsySp2UgQ',199.2,220.9,203,206.5],['My8MdmayeWs',162.4,187.2,166.3,170.2]],{t:'The Ghost Inside — Mercy.avi',name:'The Ghost Inside, «Mercy»',bg:'me_final',x:510,y:150,w:900,cy:.2,hit,drop:mosh}));
 const NY=new Date(2027,0,1).getTime();let fired=0;
 const fire=()=>{if(fired)return;fired=1;Snd.tada();$$('.win',S.el).forEach(x=>x.shut(1));S.words.classList.add('off');const W=el('<div class="words ny"></div>');[['ny1',580,60,-3,'left'],['ny2',510,400,0,'zoom'],['ny3',610,790,-2,'right']].forEach((q,i)=>W.append(word(q,i*.25)));S.stage.append(W);
  S.icon('computer','ещё раз',()=>go(0));S.icon('info','о сайте',about);
  if(RM)return;const o=S.canvas(1);let P=[],n=0,nx=.2;const boom=(x,y)=>{const c=pick(['#FFE84A','#FF6EB4','#38E04A','#5DB4F2','#FF8A1E','#fff']),k=COMPACT?46:86;for(let i=0;i<k;i++){const a=i/k*6.283,v=rnd(120,420)*(COMPACT?.7:1);P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.9,1.8),c,s:rnd(2,5)})}Snd.noise(0,.5,.3,500,.6,'lowpass',90);Snd.noise(.18,.5,.08,6000,1,'highpass')};
  S.onbg=boom;S.raf(d=>{nx-=d;if(nx<0){nx=n++<40?rnd(.45,.95):rnd(1.2,2.4);boom(rnd(o.w*.1,o.w*.9),rnd(o.h*.1,o.h*.6))}o.g.globalCompositeOperation='source-over';o.g.fillStyle='rgba(5,5,7,.2)';o.g.fillRect(0,0,o.w,o.h);o.g.globalCompositeOperation='lighter';P=P.filter(p=>(p.l-=d)>0);P.forEach(p=>{p.vy+=150*d;p.vx*=1-1.1*d;p.vy*=1-1.1*d;p.x+=p.vx*d;p.y+=p.vy*d;o.g.globalAlpha=Math.min(1,p.l);o.g.fillStyle=p.c;o.g.fillRect(p.x,p.y,p.s,p.s)});o.g.globalAlpha=1})};
 S.later(()=>{const w=S.win({t:'Завершение работы 2026',i:'exit',x:90,y:850,w:1000,close:false,flow:COMPACT,cls:'fin'+(COMPACT?' flow':''),html:`<div class="row"><img src="${ico('exit')}" alt=""><p class="cd"></p></div>`,btn:[['Включить 2027',fire,1],['Прожить ещё раз',()=>go(0)]]}),c=$('.cd',w);
  const tick=()=>{const s=Math.ceil((NY-Date.now())/1000);if(s<=0){c.textContent='2027 год уже здесь. Включаем?';if(s>-2)fire();return}const p=v=>String(v).padStart(2,'0'),D=s/86400|0;c.innerHTML=`До 2027 года осталось <b>${D?D+' дн. ':''}${p((s%86400)/3600|0)}:${p((s%3600)/60|0)}:${p(s%60)}</b>`;if(s<=10)Snd.n(880,0,.1,'square',.15)};tick();S.every(tick,1000)},RM?0:1300)};
