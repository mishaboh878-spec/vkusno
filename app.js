// Её приложение
const app=$('#app');let S=Live.s,local=false,cur='',emb='',tab='basket',q=[],lastKey='';
const blank=()=>({items:[],day:'',part:'evening',film:'',note:'',id:''});
let C={...blank(),...load(':cart',{})};const keep=()=>save(':cart',C);
const it=i=>S.items.find(x=>x.id===i);
const log=(t,x='')=>{if(local||!S?.started)return;q.push({t,x,ms:Date.now()});clearTimeout(log.t);log.t=setTimeout(()=>{const list=q;q=[];api('/ev',{list},1).catch(()=>{})},1200)};
const V={},FLOW=['env','rules','install','sent','gate','over'];

function show(name,html,{cls='',push=true,after}={}){
  const put=()=>{app.innerHTML=(ROOM==='test'?'<div class="proba">Проба</div>':'')+`<section class="scr ${cls}">${html}</section>`;scrollTo(0,0);after&&after(app.lastElementChild)};
  const old=$('.scr');if(push&&cur)history.pushState({s:name},'');else history.replaceState({s:name},'');
  cur=name;lastKey='';$('.toast')?.remove();if(old&&!RM){old.classList.add('out');setTimeout(put,200)}else put();
}
addEventListener('popstate',e=>{const s=e.state?.s;if(!S?.started)return;if(V[s]&&!FLOW.includes(s))V[s](false);else main(tab,false)});
const top_=n=>`<div class="top"><button class="back" data-back aria-label="Назад">${IC.back}</button><span class="num">${n}</span></div>`;
app.addEventListener('click',e=>{if(e.target.closest('[data-back]'))history.back();const t=e.target.closest('[data-tab]');if(t&&t.dataset.tab!==tab){log('tab',t.dataset.tab);main(t.dataset.tab)}});

V.env=()=>show('env',`
  <h1 class="up">Ты нашла ту&nbsp;самую записку</h1><p class="lead up" style="--i:1">Она здесь одна такая. Под печатью спрятано кое-что вкусное.</p>
  <div class="env up" style="--i:2">
    <svg class="shade" viewBox="0 0 340 230"><rect width="340" height="230" rx="10" fill="#d9c299"/></svg>
    <div class="letter">${emb}</div>
    <svg class="front" viewBox="0 0 340 230"><path d="M0 14L170 140L340 14V220a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10Z" fill="#ecd9b4"/><path d="M4 227L150 112Q170 98 190 112L336 227a10 10 0 0 1-6 3H10a10 10 0 0 1-6-3Z" fill="#f5e7ca"/><path d="M4 227L150 112Q170 98 190 112L336 227" fill="none" stroke="#cfb482" stroke-width="1.2"/></svg>
    <svg class="flap" viewBox="0 0 340 230"><path d="M10 0H330a10 10 0 0 1 7 17L188 136Q170 150 152 136L3 17A10 10 0 0 1 10 0Z" fill="#f9edd3" stroke="#cfb482" stroke-width="1.2"/></svg>
    <button class="seal" aria-label="Сломать печать"><svg class="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" pathLength="100"/></svg><i></i><i></i></button>
  </div><p class="hint up" style="--i:3">Нажми на печать и подержи</p>`,{cls:'env-scr',after:r=>{
    const b=$('.seal',r),env=$('.env',r);let raf,t0,done=false;
    const open=async()=>{if(done)return;done=true;cancelAnimationFrame(raf);b.classList.remove('hold');navigator.vibrate?.([18,40,30]);env.classList.add('open');$('.hint',r).textContent='';burst(b);
      const w=new Promise(x=>setTimeout(x,RM?200:2300));const ok=await start();await w;ok?V.rules():V.gate()};
    const down=e=>{e.preventDefault();if(done)return;t0=performance.now();b.classList.add('hold');const f=n=>{const p=Math.min(1,(n-t0)/950);b.style.setProperty('--p',p);if(p<1)raf=requestAnimationFrame(f);else open()};raf=requestAnimationFrame(f)};
    const up=()=>{if(done)return;cancelAnimationFrame(raf);b.classList.remove('hold');if(+b.style.getPropertyValue('--p')>.02)$('.hint',r).textContent='Почти. Подержи чуть дольше';b.style.setProperty('--p',0)};
    b.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave'].forEach(x=>b.addEventListener(x,up));b.addEventListener('contextmenu',e=>e.preventDefault());
    b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});b.addEventListener('click',e=>{if(e.detail===0)open()});
  }});
