// Общее для обоих приложений: связь, обновления, чат, уведомления
const VAPID='BBBui40Yuqyb0qAkq4TW2_T4ml5DsXO32RbF2D3jEkCnwpDDKf7jlKmlc5GuIcJnzjgFO0D0RfrNb1Wh-eLjyDM';
const API='https://doriyeoebilxjpknaeuf.supabase.co/functions/v1/vkusnosti';
const qs=new URLSearchParams(location.search);
// проба: компьютер, тестовая ссылка или ?proba — настоящее не трогает
const ROOM=location.hostname==='localhost'||location.hostname==='127.0.0.1'||location.hostname.startsWith('test--')||qs.has('proba')?'test':'main';
const ADMIN=/\/moi\//.test(location.pathname),IMG=ADMIN?'../img/':'img/';
const COLOR={kinder:'#8a2b2c',bueno:'#7c3a24',choco:'#8a5a2c',cookie:'#8a5224',icecream:'#a04a58',lays:'#1f4f86',seeds:'#2c6a34',sushi:'#9a4326',mandarin:'#b05a14',apple:'#5d7a2a',banana:'#94701c',strawberry:'#9c2434',yogurt:'#a5596a',juice:'#a85a26',cola:'#8d1a22',film:'#8a2238',surprise:'#8a4a5c',bag:'#7d5a3a',wish:'#8a6428'};
const PICS=Object.keys(COLOR),SHELF={sweet:'Сладкое',salty:'Не сладкое',fresh:'Полезное',drink:'Запить',us:'Вместе со мной'};
const PARTS={day:'днём',evening:'вечером',any:'в любое время'};
const pic=(p,small)=>IMG+(PICS.includes(p)?p:'bag')+(small?'-s':'')+'.webp';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sv=(p,w=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={back:sv('<path d="M15 5l-7 7 7 7"/>'),next:sv('<path d="M9 5l7 7-7 7"/>'),ok:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>',3),
 basket:sv('<path d="M3.5 10.5h17l-1.8 8.2a1.6 1.6 0 0 1-1.6 1.3H6.9a1.6 1.6 0 0 1-1.6-1.3zM7 10.5C7 6.5 9 4 12 4s5 2.500 5 6.500M9.500 14v2.800M14.500 14v2.800"/>',1.8),
 chat:sv('<path d="M20 11.500c0 4-3.600 7-8 7-1 0-2-.15-2.900-.45L4.500 20l1.300-3.700C4.700 15 4 13.300 4 11.500c0-4 3.600-7 8-7s8 3 8 7z"/>',1.8),
 list:sv('<path d="M4 8.500V6.500h16v2a2.500 2.500 0 0 0 0 5v4H4v-4a2.500 2.500 0 0 0 0-5zM14 7v2M14 11v2M14 15v2"/>',1.8),
 her:sv('<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',1.8),
 send:sv('<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',2.4),photo:sv('<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/>',1.8),
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" fill="var(--f,none)" stroke="currentColor" stroke-width="1.800"/></svg>',plus:sv('<path d="M12 5v14M5 12h14"/>',2.2),minus:sv('<path d="M5 12h14"/>',2.2)};
const utc=s=>new Date(s+'T00:00:00Z'),isoOf=d=>d.toISOString().slice(0,10);
const addDays=(s,n)=>{const d=utc(s);d.setUTCDate(d.getUTCDate()+n);return isoOf(d)};
const addMonths=(s,n)=>{const[y,m,d]=s.split('-').map(Number);const last=new Date(Date.UTC(y,m+n,0)).getUTCDate();return isoOf(new Date(Date.UTC(y,m-1+n,Math.min(d,last))))};
const diffDays=(a,b)=>Math.round((utc(b)-utc(a))/864e5);
const fmt=(s,o)=>new Intl.DateTimeFormat('ru-RU',{timeZone:'UTC',...o}).format(utc(s));
const dayMonth=s=>fmt(s,{day:'numeric',month:'long'});
const WD=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'];
const longDay=s=>`${WD[utc(s).getUTCDay()]}, ${dayMonth(s)}`;
const cap=s=>s.replace(/^./,c=>c.toUpperCase());
const plural=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clock=ms=>new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit'}).format(ms);
const localDay=ms=>new Intl.DateTimeFormat('en-CA').format(ms);
const dayName=d=>{const t=localDay(Date.now());return d===t?'Сегодня':d===addDays(t,-1)?'Вчера':dayMonth(d)};
const uid=()=>crypto.randomUUID?crypto.randomUUID():'id-'+Date.now()+'-'+Math.random().toString(36).slice(2,12);
const LS='vk2:'+ROOM+(ADMIN?':me':''),load=(k,d)=>{try{return JSON.parse(localStorage.getItem(LS+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(LS+k,JSON.stringify(v))}catch{}};
let tt;const toast=t=>{$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);clearTimeout(tt);tt=setTimeout(()=>d.remove(),2800)};
const IOS=/iPhone|iPad/.test(navigator.userAgent),APP=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const UA=/iPhone/.test(navigator.userAgent)?'iPhone':/iPad/.test(navigator.userAgent)?'iPad':/Android/.test(navigator.userAgent)?'Android':'Компьютер';
let KEY='';
async function api(path,body={},tries=3){
  for(let i=0;;i++){
    try{
      const c=new AbortController(),t=setTimeout(()=>c.abort(),path==='/photo'?45000:12000);
      const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json',...(KEY?{'x-vk-key':KEY}:{})},body:JSON.stringify({room:ROOM,...body}),signal:c.signal}).finally(()=>clearTimeout(t));
      const j=await r.json();if(r.status>=500)throw new Error('server');
      if(!r.ok)throw Object.assign(new Error(j.error||'bad'),{data:j,code:r.status});
      return j;
    }catch(e){if(e.code||i>=tries-1)throw e;await new Promise(r=>setTimeout(r,700*(i+1)))}
  }
}
// ключ живёт в адресе запуска: у иконки на экране «Домой» на iPhone своя память
function manifest(name){const base=location.origin+location.pathname,icon=new URL(IMG+'icon-',base).href;
  const m={name,short_name:name,start_url:base+location.search+'#k='+KEY,scope:base,id:base,display:'standalone',background_color:'#4a1523',theme_color:'#4a1523',icons:[192,512].map(n=>({src:icon+n+'.png',sizes:`${n}x${n}`,type:'image/png',purpose:'any'}))};
  $('[rel=manifest]')?.remove();const l=document.createElement('link');l.rel='manifest';l.href='data:application/manifest+json,'+encodeURIComponent(JSON.stringify(m));document.head.append(l)}
function keepKey(k,name){KEY=k;save(':key',k);history.replaceState(history.state,'',location.pathname+location.search+'#k='+k);manifest(name)}
const keyFromUrl=()=>/k=([\w-]{8,48})/.exec(location.hash)?.[1]||load(':key','');

// ——— уведомления ———
const Push={on:false,can:'PushManager'in window&&'serviceWorker'in navigator,
  async reg(){if(!('serviceWorker'in navigator))return null;try{await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});return await navigator.serviceWorker.ready}catch{return null}},
  async check(){const r=await Promise.race([this.reg(),new Promise(x=>setTimeout(x,5000,null))]);const s=await r?.pushManager?.getSubscription();this.on=!!s&&Notification.permission==='granted';if(this.on)api('/sub',{sub:s.toJSON()}).catch(()=>{});return this.on},
  async enable(){if(await Notification.requestPermission()!=='granted')throw Error('разреши уведомления в настройках телефона');const r=await this.reg();if(!r)throw Error('этот браузер не умеет');
    const s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(VAPID.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))});
    await api('/sub',{sub:s.toJSON()});this.on=true;return api('/test')}};
