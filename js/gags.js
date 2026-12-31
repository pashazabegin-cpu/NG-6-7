/* Приколы внутри сцен. Ключ — id сцены из scenes.js, S — сама сцена (окна, таймеры, холст) */
const GAGS={};
const photo=(S,o)=>S.win({i:'camera',...o,cls:'pic '+(o.cls||''),t:o.t+' — Просмотр',html:`<img class="ph" src="${A(`img/${o.img}.webp`)}" alt="${o.alt}">`+(o.html||'')});

GAGS.intro=S=>{
 S.later(()=>photo(S,{t:'паша.jpg',img:'me_first',alt:'Паша с бутылкой пива и маленькой собакой',x:90,y:36,w:690,cy:.1,close:false,flow:COMPACT,cls:COMPACT?'hero sm':''}),RM?0:500);
 S.later(()=>S.win({t:'Культурное просвещение',i:'computer',ic:'info',x:860,y:800,w:980,cy:.98,close:false,flow:COMPACT,cls:COMPACT?'flow':'',text:'И немного культурного просвещения: чтобы вы не забывали мемы этого года.',btn:[['Поехали со звуком',()=>{sound(true);Snd.hello();next()},1],['Поехали тихо',()=>next()]]}),RM?0:1100)};

GAGS.jan=S=>{S.gag('camera','пицца.jpg',()=>photo(S,{t:'первая_пицца.jpg',img:'pizza',alt:'Ребёнок держит кусок своей первой итальянской пиццы',x:1450,y:36,w:420,stat:['Первая пицца']}),900)};
GAGS.jun=S=>{S.gag('cd','концерт.jpg',()=>photo(S,{t:'linkin_park.jpg',img:'lp',alt:'Паша и Дима на концерте Linkin Park во Флоренции',x:1330,y:50,w:540,stat:['(очень скучали по семьям)']}),900)};
GAGS.aug_turin=S=>{S.gag('camera','турин.jpg',()=>photo(S,{t:'турин_всей_семьёй.jpg',img:'turin_me',alt:'Семейное селфи в Турине: у всех в руках напитки',x:1390,y:30,w:480}),900)};
GAGS.nov_anya=S=>{S.gag('people','родня.jpg',()=>photo(S,{t:'аня_и_рома.jpg',img:'family',alt:'Паша с семьёй, Аня и Рома на набережной',x:1080,y:345,w:660}),900)};

GAGS.jul1=S=>{
 const d=el(`<div class="demo"><div class="fr"><div class="hand noswipe" role="button" tabindex="0" aria-label="Крутить барабан"><img class="wh" src="${A('img/wheel.svg')}" alt="Барабан, стрелка на секторе «Банкрот»"><i class="vg"></i><i class="pt"></i></div></div><h2>Июль. Сектор «Банкрот»</h2><p>Я потерял работу</p></div>`);S.stage.append(d);
 const w=$('.wh',d),f=$('.hand',d),p=$('p',d),T=['Я потерял работу','Крутим ещё раз. Банкрот','Барабан честный. Почти','Сектор «Приз» выйдет в октябре'];let a=0,n=0,busy=0;
 const spin=()=>{if(busy)return;busy=1;n++;a+=360*(4+n%2);const ms=RM?10:3600;w.style.transition=`transform ${ms}ms cubic-bezier(.12,.62,.12,1)`;w.style.transform=`rotate(${a}deg)`;for(let i=0;i<34;i++)S.later(()=>Snd.tick(),ms*Math.pow(i/34,2.4));S.later(()=>{busy=0;Snd.sad();p.textContent=T[n%T.length]},ms)};
 f.onclick=spin;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();spin()}};S.later(spin,700)};

GAGS.itog=S=>{S.gag('cert','итоги',()=>S.win({t:'Проверка года на ошибки',i:'find',x:110,y:400,w:940,html:`<div class="sunk">${['Новые классные знакомые и друзья','Классная страна','Работа нашлась','Документы делаются','Переезду супер рады'].map(t=>`<p style="margin:.2em 0">${t}</p>`).join('')}</div>`,stat:['Ошибок не обнаружено']}),700)};

GAGS.final=S=>{S.later(()=>photo(S,{t:'паша_в_конце_года.jpg',img:'me_final',alt:'Паша держит ведро с бутылками пива',x:1190,y:40,w:660,close:false,flow:COMPACT,cls:COMPACT?'hero':''}),RM?0:600)};