async function start(){
  try{const s=await api('/start',{ua:UA});Live.set(s);S=s;keepKey(KEY,'Корзинка');Live.go('');return true}
  catch(e){if(e.code)return false;local=true;const t=localDay(Date.now());S={today:t,started:t,deadline:addMonths(t,3),max:3,over:false,orders:[],wishes:[],items:BASE.map(([id,n,d,s,left])=>({id,n,d,s,pic:id,qty:left,left}))};save(':local',S);return true}
}
// запас на случай, если сервер недоступен: сайт работает, а заказ уходит обычным сообщением
const BASE=[['kinder','Киндер шоколад','восемь палочек','sweet',1],['bueno','Киндер Буэно','хрустит и тает','sweet',1],['choco','Большая шоколадка','самая большая','sweet',1],['lays','Лейс','сметана и зелень','salty',1],['seeds','Сан Саныч','под долгий разговор','salty',1],['sushi','Суши','целый сет','salty',2],['mandarin','Мандарины','сладкие','fresh',1],['apple','Яблоки','хрустящие','fresh',1],['juice','Персиковый сок','холодный','drink',1],['cola','Кока-кола','с пузырьками','drink',1],['film','Фильм вместе','выбираешь ты','us',3]];

V.rules=()=>show('rules',`<div class="grow"></div><div class="bk mini" aria-hidden="true">${basket(['kinder','lays','juice'])}</div>
  <h1 class="up">Это твоя корзинка</h1><p class="lead up" style="--i:1">Три месяца она твоя. Выбирай вкусности и день, остальное сделаю я.</p>
  <ul class="rules up" style="--i:2"><li><b>3</b><span>вкусности помещаются в корзинку за раз. Потом собирай новую</span></li><li><b>1</b><span>раз можно взять каждую, а суши целых два</span></li><li><b>+</b><span>пиши, чего не хватает, и я добавлю</span></li></ul>
  <p class="fine up" style="--i:3">Корзинка открыта до ${dayMonth(S.deadline)}. Я вижу, что ты здесь выбираешь и когда заходишь.</p>
  <button class="btn up" style="--i:3" id="go">Открыть корзинку</button>`,{after:r=>$('#go',r).onclick=()=>APP||local?main('basket'):V.install()});
V.install=()=>show('install',`<div class="grow"></div><img class="ico up" src="img/icon-192.png" alt=""><h1 class="up">Забери корзинку к себе</h1><p class="lead up" style="--i:1">Поставь её на экран телефона. Будет обычное приложение, и записка больше не понадобится.</p>
  <ol class="steps up" style="--i:2"><li>Нажми <b>«Поделиться»</b> в Safari</li><li>Выбери <b>«На экран Домой»</b></li><li>Открой «Корзинку» с иконки</li></ol><div class="grow"></div><button class="btn ghost up" style="--i:3" id="go">Сделаю потом</button>`,{after:r=>$('#go',r).onclick=()=>main('basket')});