const pushCard=why=>Push.on?'':IOS&&!APP?`<div class="box"><b>Поставь на экран «Домой»</b><p>Тогда это будет обычное приложение с уведомлениями.</p><ol><li>Нажми «Поделиться» в Safari</li><li>Выбери «На экран Домой»</li><li>Открывай с иконки</li></ol></div>`:Push.can?`<div class="box"><b>Включи уведомления</b><p>${why}</p><button class="btn" data-push>Включить</button></div>`:'';
document.addEventListener('click',async e=>{const b=e.target.closest('[data-push]');if(!b)return;b.disabled=true;b.textContent='Включаю…';try{await Push.enable();toast('Готово. Сейчас придёт проверочное')}catch(x){toast('Не вышло: '+x.message)}dispatchEvent(new Event('vk:state'))});

// ——— обновления ———
const Live={s:load(':state',null),v:'',since:0,msgs:new Map(),peer:null,peerAt:0,tab:'',seenNow:()=>false,typing:0,timer:0,hot:0,stop:true,lost:false,
  set(s){this.s=s;this.v='';save(':state',s);dispatchEvent(new Event('vk:state'))},
  kick(){this.hot=Date.now();clearTimeout(this.timer);this.run()},
  async run(){if(this.stop||this.busy)return;this.busy=true;
    try{const seen=this.seenNow(),r=await api('/sync',{v:this.v,since:this.since,tab:document.hidden?'':this.tab,seen,typing:Date.now()-this.typing<4000},1);
      const was=this.lost;this.lost=false;this.since=r.now;this.peer=r.peer;this.peerAt=Date.now();let fresh=false;
      for(const m of r.msgs){const o=this.msgs.get(m.id);if(!o||o.heart!==m.heart||o.mine||o.wait||o.fail){if(o?.data)m.data=o.data;this.msgs.set(m.id,m);fresh=true}}
      if(fresh)this.hot=Date.now();
      if(r.s){this.s=r.s;save(':state',r.s);dispatchEvent(new Event('vk:state'))}this.v=r.v;
      if(seen)this.mark();dispatchEvent(new Event('vk:chat'));if(was)dispatchEvent(new Event('vk:state'));
    }catch(e){if(e.code===403){this.stop=true;dispatchEvent(new Event('vk:out'))}else{this.lost=true;dispatchEvent(new Event('vk:chat'))}}
    this.busy=false;clearTimeout(this.timer);if(!document.hidden&&!this.stop)this.timer=setTimeout(()=>this.run(),this.tab==='chat'?(Date.now()-this.hot<120000?2500:7000):this.tab==='her'?4000:15000)},
  go(tab){this.stop=false;this.tab=tab;this.kick()},
  mark(){const l=Math.max(0,...[...this.msgs.values()].filter(m=>m.who!==ME).map(m=>m.ms));if(l)save(':read',l)},
  unread(){const r=load(':read',0);return[...this.msgs.values()].filter(m=>m.who!==ME&&m.ms>r).length}};