V.gate=(asked=false)=>show('gate',`<h1 class="up">Корзинка уже открыта</h1><div class="bk mini up" style="--i:1">${basket([])}</div><p class="lead up" style="--i:1" id="gt">${asked?'Я уже знаю, что ты стучишься. Сейчас пущу.':'Если это ты с другого телефона, попроси меня впустить. Это один раз.'}</p><button class="btn up" style="--i:2;margin-top:26px" id="go" ${asked?'hidden':''}>Впусти меня</button>`,{cls:'env-scr',push:false,after:r=>{
  const wait=async()=>{if(cur!=='gate')return;try{const h=await api('/hello');if(h.who==='her'){keepKey(KEY,'Корзинка');return enter()}}catch{}setTimeout(wait,4000)};
  $('#go',r).onclick=async e=>{e.target.disabled=true;try{await api('/ask',{ua:UA});keepKey(KEY,'Корзинка');$('#gt',r).textContent='Я уже знаю, что ты стучишься. Сейчас пущу.';e.target.hidden=true;wait()}catch(x){e.target.disabled=false;toast(x.code===429?'Слишком много попыток. Напиши мне':'Нет связи, попробуй ещё раз')}};if(asked)wait()}});

// ——— вкладки ———
const basket=l=>`<img class="b1" src="img/basket_b.webp" alt="">${[0,1,2].map(k=>l[k]?`<button class="bi" style="--k:${k};--n:${l.length}" data-rm="${l[k]}" aria-label="Убрать: ${esc(S?.items?.find(x=>x.id===l[k])?.n||'')}"><img src="${pic(S?.items?.find(x=>x.id===l[k])?.pic||l[k])}" alt=""></button>`:'').join('')}<img class="b2" src="img/basket_f.webp" alt="">`;
const STAT={new:'Загадано, я уже знаю',ok:'Уже готовлю',done:'Было вкусно'},WST={new:'Я уже думаю, где достать',added:'Уже в корзинке',later:'Чуть позже'};
const MONTHLEFT=()=>Math.max(0,diffDays(S.today,S.deadline));
const tile=i=>`<button class="it" data-i="${i.id}" style="--c:${COLOR[i.pic]||COLOR.bag}" aria-pressed="${C.items.includes(i.id)}" ${i.left?'':'disabled'}><img src="${pic(i.pic)}" alt="" loading="lazy"><b>${esc(i.n)}</b><small>${i.left?esc(i.d):'уже взяла'}</small>${i.left>1?`<em>ещё ${i.left}</em>`:i.ms&&i.left&&Date.now()-i.ms<12096e5?'<em>новое</em>':''}<span class="ck">${IC.ok}</span></button>`;
function basketHTML(){const d=MONTHLEFT(),shop=addDays(S.today,1)<=S.deadline;
  return`<h1>${C.items.length?'Собираем':'Чего хочется?'}</h1><p class="lead">${C.items.length===S.max?'Корзинка полная. Осталось выбрать день.':`До ${dayMonth(S.deadline)} бери что хочешь. Каждую вкусность по разу, суши дважды.`}</p>
  <div class="bk">${basket(C.items)}</div><p class="cnt">${C.items.length?C.items.map(i=>esc(it(i).n)).join(', '):'Сюда помещается три вкусности'}</p>
  ${Object.entries(SHELF).map(([s,t])=>{const l=S.items.filter(i=>i.s===s&&i.qty>0).sort((a,b)=>!a.left-!b.left);return l.length?`<h2 class="sec">${t}</h2><div class="shelf" data-sh="${s}">${l.map(tile).join('')}</div>`:''}).join('')}
  <h2 class="sec">Чего не хватает?</h2><p class="lead" style="margin:0 0 14px">Напиши, что ещё положить. Можно что-то полезное.</p>
  <form class="wf"><input id="wish" maxlength="120" placeholder="Например, нектарины" aria-label="Чего не хватает" enterkeyhint="send"><button class="btn">Хочу</button></form>
  <ul class="wl">${S.wishes.slice(0,8).map(w=>`<li><b>${esc(w.body)}</b><small class="${w.status}">${WST[w.status]}</small></li>`).join('')}</ul>
  ${local?'':pushCard('Узнаешь, когда я отвечу или положу в корзинку новенькое.')}
  ${C.items.length&&shop?`<div class="bar"><div class="th">${C.items.length} из ${S.max}</div><button class="btn" id="go">Выбрать день</button></div>`:''}`}
function ordersHTML(){const l=[...S.orders].sort((a,b)=>(a.status==='done')-(b.status==='done')||(a.day<b.day?-1:1)),d=MONTHLEFT();
  return`<h1>Твои вкусные дни</h1><p class="lead">${l.length?`Корзинка открыта ещё ${d} ${plural(d,'день','дня','дней')}, до ${dayMonth(S.deadline)}.`:'Пока пусто. Собери первую корзинку, и здесь появится день.'}</p>
  <div style="margin-top:22px">${l.map(o=>`<div class="ord"><div class="r"><div class="p">${o.items.map(i=>`<img src="${pic(i.pic,1)}" alt="">`).join('')}</div></div><b>${cap(longDay(o.day))}</b><small>${names(o.items)}${o.film?`. Фильм: ${esc(o.film)}`:''}, ${PARTS[o.part]}</small><span class="st">${STAT[o.status]}</span>${o.status==='new'&&!local?`<button class="lk" data-cancel="${o.id}">Передумала</button>`:''}</div>`).join('')}</div>
  ${l.length?'':`<button class="btn" style="margin-top:8px" data-tab="basket">К корзинке</button>`}<p class="fine" style="margin-top:28px">Я вижу, что ты здесь выбираешь и когда заходишь.</p>`}
function main(t='basket',push=true){
  if(S.over)return over();const sw=cur!=='main'||t!==tab;tab=t;Live.tab=t;
  if(sw){if(cur!=='main'&&cur)history[push?'pushState':'replaceState']({s:'main'},'');else history.replaceState({s:'main'},'');cur='main';lastKey='';document.body.classList.remove('kb');
    app.innerHTML=(ROOM==='test'?'<div class="proba">Проба</div>':'')+`<div id="tab" class="${t==='chat'?'':'pg fade'}"></div><div id="nav"></div>`;scrollTo(0,0);
    if(t==='chat'){if(local)$('#tab').innerHTML='<div class="pg"><h1>Мы вдвоём</h1><p class="lead">Сейчас нет связи. Напиши мне обычным сообщением.</p></div>';else Chat.mount($('#tab'))}if(!local)Live.kick()}
  paint();
}
function paint(force){
  if(cur!=='main')return;if(S.over)return over();const n=tab==='chat'?0:Live.unread(),nav=tabbar([['basket','Корзинка','basket'],['chat','Чат','chat',n],['orders','Мои дни','list']],tab);if($('#nav').dataset.k!==nav){$('#nav').dataset.k=nav;$('#nav').innerHTML=nav}
  if(tab==='chat')return;C.items=C.items.filter(i=>it(i)?.left>0);
  const key=JSON.stringify([S.items,S.orders,S.wishes,S.today,C.items,Push.on,tab]);if(key===lastKey&&!force)return;if(!force&&document.activeElement?.id==='wish')return;lastKey=key;
  const r=$('#tab'),sc=Object.fromEntries($$('.shelf',r).map(e=>[e.dataset.sh,e.scrollLeft])),w=$('#wish')?.value||'';
  r.innerHTML=tab==='basket'?basketHTML():ordersHTML();$$('.shelf',r).forEach(e=>e.scrollLeft=sc[e.dataset.sh]||0);if($('#wish'))$('#wish').value=w;
}
function toggle(i,el){const on=C.items.includes(i);if(!on&&C.items.length>=S.max)return toast('Корзинка полная. Закажи её и собирай следующую');
  if(!on)burst(el.querySelector('.ck')||el,10);C.items=on?C.items.filter(x=>x!==i):[...C.items,i];navigator.vibrate?.(8);keep();log(on?'drop':'pick',it(i).n);paint(true);const b=$('.bk .bi:last-of-type');if(!on&&b)b.classList.add('new')}
app.addEventListener('click',async e=>{if(cur!=='main')return;const t=e.target.closest('[data-i],[data-rm],.bar #go,[data-cancel]');if(!t)return;
  if(t.dataset.i)toggle(t.dataset.i,t);else if(t.dataset.rm)toggle(t.dataset.rm,t);else if(t.id==='go')V.day();
  else if(confirm('Отменить этот вкусный день? Вкусности вернутся в корзинку.')){t.disabled=true;try{Live.set(await api('/cancel',{id:t.dataset.cancel}))}catch{t.disabled=false;toast('Нет связи, попробуй ещё раз')}}});