const ME=ADMIN?'me':'her';
document.addEventListener('visibilitychange',()=>{if(!document.hidden)Live.kick();else clearTimeout(Live.timer)});

// ——— новая версия подхватывается сама: при возвращении в приложение и раз в 10 минут ———
let ver='';
async function fresh(){if(document.hidden)return;try{const r=await fetch((ADMIN?'../':'')+'version.txt',{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(!ver)ver=v;
  else if(v!==ver&&!Chat.draft&&!$('dialog')&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)&&(ADMIN||cur==='main')&&![...Live.msgs.values()].some(m=>m.wait||m.fail))location.reload()}catch{}}
fresh();setInterval(fresh,6e5);document.addEventListener('visibilitychange',fresh);

// ——— чат ———
const names=i=>i.map(x=>esc(x.n)).join(', ');
const Chat={root:null,panel:false,draft:'',
  mount(root){this.root=root;this.key='';root.innerHTML=`<section class="chat"><header><div><h1>${ADMIN?'С ней':'Мы вдвоём'}</h1><p class="ps"></p></div></header><div class="log" role="log" aria-live="polite" tabindex="-1"></div>
    <div class="stk" hidden>${PICS.map(p=>`<button data-s="${p}" aria-label="Стикер"><img src="${pic(p,1)}" alt="" loading="lazy"></button>`).join('')}</div>
    <form class="cmp"><button type="button" class="rb" data-stk aria-label="Стикеры"><img src="${pic('strawberry',1)}" alt=""></button><label class="rb" aria-label="Отправить фото">${IC.photo}<input type="file" accept="image/*" hidden></label><textarea rows="1" maxlength="2000" placeholder="Сообщение" aria-label="Сообщение"></textarea><button class="rb snd" aria-label="Отправить">${IC.send}</button></form></section>`;
    const ta=$('textarea',root),f=$('form',root),grow=()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px';f.classList.toggle('has',!!ta.value.trim())};ta.value=this.draft;grow();
    ta.oninput=()=>{this.draft=ta.value;Live.typing=Date.now();grow()};
    ta.onfocus=()=>{this.stickers(false);document.body.classList.add('kb')};ta.onblur=()=>document.body.classList.remove('kb');
    ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!IOS){e.preventDefault();f.requestSubmit()}};
    $('.snd',root).onmousedown=$('[data-stk]',root).onmousedown=e=>e.preventDefault();
    f.onsubmit=e=>{e.preventDefault();const t=ta.value.trim();if(!t)return;ta.value=this.draft='';Live.typing=0;grow();this.send('text',t)};
    $('[data-stk]',root).onclick=()=>this.stickers(!this.panel);$('.stk',root).onclick=e=>{const b=e.target.closest('[data-s]');if(b){this.stickers(false);this.send('sticker',b.dataset.s)}};
    $('input[type=file]',root).onchange=e=>{const x=e.target.files[0];e.target.value='';if(x)this.photo(x)};
    const log=$('.log',root);log.onclick=e=>{const h=e.target.closest('[data-h]'),r=e.target.closest('[data-re]'),p=e.target.closest('.ph');if(h)this.heart(h.dataset.h);else if(r){const m=Live.msgs.get(r.dataset.re);if(m)this.post(m)}else if(p)this.zoom(p.src)};
    log.ondblclick=e=>{const m=e.target.closest('.in');if(m)this.heart(m.dataset.id)};
    Live.seenNow=()=>!document.hidden&&!!$('.chat');this.draw(true)},
  stickers(on){this.panel=on;const s=this.root&&$('.stk',this.root);if(s)s.hidden=!on;if(on){$('textarea',this.root).blur();this.bottom()}},
  bottom(){const l=this.root&&$('.log',this.root);if(l)l.scrollTop=l.scrollHeight},
  async post(m){delete m.fail;m.wait=true;this.draw(true);try{m.kind==='photo'?await api('/photo',{id:m.id,data:m.data}):await api('/msg',{id:m.id,kind:m.kind,body:m.body});delete m.wait;Live.hot=Date.now();Live.kick()}catch(e){delete m.wait;m.fail=true}this.key='';this.draw()},
  send(kind,body,more={}){const m={id:uid(),who:ME,kind,body,heart:false,mine:true,ms:Date.now(),...more};Live.msgs.set(m.id,m);return this.post(m)},
  async photo(file){try{const u=URL.createObjectURL(file),i=new Image();await new Promise((a,b)=>{i.onload=a;i.onerror=b;i.src=u});let k=Math.min(1,1400/Math.max(i.width,i.height)),d='',q=.82;const c=document.createElement('canvas');
      do{c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);d=c.toDataURL('image/jpeg',q).split(',')[1];q-=.1;k*=.85}while(d.length>900000&&q>.3);URL.revokeObjectURL(u);this.send('photo','',{data:d})}catch(e){console.warn('фото',e);toast('Не получилось открыть это фото')}},
  heart(id){const m=Live.msgs.get(id);if(!m||m.who===ME)return;m.heart=!m.heart;navigator.vibrate?.(10);this.key='';this.draw();api('/heart',{id,on:m.heart}).catch(()=>{})},
  zoom(src){const d=document.createElement('button');d.className='zoom';d.setAttribute('aria-label','Закрыть фото');d.innerHTML=`<img src="${src}" alt="">`;d.onclick=()=>d.remove();document.body.append(d);d.focus()},
  card(m){let o={};try{o=JSON.parse(m.body)}catch{}
    if(m.kind==='order')return`<div class="tk oc"><div class="op">${o.items.map(i=>`<img src="${pic(i.pic,1)}" alt="">`).join('')}</div><b>${names(o.items)}</b><p>${cap(longDay(o.day))}, ${PARTS[o.part]}</p>${o.film?`<p>Фильм: ${esc(o.film)}</p>`:''}${o.note?`<p>«${esc(o.note)}»</p>`:''}</div>`;
    if(m.kind==='added')return`<div class="nt"><img src="${pic(o.pic,1)}" alt=""><span>${ADMIN?'Ты добавил в корзинку':'В корзинке новенькое'}: <b>${esc(o.n)}</b></span></div>`;
    if(m.kind==='wish')return`<div class="nt"><img src="${pic('wish',1)}" alt=""><span>${ADMIN?'Хочет в корзинку':'Ты хочешь в корзинку'}: <b>${esc(m.body)}</b></span></div>`;
    return`<div class="nt"><span>${ADMIN?'Она передумала':'Ты передумала'}: ${esc(m.body)}</span></div>`},
  draw(force){const r=this.root;if(!r||!$('.chat',r))return;const p=Live.peer,ago=p?p.ago+Date.now()-Live.peerAt:1e12;
    $('.ps',r).textContent=Live.lost?'Нет связи, пробую ещё':p?.typing?'печатает…':ago<20000?'в сети':ago<864e5*60?`${ADMIN?'была':'был'} ${ago<9e5?'недавно':(d=>(d===localDay(Date.now())?'':dayName(d).toLowerCase()+' ')+'в '+clock(Date.now()-ago))(localDay(Date.now()-ago))}`:ADMIN?'ещё не заходила':'скоро появится';
    const ms=[...Live.msgs.values()].sort((a,b)=>a.ms-b.ms),key=ms.map(m=>m.id+m.heart+!!m.wait+!!m.fail).join()+(p?.seen||0);if(key===this.key&&!force)return;this.key=key;
    const l=$('.log',r),near=l.scrollHeight-l.scrollTop-l.clientHeight<140;let day='',h='';
    for(const m of ms){const d=localDay(m.ms);if(d!==day){day=d;h+=`<div class="dd">${dayName(d)}</div>`}
      if(!['text','sticker','photo'].includes(m.kind)){h+=`<div class="row mid">${this.card(m)}</div>`;continue}
      const mine=m.who===ME,st=m.fail?`<button class="fail" data-re="${m.id}">Не ушло, повторить</button>`:`<span class="tm">${clock(m.ms)}${mine?(m.wait?' …':p&&p.seen>=m.ms?' <i class="sn" aria-label="прочитано">✓✓</i>':' <i aria-label="отправлено">✓</i>'):''}</span>`;
      const inner=m.kind==='text'?`<div class="bb">${esc(m.body).replace(/\n/g,'<br>')}${m.fail?'':st}</div>${m.fail?st:''}`:m.kind==='sticker'?`<div class="sk"><img src="${pic(m.body)}" alt="Стикер">${st}</div>`:`<div class="pw"><img class="ph" src="${m.data?'data:image/jpeg;base64,'+m.data:API+'/media/'+encodeURIComponent(m.body)}" alt="Фото">${st}</div>`;
      h+=`<div class="row ${mine?'my':'in'}" data-id="${m.id}"><div class="bw">${inner}${mine&&m.heart?`<span class="hh">${IC.heart}</span>`:''}</div>${mine?'':`<button class="hb ${m.heart?'on':''}" data-h="${m.id}" aria-label="Нравится" aria-pressed="${m.heart}">${IC.heart}</button>`}</div>`}
    l.innerHTML=h||`<div class="none"><img src="${pic('strawberry')}" alt=""><p>${ADMIN?'Здесь будет ваша переписка. Её заказы тоже появятся тут.':'Здесь только мы. Пиши что угодно, я отвечу.'}</p></div>`;
    if(near||force){this.bottom();$$('img',l).forEach(i=>i.complete||(i.onload=()=>this.bottom()))}},
};
addEventListener('vk:chat',()=>Chat.draw());
// клавиатура iPhone: чат занимает ровно видимую часть экрана
const vv=window.visualViewport,fit=()=>{const r=document.documentElement.style;r.setProperty('--vh',(vv?.height||innerHeight)+'px');r.setProperty('--vt',(vv?.offsetTop||0)+'px')};fit();vv?.addEventListener('resize',()=>{fit();Chat.bottom()});vv?.addEventListener('scroll',fit);
const tabbar=(list,cur)=>`<nav class="tabs">${list.map(([id,t,ic,n])=>`<button data-tab="${id}" ${id===cur?'aria-current="page"':''}>${IC[ic]}<span>${t}</span>${n?`<em>${n}</em>`:''}</button>`).join('')}</nav>`;