app.addEventListener('submit',async e=>{if(!e.target.matches('.wf'))return;e.preventDefault();const i=$('#wish'),b=i.value.trim();if(!b)return i.focus();i.value='';i.blur();
  if(local)return toast('Сейчас нет связи. Напиши мне обычным сообщением');try{const s=await api('/wish',{id:uid(),body:b});Live.set(s);burst($('.wl'),16);toast('Передал. Постараюсь достать')}catch(x){i.value=b;toast(x.code===409?'Дай мне сначала достать прошлые':'Нет связи, попробуй ещё раз')}});

// ——— заказ ———
V.day=(push=true)=>{if(!C.items.length)return main('basket',push);const min=addDays(S.today,1),max=S.deadline;if(C.day&&(C.day<min||C.day>max))C.day='';let m=(C.day||min).slice(0,7);log('day');
  show('day',`${top_('Когда')}<h1 class="up">Какой день сделать вкусным?</h1><div class="cal up" style="--i:1"></div>
  <div class="seg up" style="--i:2" role="group" aria-label="Время">${[['day','Днём'],['evening','Вечером'],['any','Всё равно']].map(([k,t])=>`<button data-p="${k}" aria-pressed="${C.part===k}">${t}</button>`).join('')}</div>
  ${C.items.includes('film')?`<label><span>Что смотрим?</span><input data-f="film" maxlength="120" placeholder="Название или «выбери сам»" value="${esc(C.film)}"></label>`:''}
  <label><span>Пара слов мне, если хочешь</span><textarea data-f="note" rows="2" maxlength="300" placeholder="Например: и обнять покрепче">${esc(C.note)}</textarea></label>
  <div class="grow"></div><button class="btn" id="go" style="margin-top:26px">Дальше</button>`,{push,after:r=>{
    const cal=$('.cal',r),draw=()=>{const first=m+'-01',off=(utc(first).getUTCDay()+6)%7,n=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate();
      cal.innerHTML=`<header><button data-g="-1" aria-label="Прошлый месяц" ${m<=min.slice(0,7)?'disabled':''}>${IC.back}</button><b>${fmt(first,{month:'long'}).replace(/^./,c=>c.toUpperCase())} ${m.slice(0,4)}</b><button data-g="1" aria-label="Следующий месяц" ${m>=max.slice(0,7)?'disabled':''}>${IC.next}</button></header><div class="days">${['пн','вт','ср','чт','пт','сб','вс'].map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:n},(_,k)=>{const d=`${m}-${String(k+1).padStart(2,'0')}`;return`<button data-d="${d}" aria-label="${dayMonth(d)}" aria-pressed="${d===C.day}" ${d<min||d>max?'disabled':''}>${k+1}</button>`}).join('')}</div>`;
      $('#go',r).disabled=!C.day;$('#go',r).textContent=C.day?'Дальше':'Выбери день'};draw();
    cal.onclick=e=>{const g=e.target.closest('[data-g]'),d=e.target.closest('[data-d]');if(g){m=addMonths(m+'-01',+g.dataset.g).slice(0,7);draw()}else if(d){C.day=d.dataset.d;keep();navigator.vibrate?.(8);draw()}};
    $$('[data-p]',r).forEach(b=>b.onclick=()=>{C.part=b.dataset.p;keep();$$('[data-p]',r).forEach(x=>x.setAttribute('aria-pressed',x===b))});
    $$('[data-f]',r).forEach(i=>i.oninput=()=>{C[i.dataset.f]=i.value;keep()});$('#go',r).onclick=()=>V.check();
  }})};
const ticket=(o,seal='')=>`<div class="tk big">${seal}<div class="pics">${o.items.map(i=>`<img src="${pic(i.pic)}" alt="">`).join('')}</div><h2>${names(o.items)}</h2>
  <dl><div><dt>Когда</dt><dd>${longDay(o.day)}, ${PARTS[o.part]}</dd></div>${o.film?`<div><dt>Фильм</dt><dd>${esc(o.film)}</dd></div>`:''}${o.note?`<div><dt>Записка</dt><dd>${esc(o.note)}</dd></div>`:''}</dl></div>`;
const order=()=>({...C,items:C.items.map(i=>({id:i,n:it(i).n,pic:it(i).pic})),film:C.items.includes('film')?C.film.trim():'',note:C.note.trim()});
V.check=(push=true)=>{if(!C.items.length||!C.day)return main('basket',push);log('check');show('check',`${top_('Проверь')}<h1 class="up">Всё верно?</h1><div class="up" style="--i:1">${ticket(order())}</div><div class="grow"></div>
  <p class="lead up" style="--i:2;margin:0 0 18px;max-width:none">Отправишь, и можно собирать следующую корзинку.</p><button class="btn up" style="--i:3" id="go">Загадать</button><button class="run up" style="--i:3">Ничего не хочу</button>`,{push,after:r=>{
    const go=$('#go',r),run=$('.run',r),say=['Точно?','Не верю','А если подумать?','Ладно, хочу'];let n=0;go.onclick=()=>send(go);
    run.onclick=()=>{if(n>=say.length){run.hidden=true;return send(go)}run.textContent=say[n++];const w=(r.clientWidth-44-run.offsetWidth)/2;run.style.transform=n>=say.length?'none':`translate(${(n%2?1:-1)*w*(.55+Math.random()*.4)}px,${[4,-5,6][n-1]}px) rotate(${n%2?5:-5}deg)`}}})};
const msg=o=>`Моя корзинка 🧺\n${o.items.map(i=>i.n).join(', ')}\n${longDay(o.day)}, ${PARTS[o.part]}${o.film?`\nФильм: ${o.film}`:''}${o.note?`\n${o.note}`:''}`;
async function send(b){
  if(b.disabled)return;b.disabled=true;b.textContent='Отправляю…';C.id||=uid();keep();const o=order();
  if(!local)try{const s=await api('/order',{...o,items:C.items,id:C.id});C=blank();keep();Live.set(s);S=s;return V.sent(o)}catch(e){
    if(e.code===409){if(e.data.s){S=e.data.s;Live.set(S)}if(e.message==='over')return over();toast(e.message==='day'?'Этот день уже не подходит, выбери другой':'Что-то из этого ты уже взяла');if(e.message==='day'){C.day='';return V.day()}C.id='';keep();return main('basket')}
    if(e.code){b.disabled=false;b.textContent='Загадать';return toast('Не получилось, попробуй ещё раз')}
  }
  b.disabled=false;b.textContent='Отправить мне сообщением';$('.lead',b.parentNode).textContent='Связь барахлит. Отправь мне это обычным сообщением, я всё сделаю.';
  b.onclick=async()=>{const text=msg(o);try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast('Скопировал. Вставь это в сообщение мне');await new Promise(r=>setTimeout(r,1200))}}catch{return}
    if(local){S.orders.push({...o,id:C.id,status:'new',ms:Date.now()});o.items.forEach(i=>it(i.id).left--);save(':local',S)}C=blank();keep();V.sent(o)};
}
V.sent=o=>show('sent',`<div class="grow"></div><h1 class="up">Загадано</h1><p class="lead up" style="--i:1;margin-inline:auto">Я уже знаю. Жди меня ${longDay(o.day)}.</p>${ticket(o,'<img class="stampseal" src="img/seal.webp" alt="">')}<div class="grow"></div><button class="btn" id="go">Мои вкусные дни</button>`,{cls:'sent',after:r=>{$('#go',r).onclick=()=>main('orders');setTimeout(()=>burst($('.stampseal',r),60),RM?0:1050)}});
function over(){if(cur==='over')return;document.body.classList.remove('kb');show('over',`<div class="grow"></div><div class="bk mini up">${basket([])}</div><h1 class="up">Три месяца прошли</h1><p class="lead up" style="--i:1">${S.orders.length?`У нас было ${S.orders.length} ${plural(S.orders.length,'вкусный день','вкусных дня','вкусных дней')}. Корзинка закрылась, а я никуда не делся. Захочешь вкусного, просто скажи.`:'Корзинка закрылась, а я никуда не делся. Захочешь вкусного, просто скажи.'}</p>
  <div class="up" style="--i:2;margin-top:24px">${S.orders.map(o=>`<div class="ord"><b>${dayMonth(o.day)}</b><small>${names(o.items)}</small></div>`).join('')}</div><div class="grow"></div>`,{push:false})}

// золотая пыль и искры
const cv=$('#dust'),cx=cv.getContext('2d');let W,H,D,dots=[],sparks=[],run=false;
function size(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0);dots=Array.from({length:Math.min(46,W/9)},()=>({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.5,s:.08+Math.random()*.22,a:Math.random()*6.3}))}
function frame(){if(document.hidden){run=false;return}cx.clearRect(0,0,W,H);cx.fillStyle='#f0cf8e';
  for(const d of dots){d.y-=d.s;d.a+=.012;d.x+=Math.sin(d.a)*.14;if(d.y<-4){d.y=H+4;d.x=Math.random()*W}cx.globalAlpha=.16+.34*(Math.sin(d.a*2)*.5+.5);cx.beginPath();cx.arc(d.x,d.y,d.r,0,6.3);cx.fill()}
  sparks=sparks.filter(p=>(p.l-=.016)>0);for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.09;p.vx*=.985;cx.globalAlpha=Math.min(1,p.l*1.6);cx.save();cx.translate(p.x,p.y);cx.rotate(p.l*p.w);cx.fillStyle=p.c;cx.fillRect(-p.r,-p.r/2.4,p.r*2,p.r/1.2);cx.restore()}
  cx.globalAlpha=1;requestAnimationFrame(frame)}
const go=()=>{if(!run&&!RM){run=true;cv.style.zIndex=0;requestAnimationFrame(frame)}};
function burst(el,n=46){if(RM||!el)return;const b=el.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;cv.style.zIndex=9;clearTimeout(burst.t);burst.t=setTimeout(()=>cv.style.zIndex=0,1900);
  for(let i=0;i<n;i++){const a=Math.random()*6.3,v=1+Math.random()*(n>20?6.5:2.6);sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:.7+Math.random()*.7,r:1.6+Math.random()*3,w:4+Math.random()*9,c:['#f0cf8e','#d3a255','#fff3d6','#b3243c'][i%4]})}}
addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{go();if(!document.hidden)log('open')});
size();go();

addEventListener('vk:state',()=>{if(local)return paint(true);if(!Live.s)return;S=Live.s;paint()});addEventListener('vk:chat',()=>{if(cur==='main')paint()});
addEventListener('vk:out',()=>{save(':state',null);location.reload()});
function enter(){local=false;Live.go('basket');const f=()=>{if(!Live.s?.started)return;removeEventListener('vk:state',f);S=Live.s;main('basket',false);log('open');Push.check().then(()=>paint())};if(Live.s?.started)f();else addEventListener('vk:state',f)}
(async()=>{
  app.innerHTML='<div class="load"><img src="img/seal-s.webp" alt="Открываю"></div>';
  KEY=keyFromUrl();const known=!!KEY;if(!KEY){KEY=uid().replace(/-/g,'')}save(':key',KEY);
  fetch('img/emblem.svg').then(r=>r.text()).then(t=>{emb=t;const l=$('.letter');if(l)l.innerHTML=t}).catch(()=>{});
  if(known&&Live.s?.started){keepKey(KEY,'Корзинка');return enter()} // уже своя: открывается сразу, обновится следом
  try{const h=await api('/hello');if(h.who==='her'){keepKey(KEY,'Корзинка');return enter()}if(h.started)return V.gate(h.asked);Live.s=S=null;V.env()}
  catch{const l=load(':local',null);if(l){local=true;S={...l,today:localDay(Date.now())};S.over=S.today>S.deadline;main('basket',false)}else V.env()}
})();
