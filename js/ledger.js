import {parseTime,tok,joinTok} from './times.js';
const $=i=>document.getElementById(i);
let lang='en',theme=null;
try{lang=(localStorage.getItem('lang')||navigator.language).startsWith('ro')?'ro':'en';theme=localStorage.getItem('mode')}catch(e){}
const L=(en,ro)=>lang==='ro'?ro:en;
const loc=()=>lang==='ro'?'ro-RO':'en-GB';
const RO={"Year in Pixels":"Anul în pixeli","A day":"O zi","Projects":"Proiecte","New project":"Proiect nou","Deadline (optional)":"Termen (opțional)","Add project":"Adaugă proiectul","Quick bar: type the project’s name, a colon, then the task.":"În bara rapidă: numele proiectului, două puncte, apoi sarcina.","Tap a category to see its entries.":"Apasă pe o categorie ca să vezi înregistrările.","Remove Ledger’s access at Google":"Retrage accesul Ledger din Google","Plan a time":"Planifică o oră","Bring in a backup":"Adu o copie de rezervă","Paste the text from Copy full backup. It replaces everything in this Ledger, on all your devices.":"Lipește textul din Copiază toate datele. Înlocuiește tot ce e în acest Ledger, pe toate dispozitivele tale.","Backup text":"Textul copiei","Replace with this backup":"Înlocuiește cu această copie","This device":"Acest dispozitiv","Lock it if someone else uses this device. Your passphrase opens it again.":"Blochează-l dacă îl folosește și altcineva. Fraza secretă îl deschide din nou.","Lock this device":"Blochează dispozitivul","Sign out":"Ieși din cont","Monthly income: 100 less":"Venit lunar: minus 100","Monthly income: 100 more":"Venit lunar: plus 100","Monthly spending: 100 less":"Cheltuieli lunare: minus 100","Monthly spending: 100 more":"Cheltuieli lunare: plus 100","Subscriptions":"Abonamente","Coming back to you":"Bani care se întorc","+ Add a subscription":"+ Adaugă un abonament","Name, such as Bus pass":"Nume, de exemplu Abonament autobuz","Subscription name":"Numele abonamentului","Price a month":"Preț pe lună","Billing day, 1 to 31":"Ziua plății, 1-31","Billing day":"Ziua plății","Category":"Categorie","Money back %":"Bani înapoi %","Money back, percent":"Bani înapoi, procent","Who sends it back":"Cine îți dă înapoi","Add subscription":"Adaugă abonament","Shows events from your calendars in Your day. Ledger only reads your calendar. To add a task there, tap it and choose Add to Google Calendar.":"Arată evenimentele din calendarele tale la Ziua ta. Aplicația doar citește calendarul. Ca să adaugi o sarcină acolo, apasă pe ea și alege Adaugă în Google Calendar.","Show events":"Arată evenimentele","Off":"Oprit","Timed tasks and events":"Sarcini cu oră și evenimente","Learn":"Învăț","This is savings":"Sunt economii","Accounts":"Conturi","Debts":"Datorii","Your money":"Banii tăi","Add where your money sits. Entries you type from then on move the balance.":"Adaugă unde îți sunt banii. Ce notezi de acum înainte schimbă soldul.","Start with cash in RON, MDL and EUR":"Începe cu cash în RON, MDL și EUR","Add an account":"Adaugă un cont","Name, such as Revolut":"Nume, de exemplu Revolut","Account name":"Numele contului","Bank account":"Cont bancar","Cash":"Numerar","Currency":"Moneda","What is in it now":"Cât este în el acum","Balance now":"Sold acum","Add account":"Adaugă cont","Move or exchange":"Mută sau schimbă","From":"Din","To":"În","Amount":"Suma","Amount received":"Suma primită","Move money":"Mută banii","Faster: type 500 > cash or 500 ron > 100 eur in the bar below.":"Mai rapid: scrie 500 > cash sau 500 ron > 100 eur în bara de jos.","Recent moves":"Mutări recente","I owe":"Datorez","Owed to me":"Mi se datorează","Add a debt":"Adaugă o datorie","Who owes":"Cine datorează","Person":"Persoana","Account":"Cont","Due date (optional)":"Termen (opțional)","Note (optional)":"Notă (opțional)","Save debt":"Salvează datoria","Settled":"Achitate","Now":"Acum","Next":"Urmează","Done":"Gata","Your book":"Cartea ta","Your subject":"Subiectul tău","Add to your list":"Adaugă în listă","Title or topic":"Titlu sau subiect","Why do you want it? (one line, optional)":"De ce o vrei? (un rând, opțional)","Why":"De ce","Goal it serves":"Obiectivul pe care îl ajută","Add to Next":"Adaugă la Urmează","To learn":"De învățat","Finished":"Terminate","Dropped":"Abandonate","Your year":"Anul tău","Finished projects":"Proiecte terminate","Journey":"Parcurs","Show":"Arată","All":"Tot","Books":"Cărți","Projects":"Proiecte","Skills":"Abilități","Year":"An","+ Add to your journey":"+ Adaugă în parcurs","Type":"Tip","Book":"Carte","Project":"Proiect","Skill":"Abilitate","Title or name":"Titlu sau nume","Finished on":"Terminat pe","I'm still reading it":"Încă o citesc","One thing you took from it (optional)":"Un lucru cu care ai rămas (opțional)","Takeaway":"Ce ai reținut","Save":"Salvează","Reading now":"Citești acum","Ready to add":"Gata de adăugat","Your bookshelf":"Biblioteca ta","Timeline":"Cronologie","Today":"Azi","Settings":"Setări","Appearance":"Aspect","Language":"Limbă","Theme":"Temă","Auto":"Automat","Light":"Luminos","Dark":"Întunecat","Streaks, last 28 days":"Serii, ultimele 28 de zile","Edit habits":"Editează obiceiurile","Edit skills":"Editează abilitățile","Change limits":"Schimbă limitele","Skills and weekly hours":"Abilități și ore pe săptămână","Your data":"Datele tale","Copy it to keep a backup or open it in a spreadsheet.":"Copiază-le ca rezervă sau ca să le deschizi într-un tabel.","Copy money as CSV":"Copiază banii ca CSV","Copy full backup":"Copiază toate datele","Money":"Bani","Work":"Muncă","Growth":"Progres","Review":"Bilanț","Loading your entries…":"Se încarcă datele…","Pick a day":"Alege o zi","Previous week":"Săptămâna anterioară","Next week":"Săptămâna următoare","Spending and study":"Cheltuieli și studiu","Past 8 weeks":"Ultimele 8 săptămâni","Tap a week to see its days.":"Apasă pe o săptămână ca să-i vezi zilele.","45 food, 2h python, 14:00 gym":"45 mâncare, 2h python, 14:00 sală","Quick entry: money, study hours or a task":"Adăugare rapidă: bani, ore de studiu sau o sarcină","Add":"Adaugă","Your week":"Săptămâna ta","Habits":"Obiceiuri","Manage habits and streaks":"Gestionează obiceiurile și seriile","New habit":"Obicei nou","Goal this habit serves":"Obiectivul acestui obicei","Add habit":"Adaugă obicei","Your day":"Ziua ta","Timed tasks":"Sarcini cu oră","Tasks":"Sarcini","Decisions to check":"Decizii de verificat","Month":"Luna","Income":"Venituri","Spent":"Cheltuit","Left":"Rămas","Where the month's money went":"Unde s-au dus banii luna asta","Monthly limits (RON)":"Limite lunare (RON)","How long would your savings last?":"Cât ți-ar ajunge economiile?","Savings now":"Economii acum","Monthly income":"Venit lunar","Monthly spending":"Cheltuieli lunare","Entries this month":"Înregistrări luna asta","Pipeline":"Oportunități","Project or opportunity":"Proiect sau oportunitate","Next step":"Pasul următor","Due date":"Termen","Leave out confidential client or employer details.":"Nu trece detalii confidențiale despre clienți sau angajator.","Hours this week, planned and actual":"Ore săptămâna asta, planificate și lucrate","New skill":"Abilitate nouă","Hours a week":"Ore pe săptămână","Target hours a week":"Ore-țintă pe săptămână","Add skill":"Adaugă abilitate","Study hours, last 8 weeks":"Ore de studiu, ultimele 8 săptămâni","Goals":"Obiective","A goal, such as finish an LBO model":"Un obiectiv, de exemplu un model LBO terminat","New goal":"Obiectiv nou","Goal date":"Data obiectivului","Add goal":"Adaugă obiectiv","What each habit is for":"La ce servește fiecare obicei","Your week on one line":"Săptămâna ta pe o linie","Each point is how far you are this week, from 0 to 100%.":"Fiecare punct arată unde ești săptămâna asta, de la 0 la 100%.","Last week's decisions":"Deciziile de săptămâna trecută","Three decisions for next week":"Trei decizii pentru săptămâna viitoare","Decision journal":"Jurnal de decizii","What did you decide?":"Ce ai decis?","Decision":"Decizie","Why, and what do you expect to happen?":"De ce și ce te aștepți să se întâmple?","Reason and expectation":"Motiv și așteptare","Check it on":"Verifică pe","How sure are you?":"Cât de sigur ești?","Save decision":"Salvează decizia","How good is your judgement?":"Cât de bună e judecata ta?"};
const fixed=[];
{const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while((n=walk.nextNode())){const t=n.textContent.trim();if(RO[t]){const node=n,o=node.textContent;fixed.push(()=>node.textContent=lang==='ro'?o.replace(t,RO[t]):o)}}
document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>['placeholder','aria-label'].forEach(a=>{const o=e.getAttribute(a);if(RO[o])fixed.push(()=>e.setAttribute(a,lang==='ro'?RO[o]:o))}))}
const ICON={house:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',home:'<path d="M5 4h14v16H5zM5 9h14M9 2v4M15 2v4M9 14l2 2 4-4"/>',money:'<path d="M3 7h18v12H3zM3 7l12-3v3M16 13h2"/>',work:'<path d="M3 8h18v12H3zM8 8V5h8v3M3 13h18"/>',growth:'<path d="M4 19l5-6 4 3 7-9M15 7h5v5"/>',review:'<path d="M12 3a9 9 0 1 0 9 9M12 3v9l6-6"/>',habit:'<path d="M17 3l3 3-3 3M20 6H9a5 5 0 0 0-5 5M7 21l-3-3 3-3M4 18h11a5 5 0 0 0 5-5"/>',goal:'<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',food:'<path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-3 2-3 8 0 10v8"/>',transport:'<path d="M5 17V6h14v11M5 11h14M8 17v3M16 17v3M5 17h14"/>',bills:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',health:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',learning:'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',fun:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',other:'<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',salary:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>'};
const icon=(n)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICON[n]||ICON.other)+'</svg>';
const chip=n=>{const x=document.createElement('span');x.className='ic';x.innerHTML=icon(n);return x};
document.querySelectorAll('[data-icon]').forEach(h=>h.prepend(chip(h.dataset.icon)));
document.querySelectorAll('[data-fill]').forEach(x=>x.innerHTML=icon(x.dataset.fill));
function silk(lines){
  const x=document.createElementNS('http://www.w3.org/2000/svg','svg');x.setAttribute('class','silk');x.setAttribute('viewBox','0 0 400 200');x.setAttribute('preserveAspectRatio','none');x.setAttribute('aria-hidden','true');
  x.innerHTML=Array.from({length:lines},(_,i)=>{const p=Array.from({length:41},(_,k)=>{const u=k/40;return (u*400).toFixed(0)+','+(60+i*5+Math.sin(u*4.2+i*.17)*38+Math.sin(u*9-i*.11)*9-u*30).toFixed(1)}).join(' ');return `<polyline points="${p}" stroke="currentColor" stroke-width=".7" opacity="${(.12+.3*Math.sin(Math.PI*i/lines)).toFixed(2)}" vector-effect="non-scaling-stroke"/>`}).join('');
  return x;
}
document.querySelector('header').prepend(silk(18));document.body.prepend(silk(30));
const CAT_RO={food:'mâncare',transport:'transport',home:'casă',bills:'facturi',health:'sănătate',learning:'învățare',fun:'distracție',other:'altele',salary:'salariu',income:'venit',left:'rămas'};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const catName=c=>lang==='ro'&&CAT_RO[c]||c;
const plain=w=>w.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const ALIAS={mancare:'food',casa:'home',chirie:'home',facturi:'bills',sanatate:'health',invatare:'learning',distractie:'fun',altele:'other',salariu:'salary',venit:'income'};
const DEFAULT_RO={h1:['Read for 20 minutes','Citit 20 de minute'],h2:['Exercise','Sport'],h3:['Plan tomorrow','Planul de mâine'],modelling:['Modelling','Modelare'],reading:['Markets reading','Lecturi despre piețe']};
const nameOf=x=>lang==='ro'&&DEFAULT_RO[x.id]&&DEFAULT_RO[x.id][0]===x.name?DEFAULT_RO[x.id][1]:x.name;
// a project keeps its status in `stage`: "Won" is shown as Done, and the old "Idea" counts as Active
const STAGE_RO={Active:'Activ',Waiting:'În așteptare',Someday:'Cândva',Won:'Gata',Dropped:'Abandonat'};
const stageName=s=>lang==='ro'?STAGE_RO[s]:s==='Won'?'Done':s;
const stageOf=p=>STAGE_RO[p.stage]?p.stage:'Active';
const RESULT=r=>r==='As expected'?L(r,'Ca așteptat'):L(r,'Altfel decât așteptat');
const AREA_RO={Money:'Bani',Tasks:'Sarcini',Study:'Studiu',Habits:'Obiceiuri'};
const area=n=>lang==='ro'?AREA_RO[n]:n;
const dark=()=>theme==='light'||theme==='dark'?theme==='dark':(document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
function paintMode(){
  document.documentElement.dataset.mode=dark()?'dark':'light';
  const t=theme==='light'||theme==='dark'?theme:'auto';
  document.querySelectorAll('#segTheme button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===t));
}
let openTab='home';
const titleText=()=>openTab==='settings'?L('Settings','Setări'):openTab==='home'&&!isNow()?dayDate(selDay()).toLocaleDateString(loc(),{weekday:'long'}).replace(/^./,c=>c.toUpperCase()):document.querySelector('nav button[data-t="'+openTab+'"]').textContent.trim();
function applyPrefs(){
  document.documentElement.lang=lang;fixed.forEach(f=>f());
  document.querySelectorAll('#segLang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===lang));
  $('gear').setAttribute('aria-label',L('Settings','Setări'));$('title').textContent=titleText();
  paintMode();
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',paintMode);
new MutationObserver(paintMode).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const CATS=['food','transport','home','bills','health','learning','fun','other'];
const DEF={food:1500,transport:400,home:2000,bills:500,health:200,learning:300,fun:500,other:400};
const nowD=new Date(), pad=n=>String(n).padStart(2,'0');
const ym=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const fmt=v=>Math.round(v).toLocaleString(lang==='ro'?'ro-RO':'en-US');
let months={}, set={limits:{...DEF},sav:null,inc:null,spd:null}, col=null, ready=false, month=ym(nowD), sync={state:'loading'};

let cfg={habits:[{id:'h1',name:'Read for 20 minutes'},{id:'h2',name:'Exercise'},{id:'h3',name:'Plan tomorrow'}],skills:[{id:'python',name:'Python',target:4},{id:'modelling',name:'Modelling',target:3},{id:'reading',name:'Markets reading',target:2}]};
let items={}, hours={}, hlog={}, wlog={}, mlog={};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const dkey=d=>ym(d)+'-'+pad(d.getDate());
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const monday=(off=0)=>{const d=new Date();return addDays(d,-((d.getDay()+6)%7)+off*7)};
const weekDays=(off=0)=>Array.from({length:7},(_,i)=>dkey(addDays(monday(off),i)));
const of=p=>Object.entries(items).filter(([k])=>k.startsWith(p+'-')).map(([k,v])=>({...v,key:k})).sort((a,b)=>a.key<b.key?-1:1);
function el(tag,props={},...kids){const x=document.createElement(tag);Object.assign(x,props);x.append(...kids);return x}
const btn=(t,f,label)=>{const b=el('button',{type:'button',textContent:t,onclick:f});if(label)b.ariaLabel=label;return b};
const empty=t=>{const x=el('div',{className:'soft empty'});x.innerHTML='<svg viewBox="0 0 150 44" aria-hidden="true"><polyline points="4,32 40,32 62,10 90,34 116,12 146,12" fill="none" stroke="var(--lb)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="62" cy="10" r="4" fill="var(--card)" stroke="var(--lb)" stroke-width="2.5"/><circle cx="90" cy="34" r="4" fill="var(--card)" stroke="var(--lb)" stroke-width="2.5"/><circle cx="116" cy="12" r="4" fill="var(--card)" stroke="var(--lb)" stroke-width="2.5"/></svg>';x.append(el('div',{textContent:t}));return x};
function guard(){if(!ready)$('note').textContent=L('Still loading your entries. Try again in a moment.','Datele se încă încarcă. Încearcă imediat.');return ready}
function put(k,v){items[k]=v;save(k,v);render()}
function drop(k){delete items[k];col?.remove(k);render()}
const del=(f,label)=>{let armed=false;const b=btn(L('Delete','Șterge'),()=>{if(!armed){armed=true;b.textContent=L('Confirm','Confirmă');return}if(guard())f()},label);return b};
const hoursIn=(days,skill)=>days.reduce((t,k)=>t+(hours[k.slice(0,7)]||[]).filter(e=>dkey(new Date(+k.slice(0,4),+k.slice(5,7)-1,e.day))===k&&(!skill||e.skill===skill)).reduce((a,e)=>a+e.hrs,0),0);
const habitOn=(k,id)=>((hlog[k.slice(0,7)]||{})[+k.slice(8)]||[]).includes(id);
function scores(){
  const wd=weekDays(), today=dkey(new Date()), past=wd.filter(k=>k<=today);
  const spent=ronOnly(months[ym(new Date())]||[]).reduce((a,e)=>a+spendOf(e),0), lim=CATS.reduce((a,c)=>a+(set.limits[c]||0),0);
  const has=(months[ym(new Date())]||[]).length;
  const done=of('t').filter(t=>t.done&&wd.includes(t.done)).length, open=of('t').filter(openToday).length;
  const target=studyTarget(), hrs=hoursIn(wd);
  const hit=past.reduce((a,k)=>a+cfg.habits.filter(h=>habitOn(k,h.id)).length,0), poss=past.length*cfg.habits.length;
  const clip=v=>Math.round(Math.max(0,Math.min(1,v))*100);
  return [
    {n:'Money',v:has&&lim?clip(1-Math.max(0,spent-lim)/lim):0,t:has?L('within limits','în limite'):L('no entries','fără date')},
    {n:'Tasks',v:done+open?clip(done/(done+open)):0,t:done+L(' done',' făcute')},
    {n:'Study',v:target?clip(hrs/target):hrs?100:0,t:+hrs.toFixed(1)+(target?L(' of ',' din ')+target:'')+'h'},
    {n:'Habits',v:poss?clip(hit/poss):0,t:hit+L(' of ',' din ')+poss,hit,poss}];
}
function thread(){
  const sc=scores(),X=i=>80+i*160,Y=v=>150-v*1.2;
  $('thread').innerHTML=`<polyline fill="none" stroke="var(--acc)" stroke-width="3" points="${sc.map((s,i)=>X(i)+','+Y(s.v)).join(' ')}"/>`+sc.map((s,i)=>`<circle cx="${X(i)}" cy="${Y(s.v)}" r="8" fill="var(--card)" stroke="var(--acc)" stroke-width="3"/><text x="${X(i)}" y="${Y(s.v)-16}" text-anchor="middle">${s.v}%</text><text x="${X(i)}" y="178" text-anchor="middle" class="inkt">${area(s.n)}</text><text x="${X(i)}" y="202" text-anchor="middle">${s.t}</text>`).join('');
  $('thread').insertAdjacentHTML('afterbegin',`<polygon fill="var(--sand)" opacity=".6" points="80,150 ${sc.map((s,i)=>X(i)+','+Y(s.v)).join(' ')} 560,150"/>`);
  $('thread').setAttribute('aria-label',sc.map(s=>area(s.n)+' '+s.v+'%').join(', '));
}
let picked=null;
const selDay=()=>picked||dkey(new Date());
const isNow=()=>selDay()===dkey(new Date());
const isPast=()=>selDay()<dkey(new Date());
// money and study typed while a past day is on screen are saved to that day
const entryDay=()=>!$('home').hidden&&isPast()?selDay():dkey(new Date());
const dayDate=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8));
const dayName=k=>dayDate(k).toLocaleDateString(loc(),{weekday:'short',day:'numeric'});
const shortDate=k=>dayDate(k).toLocaleDateString(loc(),{day:'numeric',month:'short'});
const weekFrom=k=>{const d=dayDate(k),m=addDays(d,-((d.getDay()+6)%7));return Array.from({length:7},(_,i)=>dkey(addDays(m,i)))};
const range=days=>{const a=days[0],b=days[6];return (a.slice(0,7)===b.slice(0,7)?+a.slice(8):shortDate(a))+' – '+shortDate(b)};
function pickDay(k){picked=k===dkey(new Date())?null:k;blurField();render()}
function blurField(){if(['INPUT','SELECT'].includes(document.activeElement?.tagName)&&document.activeElement.id!=='q')document.activeElement.blur()}
const shiftWeek=n=>pickDay(dkey(addDays(dayDate(selDay()),n*7)));
function week(){
  const today=dkey(new Date()),sel=selDay(),days=weekFrom(sel),dated=of('t').filter(t=>!t.done&&t.on&&(t.time||t.on>today)).map(t=>t.on);
  gcalSync();
  const busy=new Set([...dated,...days.filter(k=>previews(k).length||gcalOn(k).length)]);
  const had=document.activeElement?.dataset?.day;
  $('week').replaceChildren(...days.map(k=>{const b=el('button',{type:'button',className:busy.has(k)?'has':'',onclick:()=>pickDay(k)},el('span',{textContent:dayDate(k).toLocaleDateString(loc(),{weekday:'short'})}),el('b',{textContent:+k.slice(8)}));
    b.dataset.day=k;if(k===today&&k!==sel)b.dataset.now='1';b.setAttribute('aria-pressed',k===sel);b.setAttribute('aria-label',dayName(k)+(busy.has(k)?L(', has plans',', are planuri'):''));return b}));
  if(had)$('week').querySelector('[data-day="'+had+'"]')?.focus();
  $('weekLabel').textContent=range(days);
  $('toNow').hidden=sel===today;$('toNow').textContent=L('Today','Azi');
  $('title').textContent=titleText();
  $('today').textContent=(openTab==='home'?dayDate(sel):new Date()).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long'});
  $('q').placeholder=openTab==='home'&&isPast()?L('Adding to '+dayName(sel)+': 45 food, call bank','Se adaugă la '+dayName(sel)+': 45 mâncare, sună la bancă'):openTab==='home'&&sel>today?L('Adding to '+dayName(sel)+': call bank, 14:00 gym','Se adaugă la '+dayName(sel)+': sună la bancă, 14:00 sală'):L('45 food, 2h python, fri gym','45 mâncare, 2h python, vineri sală');
}
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
$('prevWeek').onclick=()=>shiftWeek(-1);$('nextWeek').onclick=()=>shiftWeek(1);$('toNow').onclick=()=>pickDay(dkey(new Date()));
{let x=null,y=0,swiped=false;const w=$('week');
w.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;swiped=false},{passive:true});
w.addEventListener('touchend',e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;x=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=true;e.preventDefault();shiftWeek(dx<0?1:-1)}});
w.addEventListener('click',e=>{if(swiped){e.stopPropagation();swiped=false}},true)}
// money, study, habits and tasks of one day
const moneyOn=k=>(months[k.slice(0,7)]||[]).filter(e=>e.day===+k.slice(8));
const spentOn=k=>r2(ronOnly(moneyOn(k)).reduce((a,e)=>a+spendOf(e),0));
const studyOn=k=>(hours[k.slice(0,7)]||[]).filter(e=>e.day===+k.slice(8));
const habitCount=k=>cfg.habits.filter(h=>habitOn(k,h.id)).length;
const doneOn=k=>of('t').filter(t=>t.done===k).length;
const tasksFor=k=>{const today=dkey(new Date());return of('t').filter(t=>k<today?t.done===k||(!t.done&&t.on===k):k===today?openToday(t)||t.done===k:t.on===k)};
function dayLog(){
  const k=selDay();$('dayLog').hidden=!isPast();
  $('home').classList.toggle('other',!isNow());$('home').classList.toggle('future',k>dkey(new Date()));
  $('hero').hidden=!isNow();$('tiles').hidden=$('habitCard').hidden=k>dkey(new Date());
  if(!isPast())return;
  const row=(ic,title,sub,value,go)=>{const i=el('i');i.innerHTML=icon(ic);return el(go?'button':'div',{className:'ent',...(go?{type:'button',onclick:go}:{})},i,el('span',{},title,el('small',{textContent:sub})),el('b',{textContent:value}))};
  const rows=[...moneyOn(k).map(e=>row(e.inc?'salary':e.cat==='home'?'house':e.cat,catName(e.cat),[e.note,e.acc?accName(e.acc):''].filter(Boolean).join(' · '),(e.inc?'+':'−')+money(e.amt)+' '+curOf(e),
      ()=>{month=k.slice(0,7);show('money');setMoney('month');openEnt=e.id;render()})),
    ...of('x').filter(m=>m.date===k).map(m=>{const t=moveText(m);return row(t.ic,t.title,t.sub,t.sum,()=>{month=k.slice(0,7);show('money');setMoney('month')})}),
    ...studyOn(k).map(e=>{const s=cfg.skills.find(x=>x.id===e.skill);return row('learning',s?nameOf(s):L('Study','Studiu'),L('Study','Studiu'),+e.hrs.toFixed(2)+' h')})];
  $('logList').replaceChildren(...(rows.length?rows:[empty(L('Nothing logged this day. Type an amount or hours in the bar to add it here.','Nimic notat în ziua asta. Scrie o sumă sau ore în bară ca să le adaugi aici.'))]));
}
// eight weeks side by side; tap one to list its days
let pastSel=0;
function past(){
  const today=dkey(new Date()),weeks=Array.from({length:8},(_,i)=>weekDays(i-7));
  const sum=(days,f)=>days.filter(k=>k<=today).reduce((a,k)=>a+f(k),0);
  const metrics=[[L('Habits ticked','Obiceiuri bifate'),habitCount],[L('Tasks done','Sarcini făcute'),doneOn],[L('Study hours','Ore de studiu'),k=>hoursIn([k])],[L('Spent (RON)','Cheltuit (RON)'),spentOn]];
  const short=v=>v>=10000?Math.round(v/1000)+'k':v>=1000?+(v/1000).toFixed(1)+'k':String(+v.toFixed(v<10?1:0));
  const had=document.activeElement?.dataset?.wk;
  $('past').replaceChildren(...metrics.flatMap(([name,f],m)=>{
    const values=weeks.map(w=>sum(w,f)),max=Math.max(1,...values);
    return [el('h3',{textContent:name}),el('div',{className:'wk'},...values.map((v,i)=>{
      const off=i-7,bar=el('i');bar.style.height=(v>0?Math.max(3,v/max*48):0)+'px';
      const b=el('button',{type:'button',onclick:()=>{pastSel=off;past()}},el('span',{textContent:short(v)}),el('span',{className:'col'},bar),
        ...(m===3?[el('span',{textContent:off?dayDate(weeks[i][0]).getDate()+'.'+pad(dayDate(weeks[i][0]).getMonth()+1):L('now','acum')})]:[]));
      b.dataset.wk=m+':'+off;b.title=range(weeks[i])+': '+money(v);b.setAttribute('aria-label',name+', '+b.title);b.setAttribute('aria-pressed',off===pastSel);return b}))]}));
  if(had)$('past').querySelector('[data-wk="'+had+'"]')?.focus();
  const days=weeks[pastSel+7];
  const cells=(a)=>a.map(t=>el('span',{textContent:t}));
  $('pastDays').replaceChildren(el('h3',{textContent:range(days)}),
    el('div',{className:'wkd'},...cells([L('Day','Ziua'),L('Habits','Obiceiuri'),L('Tasks','Sarcini'),L('Study','Studiu'),'RON'])),
    ...days.filter(k=>k<=today).map(k=>{const b=el('button',{type:'button',className:'wkd',onclick:()=>{picked=k===today?null:k;show('home');render()}},
      ...cells([dayName(k),habitCount(k)+'/'+cfg.habits.length,doneOn(k),+hoursIn([k]).toFixed(1)+' h',money(spentOn(k))]));return b}));
}
// up to three things that need attention, most urgent first
function attention(){
  const now=new Date(),today=dkey(now),nm=now.getHours()*60+now.getMinutes(),out=[];
  const days=d=>Math.round((Date.parse(today)-Date.parse(d))/864e5);
  const ago=n=>n===1?L('1 day late','întârziat cu o zi'):L(n+' days late','întârziat cu '+n+' zile');
  const toTasks=()=>$('tasks').scrollIntoView({behavior:'smooth',block:'center'});
  // a project is only "late" when you can act on it: one that is waiting asks for a follow up on its check date
  of('p').forEach(p=>{const st=stageOf(p),first=projectTasks(p.key).find(t=>!t.done),step=first?first.name:p.next,go=()=>openProject(p.key);
    if(st==='Waiting'){if(p.check&&p.check<=today)out.push({rank:55,ic:'work',what:p.waitFor?p.name+': '+p.waitFor:p.name,why:p.check===today?L('follow up today','de urmărit azi'):L('follow up since ','de urmărit din ')+shortDate(p.check),go});return}
    if(st!=='Active'||!p.due)return;const n=days(p.due),what=step?p.name+': '+step:p.name;
    if(n>0)out.push({rank:100+n,late:true,ic:'work',what,why:ago(n),go});
    else if(n>=-2)out.push({rank:20+n,ic:'work',what,why:n===0?L('due today','termen azi'):n===-1?L('due tomorrow','termen mâine'):L('due in 2 days','termen în 2 zile'),go})});
  of('t').filter(t=>!t.done&&t.on).map(t=>projectOf(t)?{...t,name:projectOf(t).name+': '+t.name}:t).forEach(t=>{const n=days(t.on);
    if(n===0&&!t.time)out.push({rank:22,ic:'home',what:t.name,why:L('planned for today','planificată azi'),go:toTasks});
    else if(n>0)out.push({rank:90+n,late:true,ic:'home',what:t.name,why:ago(n),go:toTasks});
    else if(n===0&&t.time&&mins(t.time)+(t.mins||30)<nm)out.push({rank:90,late:true,ic:'home',what:t.name,why:L('was planned at ','era la ')+t.time,go:toTasks})});
  debts().filter(d=>d.left>0&&d.due).forEach(d=>{const n=days(d.due);if(n<-3)return;
    out.push({rank:n>0?95+n:40+n,late:n>0,ic:'money',what:(d.dir==='owe'?L('Pay ','Plătește '):L('Get back from ','Recuperează de la '))+d.who+' · '+money(d.left)+' '+d.cur,
      why:n>0?ago(n):n===0?L('due today','termen azi'):n===-1?L('due tomorrow','termen mâine'):L('due in '+-n+' days','termen în '+-n+' zile'),go:()=>{show('money');setMoney('debts')}})});
  const toSubs=()=>{show('money');setMoney('month');$('subsCard').scrollIntoView({block:'center'})};
  of('s').forEach(x=>{const m=ym(now),on=billDay(x,m);if(paidFor(x.key,m))return;const n=days(on);
    // a billing day that had already passed when the subscription was added is not nagged about
    if(n<-2||(x.added&&on<x.added))return;
    out.push({rank:n>0?92+n:35+n,late:n>0,ic:'bills',what:L('Pay ','Plătește ')+x.name+' · '+money(x.amt)+' '+x.cur,why:n>0?ago(n):n===0?L('due today','termen azi'):n===-1?L('due tomorrow','termen mâine'):L('due in 2 days','termen în 2 zile'),go:toSubs})});
  pendingBack().forEach(p=>{const end=p.month+'-'+pad(monthLen(+p.month.slice(0,4),+p.month.slice(5)-1)),n=days(end);if(n<-3)return;
    out.push({rank:n>7?85:28,late:n>7,ic:'money',what:L('Money back','Bani înapoi')+(p.e.owedBy?L(' from ',' de la ')+p.e.owedBy:'')+' · '+money(p.e.owed)+' '+curOf(p.e),why:L('tap Received when it arrives','apasă Primit când ajunge'),go:toSubs})});
  const due=of('j').filter(j=>!j.result&&j.check&&j.check<=today);
  if(due.length)out.push({rank:60,ic:'review',what:due.length===1?due[0].what:L(due.length+' decisions',due.length+' decizii'),why:L('time to check','de verificat'),go:()=>$('dueCard').scrollIntoView({behavior:'smooth',block:'center'})});
  const spent={};ronOnly(months[ym(now)]||[]).forEach(e=>spent[e.cat]=(spent[e.cat]||0)+spendOf(e));
  CATS.forEach(c=>{const v=spent[c]||0,l=set.limits[c]||0;if(!l||v<l*.85)return;
    out.push({rank:(v>l?50:30)+v/l,late:v>l,ic:c==='home'?'house':c,what:catName(c)+' '+fmt(v)+' / '+fmt(l)+' RON',why:v>l?L('over the limit','peste limită'):L('close to the limit','aproape de limită'),go:()=>show('money')})});
  const idx=(now.getDay()+6)%7+1;
  learnItems().filter(x=>x.kind==='skill'&&x.status==='reading').forEach(x=>{const h=hoursIn(weekDays(),x.skill),pace=x.target*idx/7;
    if(h<pace-.25)out.push({rank:25,ic:'learning',what:x.title,why:L(+h.toFixed(1)+' of '+x.target+' h this week',+h.toFixed(1)+' din '+x.target+' h săptămâna asta'),go:()=>{show('learn');setView('now')}})});
  return out.sort((a,b)=>b.rank-a.rank);
}
// when nothing is urgent, still say one concrete thing to do
function suggestion(){
  const now=new Date(),today=dkey(now),dow=now.getDay();
  const open=of('t').filter(openToday),habit=cfg.habits.find(h=>!habitOn(today,h.id));
  const current=learnItems().filter(x=>x.status==='reading'),subject=current.find(x=>x.kind==='skill');
  const scroll=id=>()=>$(id).scrollIntoView({behavior:'smooth',block:'center'});
  const type=()=>$('q').focus();
  if(!of('t').some(t=>openToday(t)||t.done===today))return{ic:'home',what:L('Add a task for today','Adaugă o sarcină pentru azi'),why:L('Type it in the quick entry bar','Scrie-o în bara de adăugare rapidă'),go:type};
  if(open.length)return{ic:'home',what:open[0].name,why:L('Do it, then tick it','Fă-o, apoi bifeaz-o'),go:scroll('tasks')};
  if(habit)return{ic:'habit',what:nameOf(habit),why:L('Do it, then tap it under Habits','Fă-l, apoi apasă-l la Obiceiuri'),go:scroll('chips')};
  if((dow===5||dow===6||dow===0)&&!items['w-'+dkey(monday())]?.d?.some(Boolean))return{ic:'review',what:L('Do your weekly review','Fă bilanțul săptămânii'),why:L('Pick three decisions for next week','Alege trei decizii pentru săptămâna viitoare'),go:()=>show('review')};
  if(!current.length)return{ic:'learning',what:L('Start a book or a subject','Începe o carte sau un subiect'),why:L('Add it or pick one in Learn','Adaugă sau alege una la Învăț'),go:()=>{show('learn');setView('next')}};
  if(!(months[ym(now)]||[]).length)return{ic:'money',what:L('Log an expense','Notează o cheltuială'),why:L('Type 45 food in the quick entry bar','Scrie 45 mâncare în bara de adăugare rapidă'),go:type};
  if(subject)return{ic:'learning',what:L('Study '+subject.title+' for 30 minutes','Studiază '+subject.title+' 30 de minute'),why:L('Then type 30m '+subject.title.toLowerCase(),'Apoi scrie 30m '+subject.title.toLowerCase()),go:type};
  return{ic:'home',what:L('Plan your next task','Plănuiește următoarea sarcină'),why:L('Type it in the quick entry bar','Scrie-o în bara de adăugare rapidă'),go:type};
}
function focus(){
  const all=attention(),list=all.length?all.slice(0,3):[suggestion()];
  $('advice').textContent=all.length>3?L((all.length-3)+' more can wait.','Încă '+(all.length-3)+' pot aștepta.'):all.length?'':L('Nothing urgent right now.','Nimic urgent acum.');
  if($('focus').contains(document.activeElement))return;
  $('focus').setAttribute('aria-label',L('Next step','Pasul următor'));
  $('focus').replaceChildren(...list.map((a,n)=>el('button',{type:'button',className:(n?'':'step ')+(a.late?'late':''),onclick:a.go},chip(a.ic),el('span',{},...(n?[]:[el('span',{className:'soft',textContent:L('Next step:','Pasul următor:')})]),el('b',{textContent:a.what}),el('span',{className:'soft',textContent:a.why})),el('span',{className:n?'soft':'',textContent:'›',ariaHidden:'true'}))));
}
function overview(){
  const sc=scores(),total=Math.round(sc.reduce((a,s)=>a+s.v,0)/sc.length),C=302;
  $('ring').innerHTML=`<circle cx="56" cy="56" r="48" fill="none" stroke="var(--line)" stroke-width="11"/><circle cx="56" cy="56" r="48" fill="none" stroke="var(--acc)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${total/100*C} ${C}" opacity="${total?1:0}" transform="rotate(-90 56 56)"/><text x="56" y="66" text-anchor="middle" class="score">${total}</text>`;
  $('ring').setAttribute('aria-label',L('Week score '+total+' out of 100','Scorul săptămânii '+total+' din 100'));
  $('headline').textContent=total>=75?L('Great week','Săptămână excelentă'):total>=50?L('Good week so far','Săptămână bună'):total>=25?L('Building up','Prinzi ritm'):L('Fresh start','Un nou început');
  focus();
  const now=new Date(),today=dkey(now),m=ronOnly(months[ym(now)]||[]),left=m.reduce((a,e)=>a+(e.inc?e.amt:-e.amt),0);
  const todays=of('t').filter(t=>t.done===today||openToday(t)),done=todays.filter(t=>t.done).length;
  const hrs=hoursIn(weekDays()),target=studyTarget();
  const tile=(tab,ic,name,big,sub,viz)=>{const v=el('span');v.innerHTML='<svg class="viz" viewBox="0 0 140 34" preserveAspectRatio="none" aria-hidden="true">'+viz+'</svg>';
    return el('button',{type:'button',onclick:()=>tab==='home'||tab==='habitCard'?$(tab==='home'?'tasks':tab).scrollIntoView({behavior:'smooth',block:'center'}):show(tab)},el('span',{className:'top'},el('span',{className:'soft',textContent:name}),chip(ic)),el('b',{textContent:big}),el('span',{className:'soft',textContent:sub}),v)};
  const bars=list=>list.map((v,i)=>`<rect x="${i*20+3}" y="0" width="14" height="34" rx="4" fill="var(--line)"/><rect x="${i*20+3}" y="${34-v*34}" width="14" height="${v*34}" rx="4" fill="var(--acc)"/>`).join('');
  // spending so far this month, day by day
  let run=0;const perDay=Array.from({length:now.getDate()},(_,i)=>Math.max(0,run+=m.filter(e=>e.day===i+1).reduce((a,e)=>a+spendOf(e),0)));
  const top=Math.max(1,...perDay),pts=[0,...perDay].map((v,i)=>(i/perDay.length*134+3).toFixed(1)+','+(30-v/top*26).toFixed(1)).join(' ');
  const spark=`<polygon points="3,34 ${pts} 137,34" fill="var(--sand)"/><polyline points="${pts}" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  const wd=weekDays(),dayHours=wd.map(k=>hoursIn([k])),mh=Math.max(1,...dayHours);
  const dots=todays.slice(0,14).map((t,i)=>`<rect x="${i%7*20+3}" y="${i>6?19:1}" width="14" height="14" rx="7" fill="${t.done?'var(--acc)':'var(--line)'}"/>`).join('');
  if(!isNow()){
    const k=selDay(),list=tasksFor(k),got=doneOn(k),h=hoursIn([k]),n=habitCount(k),sp=spentOn(k);
    const meter=v=>`<rect x="0" y="13" width="140" height="8" rx="4" fill="var(--line)"/><rect x="0" y="13" width="${Math.min(1,v)*140}" height="8" rx="4" fill="var(--acc)"/>`;
    $('tiles').replaceChildren(
      tile('money','money',L('Spent','Cheltuit'),money(sp),L('RON that day','RON în ziua aceea'),''),
      tile('learn','learning',L('Study','Studiu'),+h.toFixed(1)+' h',L('that day','în ziua aceea'),''),
      tile('habitCard','habit',L('Habits','Obiceiuri'),String(n),L('of '+cfg.habits.length+' that day','din '+cfg.habits.length+' în ziua aceea'),meter(cfg.habits.length?n/cfg.habits.length:0)),
      tile('home','home',L('Tasks','Sarcini'),String(got),L('of '+list.length+' done','din '+list.length+' făcute'),meter(list.length?got/list.length:0)));
    return;
  }
  const f=flowOf(ym(now));
  $('tiles').replaceChildren(
    f?tile('money','money',L('Money left','Bani rămași'),fmt(f.end),L('RON in ','RON în ')+f.where+otherMoney().map(([c,v])=>' · '+signed(v)+' '+c).join(''),spark):
    tile('money','money',m.length?(left<0?L('Over income','Peste venit'):L('Money left','Bani rămași')):L('Money','Bani'),m.length?fmt(Math.abs(left)):'0',m.length?L('RON this month','RON luna asta'):L('no entries yet','încă nimic notat'),spark),
    tile('learn','learning',L('Study','Studiu'),+hrs.toFixed(1)+' h',target?L('of '+target+' h this week','din '+target+' h săptămâna asta'):L('pick a subject in Learn','alege un subiect la Învăț'),bars(dayHours.map(h=>h/mh))),
    tile('review','habit',L('Habits','Obiceiuri'),String(sc[3].hit),L('of '+sc[3].poss+' this week','din '+sc[3].poss+' săptămâna asta'),bars(wd.map(k=>cfg.habits.length?cfg.habits.filter(h=>habitOn(k,h.id)).length/cfg.habits.length:0))),
    tile('home','home',L('Tasks','Sarcini'),String(done),L('of '+todays.length+' done today','din '+todays.length+' făcute azi'),dots));
}
const mins=t=>{const [h,m]=t.split(':');return h*60+ +m};
const hhmm=n=>pad(Math.floor(n/60)%24)+':'+pad(n%60);
const span=(time,len)=>time+' – '+hhmm(mins(time)+len);
const DUR=[15,30,45,60,90,120,150,180,240,300,360,480,600,720];
const durText=n=>n<60?n+' min':+(n/60).toFixed(2)+' h';
const patch=(key,change)=>{if(guard()&&items[key])put(key,{...items[key],...change})};
let openTask=null,openSoon=false;
const lateTasks=()=>{const today=dkey(new Date());return of('t').filter(t=>!t.done&&t.on&&t.on<today).sort((a,b)=>a.on.localeCompare(b.on))};
function toToday(list){
  if(!guard()||!list.length)return;const today=dkey(new Date());
  list.forEach(t=>{const {key,...v}=t;items[key]={...v,on:today};save(key,items[key])});
  $('note').textContent=list.length===1?L('Moved to today.','Mutat pe azi.'):L('Moved '+list.length+' tasks to today.','Am mutat '+list.length+' sarcini pe azi.');
  document.activeElement?.blur();render();
}
function taskRow(t){
  const today=dkey(new Date()),sel=selDay(),before=sel<today,open=openTask===t.key;
  const at=t.time&&(t.on===sel||(sel===today&&t.on>sel))?t.time:'';
  const meta=[projectOf(t)?.name,at&&t.mins?span(at,t.mins):at,t.on&&!t.done&&t.on<today&&!before?L('from ','din ')+dayLabel(t.on):'',t.time&&t.on&&!at&&!t.done&&t.on>=today?L('planned ','planificat ')+dayLabel(t.on)+', '+t.time:'',t.rep?'↻ '+repText(t.rep):'',t.ev?L('from Google Calendar','din Google Calendar'):''].filter(Boolean).join(' · ');
  const name=el('button',{type:'button',className:'g task'+(t.done?' done':''),onclick:()=>{openTask=open?null:t.key;document.activeElement?.blur();tasks();$('tasks').querySelector('[data-task="'+t.key+'"]')?.focus()}},
    el('span',{textContent:t.name}),el('small',{textContent:meta||L('Time, day, repeat','Oră, zi, repetare'),className:meta?'':'hint'}));
  name.dataset.task=t.key;name.setAttribute('aria-expanded',open);
  const row=el('div',{className:'it'},el('input',{type:'checkbox',checked:!!t.done,ariaLabel:L('Done: ','Făcut: ')+t.name,onchange:e=>setDone(t,e.target.checked,before?sel:today)}),
    name,...(sel===today&&!t.done&&t.on&&t.on<today?[btn(L('Today','Azi'),()=>toToday([t]),L('Move to today: ','Mută pe azi: ')+t.name)]:[]),del(()=>{openTask=null;drop(t.key)},t.rep&&!t.done?L('Delete task and stop repeating','Șterge sarcina și oprește repetarea'):L('Delete task','Șterge sarcina')));
  if(open)row.append(taskEditor(t));
  return row;
}
function taskEditor(t){
  const today=dkey(new Date()),sel=selDay(),day=t.on&&t.on>=today?t.on:sel>today?sel:today;
  const at=t.time&&(t.on===sel||t.on>=today)?t.time:'';
  // wait a moment so the tap that ended the edit still lands
  const later=()=>setTimeout(()=>{if(!typing('tasks'))render()},300);
  const fromCal=String(t.evLink||'').startsWith('https://');
  const link=el('a',{className:'gadd',href:fromCal?t.evLink:calLink(t,day),target:'_blank',rel:'noopener',textContent:fromCal?L('Open in Google Calendar','Deschide în Google Calendar'):L('Add to Google Calendar','Adaugă în Google Calendar')});
  link.onclick=fromCal?null:()=>{const now=items[t.key];if(now)link.href=calLink(now,now.on&&now.on>=today?now.on:day)};
  const dur=el('select',{ariaLabel:L('How long: ','Durata: ')+t.name,hidden:!at,onchange:e=>{e.target.blur();patch(t.key,{mins:+e.target.value})}},
    ...[...new Set([...DUR,t.mins||30])].sort((a,b)=>a-b).map(n=>el('option',{value:n,textContent:durText(n),selected:n===(t.mins||30)})));
  const time=el('input',{type:'time',value:at,className:at?'set':'',ariaLabel:L('Time for ','Ora pentru ')+t.name,onblur:later,onchange:e=>{
    const v=e.target.value;dur.hidden=!v;time.className=v?'set':'';
    patch(t.key,{time:v||null,on:v?(t.on&&t.on>=today&&sel===today?t.on:sel):t.rep||t.on>today?t.on:null})}});
  const move=k=>{if(!k||k<today||k===t.on)return;patch(t.key,{on:k});$('note').textContent=L('Moved to ','Mutat: ')+dayLabel(k)+'.'};
  const date=el('input',{type:'date',value:t.on||today,min:today,ariaLabel:L('Day for ','Ziua pentru ')+t.name,onblur:later,onchange:e=>move(e.target.value)});
  const tomorrow=dkey(addDays(new Date(),1));
  const quick=[...(t.on&&t.on>today?[btn(L('Today','Azi'),()=>{move(today);render()})]:[]),...(t.on===tomorrow?[]:[btn(L('Tomorrow','Mâine'),()=>{move(tomorrow);render()})])];
  const d=dayDate(day),weekly={type:'week',days:[d.getDay()]},monthly={type:'month',day:d.getDate()};
  const options=[['',L("Doesn't repeat",'Nu se repetă')],...(t.rep?[['keep',repText(t.rep)]]:[]),['week',repText(weekly)],['month',repText(monthly)]].filter(o=>!t.rep||!['week','month'].includes(o[0])||repText(o[0]==='week'?weekly:monthly)!==repText(t.rep));
  const rep=el('select',{ariaLabel:L('Repeat: ','Repetare: ')+t.name,onchange:e=>{const v=e.target.value;e.target.blur();if(v==='keep')return;patch(t.key,{rep:v==='week'?weekly:v==='month'?monthly:null,...(v?{on:day}:{})})}},
    ...options.map(([v,n])=>el('option',{value:v,textContent:n,selected:v===(t.rep?'keep':'')})));
  const skip=t.rep&&!t.done?[btn(L('Skip this time','Sari peste data asta'),()=>{const next=nextOn(t.rep,t.on&&t.on>today?t.on:today);patch(t.key,{on:next});$('note').textContent=L('Skipped. Next one: ','Sărit. Următoarea: ')+dayLabel(next)+'.';render()})]:[];
  const own=of('p').filter(p=>p.key===t.p||!['Won','Dropped'].includes(stageOf(p)));
  const proj=own.length?[el('select',{ariaLabel:L('Project for ','Proiectul pentru ')+t.name,onchange:e=>{const v=e.target.value;e.target.blur();patch(t.key,{p:v||null,...(v&&!t.on&&!t.done?{on:today}:{})})}},
    el('option',{value:'',textContent:L('No project','Fără proiect')}),...own.map(p=>el('option',{value:p.key,textContent:p.name,selected:p.key===t.p})))]:[];
  return el('div',{className:'when'},...(t.done?[]:[el('label',{},L('Time','Ora'),time),dur,el('label',{},L('Day','Ziua'),date),...quick,rep,...skip]),...proj,link);
}
function tasks(){
  const today=dkey(new Date()),sel=selDay(),before=sel<today;
  timeline();
  if(typing('tasks')&&document.activeElement.type!=='checkbox')return;
  const list=tasksFor(sel),soon=previews(sel).map(t=>el('div',{className:'it ghost'},el('span',{className:'ic',textContent:'↻'}),el('span',{className:'g task'},el('span',{textContent:t.name}),el('small',{textContent:[t.time,repText(t.rep)].filter(Boolean).join(' · ')}))));
  const late=sel===today?lateTasks():[],lateKeys=new Set(late.map(t=>t.key)),others=list.filter(t=>!lateKeys.has(t.key));
  const rows=[...(late.length?[el('div',{className:'row between lateHead'},el('h3',{textContent:L('Late','Întârziate')+' ('+late.length+')'}),Object.assign(btn(L('Move all to today','Mută toate pe azi'),()=>toToday(lateTasks())),{className:'link'})),...late.map(taskRow),...(others.length?[el('h3',{textContent:L('Today','Azi')})]:[])]:[]),...others.map(taskRow),...soon];
  const coming=sel===today?of('t').filter(t=>!t.done&&t.on>today).sort((a,b)=>(a.on+(a.time||'')).localeCompare(b.on+(b.time||''))):[];
  const none=before?L('No tasks finished or planned this day.','Nicio sarcină terminată sau planificată în ziua asta.'):sel>today?L('Nothing planned yet. Type a task and it lands on this day.','Nimic planificat încă. Scrie o sarcină și intră pe ziua asta.'):L('No tasks today. Try: call bank, tomorrow pay tax, every mon gym.','Nicio sarcină azi. Încearcă: sună la bancă, mâine plătește taxa, fiecare luni sală.');
  const more=coming.length?[el('details',{open:openSoon,ontoggle:e=>openSoon=e.target.open},el('summary',{textContent:L('Coming up','Urmează')+' ('+coming.length+')'}),
    ...coming.map(t=>el('button',{type:'button',className:'soon',onclick:()=>{openTask=null;pickDay(t.on)}},el('span',{className:'soft',textContent:dayLabel(t.on)+(t.time?', '+t.time:'')}),el('span',{textContent:t.name+(t.rep?' ↻':'')}))))]:[];
  $('tasks').replaceChildren(...(rows.length?rows:[empty(none)]),...more);
}
// ---- tap in Your day: an empty hour adds a task there, a task opens to change it ----
let slot=null; // {key, day, time, mins}; no key while it is a new one
const canPlan=()=>selDay()>=dkey(new Date());
function closeSlot(){if(!slot)return;slot=null;$('slotSheet').hidden=true;$('slotSheet').replaceChildren();timeline()}
// goes away when its day or its task is no longer on screen
function checkSlot(){if(slot&&(openTab!=='home'||slot.day!==selDay()||(slot.key&&(!items[slot.key]||items[slot.key].done)))){slot=null;$('slotSheet').hidden=true;$('slotSheet').replaceChildren()}}
function openSlot(o){
  if(!guard())return;
  const box=$('slotSheet');
  // tapping another hour while adding moves the new one and keeps what was typed
  if(slot&&!slot.key&&!o.key&&slot.day===o.day){slot.time=o.time;box.querySelector('[type=time]').value=o.time;timeline();return}
  pickedEv=null;evSheet();closeAsk();$('note').textContent='';slot=o;
  const t=o.key?items[o.key]:null,today=dkey(new Date()),ahead=!!t?.rep&&o.day>today&&t.on!==o.day; // ahead: a later turn of a repeating task
  const name=el('input',{className:'name',value:t?t.name:'',maxLength:150,autocomplete:'off',placeholder:L('What is it?','Ce este?'),ariaLabel:L('Name','Nume')});
  const time=el('input',{type:'time',value:o.time,required:true,onchange:()=>{if(time.value){slot.time=time.value;timeline()}}});
  const dur=el('select',{onchange:()=>{slot.mins=+dur.value;timeline()}},...[...new Set([...DUR,o.mins])].sort((a,b)=>a-b).map(n=>el('option',{value:n,textContent:durText(n),selected:n===o.mins})));
  const date=el('input',{type:'date',value:o.day,min:o.day<today?o.day:today,onchange:()=>repeats()});
  const every=()=>{const d=dayDate(date.value||o.day);return{week:{type:'week',days:[d.getDay()]},month:{type:'month',day:d.getDate()}}};
  const rep=el('select');
  const repeats=()=>{const v=rep.value||(t?.rep?'keep':''),r=every(),same=k=>!!t?.rep&&repText(r[k])===repText(t.rep);
    rep.replaceChildren(...[['',L("Doesn't repeat",'Nu se repetă')],...(t?.rep?[['keep',repText(t.rep)]]:[]),...['week','month'].filter(k=>!same(k)).map(k=>[k,repText(r[k])])].map(([k,n])=>el('option',{value:k,textContent:n})));
    rep.value=v==='week'||v==='month'?(same(v)?'keep':v):v};
  repeats();
  const save=()=>{
    if(!guard()||!slot)return;const title=name.value.trim();
    if(!title){name.focus();return}
    if(!time.value){time.focus();return}
    const key=slot.key,change={name:title,time:time.value,mins:+dur.value,...(ahead||rep.value==='keep'?{}:rep.value?{rep:every()[rep.value]}:t?.rep?{rep:null}:{})},moved=!ahead&&date.value&&date.value!==o.day?date.value:null,when=span(change.time,change.mins);
    if(!key)put('t-'+uid(),{done:null,on:moved||o.day,...change});
    else if(items[key])put(key,{...items[key],...change,...(moved?{on:moved}:{})});
    closeSlot();$('note').textContent=(key?L('Saved: ','Salvat: '):L('Added: ','Adăugat: '))+title+', '+(moved?dayLabel(moved)+', ':'')+when+(change.rep?', '+repText(change.rep):'')+'.';
  };
  const form=el('form',{onsubmit:e=>{e.preventDefault();save()},onkeydown:e=>{if(e.key==='Escape')closeSlot()}},name,
    el('div',{className:'row two'},el('label',{},L('Starts','Începe'),time),el('label',{},L('How long','Cât durează'),dur),...(ahead?[]:[el('label',{},L('Day','Ziua'),date),el('label',{},L('Repeat','Repetare'),rep)])),
    ...(t?.rep?[el('div',{className:'soft',textContent:'↻ '+repText(t.rep)+'. '+L('A new name, time or length also counts for the next ones.','Numele, ora sau durata nouă se aplică și la următoarele.')})]:[]),
    el('div',{className:'row'},el('button',{className:'pri',textContent:t?L('Save','Salvează'):L('Add','Adaugă')}),
      ...(t?[del(()=>{const k=slot?.key;closeSlot();if(k)drop(k)},t.rep?L('Delete task and stop repeating','Șterge sarcina și oprește repetarea'):L('Delete task','Șterge sarcina'))]:[]),btn(L('Close','Închide'),closeSlot)));
  box.replaceChildren(form);box.hidden=false;timeline();if(!t)name.focus({preventScroll:true});
  // keep the chosen time in sight above the sheet
  const at=$('timeline').querySelector('.draft,.picked')?.getBoundingClientRect(),top=box.getBoundingClientRect().top;
  if(at&&at.left<box.getBoundingClientRect().right&&at.right>box.getBoundingClientRect().left&&at.bottom>top-8)scrollBy(0,Math.min(at.bottom-top+8,at.top-80));
}
$('timeline').onclick=e=>{
  if(!canPlan()||e.target.closest('.slot'))return;
  const box=$('timeline'),m=+box.dataset.first*60+(e.clientY-box.getBoundingClientRect().top-9)/44*60;
  openSlot({day:selDay(),time:hhmm(Math.max(0,Math.min(1410,Math.floor(m/30)*30))),mins:slot&&!slot.key?slot.mins:60});
};
function timeline(){
  checkSlot();
  const now=new Date(),today=dkey(now),sel=selDay(),nm=now.getHours()*60+now.getMinutes();
  const cal=gcalOn(sel);
  const ev=[...of('t').filter(t=>t.time&&t.on===sel),...previews(sel).filter(t=>t.time)].map(t=>{const from=mins(t.time);return{...t,from,to:Math.min(1440,from+(t.mins||30))}})
    .concat(cal.filter(x=>!x.all).map(x=>({...x,cal:true}))).concat(slot&&!slot.key?[{draft:true,name:L('New','Nou'),from:mins(slot.time),to:Math.min(1440,mins(slot.time)+slot.mins)}]:[]).sort((a,b)=>a.from-b.from||a.to-b.to);
  const first=Math.min(8,...ev.map(e=>Math.floor(e.from/60))),last=Math.max(20,...ev.map(e=>Math.ceil(e.to/60)));
  const H=44,MIN=22,Y=m=>(m/60-first)*H+9;
  // overlapping tasks share the width side by side
  let group=[],lanes=[],end=-1;const close=()=>{group.forEach(e=>e.of=lanes.length);group=[];lanes=[]};
  for(const e of ev){
    if(e.from>=end)close();
    let i=lanes.findIndex(x=>x<=e.from);if(i<0)i=lanes.length;
    const shown=Math.max(e.to,e.from+MIN/H*60);lanes[i]=shown;e.lane=i;group.push(e);end=Math.max(end,shown)}
  close();
  const box=$('timeline');
  box.style.height=((last-first)*H+MIN)+'px';box.dataset.first=first;box.classList.toggle('open',canPlan());
  const hrs=Array.from({length:last-first+1},(_,i)=>el('div',{className:'hr',style:'top:'+(i*H+9)+'px'},el('span',{textContent:pad((first+i)%24)+':00'})));
  const slots=ev.map(e=>{const text=hhmm(e.from)+' '+e.name;
    const go=e.cal?()=>pickEvent(e):e.key&&!e.done?()=>openSlot({key:e.key,day:sel,time:e.time,mins:e.mins||30}):null;
    const x=el(go?'button':'div',{...(go?{type:'button',onclick:go}:{}),className:'slot'+(e.cal?' ev':'')+(e.draft?' draft':slot?.key&&slot.key===e.key?' picked':'')+(e.done?' done':sel===today&&nm>=e.from&&nm<e.to?' current':''),textContent:text,title:text+' ('+durText(e.to-e.from)+')',style:`top:${Y(e.from)}px;height:${Math.max(MIN,(e.to-e.from)/60*H-1)}px;left:calc(46px + (100% - 46px) * ${e.lane/e.of});width:calc((100% - 46px) / ${e.of} - 3px)`});
    if(e.to-e.from>=60)x.replaceChildren(el('b',{textContent:e.name}),el('small',{textContent:hhmm(e.from)+' – '+hhmm(e.to)}));
    return x});
  const line=sel===today&&nm>=first*60&&nm<=last*60?[el('div',{className:'now',style:'top:'+Y(nm)+'px',title:L('Now','Acum')})]:[];
  box.replaceChildren(...hrs,...slots,...line);
  $('dayTitle').textContent=sel===today?L('Your day','Ziua ta'):dayName(sel);$('allDay').replaceChildren(...cal.filter(x=>x.all).map(x=>el('button',{type:'button',textContent:x.name,onclick:()=>pickEvent(x)})));
  gcalStatus();evSheet();plan();
  $('dayNote').textContent=ev.length?'':sel<today?L('Nothing was planned at a set time.','Nimic planificat la o oră anume.'):L('Tap an hour to plan something.','Apasă pe o oră ca să planifici ceva.');
}
// before noon: today's plan. From 18:00: tomorrow, with what to get ready tonight.
const PREP=/\b(prep|prepare|pregatit|pregateste|flight|zbor|airport|aeroport|train|tren|travel|trip|calatorie)\b/;
function dayItems(k){
  const today=dkey(new Date()),cal=gcalOn(k);
  const list=of('t').filter(t=>!t.done&&(k===today?(t.on?t.on===today:!projectOf(t)):t.on===k)).concat(previews(k));
  return [...cal.map(x=>({name:x.name,all:!!x.all,from:x.all?null:x.from})),...list.map(t=>({name:t.name,from:t.time?mins(t.time):null}))]
    .sort((a,b)=>(a.all?-1:a.from??1e4)-(b.all?-1:b.from??1e4));
}
function plan(){
  const box=$('plan'),h=new Date().getHours(),eve=h>=18,morn=h<12;
  const k=eve?dkey(addDays(new Date(),1)):dkey(new Date()),show_=ready&&openTab==='home'&&isNow()&&(eve||morn);
  const list=show_?dayItems(k):[],late=show_&&morn?lateTasks():[];
  box.hidden=!show_||(morn&&!list.length&&!late.length);
  if(box.hidden){box.replaceChildren();return}
  const warns=[];
  if(eve){
    const early=list.find(x=>x.from>0&&x.from<540),prep=list.filter(x=>PREP.test(plain(x.name.toLowerCase())));
    if(early)warns.push(L('Early start at ','Începi devreme, la ')+hhmm(early.from)+': '+early.name+L('. Get ready tonight.','. Pregătește-te de diseară.'));
    if(prep.length)warns.push(L('Prepare tonight for: ','Pregătește de diseară: ')+prep.map(x=>x.name).join(', '));
  }
  const more=list.length-5;
  box.replaceChildren(el('h2',{textContent:eve?L('Tomorrow, ','Mâine, ')+dayName(k):L("Today's plan",'Planul de azi')}),
    ...warns.map(t=>el('div',{className:'warn',textContent:t})),
    ...list.slice(0,5).map(x=>el('div',{className:'pl'},el('span',{textContent:x.all?L('All day','Toată ziua'):x.from===null?L('Any time','Oricând'):hhmm(x.from)}),el('span',{textContent:x.name}))),
    ...(more>0?[el('div',{className:'soft',textContent:L('+ '+more+' more','+ încă '+more)})]:[]),
    ...(list.length?[]:[el('div',{className:'soft',textContent:eve?L('Nothing planned for tomorrow yet.','Nimic planificat pentru mâine.'):L('Nothing planned for today yet.','Nimic planificat pentru azi.')})]),
    ...(late.length?[Object.assign(btn(late.length===1?L('Move 1 late task to today','Mută sarcina întârziată pe azi'):L('Move '+late.length+' late tasks to today','Mută cele '+late.length+' sarcini întârziate pe azi'),()=>toToday(lateTasks())),{className:'link'})]:[]),
    ...(eve?[Object.assign(btn(L('Open tomorrow','Deschide ziua de mâine'),()=>pickDay(k)),{className:'link'})]:[]));
}
function toggleHabit(id,on){
  if(!guard())return;const k=selDay(),m=k.slice(0,7),d=+k.slice(8),days={...(hlog[m]||{})};
  days[d]=(days[d]||[]).filter(x=>x!==id);if(on)days[d].push(id);hlog[m]=days;save('hl-'+m,{days});render();
}
// streaks: every 7 kept days in a row earns a rest pass (2 at most); a missed day uses one instead of resetting.
// Worked out from the ticks each time, so ticking a missed day later gives the pass back.
function firstTick(id){
  for(const m of Object.keys(hlog).sort())for(const d of Object.keys(hlog[m]).map(Number).sort((a,b)=>a-b))if(hlog[m][d].includes(id))return m+'-'+pad(d);
  return null;
}
function runOf(id,now=new Date()){
  const today=dkey(new Date()),end=dkey(now),first=firstTick(id),rest=new Set();let n=0,kept=0,passes=0;
  if(first)for(let d=dayDate(first),k=first;k<=end;d=addDays(d,1),k=dkey(d)){
    if(habitOn(k,id)){n++;kept++;if(kept%7===0&&passes<2)passes++}
    else if(k<today){ // today is not missed until it is over
      if(n&&passes){passes--;kept=0;rest.add(k)}else{n=0;kept=0;passes=0}
    }
  }
  return{n,passes,rest};
}
const streakOf=(id,now)=>runOf(id,now).n;
const passText=n=>n===1?L('1 rest pass','1 zi liberă'):L(n+' rest passes',n+' zile libere');
// ---- habits that tick themselves ----
const autoChoices=()=>[['',L('Only when I tap it','Doar când apăs eu')],['study',L('Any study time','Orice timp de studiu')],...cfg.skills.map(k=>['study:'+k.id,L('Study time: ','Timp de studiu: ')+nameOf(k)]),
  ['water',L('Water goal reached','Obiectivul de apă atins')],['book',L('Finishing a book','O carte terminată')],['workout',L('A finished gym or sport task','O sarcină de sală sau sport terminată')],
  ...CATS.map(c=>['cat:'+c,L('An expense in ','O cheltuială la ')+catName(c)])];
const SPORT=/\b(gym|workout|exercise|training|sport|running|jog|jogging|swim|swimming|sala|antrenament|alergare|alergat|inot)\b/;
// ticks the habits linked to what was just logged, and returns the line to show
function autoTick(date,...keys){
  if(date>dkey(new Date()))return'';
  const hit=cfg.habits.filter(h=>keys.includes(h.auto)&&!habitOn(date,h.id));if(!hit.length)return'';
  const m=date.slice(0,7),d=+date.slice(8),days={...(hlog[m]||{})};
  days[d]=[...(days[d]||[]),...hit.map(h=>h.id)];hlog[m]=days;save('hl-'+m,{days});
  return' '+L('Habit ticked: ','Obicei bifat: ')+hit.map(nameOf).join(', ')+'.';
}
// water: glasses per day, one document a month (wa-YYYY-MM); the goal is in settings
const waterOn=k=>+(wlog[k.slice(0,7)]||{})[+k.slice(8)]||0;
const waterGoal=()=>set.glasses||8;
function addWater(k,n){
  if(!guard())return false;const m=k.slice(0,7),days={...(wlog[m]||{})},d=+k.slice(8);
  const before=waterOn(k);days[d]=Math.max(0,Math.min(99,before+n));wlog[m]=days;save('wa-'+m,{days});
  const tick=before<waterGoal()&&days[d]>=waterGoal()?autoTick(k,'water'):'';if(tick)$('note').textContent=tick.trim();
  render();return tick;
}
function glass(){
  const k=isPast()?selDay():dkey(new Date()),n=waterOn(k),goal=waterGoal();
  $('wFill').style.transform='translateY('+(n?60-Math.min(1,n/goal)*57:66)+'px)';
  $('wCount').textContent=n+L(' of ',' din ')+goal;
  $('wText').textContent=(n>=goal?L('water · goal reached ✓','apă · obiectiv atins ✓'):L('glasses of water','pahare de apă'))+(isPast()?' · '+dayName(k):'');
  $('wMinus').disabled=!n;
  $('wMinus').setAttribute('aria-label',L('Remove one glass of water','Scade un pahar de apă'));
  $('wPlus').setAttribute('aria-label',L('Add one glass of water','Adaugă un pahar de apă'));
  $('wMinus').onclick=()=>addWater(k,-1);$('wPlus').onclick=()=>addWater(k,1);
  $('wGoalLabel').textContent=L('Water goal (glasses a day)','Obiectiv de apă (pahare pe zi)');
  if(document.activeElement!==$('wGoal'))$('wGoal').value=goal;
  $('wGoal').setAttribute('aria-label',$('wGoalLabel').textContent);
  $('wgLess').setAttribute('aria-label',L('One glass less','Un pahar mai puțin'));$('wgMore').setAttribute('aria-label',L('One glass more','Un pahar în plus'));
}
function setGlasses(v){
  if(!guard())return;const n=Math.round(+v);
  if(n>0){set.glasses=Math.min(30,n);save('settings',set)}
  $('wGoal').value=waterGoal();glass();
}
$('wGoal').onchange=e=>setGlasses(e.target.value);
$('wGoal').onfocus=e=>e.target.select();
$('wGoal').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('wgLess').onclick=()=>setGlasses(Math.max(1,waterGoal()-1));
$('wgMore').onclick=()=>setGlasses(waterGoal()+1);
// ---- how each day was: a shade from 1 to 5 and a line, one document a month (mo-YYYY-MM) ----
const MOODS=[['Rough','Greu'],['Meh','Slab'],['Okay','OK'],['Good','Bine'],['Great','Super']];
const shadeOf=v=>[1,2,3,4,5].includes(+v?.s)?+v.s:0;
const moodOn=k=>(mlog[k.slice(0,7)]||{})[+k.slice(8)]||{};
const moodName=s=>s?L(...MOODS[s-1]):L('Not filled in','Necompletat');
function setMood(k,change){
  if(!guard()||k>dkey(new Date()))return;
  const m=k.slice(0,7),d=+k.slice(8),days={...(mlog[m]||{})},v={...days[d],...change};
  if(!v.s)delete v.s;if(!v.n)delete v.n;
  if(v.s||v.n)days[d]=v;else delete days[d];
  mlog[m]=days;save('mo-'+m,{days});render();
}
// the longer note: saved when you leave it, after a short pause, and when the app goes to the background
let noteFlush=()=>{};
function noteArea(){
  let day=dkey(new Date()),noteDay=day,timer=0;
  const box=el('textarea',{rows:4,maxLength:4000});
  const flush=()=>{if(!timer)return;clearTimeout(timer);timer=0;const n=box.value.trim();if(n!==(moodOn(noteDay).n||''))setMood(noteDay,{n})};
  box.onfocus=()=>noteDay=day;box.onblur=flush;
  box.oninput=()=>{clearTimeout(timer);timer=setTimeout(flush,1500);noteFlush=flush};
  return{box,update:k=>{
    const moved=k!==day;day=k;
    box.placeholder=L('How did the day go? (optional)','Cum a decurs ziua? (opțional)');box.setAttribute('aria-label',L('Note about the day','Notă despre zi'));
    if(moved||document.activeElement!==box){box.value=moodOn(k).n||'';noteDay=k}
  }};
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)noteFlush()});
addEventListener('pagehide',()=>noteFlush());
// five shades; made once and updated in place, so a tap is never lost to a redraw
function moodPicker(box){
  let day=dkey(new Date());
  const shades=MOODS.map((_,i)=>el('button',{type:'button',onclick:()=>{noteFlush();setMood(day,{s:shadeOf(moodOn(day))===i+1?0:i+1})}},el('i',{className:'p'+(i+1)}),el('span')));
  const group=el('div',{className:'shades',role:'group'},...shades);box.append(group);
  return k=>{
    day=k;const s=shadeOf(moodOn(k));
    shades.forEach((b,i)=>{b.lastChild.textContent=L(...MOODS[i]);b.setAttribute('aria-pressed',s===i+1)});
    group.setAttribute('aria-label',L('How the day was','Cum a fost ziua'));
  };
}
const moodToday=moodPicker($('moodRow')),noteToday=noteArea();
$('moodRow').append(noteToday.box);
function mood(){
  const today=dkey(new Date()),k=isPast()?selDay():today;
  $('moodQ').textContent=k===today?L('How was today?','Cum a fost azi?'):L('How was ','Cum a fost ')+dayName(k)+'?';
  moodToday(k);noteToday.update(k);
  const v=moodOn(k);noteToday.box.hidden=!shadeOf(v)&&!v.n&&document.activeElement!==noteToday.box;
}
// Year in Pixels: months across, days down; tap a square to see that day
let pxDay=null,pxUpdate=null,pxNote=null,pxMode='day'; // day: the summary; read: the whole note; edit: writing it
function pixels(){
  const today=dkey(new Date()),y=+year,had=document.activeElement?.dataset?.px;
  let n=0;const cells=[el('span')];
  for(let m=0;m<12;m++)cells.push(el('span',{className:'h',textContent:new Date(y,m,1).toLocaleDateString(loc(),{month:'narrow'}).toUpperCase()}));
  for(let d=1;d<=31;d++){
    cells.push(el('span',{className:'d',textContent:d}));
    for(let m=0;m<12;m++){
      if(d>monthLen(y,m)){cells.push(el('span'));continue}
      const k=y+'-'+pad(m+1)+'-'+pad(d),v=moodOn(k),s=shadeOf(v);if(s)n++;
      const b=el('button',{type:'button',className:(s?'p'+s:'')+(k===today?' pxnow':'')+(k===pxDay?' pxsel':''),disabled:k>today,onclick:()=>openPixel(k)});
      b.dataset.px=k;b.title=dayDate(k).toLocaleDateString(loc(),{day:'numeric',month:'long'})+', '+moodName(s)+(v.n?', '+(v.n.length>80?v.n.slice(0,80)+'…':v.n):'');b.setAttribute('aria-label',b.title);cells.push(b);
    }
  }
  $('px').replaceChildren(...cells);
  if(had)$('px').querySelector('[data-px="'+had+'"]')?.focus({preventScroll:true});
  $('pxSum').textContent=n?(n===1?L('1 day filled in. Tap a square to see it.','1 zi completată. Apasă pe un pătrat ca s-o vezi.'):L(n+' days filled in. Tap a square to see it.',n+' zile completate. Apasă pe un pătrat ca să vezi ziua.'))
    :L('One tap a day on Today, under Habits. You can also tap a square to fill a day in.','O apăsare pe zi la Azi, sub Obiceiuri. Poți și să apeși pe un pătrat ca să completezi o zi.');
  $('pxKey').replaceChildren(...MOODS.map((w,i)=>el('span',{},el('i',{className:'p'+(i+1)}),L(...w))));
  pixelSheet();
}
function closePixel(){if(!pxDay)return;noteFlush();pxDay=pxUpdate=pxNote=null;$('pxSheet').hidden=true;$('pxSheet').replaceChildren();pixels()}
function openPixel(k){
  noteFlush();pxDay=k;pxMode='day';const box=$('pxSheet');$('note').textContent='';
  const pick=el('div',{className:'mood'});pxUpdate=moodPicker(pick);
  box.replaceChildren(el('h2',{textContent:dayDate(k).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}),el('div',{className:'pxmain'},pick,el('div',{className:'pxday'}),
    el('div',{className:'row'},el('button',{type:'button',textContent:L('Open day','Deschide ziua'),onclick:()=>{closePixel();picked=k===dkey(new Date())?null:k;show('home');render()}}),
      el('button',{type:'button',textContent:L('Close','Închide'),onclick:closePixel}))),noteView());
  box.hidden=false;box.onkeydown=e=>{if(e.key==='Escape')closePixel()};pixels();box.querySelector('.shades button').focus({preventScroll:true});
}
// the whole note in its own window: read it, or write it
function noteView(){
  pxNote=noteArea();
  const go=mode=>{noteFlush();pxMode=mode;pixelSheet()};
  return el('div',{className:'pxnote',hidden:true},el('div',{className:'pxfull'}),pxNote.box,
    el('div',{className:'row'},el('button',{type:'button',className:'pxedit',textContent:L('Edit','Editează'),onclick:()=>{go('edit');pxNote.box.focus()}}),
      el('button',{type:'button',className:'pxback',onclick:()=>go(pxMode==='edit'&&moodOn(pxDay).n?'read':'day')})));
}
function noteLine(k){
  const n=moodOn(k).n,open=()=>{pxMode=n?'read':'edit';pixelSheet();if(!n)pxNote.box.focus()};
  if(!n)return el('button',{type:'button',className:'link pxadd',textContent:L('Add a note','Adaugă o notă'),onclick:open});
  return el('div',{},el('div',{className:'pxhead'},el('b',{textContent:L('Note','Notă')}),btn('•••',open,L('Read the whole note','Citește toată nota'))),el('span',{className:'clip',textContent:n,onclick:open}));
}
function pixelSheet(){
  if(!pxDay)return;const k=pxDay,box=$('pxSheet');pxUpdate(k);pxNote.update(k);
  box.querySelector('.pxmain').hidden=pxMode!=='day';box.querySelector('.pxnote').hidden=pxMode==='day';
  box.querySelector('.pxfull').hidden=pxMode!=='read';box.querySelector('.pxfull').textContent=moodOn(k).n||'';
  pxNote.box.hidden=pxMode!=='edit';box.querySelector('.pxedit').hidden=pxMode!=='read';
  box.querySelector('.pxback').textContent=pxMode==='edit'?L('Done','Gata'):L('Back','Înapoi');
  const habitsDone=cfg.habits.filter(h=>habitOn(k,h.id)).map(nameOf),tasksDone=of('t').filter(t=>t.done===k).map(t=>t.name);
  const spend=moneyOn(k).filter(e=>spendOf(e)),sums=CURS.map(c=>[c,r2(spend.filter(e=>curOf(e)===c).reduce((a,e)=>a+spendOf(e),0))]).filter(x=>x[1]).map(([c,v])=>money(v)+' '+c).join(' + ');
  const hrs=+hoursIn([k]).toFixed(2),water=waterOn(k);
  const line=(name,value)=>el('div',{},el('b',{textContent:name}),el('span',{textContent:value}));
  const rows=[...(habitsDone.length?[line(L('Habits ','Obiceiuri ')+habitsDone.length+'/'+cfg.habits.length,habitsDone.join(', '))]:[]),
    ...(tasksDone.length?[line(L('Tasks done','Sarcini făcute'),tasksDone.join(', '))]:[]),
    ...(spend.length?[line(L('Spent ','Cheltuit ')+sums,spend.map(e=>catName(e.cat)+(e.note?' · '+e.note:'')+' '+money(spendOf(e))).join(', '))]:[]),
    ...(hrs?[line(L('Study','Studiu'),hrs+' h')]:[]),...(water?[line(L('Water','Apă'),water+(water===1?L(' glass',' pahar'):L(' glasses',' pahare')))]:[])];
  box.querySelector('.pxday').replaceChildren(noteLine(k),...(rows.length?rows:[el('div',{className:'soft',textContent:L('Nothing else logged this day.','Nimic altceva notat în ziua asta.')})]));
}
function habits(){
  const now=isPast()?dayDate(selDay()):new Date(),today=dkey(now),past_=isPast();
  const had=document.activeElement?.dataset?.habit;
  $('chips').replaceChildren(...(cfg.habits.length?cfg.habits.map(h=>{const on=habitOn(today,h.id),r=runOf(h.id,now),b=el('button',{type:'button',onclick:()=>toggleHabit(h.id,!on)},nameOf(h),el('small',{textContent:r.n+L('d','z')+(r.passes?' · '+passText(r.passes):'')}));
    b.dataset.habit=h.id;b.setAttribute('aria-pressed',on);b.title=L((past_?'Done on '+dayName(today)+': ':'Done today: ')+nameOf(h)+', '+r.n+' day streak',(past_?'Făcut '+dayName(today)+': ':'Făcut azi: ')+nameOf(h)+', serie de '+r.n+' zile')+(r.passes?', '+passText(r.passes):'');return b}):[empty(L('No habits yet. Add one in Settings.','Niciun obicei încă. Adaugă unul din Setări.'))]));
  if(had)$('chips').querySelector('[data-habit="'+had+'"]')?.focus();
  $('habits').replaceChildren(...(cfg.habits.length?cfg.habits.map(h=>{
    const r=runOf(h.id,now),streak=r.n;
    const dots=el('div',{className:'dots',ariaHidden:'true'},...Array.from({length:28},(_,i)=>{const k=dkey(addDays(now,i-27));return el('i',{className:habitOn(k,h.id)?'on':r.rest.has(k)?'rest':''})}));
    return el('div',{className:'it'},el('input',{type:'checkbox',checked:habitOn(today,h.id),ariaLabel:past_?L('Done on '+dayName(today)+': ','Făcut '+dayName(today)+': ')+nameOf(h):L('Done today: ','Făcut azi: ')+nameOf(h),onchange:e=>toggleHabit(h.id,e.target.checked)}),
      el('span',{className:'g',textContent:nameOf(h)}),el('span',{className:'soft',textContent:L(streak+' day streak','serie: '+streak+' zile')+(r.passes?' · '+passText(r.passes):'')}),
      ...(goalOf(h)?[el('div',{className:'tag',textContent:L('For: ','Pentru: ')+goalOf(h).name})]:[]),dots)}):[empty(L('No habits yet. Add one in Settings.','Niciun obicei încă. Adaugă unul din Setări.'))]),
    ...(cfg.habits.length?[el('div',{className:'soft',textContent:L('Every 7 days in a row earns a rest pass, up to 2. A missed day uses one and shows as a ring.','La fiecare 7 zile la rând primești o zi liberă, cel mult 2. O zi ratată o folosește și apare ca un cerc.')})]:[]));
}
const goalOf=h=>h.goal&&items[h.goal];
const week7=h=>Array.from({length:7},(_,i)=>habitOn(dkey(addDays(new Date(),-i)),h.id)).filter(Boolean).length;
const goalOptions=sel=>[el('option',{value:'',textContent:L('No goal yet','Fără obiectiv')}),...of('g').map(g=>el('option',{value:g.key,textContent:g.name,selected:g.key===sel}))];
function links(){
  const pick=$('hgoal');
  if(document.activeElement!==pick){const v=pick.value;pick.replaceChildren(...goalOptions(v));pick.options[0].textContent=L('Goal (optional)','Obiectiv (opțional)');pick.hidden=!of('g').length}
  if($('links').contains(document.activeElement))return;
  $('links').replaceChildren(...(!of('g').length?[empty(L('Add a goal above, then choose which habits serve it.','Adaugă un obiectiv mai sus, apoi alege obiceiurile care îl ajută.'))]:!cfg.habits.length?[empty(L('Add a habit in Settings, then link it to a goal here.','Adaugă un obicei din Setări, apoi leagă-l aici de un obiectiv.'))]:cfg.habits.map(h=>
    el('div',{className:'it'},el('span',{className:'g',textContent:nameOf(h)}),el('select',{ariaLabel:L('Goal for ','Obiectiv pentru ')+nameOf(h),onchange:e=>{
      e.target.blur();if(!guard())return;const id=e.target.value;cfg.habits=cfg.habits.map(x=>x.id===h.id?{...x,goal:id||null}:x);save('config',cfg);render()}},...goalOptions(h.goal))))));
}
// ---- projects ----
// projects are p-* items; their tasks are ordinary t-* items that carry the project's key in `p`
const STAGES=['Active','Waiting','Someday','Won','Dropped'];
const projectOf=t=>t.p&&items[t.p]||null;
const projectTasks=key=>of('t').filter(t=>t.p===key);
let editProj=null,editStep=null;const openGroups=new Set(),stepDraft={};
// saves at once but redraws a moment later, so the tap that ended an edit still lands
function quiet(key,change){
  if(!guard()||!items[key])return;items[key]={...items[key],...change};save(key,items[key]);
  setTimeout(()=>{if(!typing('pipes'))render()},300);
}
const redraw=()=>setTimeout(()=>{if(!typing('pipes'))render()},300);
const enterBlurs=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
// the single next step that projects used to have becomes their first task
function moveSteps(){
  of('p').filter(p=>p.next).forEach(p=>{
    const name=String(p.next).trim().slice(0,150);let id='t-'+p.key.slice(2);
    if(items[id]&&items[id].name!==name)id='t-'+uid();
    if(name&&!items[id]){items[id]={name,done:null,p:p.key};save(id,items[id])}
    const {key,...v}=p;items[key]={...v,next:''};save(key,items[key]);
  });
}
function addStep(key,name,extra){
  if(!guard())return false;const title=name.trim().slice(0,150);if(!title||!items[key])return false;
  put('t-'+uid(),{name:title,done:null,p:key,...extra});return true;
}
function setStage(p,v){
  if(!guard()||!items[p.key])return;
  const next={...items[p.key],stage:v};
  if(v==='Won')next.won=dkey(new Date());else delete next.won;
  if(v==='Waiting')editProj=p.key;
  put(p.key,next);
}
// a project's open tasks with no day go with it; dated and finished ones stay as ordinary tasks
function dropProject(key){
  projectTasks(key).forEach(t=>{if(!t.done&&!t.on)drop(t.key);else{const {key:k,p,...v}=t;items[k]=v;save(k,v)}});
  editProj=null;drop(key);
}
function openProject(key){
  show('work');const st=items[key]&&stageOf(items[key]);
  if(st&&st!=='Active'&&st!=='Waiting'){openGroups.add(st);pipes()}
  $('pipes').querySelector('[data-p="'+key+'"]')?.scrollIntoView({block:'center'});
}
// "thesis: email supervisor" adds a task to the thesis project
function projectPrefix(raw){
  const m=raw.match(/^([^:]{2,80}?)\s*:\s*(\S.*)$/);if(!m)return null;
  const q=norm(m[1]),all=of('p').filter(p=>!['Won','Dropped'].includes(stageOf(p)));
  let hit=all.filter(p=>norm(p.name)===q);
  if(!hit.length)hit=all.filter(p=>norm(p.name).startsWith(q));
  if(!hit.length)hit=all.filter(p=>norm(p.name).split(' ').some(w=>w.length>2&&w===q));
  return hit.length?{hit,rest:m[2]}:null;
}
function stepRow(t,p){
  const today=dkey(new Date()),open=editStep===t.key;
  const when=t.done?'':t.on?(t.on<today?L('late, ','întârziat, ')+shortDate(t.on):dayLabel(t.on))+(t.time?', '+t.time:''):'';
  const name=el('button',{type:'button',className:'g task'+(t.done?' done':''),onclick:()=>{editStep=open?null:t.key;document.activeElement?.blur();pipes();$('pipes').querySelector('[data-step="'+t.key+'"]')?.focus()}},
    el('span',{textContent:t.name}),...(when?[el('small',{textContent:when+(t.rep?' ↻':''),className:t.on<today?'late':''})]:[]));
  name.dataset.step=t.key;name.setAttribute('aria-expanded',open);
  const row=el('div',{className:'step-row'},el('input',{type:'checkbox',checked:!!t.done,ariaLabel:L('Done: ','Făcut: ')+t.name,onchange:e=>setDone(t,e.target.checked,today)}),name,
    ...(!t.done&&!(t.on&&t.on<=today)?[btn(L('Today','Azi'),()=>patch(t.key,{on:today}),L('Put on Today: ','Pune pe Azi: ')+t.name)]:[]));
  if(!open)return row;
  const title=el('input',{className:'wide',value:t.name,maxLength:150,ariaLabel:L('Task name','Numele sarcinii'),onkeydown:enterBlurs,onblur:redraw,onchange:e=>{const v=e.target.value.trim();if(v)quiet(t.key,{name:v})}});
  const date=el('input',{type:'date',value:t.on||'',ariaLabel:L('Day for ','Ziua pentru ')+t.name,onblur:redraw,onchange:e=>{const v=e.target.value;quiet(t.key,v?{on:v}:{on:null,time:null,rep:null})}});
  const time=el('input',{type:'time',value:t.time||'',ariaLabel:L('Time for ','Ora pentru ')+t.name,onblur:redraw,onchange:e=>{const v=e.target.value;quiet(t.key,{time:v||null,...(v&&!items[t.key].on?{on:today}:{})})}});
  row.append(el('div',{className:'step-edit'},title,...(t.done?[]:[el('label',{},L('Day','Ziua'),date),el('label',{},L('Time','Ora'),time),
    ...(t.on?[btn(L('No day','Fără zi'),()=>patch(t.key,{on:null,time:null,rep:null}))]:[])]),del(()=>{editStep=null;drop(t.key)},L('Delete task','Șterge sarcina'))));
  return row;
}
function projectCard(p){
  const today=dkey(new Date()),st=stageOf(p),open=editProj===p.key,all=projectTasks(p.key),todo=all.filter(t=>!t.done),done=all.filter(t=>t.done);
  const late=st==='Active'&&p.due&&p.due<today,follow=st==='Waiting'&&p.check&&p.check<=today;
  const status=el('select',{ariaLabel:L('Status of ','Stadiul: ')+p.name,onchange:e=>{const v=e.target.value;e.target.blur();setStage(p,v)}},...STAGES.map(x=>el('option',{value:x,textContent:stageName(x),selected:x===st})));
  const due=p.due?L('Deadline ','Termen ')+dayLabel(p.due)+(late?L(' · late',' · întârziat'):''):'';
  const card=el('div',{className:'card proj'},
    el('div',{className:'proj-head'},el('h3',{textContent:p.name}),Object.assign(btn(open?L('Close','Închide'):L('Edit','Editează'),()=>{editProj=open?null:p.key;document.activeElement?.blur();pipes()},(open?L('Close ','Închide '):L('Edit ','Editează '))+p.name),{className:'link'})),
    el('div',{className:'proj-sub'},status,el('span',{className:late?'soft late':'soft',textContent:due})));
  card.dataset.p=p.key;
  if(st==='Waiting'&&!open)card.append(el('button',{type:'button',className:'wait'+(follow?' follow':''),onclick:()=>{editProj=p.key;document.activeElement?.blur();pipes()}},
    el('b',{textContent:(follow?L('Follow up: ','De urmărit: '):L('Waiting for ','Aștept: '))+(p.waitFor||L('… (tap to say what)','… (apasă și scrie ce)'))}),
    el('small',{textContent:p.check?L('Check back ','Verific ')+dayLabel(p.check):L('No check-back date yet','Încă fără dată de verificare')})));
  if(open){
    const field=(label,props)=>el('label',{},label,el('input',{ariaLabel:label+': '+p.name,onblur:redraw,...props}));
    const text=(label,key,max,keep)=>field(label,{value:p[key]||'',maxLength:max,autocomplete:'off',onkeydown:enterBlurs,onchange:e=>{const v=e.target.value.trim();if(v||!keep)quiet(p.key,{[key]:v})}});
    const date=(label,key)=>field(label,{type:'date',value:p[key]||'',onchange:e=>quiet(p.key,{[key]:e.target.value})});
    card.append(el('div',{className:'proj-edit'},text(L('Name','Nume'),'name',80,true),date(L('Deadline','Termen'),'due'),
      ...(st==='Waiting'?[text(L('Waiting for','Aștept'),'waitFor',120),date(L('Check back on','Verific pe'),'check')]:[]),
      el('div',{className:'row'},...(p.due?[btn(L('Remove deadline','Scoate termenul'),()=>put(p.key,{...items[p.key],due:''}))]:[]),
        del(()=>dropProject(p.key),todo.some(t=>!t.on)?L('Delete project and its undated tasks','Șterge proiectul și sarcinile fără zi'):L('Delete project','Șterge proiectul')))));
  }
  // an older "next step" not yet turned into a task (only until the first sync)
  if(p.next)card.append(el('div',{className:'soft',textContent:L('Next: ','Urmează: ')+p.next}));
  card.append(...todo.map(t=>stepRow(t,p)));
  if(st!=='Won'&&st!=='Dropped'){
    const input=el('input',{value:stepDraft[p.key]||'',placeholder:todo.length?L('Add a task','Adaugă o sarcină'):L('What is the next step?','Care e pasul următor?'),ariaLabel:L('New task for ','Sarcină nouă pentru ')+p.name,maxLength:150,autocomplete:'off',oninput:e=>stepDraft[p.key]=e.target.value});
    card.append(el('form',{className:'step-add',onsubmit:e=>{e.preventDefault();const v=input.value,had=document.activeElement===input;delete stepDraft[p.key];input.value='';input.blur();
      if(!addStep(p.key,v))return;if(had)$('pipes').querySelector('[data-p="'+p.key+'"] .step-add input')?.focus({preventScroll:true})}},input,el('button',{ariaLabel:L('Add task to ','Adaugă sarcina la ')+p.name,textContent:'+'})));
  }
  if(done.length){const k='done:'+p.key;card.append(el('details',{open:openGroups.has(k),ontoggle:e=>openGroups[e.target.open?'add':'delete'](k)},el('summary',{textContent:L('Done','Gata')+' ('+done.length+')'}),...done.map(t=>stepRow(t,p))))}
  return card;
}
function pipes(){
  if(typing('pipes'))return;
  const all=of('p'),soon=(a,b)=>String(a||'9').localeCompare(String(b||'9'));
  const groups=STAGES.map(st=>{const l=all.filter(p=>stageOf(p)===st);
    l.sort((a,b)=>st==='Waiting'?soon(a.check,b.check):soon(a.due,b.due));
    if(!l.length)return null;
    const title=stageName(st)+' ('+l.length+')';
    if(st==='Active'||st==='Waiting')return el('div',{className:'group'},el('h2',{textContent:title}),...l.map(projectCard));
    return el('details',{className:'group',open:openGroups.has(st),ontoggle:e=>openGroups[e.target.open?'add':'delete'](st)},el('summary',{textContent:title}),...l.map(projectCard));
  }).filter(Boolean);
  $('pipes').replaceChildren(...(groups.length?groups:[empty(L('No projects yet. Add your first one above.','Niciun proiect încă. Adaugă primul mai sus.'))]));
}
const habitText=g=>{const l=cfg.habits.filter(h=>h.goal===g);return l.length?L('Habits, last 7 days: ','Obiceiuri, ultimele 7 zile: ')+l.map(h=>nameOf(h)+' '+week7(h)+L(' of 7',' din 7')).join(', '):L('No habit linked yet.','Niciun obicei legat încă.')};
function goals(){
  const g=of('g');
  if(!$('goals').contains(document.activeElement))$('goals').replaceChildren(...(g.length?g.map(x=>{const {key,...v}=x,out=el('span',{className:'soft',textContent:x.pct+'%'});
    return el('div',{className:'it'},el('span',{className:'g',textContent:x.name+(x.due?L(' (by ',' (până la ')+x.due+')':'')}),out,del(()=>drop(key),L('Delete goal','Șterge obiectivul')),el('div',{className:'soft',style:'flex-basis:100%',textContent:habitText(key)}),el('input',{type:'range',min:0,max:100,step:5,value:x.pct,style:'flex-basis:100%',ariaLabel:L('Progress on ','Progres: ')+x.name,oninput:e=>out.textContent=e.target.value+'%',onchange:e=>{if(guard()){e.target.blur();put(key,{...v,pct:+e.target.value})}}}))}):[empty(L('No goals yet. Pick one to three.','Niciun obiectiv încă. Alege unul până la trei.'))]));
}
function review(){
  const nk='w-'+dkey(monday()),pk='w-'+dkey(monday(-1)),p=items[pk],n=items[nk]||{d:['','',''],done:[false,false,false]};
  const prev=p?p.d.map((t,i)=>t?el('label',{className:'it'},el('input',{type:'checkbox',checked:!!p.done[i],onchange:e=>{if(!guard())return;const done=[...p.done];done[i]=e.target.checked;put(pk,{...p,done})}}),el('span',{className:'g',textContent:t})):null).filter(Boolean):[];
  $('prev').replaceChildren(...(prev.length?prev:[empty(L('Nothing from last week yet.','Nimic de săptămâna trecută.'))]));
  if(!$('next').contains(document.activeElement))$('next').replaceChildren(...[0,1,2].map(i=>el('div',{className:'it'},el('input',{className:'g',value:n.d[i]||'',ariaLabel:L('Decision ','Decizia ')+(i+1),placeholder:L('Decision ','Decizia ')+(i+1),maxLength:150,onchange:e=>{if(!guard())return;const c=items[nk]||n,d=[...c.d];d[i]=e.target.value;items[nk]={...c,d};save(nk,items[nk])}}))));
  const js=of('j'),today=dkey(new Date());
  const row=j=>{const {key}=j;const days=Math.round((Date.parse(j.check)-Date.parse(today))/864e5);
    const when=j.result||!j.check?'':days>1?L(' (in '+days+' days)',' (în '+days+' zile)'):days===1?L(' (tomorrow)',' (mâine)'):days===0?L(' (today)',' (azi)'):L(' ('+-days+(days===-1?' day':' days')+' ago)',' (acum '+-days+(days===-1?' zi':' zile')+')');
    const unsure=!j.result&&!j.conf?[el('select',{ariaLabel:L('How sure are you about ','Cât de sigur ești: ')+j.what,onchange:e=>{e.target.blur();patch(key,{conf:+e.target.value})}},el('option',{value:'',textContent:L('How sure?','Cât de sigur?')}),...CONF.map(c=>el('option',{value:c,textContent:c+L('% sure','% sigur')})))]:[];
    return el('div',{className:'it'},el('span',{className:'g',style:'flex-basis:100%'},el('b',{textContent:j.what}),el('div',{className:'soft',textContent:[j.why,j.conf?j.conf+L('% sure','% sigur'):'',L('check on ','verific pe ')+(j.check||L('no date','fără dată'))+when].filter(Boolean).join(' · ')})),
      ...unsure,...(j.result?[el('span',{className:'soft',textContent:RESULT(j.result)})]:['As expected','Not as expected'].map(t=>btn(RESULT(t),()=>patch(key,{result:t})))),
      ...(!j.result&&j.check<=today?[btn(L('Check in 2 weeks','Verific în 2 săptămâni'),()=>patch(key,{check:dkey(addDays(new Date(),14))}))]:[]),
      del(()=>drop(key),L('Delete decision','Șterge decizia')))};
  if(!($('journal').contains(document.activeElement)&&document.activeElement.tagName==='SELECT'))$('journal').replaceChildren(...js.map(row));
  calib(js);
  const due=js.filter(j=>!j.result&&j.check<=today);$('dueCard').hidden=!due.length;
  if(!($('due').contains(document.activeElement)&&document.activeElement.tagName==='SELECT'))$('due').replaceChildren(...due.map(row));
}
const CONF=[50,60,70,80,90,95];
function calib(js){
  const c=js.filter(j=>j.result&&j.conf),right=l=>l.filter(j=>j.result==='As expected').length;
  if(!c.length){$('calib').replaceChildren(empty(L('Say how sure you are when you save a decision. Once you check some, this shows whether 80% sure really means right 8 times in 10.','Spune cât de sigur ești când salvezi o decizie. După ce verifici câteva, vezi dacă 80% sigur înseamnă chiar corect de 8 ori din 10.')));return}
  const said=Math.round(c.reduce((a,j)=>a+j.conf,0)/c.length),was=Math.round(right(c)/c.length*100);
  const verdict=c.length<5?L('Check at least 5 before reading much into this.','Verifică cel puțin 5 înainte să tragi concluzii.'):said-was>10?L('You tend to be more sure than you should be.','Tinzi să fii mai sigur decât ar trebui.'):was-said>10?L('You are right more often than you expect.','Ai dreptate mai des decât crezi.'):L('Your confidence matches your results well.','Încrederea ta se potrivește cu rezultatele.');
  $('calib').replaceChildren(el('p',{style:'margin:0 0 4px;font-weight:500',textContent:L(`On average you were ${said}% sure and right ${was}% of the time.`,`În medie ai fost ${said}% sigur și ai avut dreptate în ${was}% din cazuri.`)}),el('div',{className:'soft',textContent:verdict}),
    ...[...new Set(c.map(j=>j.conf))].sort((a,b)=>a-b).map(n=>{const l=c.filter(j=>j.conf===n),i=el('i');i.style.width=right(l)/l.length*100+'%';
      return el('div',{className:'it'},el('span',{className:'g',textContent:n+L('% sure','% sigur')}),el('span',{className:'soft',textContent:L('right ','corect ')+right(l)+L(' of ',' din ')+l.length}),el('div',{className:'bar',style:'flex-basis:100%'},i))}));
}
let view='now',finishing=null,year=String(new Date().getFullYear());
const KIND={book:['Book','Carte','learning'],project:['Project','Proiect','work'],skill:['Subject','Subiect','goal']};
// books live in b- entries; subjects are the skills that hours are logged against, plus their entry
function learnItems(){
  const all=of('b'),used=new Set();
  const subjects=cfg.skills.map(k=>{const e=all.find(x=>x.kind==='skill'&&x.skill===k.id);if(e)used.add(e.key);
    return{status:'todo',why:'',note:'',...e,key:e?e.key:'b-s-'+k.id,kind:'skill',skill:k.id,title:nameOf(k),target:k.target}});
  return [...subjects,...all.filter(x=>x.kind!=='project'&&!used.has(x.key)).map(x=>({status:'done',why:'',note:'',...x}))];
}
const studyTarget=()=>learnItems().filter(x=>x.kind==='skill'&&x.status==='reading').reduce((a,x)=>a+(x.target||0),0);
function change(x,patch_){
  if(!guard())return;const old=items[x.key]||{kind:x.kind,skill:x.skill,title:cfg.skills.find(k=>k.id===x.skill)?.name||x.title,status:x.status,why:'',note:'',date:''};
  put(x.key,{...old,...patch_});
}
function start(x){
  const busyWith=learnItems().find(y=>y.kind===x.kind&&y.status==='reading');
  if(busyWith){$('note').textContent=L('Finish or drop "'+busyWith.title+'" first. One '+(x.kind==='book'?'book':'subject')+' at a time.','Termină sau abandonează întâi „'+busyWith.title+'”. '+(x.kind==='book'?'O carte':'Un subiect')+' pe rând.');return}
  change(x,{status:'reading',date:''});setView('now');
}
function addLearn(k,title,why,goal,hours){
  const extra={status:'todo',why:why||'',goal:goal||null,note:'',date:''};
  if(k==='skill'){
    const have=cfg.skills.find(s=>[s.name,nameOf(s)].some(n=>n.toLowerCase()===title.toLowerCase()));
    if(have){$('note').textContent=L('That subject is already on your list.','Subiectul e deja în listă.');return false}
    const id=uid();cfg.skills=[...cfg.skills,{id,name:title,target:hours>0?hours:3}];save('config',cfg);put('b-s-'+id,{kind:'skill',skill:id,title,...extra});
  }else put('b-'+uid(),{kind:'book',title,...extra});
  return true;
}
function removeLearn(x){if(x.skill){cfg.skills=cfg.skills.filter(k=>k.id!==x.skill);save('config',cfg)}if(items[x.key])drop(x.key);else render()}
const goalLine=x=>[x.why,x.goal&&items[x.goal]?L('For: ','Pentru: ')+items[x.goal].name:''].filter(Boolean).join(' · ');
const typing=id=>$(id).contains(document.activeElement)&&['INPUT','SELECT'].includes(document.activeElement.tagName)&&document.activeElement.type!=='checkbox';
function setView(v){view=v;finishing=null;document.activeElement?.blur();learn()}
function current(x){
  const why=el('input',{className:'wide',value:x.why||'',maxLength:150,placeholder:L('Why this one? One line.','De ce asta? Un rând.'),ariaLabel:L('Why ','De ce ')+x.title,onchange:e=>{e.target.blur();change(x,{why:e.target.value.trim()})}});
  const goal=el('select',{className:'wide',ariaLabel:L('Goal for ','Obiectiv pentru ')+x.title,onchange:e=>{e.target.blur();change(x,{goal:e.target.value||null})}},...goalOptions(x.goal));
  const card=el('div',{className:'it'},el('b',{className:'wide',textContent:x.title}),why,...(of('g').length?[goal]:[]));
  if(x.kind==='skill'){
    const h=hoursIn(weekDays(),x.skill),i=el('i');i.style.width=Math.min(100,h/x.target*100)+'%';
    card.append(el('div',{className:'bar wide'},i),el('span',{className:'soft g',textContent:+h.toFixed(1)+L(' h this week, aim ',' h săptămâna asta, țintă ')}),
      el('input',{type:'number',className:'num',min:0.5,step:0.5,value:x.target,ariaLabel:L('Hours a week for ','Ore pe săptămână pentru ')+x.title,onchange:e=>{const v=+e.target.value;e.target.blur();if(guard()&&v>0){cfg.skills=cfg.skills.map(k=>k.id===x.skill?{...k,target:v}:k);save('config',cfg)}render()}}),
      el('div',{className:'soft wide',textContent:L('Log time in the quick entry bar, for example 1h '+x.title.toLowerCase(),'Notează timpul în bara de adăugare rapidă, de exemplu 1h '+x.title.toLowerCase())}));
  }
  if(finishing===x.key){
    const lines=[1,2,3].map(n=>el('input',{className:'wide',maxLength:150,placeholder:L('Takeaway '+n,'Ideea '+n),ariaLabel:L('Takeaway '+n,'Ideea '+n)}));
    const finish=note=>{finishing=null;document.activeElement?.blur();const tick=x.kind==='book'?autoTick(dkey(new Date()),'book'):'';change(x,{status:'done',date:dkey(new Date()),note});$('note').textContent=L('Done. Saved under Learn.','Gata. Salvat la Învăț.')+tick};
    card.append(el('div',{className:'soft wide',textContent:L('Three lines you are keeping from it:','Trei rânduri cu care rămâi:')}),...lines,
      Object.assign(btn(L('Save','Salvează'),()=>finish(lines.map(l=>l.value.trim()).filter(Boolean).join('\n'))),{className:'go'}),btn(L('Skip','Sari peste'),()=>finish('')),btn(L('Cancel','Renunță'),()=>{finishing=null;learn()}));
  }else card.append(Object.assign(btn(L('Finished it','Am terminat'),()=>{finishing=x.key;document.activeElement?.blur();learn()}),{className:'go'}),
    btn(L('Later','Mai târziu'),()=>change(x,{status:'todo'})),btn(L('Drop','Abandonează'),()=>change(x,{status:'dropped'})));
  return card;
}
function learn(){
  document.querySelectorAll('#segLearn button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view));
  $('vNow').hidden=view!=='now';$('vNext').hidden=view!=='next';$('vDone').hidden=view!=='done';
  const list=learnItems(),by=st=>list.filter(x=>x.status===st);
  for(const [box,k,none] of [['curBook','book',L('No book in progress.','Nicio carte în lucru.')],['curSubject','skill',L('No subject in progress.','Niciun subiect în lucru.')]]){
    if(typing(box))continue;
    const cur=by('reading').filter(x=>x.kind===k);
    $(box).replaceChildren(...(cur.length?cur.map(current):[empty(none),Object.assign(btn(L('Choose from Next','Alege din Urmează'),()=>setView('next')),{className:'link'})]));
  }
  const hv=Array.from({length:8},(_,i)=>hoursIn(weekDays(i-7))),max=Math.max(1,...hv);
  $('weeks').innerHTML=hv.map((h,i)=>{const bh=h/max*130,x=i*80+14;return `<path d="M${x} ${165-bh}h${bh>8?44:52}${bh>8?'l8 8':''}V165H${x}z" fill="var(--acc)"/><text x="${x+26}" y="${157-bh}" text-anchor="middle">${+h.toFixed(1)}</text><text x="${x+26}" y="188" text-anchor="middle">${i==7?L('now','acum'):'-'+(7-i)+L('w','s')}</text>`}).join('');
  $('weeks').setAttribute('aria-label',L('Study hours by week, oldest first: ','Ore de studiu pe săptămâni, de la cea mai veche: ')+hv.join(', '));
  if(document.activeElement!==$('egoal')){const v=$('egoal').value;$('egoal').replaceChildren(...goalOptions(v));$('egoal').options[0].textContent=L('Goal (optional)','Obiectiv (opțional)');$('egoal').hidden=!of('g').length}
  const row=(x,...acts)=>el('div',{className:'it'},chip(KIND[x.kind][2]),el('span',{className:'g'},el('b',{textContent:x.title}),el('div',{className:'soft',textContent:[L(KIND[x.kind][0],KIND[x.kind][1]),goalLine(x)].filter(Boolean).join(' · ')})),...acts,del(()=>removeLearn(x),L('Delete','Șterge')+' '+x.title));
  const taken=k=>by('reading').some(x=>x.kind===k);
  const groups=[['book',L('Books','Cărți')],['skill',L('Subjects','Subiecte')]].flatMap(([k,name])=>{const l=by('todo').filter(x=>x.kind===k);return l.length?[el('h3',{textContent:name}),...l.map(x=>{const go=btn(L('Start','Începe'),()=>start(x));go.className='go';if(taken(k))go.setAttribute('aria-disabled','true');return row(x,go,btn(L('Drop','Abandonează'),()=>change(x,{status:'dropped'})))})]:[]});
  $('todo').replaceChildren(...(groups.length?groups:[empty(L('Your list is empty. Add a book or a subject above.','Lista e goală. Adaugă o carte sau un subiect mai sus.'))]));
  const done=by('done').sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const books=done.filter(x=>x.kind==='book');
  $('shelfCard').hidden=!books.length;
  const SPINE=[['#8A5A32','#FAF7F2'],['#C89B6D','#111111'],['#111111','#FAF7F2'],['#EADFD0','#111111']];
  $('shelf').replaceChildren(...books.map((x,i)=>el('span',{textContent:x.title,title:x.title,style:`height:${96+(x.title.length*7+i*13)%34}px;background:${SPINE[i%4][0]};color:${SPINE[i%4][1]}`})));
  if(!typing('doneList'))$('doneList').replaceChildren(...(done.length?done.map(x=>row(x,el('input',{type:'date',value:x.date||'',ariaLabel:L('Date of ','Data: ')+x.title,onchange:e=>{if(e.target.value)change(x,{date:e.target.value})}}),...(x.note?[el('div',{className:'take',textContent:x.note})]:[]))):[empty(L('Nothing finished yet.','Nimic terminat încă.'))]));
  const gone=by('dropped');$('droppedCard').hidden=!gone.length;
  $('dropped').replaceChildren(...gone.map(x=>row(x,btn(L('Move to Next','Mută la Urmează'),()=>change(x,{status:'todo'})))));
}
// finished projects stay in Work; the yearly totals are on Review
function projects(){
  const extra=of('b').filter(x=>x.kind==='project'&&!(x.pipe&&items[x.pipe]?.stage==='Won'));
  $('doneProjects').hidden=!extra.length;
  $('projList').replaceChildren(...extra.map(x=>el('div',{className:'it'},el('span',{className:'g'},el('b',{textContent:x.title}),el('div',{className:'soft',textContent:[x.date,x.note].filter(Boolean).join(' · ')})),del(()=>drop(x.key),L('Delete','Șterge')+' '+x.title))));
}
function yearly(){
  const now=dkey(new Date()).slice(0,4),b=of('b');
  const done=learnItems().filter(x=>x.status==='done').map(x=>({kind:x.kind,y:(x.date||now).slice(0,4)}));
  const won=of('p').filter(p=>p.stage==='Won').map(p=>({kind:'project',y:(b.find(x=>x.pipe===p.key)?.date||p.won||p.due||now).slice(0,4)}));
  const extra=b.filter(x=>x.kind==='project'&&!(x.pipe&&items[x.pipe]?.stage==='Won')).map(x=>({kind:'project',y:(x.date||now).slice(0,4)}));
  const all=[...done,...won,...extra],years=[...new Set([now,year,...all.map(x=>x.y),...Object.keys(mlog).map(m=>m.slice(0,4))])].sort().reverse();
  if(document.activeElement!==$('jyear'))$('jyear').replaceChildren(...years.map(y=>el('option',{textContent:y,selected:y===year})));
  $('jcounts').replaceChildren(...[['book',L('Books read','Cărți citite')],['skill',L('Subjects learned','Subiecte învățate')],['project',L('Projects done','Proiecte gata')]].map(([k,name])=>{
    const t=el('button',{type:'button',onclick:()=>{if(k==='project')show('work');else{show('learn');setView('done')}}},el('span',{className:'top'},el('b',{textContent:all.filter(x=>x.kind===k&&x.y===year).length}),chip(KIND[k][2])),el('span',{className:'soft',textContent:name}));return t}));
}
const SAMPLE=[['salary',7000,1],['home',2000,0],['food',1150,0],['transport',220,0],['bills',430,0],['fun',380,0]].map((a,i)=>({id:'x'+i,cat:a[0],amt:a[1],inc:!!a[2],note:'example',day:i+1}));
const isSample=()=>!Object.values(months).some(m=>m.length)&&!Object.keys(items).some(k=>/^[ax]-/.test(k));
const entries=()=>isSample()?SAMPLE:(months[month]||[]);
// a refund adds to the account like income, but counts as less spending in its category
const spendOf=e=>e.refund?-e.amt:e.inc?0:e.amt;
const earnOf=e=>e.inc&&!e.refund?e.amt:0;
function totals(){let i=0,o=0,c={};for(const e of ronOnly(entries())){i+=earnOf(e);const v=spendOf(e);if(v){o+=v;c[e.cat]=(c[e.cat]||0)+v}}return{i:r2(i),o:r2(o),c}}

function save(id,data){
  if(!col)return;
  col.set(id,data); // at once: the store compares it with what this page last showed
}

function water(){
  const {i,o,c}=totals(),f=flowOf(month);
  const cats=Object.entries(f?ronOnly(months[month]||[]).filter(e=>spendOf(e)&&(!e.acc||f.ids.has(e.acc))).reduce((t,e)=>(t[e.cat]=r2((t[e.cat]||0)+spendOf(e)),t),{}):c).sort((a,b)=>b[1]-a[1]);
  // only the biggest categories get their own bar
  const out=cats.filter(x=>x[1]>0),backIn=r2(-cats.filter(x=>x[1]<0).reduce((a,x)=>a+x[1],0));
  const shown=out.filter(x=>x[0]!=='other').slice(0,4),rest=out.filter(x=>!shown.includes(x)).reduce((a,x)=>a+x[1],0);
  if(rest)shown.push(['other',rest]);
  const steps=[];let run=0;
  const bar=(label,v,color)=>{steps.push({label,v:Math.abs(v),lo:Math.min(run,run+v),hi:Math.max(run,run+v),color});run+=v};
  if(f)bar(L('start','început'),f.start,'var(--lb)');
  bar(catName('income'),f?f.income:i,'var(--good)');
  if(backIn)bar(L('money back','bani înapoi'),backIn,'var(--good)');
  shown.forEach(([k,v])=>bar(catName(k),-v,'var(--spend)'));
  if(f)[['savings',L('savings','economii')],['debts',L('debts','datorii')],['transfers',L('exchange','schimb')]].forEach(([k,n])=>{if(f[k])bar(n,f[k],'var(--sand)')});
  steps.push({label:catName('left'),v:run,lo:Math.min(0,run),hi:Math.max(0,run),color:run<0?'var(--bad)':'var(--acc)'});
  const hi=Math.max(1,...steps.map(x=>x.hi)),lo=Math.min(0,...steps.map(x=>x.lo)),Y=v=>25+(hi-v)/(hi-lo)*195,w=640/steps.length;
  $('water').innerHTML=`<line x1="0" x2="640" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)"/>`+steps.map((s,n)=>{
    const x=n*w+4,bw=w-8,t=Y(s.hi),bh=Math.max(1,Y(s.lo)-t),cut=Math.min(8,bh);return `<path d="M${x} ${t}H${x+bw-cut}L${x+bw} ${t+cut}V${t+bh}H${x}Z" fill="${s.color}"/><text x="${n*w+w/2}" y="${t-5}" text-anchor="middle">${fmt(s.v)}</text><text x="${n*w+w/2}" y="${n%2?256:241}" text-anchor="middle">${esc(s.label)}</text>`}).join('');
  $('water').setAttribute('aria-label',steps.map(x=>x.label+' '+fmt(x.v)).join(', ')+' RON');
}

function limits(){
  if(typing('limits'))return;
  const {c}=totals(),all=entries();
  $('limits').replaceChildren(...CATS.flatMap(k=>{
    const v=r2(c[k]||0),l=set.limits[k]||0,open=openLim===k;
    const fill=el('i');fill.style.width=Math.max(0,l?Math.min(100,v/l*100):v>0?100:0)+'%';fill.style.background=v>l?'var(--bad)':'var(--acc)';
    const ic=el('span',{className:'ic'});ic.innerHTML=icon(k==='home'?'house':k);
    const head=el('button',{type:'button',className:'lim',onclick:()=>{openLim=open?null:k;openEnt=null;document.activeElement?.blur();render()}},
      ic,el('span',{textContent:catName(k)}),el('span',{className:'bar'},fill),el('span',{textContent:fmt(v)+' / '+fmt(l)}));
    head.dataset.cat=k;head.setAttribute('aria-expanded',open);
    if(!open)return [head];
    // the same entries the bar adds up: RON spending in this category, and money that came back to it
    const mine=all.filter(e=>e.cat===k&&spendOf(e)).sort((a,b)=>b.day-a.day||(parseInt(b.id,36)||0)-(parseInt(a.id,36)||0));
    const counted=ronOnly(mine),other=mine.length-counted.length;
    return [head,el('div',{className:'limlist'},
      ...(counted.length?counted.map(e=>entryRow(e,'limits')):[el('div',{className:'soft',textContent:L('No entries here this month.','Nimic aici luna asta.')})]),
      ...(other?[el('div',{className:'soft',textContent:L('Entries in other currencies are not counted here: ','Înregistrările în alte monede nu se numără aici: ')+other})]:[]))];
  }));
}
const busy=id=>$(id).contains(document.activeElement)&&document.activeElement.tagName==='INPUT';
function settings(){
  const own=savingsTotal();$('setSav').disabled=own!=null;
  if(document.activeElement!==$('setSav'))$('setSav').value=own??set.sav??'';
  if(!busy('setLimits'))$('setLimits').replaceChildren(...CATS.map(k=>{
    const ic=chip(k==='home'?'house':k),input=el('input',{type:'number',min:0,step:50,value:Number(set.limits[k])||0,ariaLabel:L('Limit for ','Limita pentru ')+catName(k),onchange:e=>{if(!guard())return;set.limits={...set.limits,[k]:Math.max(0,+e.target.value||0)};save('settings',set);render()}});
    return el('div',{className:'setlim'},ic,el('span',{textContent:catName(k)}),input)}));
  const change=(list,id,patch)=>{if(!guard())return;cfg[list]=cfg[list].map(x=>x.id===id?{...x,...patch}:x);save('config',cfg);render()};
  const remove=(list,id)=>{cfg[list]=cfg[list].filter(x=>x.id!==id);save('config',cfg);render()};
  const rename=(list,x)=>el('input',{className:'g',value:nameOf(x),maxLength:list==='habits'?60:40,ariaLabel:L('Name','Nume'),onchange:e=>{const v=e.target.value.trim();e.target.blur();if(v&&v!==nameOf(x))change(list,x.id,{name:v});else render()}});
  if(!busy('setHabits'))$('setHabits').replaceChildren(...(cfg.habits.length?cfg.habits.map(h=>
    el('div',{className:'it'},rename('habits',h),del(()=>remove('habits',h.id),L('Delete habit','Șterge obiceiul')),el('label',{className:'soft wide',textContent:L('Ticks itself from','Se bifează singur din')}),
      el('select',{className:'wide',ariaLabel:L('Ticks itself from: ','Se bifează singur din: ')+nameOf(h),onchange:e=>{const v=e.target.value;e.target.blur();change('habits',h.id,{auto:v})}},...autoChoices().map(([v,t])=>el('option',{value:v,textContent:t,selected:v===(h.auto||'')}))))):[empty(L('No habits yet. Add one below.','Niciun obicei încă. Adaugă unul mai jos.'))]));

}
function cash(){
  const {i,o}=totals();
  ratesView();
  const own=savingsTotal(), sav=own??set.sav??10000, inc=set.inc??Math.max(0,i), spd=set.spd??Math.max(0,o);
  if(document.activeElement!==$('sav'))$('sav').value=sav;
  [['inc',inc],['spd',spd]].forEach(([k,v])=>{if(document.activeElement!==$(k))$(k).value=Math.round(v)});
  const net=inc-spd, out=net<0?sav/-net:null;
  $('sav').disabled=own!=null;
  $('run').textContent=(own!=null?savingsNote()+' ':set.sav==null?L('Enter your savings above. Example: ','Scrie economiile mai sus. Exemplu: '):'')+(out!=null?L(`Savings last about ${out.toFixed(1)} months.`,`Economiile ajung cam ${out.toFixed(1)} luni.`):L(`Savings don't run out. You add ${fmt(net)} RON a month.`,`Economiile nu se termină. Pui deoparte ${fmt(net)} RON pe lună.`));
  const pts=Array.from({length:25},(_,m)=>Math.max(0,sav+net*m)),max=Math.max(...pts,1),X=m=>78+m/24*540,Y=v=>205-v/max*185;
  $('line').innerHTML=[0,.5,1].map(f=>`<line x1="78" x2="618" y1="${Y(max*f)}" y2="${Y(max*f)}" stroke="var(--line)"/><text x="72" y="${Y(max*f)+4}" text-anchor="end">${fmt(max*f)}</text>`).join('')+[0,6,12,18,24].map(m=>`<text x="${X(m)}" y="225" text-anchor="middle">${m}${L('m','l')}</text>`).join('')+`<polyline fill="none" stroke="var(--acc)" stroke-width="2.5" points="${pts.map((v,m)=>X(m)+','+Y(v)).join(' ')}"/>`+[0,6,12,18,24].map(m=>`<circle cx="${X(m)}" cy="${Y(pts[m])}" r="5" fill="var(--card)" stroke="var(--acc)" stroke-width="2.5"/>`).join('');
  $('line').setAttribute('aria-label',L('Savings over 24 months. ','Economii pe 24 de luni. ')+$('run').textContent);
}

// one money entry, with its edit form when open. where: 'ents' (the month list) or 'limits' (under a monthly limit)
function entryRow(e,where){
  const r=document.createElement('div');r.className='ent';
  const add=(t,v)=>{const x=document.createElement(t);x.textContent=v;r.append(x);return x};
  const open=openEnt===e.id&&openIn===where&&!isSample(),redraw=()=>{document.activeElement?.blur();list();limits()};
  add('i','').innerHTML=icon(e.inc?'salary':e.cat==='home'?'house':e.cat);
  const mid=add('button',catName(e.cat)+(e.note?' · '+(isSample()?L('example','exemplu'):e.note):''));mid.type='button';mid.className='mid';mid.disabled=isSample();
  mid.append(el('small',{textContent:[pad(e.day)+'.'+month.slice(5),e.acc?accName(e.acc):''].filter(Boolean).join(' · ')}));
  mid.setAttribute('aria-expanded',open);mid.onclick=()=>{openEnt=open?null:e.id;openIn=where;draft={};redraw()};
  // under a limit the figure is what it adds to the bar, so money back shows as a minus
  add('b',(where==='limits'?(spendOf(e)<0?'−':''):e.inc?'+':'−')+money(e.amt)+(curOf(e)==='RON'?'':' '+curOf(e)));
  const d=add('button',L('Delete','Șterge'));d.type='button';d.hidden=isSample();let armed=false;
  d.onclick=()=>{if(!armed){armed=true;d.textContent=L('Confirm','Confirmă');return}months[month]=months[month].filter(x=>x.id!==e.id);save('m-'+month,{items:months[month]});render()};
  if(open)r.append(editForm(e));
  return r;
}
// draft holds only what was changed, so a redraw keeps the typing and Save leaves the rest as it is
function editForm(e){
  const now={...e,...draft},date=now.date??month+'-'+pad(e.day),today=dkey(new Date());
  const field=(text,x,cls)=>el('label',{className:cls||''},text,x);
  const note=el('input',{name:'note',value:now.note||'',autocomplete:'off',oninput:x=>{draft.note=x.target.value}});
  const amt=el('input',{name:'amt',value:String(now.amt),inputMode:'decimal',autocomplete:'off',oninput:x=>{draft.amt=x.target.value}});
  const day=el('input',{name:'date',type:'date',value:date,max:date>today?date:today,onchange:x=>{draft.date=x.target.value}});
  const cats=e.inc&&!e.refund?[...new Set(['salary','income',e.cat])]:[...new Set([...CATS,e.cat])];
  const cat=el('select',{name:'cat',onchange:x=>{draft.cat=x.target.value}},...cats.map(c=>el('option',{value:c,textContent:catName(c),selected:c===now.cat})));
  const acc=el('select',{name:'acc',onchange:x=>{const a=accById(x.target.value);Object.assign(draft,a?{acc:a.key,cur:a.cur}:{acc:null})}},
    el('option',{value:'',textContent:L('No account','Fără cont')+' · '+curOf(now)}),...options(accounts(),now.acc));
  return el('form',{className:'edit',noValidate:true,onsubmit:x=>{x.preventDefault();saveEntry(e.id)}},
    field(L('Name','Nume'),note,'wide'),field(L('Amount','Sumă')+' ('+curOf(now)+')',amt),field(L('Date','Data'),day),
    field(L('Category','Categorie'),cat),...(accounts().length?[field(L('Account','Cont'),acc)]:[]),
    el('button',{type:'submit',className:'go',textContent:L('Save','Salvează')}));
}
function saveEntry(id){
  if(!guard())return;
  const old=(months[month]||[]).find(x=>x.id===id);if(!old)return;
  const {amt,date,note,...rest}=draft,next={...old,...rest};
  if(note!==undefined)next.note=note.trim();
  if(amt!==undefined){
    const t=String(amt).replace(/\s/g,''),v=/^\d+([.,]\d+)?$/.test(t)?r2(num(t)):0;
    if(!(v>0)){$('note').textContent=L('Check the amount.','Verifică suma.');return}
    next.amt=v;
    // a payment that is partly paid back keeps the same share
    if(old.owed&&old.amt)next.owed=r2(old.owed*v/old.amt);
  }
  let to=month;
  if(date){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||(date>dkey(new Date())&&date!==month+'-'+pad(old.day))){$('note').textContent=L('Check the date.','Verifică data.');return}
    to=date.slice(0,7);next.day=+date.slice(8);
  }
  if(to===month)months[month]=months[month].map(x=>x.id===id?next:x);
  else{
    // written to its new month first, so it can never be lost in between
    months[to]=[...(months[to]||[]),next];save('m-'+to,{items:months[to]});
    months[month]=months[month].filter(x=>x.id!==id);
  }
  save('m-'+month,{items:months[month]});
  openEnt=null;draft={};document.activeElement?.blur();render();
  $('note').textContent=to===month?L('Entry saved.','Înregistrare salvată.'):L('Saved and moved to ','Salvat și mutat în ')+monthName(to)+' '+to.slice(0,4)+'.';
}
function list(){
  if(typing('ents'))return;
  const box=$('ents');box.textContent='';
  const sample=isSample();
  const es=[...entries().map(e=>({e,day:e.day,at:parseInt(e.id,36)||0})),...(sample?[]:of('x').filter(m=>moveMonth(m)===month).map(m=>({m,day:+m.date.slice(8),at:stamp(m.key)})))].sort((a,b)=>b.day-a.day||b.at-a.at);
  if(!es.length){box.append(empty(L('No entries for this month yet. Add one in the quick entry bar.','Nimic notat luna asta. Adaugă din bara de adăugare rapidă.')));return}
  for(const {e,m,day} of es){
    if(!m){box.append(entryRow(e,'ents'));continue}
    const r=document.createElement('div');r.className='ent moved';
    const t=moveText(m),i=el('i');i.innerHTML=icon(t.ic);
    r.append(i,el('span',{},t.title,el('small',{textContent:[pad(day)+'.'+month.slice(5),t.sub].filter(Boolean).join(' · ')})),el('b',{textContent:t.sum}),del(()=>removeMove(m),L('Delete','Șterge')+' '+t.title));
    box.append(r);
  }
}

// ---- subscriptions (s-* items) and money that comes back ----
// paid and pending are read from the money entries, so deleting an entry undoes them
const billDay=(x,m)=>m+'-'+pad(Math.min(x.day,monthLen(+m.slice(0,4),+m.slice(5)-1)));
const allMoney=()=>Object.entries(months).flatMap(([month,l])=>l.map(e=>({e,month})));
const paidFor=(key,m)=>allMoney().find(p=>p.e.sub===key&&p.e.per===m&&!p.e.refund);
const pendingBack=()=>{const all=allMoney(),got=new Set(all.filter(p=>p.e.refund).map(p=>p.e.of));return all.filter(p=>p.e.owed>0&&!got.has(p.e.id)).sort((a,b)=>a.month.localeCompare(b.month)||a.e.day-b.e.day)};
const monthName=m=>dayDate(m+'-01').toLocaleDateString(loc(),{month:'long'});
function addMoney(e){
  const k=ym(new Date());month=k;
  months[k]=[...(months[k]||[]),{id:uid(),day:new Date().getDate(),...e}];save('m-'+k,{items:months[k]});
  document.activeElement?.blur();render();
}
// logged=false: it was paid before and the balance already counts it, so no account is touched
function paySub(x,logged){
  if(!guard()||paidFor(x.key,ym(new Date())))return;
  const own=accById(x.acc),acc=logged?(own&&own.cur===x.cur?own:spendAcc(x.cur)):null,owed=r2(x.amt*(x.back||0)/100);
  openSub=null;
  addMoney({cat:x.cat,amt:x.amt,inc:false,note:x.name,sub:x.key,per:ym(new Date()),...(acc?{acc:acc.key}:{}),...(x.cur==='RON'?{}:{cur:x.cur}),...(owed?{owed,owedBy:x.from||''}:{})});
  say(L('Paid ','Plătit ')+x.name+', '+money(x.amt)+' '+x.cur+'.'+(owed?L(' '+money(owed)+' '+x.cur+' should come back.',' Trebuie să primești înapoi '+money(owed)+' '+x.cur+'.'):'')+nowIn(acc?.key));
}
function receiveBack(p,amt){
  if(!guard()||!pendingBack().some(q=>q.e.id===p.e.id))return;
  const cur=curOf(p.e),paid=accById(p.e.acc),acc=paid||spendAcc(cur);
  addMoney({cat:p.e.cat,amt,inc:true,refund:true,of:p.e.id,note:L('Money back: ','Bani înapoi: ')+p.e.note,...(acc?{acc:acc.key}:{}),...(cur==='RON'?{}:{cur})});
  say(L('Received ','Primit ')+money(amt)+' '+cur+'.'+nowIn(acc?.key));
}
let openSub=null;
const catOptions=sel=>CATS.map(c=>el('option',{value:c,textContent:catName(c),selected:c===sel}));
function subForm(){
  const cat=$('suCat'),acc=$('suAcc');
  if(document.activeElement!==cat)cat.replaceChildren(...catOptions(cat.value||'bills'));
  if(document.activeElement!==acc){const list=inCur($('suCur').value),keep=list.some(a=>a.key===acc.value)?acc.value:'';
    acc.replaceChildren(...options(list,keep,L('Pay from: current account','Plătit din: contul curent')));acc.value=keep;acc.hidden=!list.length}
}
function subRow(x){
  const m=ym(new Date()),paid=paidFor(x.key,m),open=openSub===x.key,late=!paid&&billDay(x,m)<dkey(new Date())&&!(x.added&&billDay(x,m)<x.added);
  const info=[paid?L('paid this month','plătit luna asta'):L('due ','termen ')+shortDate(billDay(x,m)),x.back?x.back+L('% back',' % înapoi')+(x.from?L(' from ',' de la ')+x.from:''):''].filter(Boolean).join(' · ');
  const head=el('button',{type:'button',className:'acc',onclick:()=>{openSub=open?null:x.key;document.activeElement?.blur();subs()}},
    el('span',{className:'g'},el('b',{textContent:x.name}),el('small',{className:late?'late':'',textContent:info})),el('b',{textContent:money(x.amt)+' '+x.cur}));
  head.setAttribute('aria-expanded',open);
  const row=el('div',{className:'it sub'},head,...(paid?[]:[Object.assign(btn(L('Paid','Plătit'),()=>paySub(x,true),L('Mark as paid: ','Marchează plătit: ')+x.name),{className:'go'})]));
  if(!open)return row;
  const field=(label,props)=>{const i=el('input',{...props,ariaLabel:label+': '+x.name});return [el('label',{},label,i),i]};
  const [l1,amt]=field(L('Price','Preț'),{type:'number',step:'0.01',min:0.01,value:x.amt});
  const [l2,day]=field(L('Billing day','Ziua plății'),{type:'number',min:1,max:31,value:x.day});
  const [l3,back]=field(L('Money back %','Bani înapoi %'),{type:'number',min:0,max:100,value:x.back||''});
  const [l4,from]=field(L('From','De la'),{maxLength:40,value:x.from||''});
  const save_=()=>{if(!guard())return;const {key,...v}=x,a=r2(num(amt.value)),d=Math.round(num(day.value));
    if(!(a>0)||!(d>=1&&d<=31)){$('note').textContent=L('Check the price and the billing day.','Verifică prețul și ziua plății.');return}
    openSub=null;document.activeElement?.blur();put(key,{...v,amt:a,day:d,back:Math.min(100,Math.max(0,num(back.value)||0)),from:from.value.trim()})};
  row.append(el('div',{className:'two-in'},l1,l2),el('div',{className:'two-in'},l3,l4),Object.assign(btn(L('Save','Salvează'),save_),{className:'go'}),
    ...(paid||!accounts().length?[]:[btn(L('Paid before, keep balance','Plătit deja, fără sold'),()=>paySub(x,false))]),
    del(()=>{openSub=null;drop(x.key)},L('Delete subscription','Șterge abonamentul')));
  return row;
}
function subs(){
  subForm();
  const all=of('s').sort((a,b)=>a.day-b.day),real=x=>x.amt*(1-(x.back||0)/100);
  const per=f=>CURS.map(c=>[c,r2(all.filter(x=>x.cur===c).reduce((t,x)=>t+f(x),0))]).filter(v=>v[1]>0).map(([c,v])=>money(v)+' '+c).join(' + ')||'0';
  $('subSum').textContent=!all.length?L('Add what you pay every month. Tap Paid when you pay it, and it is logged for you.','Adaugă ce plătești lunar. Apasă Plătit când plătești și se notează singur.')
    :per(x=>x.amt)+L(' a month',' pe lună')+(all.some(x=>x.back)?L(' · your real cost ',' · costul tău real ')+per(real):'')+'.';
  if(!typing('subList'))$('subList').replaceChildren(...all.map(subRow));
  const back=pendingBack();$('backBox').hidden=!back.length;
  if(!typing('backList'))$('backList').replaceChildren(...back.map(p=>{
    const cur=curOf(p.e),amt=el('input',{type:'number',className:'num',step:'0.01',min:0.01,value:p.e.owed,ariaLabel:L('Amount received for ','Suma primită pentru ')+p.e.note});
    return el('div',{className:'it'},el('span',{className:'g'},el('b',{textContent:p.e.note}),el('div',{className:'soft',textContent:[p.e.owedBy,monthName(p.month),cur].filter(Boolean).join(' · ')})),amt,
      Object.assign(btn(L('Received','Primit'),()=>{const v=r2(num(amt.value));if(v>0)receiveBack(p,v)}),{className:'go'}));
  }));
}
$('suCur').onchange=e=>{e.target.blur();subForm()};
$('subForm').onsubmit=ev=>{ev.preventDefault();if(!guard())return;
  const name=$('suName').value.trim(),amt=r2(num($('suAmt').value)),day=Math.round(num($('suDay').value));
  if(!name||!(amt>0)||!(day>=1&&day<=31))return;
  put('s-'+uid(),{name,amt,cur:$('suCur').value,day,cat:$('suCat').value,acc:$('suAcc').value,back:Math.min(100,Math.max(0,num($('suBack').value)||0)),from:$('suFrom').value.trim(),added:dkey(new Date())});
  ['suName','suAmt','suDay','suBack','suFrom'].forEach(i=>$(i).value='');$('suAcc').value='';$('subAdd').open=false;document.activeElement?.blur();render();
  $('note').textContent=L('Subscription added.','Abonament adăugat.')};

function render(){
  const keys=[...new Set([ym(nowD),month,...Object.keys(months)])].sort().reverse();
  $('month').innerHTML=keys.filter(k=>/^\d{4}-\d{2}$/.test(k)).map(k=>`<option ${k===month?'selected':''}>${k}</option>`).join('');
  const {i,o}=totals();
  const f=flowOf(month),left=f?f.end:i-o;
  $('sIn').textContent=fmt(i);$('sOut').textContent=fmt(o);$('sLeft').textContent=fmt(left);$('sLeft').style.color=left<0?'var(--bad)':'';
  $('sLeftL').textContent=f&&month<ym(new Date())?L('Left at month end','Rămas la final'):L('Left','Rămas');
  $('mFlow').hidden=!f;$('mFlow').textContent=f?flowText(f):'';
  syncLine();
  water();limits();cash();list();subs();moneyViews();
  const other=CURS.slice(1).flatMap(c=>{const l=entries().filter(e=>curOf(e)===c),sum=f=>r2(l.reduce((a,e)=>a+f(e),0)),out=sum(spendOf),got=sum(earnOf);
    return [{c,out,got}]});
  const spentIn=other.filter(x=>x.out).map(x=>money(x.out)+' '+x.c),gotIn=other.filter(x=>x.got).map(x=>money(x.got)+' '+x.c);
  const extra=[...(spentIn.length?[L('spent ','cheltuit ')+spentIn.join(', ')]:[]),...(gotIn.length?[L('received ','primit ')+gotIn.join(', ')]:[])];
  $('mNote').textContent=isSample()?L('Example figures until your first money entry.','Cifre de exemplu până la prima ta înregistrare.'):extra.length?L('RON below. Also ','Mai jos în RON. În plus: ')+extra.join(', ')+'.':'';
  week();dayLog();past();overview();thread();tasks();habits();glass();mood();pipes();goals();links();review();settings();learn();projects();yearly();pixels();
}

// ---- planning: other days and repeating tasks ----
const WD={sunday:0,sun:0,duminica:0,monday:1,mon:1,luni:1,tuesday:2,tue:2,tues:2,marti:2,wednesday:3,wed:3,miercuri:3,thursday:4,thu:4,thur:4,thurs:4,joi:4,friday:5,fri:5,vineri:5,saturday:6,sat:6,sambata:6};
const MON={jan:1,january:1,ian:1,ianuarie:1,feb:2,february:2,februarie:2,mar:3,march:3,martie:3,apr:4,april:4,aprilie:4,may:5,mai:5,jun:6,june:6,iun:6,iunie:6,jul:7,july:7,iul:7,iulie:7,aug:8,august:8,sep:9,sept:9,september:9,septembrie:9,oct:10,october:10,octombrie:10,nov:11,november:11,noiembrie:11,noi:11,dec:12,december:12,decembrie:12};
const key_=w=>plain(String(w||'').toLowerCase()).replace(/\.$/,'');
const monthLen=(y,m)=>new Date(y,m+1,0).getDate();
const repOn=(r,k)=>{const d=dayDate(k);return r.type==='week'?r.days.includes(d.getDay()):d.getDate()===Math.min(r.day,monthLen(d.getFullYear(),d.getMonth()))};
const nextOn=(r,after)=>{for(let i=1;i<=62;i++){const k=dkey(addDays(dayDate(after),i));if(repOn(r,k))return k}return after};
const onOrAfter=(r,k)=>repOn(r,k)?k:nextOn(r,k);
// "every mon, thu gym", "every month 1 rent", "în fiecare luni sală"
function parseRepeat(text){
  const t=tok(text),w=t.map(key_);
  for(let i=0;i<t.length;i++){
    const every=w[i]==='every'||w[i]==='fiecare',monthly=w[i]==='monthly'||w[i]==='lunar',weekly=w[i]==='weekly'||w[i]==='saptamanal';
    if(!every&&!monthly&&!weekly)continue;
    const from=every&&w[i-1]==='in'?i-1:i;let j=i+1,type=monthly?'month':weekly?'week':null;
    if(every){
      if(w[j]==='day'||w[j]==='zi')return{daily:true};
      if(/^\d+$/.test(w[j])&&/^(days?|weeks?|months?|zile|saptamani|luni)$/.test(w[j+1]||''))return{unsupported:true};
      if(w[j]==='month'||w[j]==='luna'){type='month';j++}else if(w[j]==='week'||w[j]==='saptamana'){type='week';j++}
    }
    while(['on','the','pe'].includes(w[j]))j++;
    let rep=null;
    if(type==='month'){
      const n=(w[j]||'').match(/^([12]?\d|3[01])(st|nd|rd|th)?$/);
      if(n&&+n[1]>0){rep={type,day:+n[1]};j++}else if(every)rep={type,day:null};
    }else{
      const days=[];
      while(j<t.length){
        if(w[j] in WD){days.push(WD[w[j]]);j++}
        else if(days.length&&[',','and','si','&'].includes(w[j])&&w[j+1] in WD)j++;
        else break;
      }
      if(days.length)rep={type:'week',days:[...new Set(days)]};else if(every&&type==='week')rep={type,days:null};
    }
    if(rep)return{rep,rest:joinTok([...t.slice(0,from),...t.slice(j)])};
  }
  return null;
}
function calDate(day,month,year){
  const now=new Date();let y=year||now.getFullYear();
  if(!(month>=1&&month<=12&&day>=1&&day<=monthLen(y,month-1)))return null;
  let k=dkey(new Date(y,month-1,day));
  if(!year&&k<dkey(now))k=dkey(new Date(y+1,month-1,Math.min(day,monthLen(y+1,month-1))));
  return k;
}
// a day word at position i: returns the date and how many words it used
function dayAt(w,i){
  const today=new Date(),plus=n=>dkey(addDays(today,n)),s=w[i];
  if(s==='today'||s==='azi'||s==='astazi')return{date:plus(0),n:1};
  if(['tomorrow','tmr','tmrw','maine'].includes(s))return{date:plus(1),n:1};
  if(s==='poimaine')return{date:plus(2),n:1};
  if(s==='yesterday'||s==='ieri')return{date:plus(-1),n:1};
  if((s==='in'||s==='peste')&&/^\d{1,3}$/.test(w[i+1]||'')&&/^(days?|zi|zile|weeks?|saptamana|saptamani)$/.test(w[i+2]||''))return{date:plus(+w[i+1]*(/^(w|s)/.test(w[i+2])?7:1)),n:3};
  if(s==='next'&&w[i+1] in WD){const x=dayAt(w,i+1);return{date:x.date,n:2}}
  if(s in WD)return{date:plus((WD[s]-today.getDay()+7)%7||7),n:1};
  let m=(s||'').match(/^(\d{1,2})([./])(\d{2})(?:\2(\d{4}))?$/);
  if(m){const date=calDate(+m[1],+m[3],+m[4]||0);return date?{date,n:1,dotted:m[2]==='.'&&!m[4]}:null}
  if(/^\d{1,2}$/.test(s)&&w[i+1] in MON){const y=/^20\d\d$/.test(w[i+2])?+w[i+2]:0,date=calDate(+s,MON[w[i+1]],y);return date?{date,n:y?3:2}:null}
  if(s in MON&&/^\d{1,2}$/.test(w[i+1]||'')){const date=calDate(+w[i+1],MON[s],0);return date?{date,n:2}:null}
  return null;
}
// is this word something money uses? then "12.05 food" stays an expense
function moneyWord(word){
  const k=key_(word),first=ALIAS[k]||k;
  return !word||word==='>'||word==='→'||CATS.includes(first)||first==='salary'||first==='income'||!!CUR[k]||!!learnedCat(word)||accounts().some(a=>aliases(a).includes(norm(word)));
}
// "tomorrow call bank", "15.01 pay tax", "call bank on friday"
function parseDay(text,timed){
  const t=tok(text),w=t.map(key_);
  let i=['on','pe'].includes(w[0])?1:0,d=dayAt(w,i);
  if(d&&i+d.n<t.length&&!(d.dotted&&moneyWord(t[i+d.n])))return{date:d.date,rest:joinTok(t.slice(i+d.n))};
  if(!timed&&/^\+?\s*\d/.test(text))return null;
  for(let n=3;n>0;n--){
    const at=t.length-n;if(at<1)continue;
    d=dayAt(w,at);if(!d||d.n!==n)continue;
    let end=at;if(['on','pe'].includes(w[end-1]))end--;
    if(!end||['plan','planul','for','about','pentru','despre','de','the','at','la','@'].includes(w[end-1]))return null;
    return{date:d.date,rest:joinTok(t.slice(0,end))};
  }
  return null;
}
const wdName=n=>new Date(2024,0,7+n).toLocaleDateString(loc(),{weekday:'short'});
const ordinal=n=>n+(n%10===1&&n!==11?'st':n%10===2&&n!==12?'nd':n%10===3&&n!==13?'rd':'th');
const repText=r=>r.type==='week'?L('every ','în fiecare ')+[...r.days].sort((a,b)=>(a||7)-(b||7)).map(wdName).join(', '):L('every month on the '+ordinal(r.day),'lunar, pe '+r.day);
const dayLabel=k=>{const today=dkey(new Date());return k===today?L('today','azi'):k===dkey(addDays(new Date(),1))?L('tomorrow','mâine'):dayDate(k).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short',...(k.slice(0,4)!==today.slice(0,4)?{year:'numeric'}:{})})};
// a project task with no day stays inside its project
const openToday=t=>!t.done&&(t.on?t.on<=dkey(new Date()):!projectOf(t));
// later occurrences of repeating tasks, shown when you look at a coming day
const previews=k=>{const today=dkey(new Date());return k>today?of('t').filter(t=>!t.done&&t.rep&&k>(t.on>today?t.on:today)&&repOn(t.rep,k)):[]};
// ticking a repeating task keeps it as done and creates the next one; unticking takes that back
function setDone(t,on,doneDay){
  if(!guard())return;const {key,...v}=t,today=dkey(new Date());
  const tick=on&&SPORT.test(plain(v.name.toLowerCase()))?autoTick(doneDay,'workout'):'';
  if(tick&&!v.rep)$('note').textContent=tick.trim();
  if(on&&v.rep){
    const from=v.on&&v.on>today?v.on:today,next=nextOn(v.rep,from),sid=v.sid||key.slice(2),nk='t-'+sid+'-'+next;
    if(!items[nk]){items[nk]={name:v.name,done:null,on:next,rep:v.rep,sid,...(v.p?{p:v.p}:{}),...(v.time?{time:v.time}:{}),...(v.mins?{mins:v.mins}:{})};save(nk,items[nk])}
    v.sid=sid;v.nxt=nk;$('note').textContent=L('Done. Next one: ','Făcut. Următoarea: ')+dayLabel(next)+'.'+tick;
  }else if(!on&&v.nxt){
    const n=items[v.nxt];
    if(n&&!n.done)drop(v.nxt);else if(n)delete v.rep;
    delete v.nxt;
  }
  put(key,{...v,done:on?doneDay:null});
}
// a link that opens Google Calendar with the event filled in; nothing is saved until you press Save there
function calLink(t,day){
  const compact=k=>k.replace(/-/g,''),q=new URLSearchParams({action:'TEMPLATE',text:t.name});
  if(t.time){
    const a=dayDate(day),m=mins(t.time);a.setMinutes(m);const b=new Date(a.getTime()+(t.mins||30)*6e4);
    const f=d=>compact(dkey(d))+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';
    q.set('dates',f(a)+'/'+f(b));q.set('ctz',Intl.DateTimeFormat().resolvedOptions().timeZone);
  }else q.set('dates',compact(day)+'/'+compact(dkey(addDays(dayDate(day),1))));
  if(t.rep)q.set('recur','RRULE:FREQ='+(t.rep.type==='week'?'WEEKLY;BYDAY='+t.rep.days.map(n=>['SU','MO','TU','WE','TH','FR','SA'][n]).join(','):'MONTHLY;BYMONTHDAY='+t.rep.day));
  return 'https://calendar.google.com/calendar/render?'+q;
}

// ---- Google Calendar, read only: events show in Your day ----
let calendar=null,gcal={at:0,from:'',to:'',cals:null,events:[],failed:0},gbusy=false,gerr=null,gtried=0;
const calsShown=()=>(gcal.cals||[]).filter(c=>!(set.calOff||[]).includes(c.id));
// reads again every 5 minutes for as long as Google's pass lasts; after that the last events stay until Refresh
async function gcalSync(){
  if(!(ready&&calendar?.ready()&&set.gcal)||gbusy||Date.now()-gtried<300000)return;
  gbusy=true;gtried=Date.now();const start=dayDate(weekFrom(dkey(new Date()))[0]);
  try{const got=await calendar.read(dkey(addDays(start,-14)),dkey(addDays(start,70)));if(set.gcal){gcal=got;gerr=null}else calendar.forget()}
  catch(e){console.warn('calendar',e.code||e);gerr=e.code||'error'}
  gbusy=false;week();timeline();
}
function gcalOn(day){
  const out=[],seen=new Set();if(!set.gcal)return out;
  const on=new Set(calsShown().map(c=>c.id));
  for(const e of gcal.events){
    if(!e||e.status==='cancelled'||!on.has(e.cal))continue;
    const id=String(e.id||'');if(id){if(seen.has(id))continue;seen.add(id)}
    const name=String(e.summary||L('(no title)','(fără titlu)')),link=String(e.htmlLink||'').startsWith('https://')?e.htmlLink:'';
    if(e.start?.date){if(e.start.date<=day&&day<(e.end?.date||day+'~'))out.push({id,name,link,all:true});continue}
    const a=new Date(e.start?.dateTime),b=new Date(e.end?.dateTime||e.start?.dateTime);
    if(isNaN(a)||isNaN(b)||dkey(a)>day||dkey(b)<day)continue;
    const from=dkey(a)<day?0:a.getHours()*60+a.getMinutes(),to=dkey(b)>day?1440:b.getHours()*60+b.getMinutes();
    if(to<=from&&dkey(a)<day)continue;
    out.push({id,name,link,from,to:Math.max(to,from+15)});
  }
  // an event that is already a task on this day is not shown twice
  const mine=of('t').filter(t=>t.on===day);
  return out.filter(x=>!mine.some(t=>x.all?(x.id&&t.ev===x.id)||(norm(t.name)===norm(x.name)&&!t.time):t.time&&mins(t.time)===x.from&&((x.id&&t.ev===x.id)||norm(t.name)===norm(x.name))));
}
// tap an event: add it to tasks, or open it in Google Calendar
let pickedEv=null;
function addEvent(x,day){
  if(!guard())return;
  put('t-'+uid(),{name:x.name.slice(0,150),done:null,on:day,...(x.all?{}:{time:hhmm(x.from),mins:Math.max(15,x.to-x.from)}),...(x.id?{ev:x.id}:{}),...(x.link?{evLink:x.link}:{})});
  $('note').textContent=L('Added to tasks for ','Adăugat la sarcini pentru ')+dayLabel(day)+'.';
}
function pickEvent(x){closeSlot();pickedEv={id:x.id,name:x.name,from:x.from,day:selDay()};evSheet();$('evSheet').querySelector('button')?.focus()}
function evSheet(){
  const box=$('evSheet'),day=selDay();
  const x=pickedEv&&openTab==='home'&&pickedEv.day===day?gcalOn(day).find(e=>e.id===pickedEv.id&&e.name===pickedEv.name&&e.from===pickedEv.from):null;
  if(!x){pickedEv=null;box.hidden=true;box.replaceChildren();delete box.dataset.k;return}
  const task=x.id?of('t').find(t=>t.ev===x.id):null;
  const k=[x.id,x.name,x.from,x.to,day,task?.on,lang].join('|');if(box.dataset.k===k)return;box.dataset.k=k;
  const close=()=>{pickedEv=null;evSheet()};
  box.hidden=false;
  box.replaceChildren(el('b',{textContent:x.name}),
    el('div',{className:'soft',textContent:dayLabel(day)+', '+(x.all?L('all day','toată ziua'):hhmm(x.from)+' – '+hhmm(x.to))+(task?L('. Already in your tasks','. Deja în sarcini')+(task.on&&task.on!==day?L(' for ',' pentru ')+dayLabel(task.on):'')+'.':'')}),
    el('div',{className:'row'},...(task?[]:[el('button',{type:'button',className:'pri',textContent:L('Add to tasks','Adaugă la sarcini'),onclick:()=>{pickedEv=null;addEvent(x,day);evSheet()}})]),
      ...(x.link?[el('a',{className:'gadd',href:x.link,target:'_blank',rel:'noopener',textContent:L('Open in Google Calendar','Deschide în Google Calendar')})]:[]),
      btn(L('Close','Închide'),close)));
}
function gcalTurn(on){
  if(!guard())return;
  if(on&&!calendar?.ready())return gcalConnect();
  set.gcal=on;save('settings',set);
  if(!on){calendar?.forget();gcal={at:0,from:'',to:'',cals:null,events:[],failed:0};gerr=null;gtried=0}
  render();
}
// leaves for Google's page and comes back; anything still being saved goes first
async function gcalConnect(){
  if(!calendar)return;
  if(!navigator.onLine){$('note').textContent=L('No connection. Try again when you are online.','Fără conexiune. Încearcă din nou când ești online.');return}
  for(let i=0;i<30&&sync?.state==='saving';i++)await new Promise(f=>setTimeout(f,100));
  calendar.connect();
}
const gcalWhy=e=>e==='access_denied'?L('You did not give Ledger permission to read your calendar.','Nu i-ai dat lui Ledger voie să citească calendarul.')
  :e==='partial'?L('Google needs both boxes ticked: seeing your calendars and seeing their events.','La Google trebuie bifate ambele căsuțe: calendarele și evenimentele lor.')
  :e==='api_off'?L('The Google Calendar API is still switched off in your Google project.','Google Calendar API este încă oprit în proiectul tău Google.')
  :e==='offline'?L('No connection to Google Calendar.','Fără conexiune la Google Calendar.')
  :L('Could not read your calendar just now.','Calendarul nu a putut fi citit acum.')+' ('+e+')';
// pick which calendars show; names come from Google, so they are set as text
function calList(){
  const box=$('calList');if(box.contains(document.activeElement))return;
  box.replaceChildren(...(set.gcal&&gcal.cals?gcal.cals.map(c=>el('label',{className:'it'},
    el('input',{type:'checkbox',checked:!(set.calOff||[]).includes(c.id),onchange:e=>{if(!guard())return;const off=(set.calOff||[]).filter(x=>x!==c.id);if(!e.target.checked)off.push(c.id);set.calOff=off;e.target.blur();save('settings',set);render()}}),
    el('span',{className:'g',textContent:c.name}))):[]));
}
function gcalStatus(){
  const box=$('gcalNote'),link=(t,f)=>Object.assign(btn(t,f),{className:'link'}),say=t=>el('div',{className:'soft',textContent:t});
  let kids=[];
  const err=calendar?.back?.error||(gerr==='expired'?null:gerr),connect=t=>link(t,gcalConnect);
  if(!calendar||!ready)kids=[];
  else if(!set.gcal)kids=[...(err?[say(gcalWhy(err))]:[]),...(set.gcal===false&&!err?[]:[connect(L('Show my Google Calendar','Arată Google Calendar'))])];
  else if(!gcal.at)kids=gbusy?[say(L('Loading your calendar…','Se încarcă calendarul…'))]:[...(err?[say(gcalWhy(err))]:[]),connect(L('Connect Google Calendar','Conectează Google Calendar'))];
  else{const n=calsShown().length,d=new Date(gcal.at),k=dkey(d),far=selDay()<gcal.from||selDay()>=gcal.to;
    kids=[say(!n?L('All calendars are switched off in Settings.','Toate calendarele sunt oprite în Setări.')
      :far?L('Calendar events are loaded from '+dayLabel(gcal.from)+' to '+dayLabel(gcal.to)+'.','Evenimentele din calendar sunt încărcate între '+dayLabel(gcal.from)+' și '+dayLabel(gcal.to)+'.')
      :L('Google Calendar, updated ','Google Calendar, actualizat ')+(k===dkey(new Date())?'':dayLabel(k)+', ')+hhmm(d.getHours()*60+d.getMinutes())+'.'+(gcal.failed?L(' '+gcal.failed+' could not be read.',' '+gcal.failed+' nu au putut fi citite.'):'')),
      ...(err?[say(gcalWhy(err))]:[]),...(calendar.ready()&&!err?[]:[connect(L('Refresh','Actualizează'))])]}
  calList();
  if(set.gcal&&gcalOn(selDay()).length)kids.unshift(say(L('Tap an event to add it to your tasks.','Apasă pe un eveniment ca să-l adaugi la sarcini.')));
  box.replaceChildren(...kids);
  document.querySelectorAll('#segCal button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v==='on')===!!set.gcal));
}
document.querySelectorAll('#segCal button').forEach(b=>b.onclick=()=>gcalTurn(b.dataset.v==='on'));

const onDay=k=>k===dkey(new Date())?'':L(' on ',', ')+dayName(k);
$('form').onsubmit=ev=>{
  ev.preventDefault();
  if(!ready){$('note').textContent=L('Still loading your entries. Try again in a moment.','Datele se încă încarcă. Încearcă imediat.');return}
  const raw=$('q').value.trim();if(!raw)return;
  const bk=raw.match(/^(book|carte|learn|subject|materie|subiect)\s*:\s*(.+)$/i);
  if(bk){const k=/^(book|carte)$/i.test(bk[1])?'book':'skill';if(addLearn(k,bk[2].slice(0,100)))$('note').textContent=L('Added to Learn, under Next.','Adăugat la Învăț, în Urmează.');$('q').value='';return}
  closeAsk();
  const proj=projectPrefix(raw);
  if(proj&&proj.hit.length>1){$('note').textContent=L('Which project? ','Care proiect? ')+proj.hit.map(p=>p.name).join(', ')+'.';return}
  const project=proj?.hit[0],said=proj?proj.rest:raw;
  // "water", "+2 water", "3 glasses of water" (a bare "45 water" stays money)
  const wa=!project&&plain(raw.toLowerCase()).match(/^(?:([+-])\s*(\d{1,2})?\s*(?:(?:glass(?:es)?|pahar(?:e)?)\s+(?:of\s+|de\s+)?)?|(\d{1,2})\s*(?:glass(?:es)?|pahar(?:e)?)\s+(?:of\s+|de\s+)?|(?:a\s+|un\s+)?(?:(?:glass|pahar)\s+(?:of\s+|de\s+)?)?)(?:water|apa)$/);
  if(wa){
    const on=entryDay(),tick=addWater(on,(wa[1]==='-'?-1:1)*+(wa[2]||wa[3]||1))||'';
    $('note').textContent=L('Water: ','Apă: ')+waterOn(on)+L(' of ',' din ')+waterGoal()+L(' glasses',' pahare')+onDay(on)+'.'+tick;$('q').value='';return}
  if(!project&&quickWords(raw)){$('q').value='';return}
  // other days and repeats: "tomorrow call bank", "fri gym", "15.01 pay tax", "every mon, thu gym"
  const today=dkey(new Date()),note_=t=>{$('note').textContent=t};
  const every=parseRepeat(said);
  if(every?.daily){note_(L('Daily things are habits. Add it in Settings, under Habits.','Lucrurile zilnice sunt obiceiuri. Adaugă-l în Setări, la Obiceiuri.'));return}
  if(every?.unsupported){note_(L('Repeats work weekly or monthly: every mon gym, every month 1 rent.','Repetarea merge săptămânal sau lunar: fiecare luni sală, lunar 1 chirie.'));return}
  // the time comes out first, so day words and the name can be in any order
  let text=every?every.rest:said;const clock=parseTime(text,{isMoney:moneyWord,isDay:b=>{const w=tok(b).map(key_);return [1,2,3].some(n=>w.length>=n&&dayAt(w,w.length-n)?.n===n)}}),time=clock?.time,len=clock?.len;
  if(clock)text=clock.rest;
  let day=parseDay(text,!!clock);
  if(!day){const y=text.match(/^(\+?\s*\d.*\S)\s+(?:yesterday|ieri)$/i);if(y)day={date:dkey(addDays(new Date(),-1)),rest:y[1]}}
  if(day)text=day.rest;
  const logs=/^\+?\s*\d+(?:[.,]\d+)?\s*(h|hr|hrs|hours?|ore|m|min|mins|minutes?|minute)(?![\p{L}])/iu.test(text)||/^\+?\s*\d+(?:[.,]\d{1,2})?(\s+\S+)?/.test(text)&&moneyWord(text.replace(/^\+?\s*\d+(?:[.,]\d{1,2})?\s*/,'').split(/\s+/)[0]||'>');
  if(!project&&!time&&day&&!every&&logs){
    if(day.date>today){note_(L('Money and study are logged on today or a past day.','Banii și studiul se notează azi sau într-o zi trecută.'));return}
  }
  const logDay=day&&day.date<today?day.date:null;
  // the day on screen, when it is not today
  const here=!$('home').hidden&&selDay()!==today?selDay():null;
  if(project||time||every||(day&&!logs)||(!/^\+?\s*\d/.test(text)&&!/^(>|→)/.test(text))){
    let on=day?.date||(every&&here<today?null:here)||(time||every?today:null),repeat=null;
    if(every){
      const d=dayDate(on),r=every.rep;
      repeat=r.type==='week'?{type:'week',days:r.days||[d.getDay()]}:{type:'month',day:r.day||d.getDate()};
      on=onOrAfter(repeat,on<today?today:on);
    }
    const title=text.trim().slice(0,150);
    if(!title){note_(L('Add what the task is, for example every mon gym.','Scrie și ce sarcină e, de exemplu fiecare luni sală.'));return}
    put('t-'+uid(),{name:title,done:null,...(project?{p:project.key}:{}),...(on?{on}:{}),...(time?{time}:{}),...(len?{mins:len}:{}),...(repeat?{rep:repeat}:{})});
    note_(L('Task added','Sarcină adăugată')+(project?L(' to ',' la ')+project.name:'')+(on?L(' for ',' pentru ')+dayLabel(on):project?'':L(' under Today',' pe Azi'))+(time?(len?', '+span(time,len):L(' at ',' la ')+time):'')+((repeat?', '+repText(repeat):'')+'.').replace('..','.'));
    $('q').value='';return}
  if(day)$('q').value=text;
  const h=text.match(/^(\d+(?:[.,]\d+)?)\s*(h|hr|hrs|hours?|ore|m|min|mins|minutes?|minute)(?![\p{L}])\s*(.*)$/iu);
  if(h){
    let n=parseFloat(h[1].replace(',','.'));if(/^m/i.test(h[2]))n=n/60;
    const q=h[3].toLowerCase(),k=!q?cfg.skills.find(c=>learnItems().some(x=>x.skill===c.id&&x.status==='reading')):cfg.skills.find(s=>[s.name,nameOf(s)].some(n=>plain(n.toLowerCase()).startsWith(plain(q)))||s.id===q);
    if(!k){$('note').textContent=L('Name a skill after the time: ','Scrie o abilitate după timp: ')+cfg.skills.map(s=>nameOf(s).toLowerCase()).join(', ')+L('. Add new ones in Learn.','. Adaugi altele la Învăț.');return}
    const on=logDay||entryDay(),mm=on.slice(0,7);hours[mm]=[...(hours[mm]||[]),{id:uid(),skill:k.id,hrs:Math.round(n*100)/100,day:+on.slice(8)}];save('h-'+mm,{items:hours[mm]});
    const tick=autoTick(on,'study','study:'+k.id);
    $('note').textContent=L('Logged ','Notat: ')+(Math.round(n*100)/100)+L('h of ','h de ')+nameOf(k)+onDay(on)+'.'+tick;$('q').value='';render();return}
  if(/^\d.*(>|→)/.test(text)){const t=quickTransfer(text,logDay||entryDay());if(t){$('note').textContent=t.msg;if(t.ok)$('q').value='';return}}
  const m=text.match(/^(\+)?\s*(\d+(?:[.,]\d{1,2})?)\s*(.*)$/);
  if(!m||!(parseFloat(m[2].replace(',','.'))>0)){$('note').textContent=L('Start with an amount, for example 45 food or +5000 salary.','Începe cu o sumă, de exemplu 45 mâncare sau +5000 salariu.');return}
  const {cur,acc,rest:words}=readMoney(m[3]);
  const typed=(words[0]||'').toLowerCase(),first=ALIAS[plain(typed)]||typed;
  const inc=!!m[1]||first==='salary'||first==='income';
  const known=CATS.includes(first),learned=inc||known?null:learnedCat(typed);
  const cat=inc?(first||'income'):known?first:learned||'other';
  const note=(inc||known?words.slice(1):words).join(' ').slice(0,80);
  const on=logDay||entryDay(),k=on.slice(0,7);month=k;
  const e={id:Date.now().toString(36),cat,amt:num(m[2]),inc,note,day:+on.slice(8),...(acc?{acc:acc.key}:{}),...(cur==='RON'?{}:{cur})};
  months[k]=[...(months[k]||[]),e];save('m-'+k,{items:months[k]});
  const tick=inc?'':autoTick(on,'cat:'+cat);
  const sum=money(e.amt)+(cur==='RON'?'':' '+cur);
  const where=acc?' '+acc.name+': '+money(balance(acc))+' '+acc.cur+'.':cur==='RON'?'':L(' Add a '+cur+' account under Money to track its balance.',' Adaugă un cont '+cur+' la Bani ca să-i vezi soldul.');
  $('note').textContent=L(`Added ${sum} to ${cat}${onDay(on)}.`,`Am adăugat ${sum} la ${catName(cat)}${onDay(on)}.`)+where+(cat==='other'&&!known?L(' Tap the entry in Money to pick a category.',' Apasă pe ea la Bani ca să alegi categoria.'):'')+tick;
  $('q').value='';render();
};
$('month').onchange=e=>{month=e.target.value;render()};
document.querySelectorAll('form[data-add]').forEach(f=>f.onsubmit=ev=>{
  ev.preventDefault();if(!guard())return;const v=i=>$(i).value.trim(),k=f.dataset.add;
  if(k==='habit'&&v('hname')){cfg.habits.push({id:uid(),name:v('hname'),...(v('hgoal')?{goal:v('hgoal')}:{})});save('config',cfg)}
  if(k==='pipe'&&v('pname'))put('p-'+uid(),{name:v('pname'),due:v('pdue'),stage:'Active'});
  if(k==='goal'&&v('gname'))put('g-'+uid(),{name:v('gname'),due:v('gdue'),pct:0});
  if(k==='journal'&&v('jwhat'))put('j-'+uid(),{what:v('jwhat'),why:v('jwhy'),check:v('jdate'),conf:+v('jconf'),result:''});
  f.reset();if(k==='journal')defaults();render();
});
function defaults(){$('jconf').value='70';$('jdate').value=dkey(addDays(new Date(),30))}
$('jconf').replaceChildren(...CONF.map(c=>el('option',{value:c,textContent:c+'%'})));defaults();
setInterval(()=>{week();dayLog();overview();timeline();glass()},60000);
function lensTo(){const i=[...document.querySelectorAll('nav button')].findIndex(b=>b.dataset.t===openTab),l=document.querySelector('.lens');l.classList.toggle('off',i<0);if(i>=0)l.style.setProperty('--i',i)}
function show(tab){
  if(tab==='settings'&&openTab!=='settings')back=openTab;
  openTab=tab;
  document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===tab));
  document.querySelectorAll('main>section').forEach(x=>x.hidden=x.id!==tab);
  $('gear').setAttribute('aria-pressed',tab==='settings');lensTo();
  $('strip').hidden=tab!=='home';if(tab!=='review')closePixel();week();plan();checkSlot();scrollTo(0,0);
}
document.querySelectorAll('#segLearn button').forEach(b=>b.onclick=()=>setView(b.dataset.v));
$('jyear').onchange=e=>{year=e.target.value;e.target.blur();closePixel();yearly();pixels()};
$('ekind').onchange=()=>$('ehoursrow').hidden=$('ekind').value!=='skill';
$('entry').onsubmit=ev=>{ev.preventDefault();if(!guard())return;const title=$('etitle').value.trim();if(!title)return;const k=$('ekind').value;
  if(!addLearn(k,title,$('ewhy').value.trim(),$('egoal').value,+$('ehours').value))return;
  $('etitle').value='';$('ewhy').value='';$('egoal').value='';$('note').textContent=L('Added to Next.','Adăugat la Urmează.')};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.t));
// slide along the bottom bar: the highlight follows the finger and the tab under it opens on release
{const nav=document.querySelector('nav'),tabs=[...nav.querySelectorAll('button')],phone=matchMedia('(max-width:1023.98px)');let id=null,x0=0,slid=false,at=0;
const follow=x=>{const r=nav.getBoundingClientRect(),w=r.width/tabs.length;const i=Math.max(0,Math.min(tabs.length-1,(x-r.left)/w-.5));at=Math.round(i);nav.querySelector('.lens').classList.remove('off');nav.querySelector('.lens').style.setProperty('--i',i);tabs.forEach((b,n)=>b.classList.toggle('near',n===at))};
const end=go=>{if(id===null)return;id=null;if(!slid)return;nav.classList.remove('drag');tabs.forEach(b=>b.classList.remove('near'));setTimeout(()=>slid=false,50);if(go&&tabs[at].dataset.t!==openTab)show(tabs[at].dataset.t);else lensTo()};
nav.addEventListener('pointerdown',e=>{if(!phone.matches||!e.isPrimary||e.button)return;id=e.pointerId;x0=e.clientX;slid=false});
nav.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!slid){if(Math.abs(e.clientX-x0)<8)return;slid=true;nav.setPointerCapture(id);nav.classList.add('drag')}follow(e.clientX)});
nav.addEventListener('pointerup',e=>{if(e.pointerId===id)end(true)});nav.addEventListener('pointercancel',e=>{if(e.pointerId===id)end(false)});
nav.addEventListener('click',e=>{if(slid){e.stopPropagation();e.preventDefault()}},true)}
const pref=(k,v,store)=>{set[k]=v;try{localStorage.setItem(store,v)}catch(e){}if(ready)save('settings',set)};
document.querySelectorAll('#segLang button').forEach(b=>b.onclick=()=>{lang=b.dataset.v;pref('lang',lang,'lang');$('note').textContent='';$('restoreNote').textContent='';applyPrefs();restoreLabel();render()});
document.querySelectorAll('#segTheme button').forEach(b=>b.onclick=()=>{theme=b.dataset.v;pref('theme',theme,'mode');paintMode()});
let back='home';
$('gear').onclick=()=>show(openTab==='settings'?back:'settings');
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{show('settings');$(b.dataset.go).scrollIntoView({block:'start'})});
$('setSav').onchange=e=>{if(!guard())return;set.sav=e.target.value===''?null:Math.max(0,+e.target.value||0);save('settings',set);render()};
let noteTimer;new MutationObserver(()=>{clearTimeout(noteTimer);if($('note').textContent)noteTimer=setTimeout(()=>$('note').textContent='',6000)}).observe($('note'),{childList:true});
$('sav').oninput=()=>{set.sav=Math.max(0,+$('sav').value||0);cash()};
$('sav').onchange=()=>{if(ready)save('settings',set)};
// typed monthly amounts in whole RON: "4500", "4 500", "4.500" or "4500,50"; empty goes back to this month's figure
const wholeRon=v=>{const t=String(v).replace(/\s/g,'').replace(/[.,](?=\d{3}(?!\d))/g,'').replace(',','.');return /\d/.test(t)?Math.max(0,Math.round(parseFloat(t.replace(/[^\d.]/g,''))||0)):null};
['inc','spd'].forEach(k=>{const f=$(k);
  f.oninput=()=>{set[k]=wholeRon(f.value);cash()};
  f.onchange=()=>{if(ready)save('settings',set)};
  f.onfocus=()=>f.select();f.onblur=()=>cash();
  f.onkeydown=e=>{if(e.key==='Enter')f.blur()};
});
document.querySelectorAll('.step button[data-for]').forEach(b=>b.onclick=()=>{if(!guard())return;const k=b.dataset.for;set[k]=Math.max(0,(wholeRon($(k).value)||0)+Number(b.dataset.d));$(k).value=set[k];save('settings',set);cash()});
$('backup').onclick=async()=>{
  const data=JSON.stringify({exported:new Date().toISOString(),config:cfg,settings:set,items,money:months,studyHours:hours,habitLog:hlog,waterLog:wlog,moodLog:mlog},null,2);
  try{await navigator.clipboard.writeText(data);$('backup').textContent=L('Copied','Copiat')}catch{$('backup').textContent=L('Copy was blocked','Copierea a fost blocată')}
};
$('copy').onclick=async()=>{
  const rows=['date,type,category,amount,note,currency,account'];
  const cell=v=>'"'+String(v).replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"';
  Object.keys(months).sort().forEach(k=>months[k].forEach(e=>rows.push([k+'-'+pad(e.day),e.refund?'money back':e.inc?'income':'expense',e.cat,e.amt,cell(e.note),curOf(e),cell(e.acc?accName(e.acc):'')].join(','))));
  try{await navigator.clipboard.writeText(rows.join('\n'));$('copy').textContent=L('Copied','Copiat')}catch{$('copy').textContent=L('Copy was blocked','Copierea a fost blocată')}
};

// ---- accounts, transfers and debts ----
// accounts are a-* items, money moves x-* items, debts d-* items
const CURS=['RON','MDL','EUR'];
const CUR={ron:'RON',lei:'RON',mdl:'MDL',eur:'EUR',euro:'EUR','€':'EUR'};
const r2=v=>Math.round(v*100)/100;
const money=v=>r2(v).toLocaleString(lang==='ro'?'ro-RO':'en-US',{maximumFractionDigits:2});
const num=s=>parseFloat(String(s).replace(',','.'));
const norm=s=>plain(String(s).toLowerCase()).trim().replace(/\s+/g,' ');
const curOf=e=>e.cur||'RON';
const ronOnly=l=>l.filter(e=>curOf(e)==='RON');
const accounts=()=>of('a');
const accById=id=>id&&items[id]?{...items[id],key:id}:null;
const balance=a=>{let v=a.start||0;
  Object.values(months).forEach(l=>l.forEach(e=>{if(e.acc===a.key)v+=e.inc?e.amt:-e.amt}));
  of('x').forEach(m=>{if(m.from===a.key)v-=m.amt;if(m.to===a.key)v+=m.amt2});
  return r2(v)};
const inCur=cur=>accounts().filter(a=>a.cur===cur).sort((a,b)=>(a.save?1:0)-(b.save?1:0)||(b.main?1:0)-(a.main?1:0));
const mainAcc=cur=>inCur(cur)[0]||null;
const total=list=>r2(list.reduce((t,a)=>t+balance(a),0));
// a name can be typed with or without its currency: "cash", "revolut", "cash eur"
function aliases(a){const full=norm(a.name),bare=full.split(' ').filter(w=>!CUR[w]).join(' ');return [full,bare,...(a.kind==='cash'&&!a.save?['cash','numerar']:[]),...(a.save?['savings','economii']:[])].filter(Boolean)}
function takeAccount(words){
  for(let n=Math.min(4,words.length);n>0;n--){
    const tail=norm(words.slice(-n).join(' ')).replace(/^@/,'');
    const hit=accounts().filter(a=>aliases(a).includes(tail));
    if(hit.length)return{hit,rest:words.slice(0,-n)};
  }
  return{hit:[],rest:words};
}
function takeCur(words){
  if(words.length&&CUR[norm(words[0])])return{cur:CUR[norm(words[0])],rest:words.slice(1)};
  if(words.length&&CUR[norm(words[words.length-1])])return{cur:CUR[norm(words[words.length-1])],rest:words.slice(0,-1)};
  return{cur:null,rest:words};
}
const splitWords=s=>s.replace(/€/g,' € ').split(/\s+/).filter(Boolean);
// the account meant by the words left after an amount
function readMoney(text){
  let {cur,rest}=takeCur(splitWords(text));
  const t=takeAccount(rest);rest=t.rest;
  if(!cur){const c=takeCur(rest);cur=c.cur;rest=c.rest}
  let acc=null;
  if(t.hit.length){
    const rank=a=>(a.cur===(cur||'RON')?2:0)+(a.main?1:0)-(a.save?4:0);
    const pool=(cur?t.hit.filter(a=>a.cur===cur):[...t.hit]).sort((a,b)=>rank(b)-rank(a));
    acc=pool[0]||null;
  }
  const named=!!acc;
  if(!acc)acc=spendAcc(cur||'RON');
  return{cur:cur||(acc?acc.cur:'RON'),acc,named,rest};
}
// remembers which category a word went to before, so "20 coffee" lands where "45 food coffee" did
function learnedCat(word){
  let found=null;const w=norm(word||'');if(!w)return null;
  Object.keys(months).sort().forEach(k=>months[k].forEach(e=>{if(!e.inc&&CATS.includes(e.cat)&&e.cat!=='other'&&norm(String(e.note).split(' ')[0])===w)found=e.cat}));
  return found;
}
const move=m=>put('x-'+uid(),{date:dkey(new Date()),...m});
const accName=id=>items[id]?items[id].name:L('deleted account','cont șters');
// "500 ron > 100 eur" or "500 > cash"; returns a message, and true when it moved money
function quickTransfer(raw,date=entryDay()){
  const parts=raw.split(/\s*(?:->|>|→)\s*/);if(parts.length!==2)return null;
  const side=s=>{const m=s.match(/^(\d+(?:[.,]\d{1,2})?)?\s*(.*)$/);if(!m[1]){const end=m[2].match(/^(.*?)\s+(\d+(?:[.,]\d{1,2})?)(\s+[\p{L}€]+)?$/u);if(end){m[1]=end[2];m[2]=end[1]+(end[3]||'')}}let {cur,rest}=takeCur(splitWords(m[2]));const t=takeAccount(rest);
    if(!cur){const c=takeCur(t.rest);cur=c.cur;t.rest=c.rest}
    return{amt:m[1]?num(m[1]):null,cur,hit:t.hit,extra:t.rest}};
  const a=side(parts[0]),b=side(parts[1]);
  const help=L('Write a transfer like 500 > cash or 500 ron > 100 eur.','Scrie un transfer așa: 500 > cash sau 500 ron > 100 eur.');
  if([...a.extra,...b.extra].some(w=>['cash','numerar'].includes(norm(w))))return{ok:false,msg:L('You have no cash account for spending yet. Add one under Money, Accounts.','Nu ai încă un cont cash pentru cheltuieli. Adaugă unul la Bani, Conturi.')};
  if(!(a.amt>0)||a.extra.length||b.extra.length||!(b.cur||b.hit.length))return{ok:false,msg:help};
  const pick=(s,fallback,not)=>{if(!s.hit.length)return mainAcc(s.cur||fallback);
    return s.hit.filter(x=>(!s.cur||x.cur===s.cur)&&x.key!==not).sort((x,y)=>(y.cur===fallback?2:0)+(y.main?1:0)-(y.save?4:0)-(x.cur===fallback?2:0)-(x.main?1:0)+(x.save?4:0))[0]||null};
  const from=pick(a,'RON'),to=from&&pick(b,from.cur,from.key);
  if(!from||!to)return{ok:false,msg:L('Add that account first, under Money, Accounts.','Adaugă întâi contul, la Bani, Conturi.')};
  if(from.key===to.key)return{ok:false,msg:L('Both sides are the same account.','Ambele părți sunt același cont.')};
  if(from.cur!==to.cur&&!(b.amt>0))return{ok:false,msg:L('Add what you received, like 500 ron > 100 eur.','Scrie și cât ai primit, de exemplu 500 ron > 100 eur.')};
  const amt2=b.amt>0?b.amt:a.amt;
  move({from:from.key,to:to.key,amt:a.amt,amt2,date});
  return{ok:true,msg:L('Moved ','Mutat ')+money(a.amt)+' '+from.cur+', '+from.name+' → '+to.name+(from.cur!==to.cur?' ('+money(amt2)+' '+to.cur+')':'')+onDay(date)+'.'};
}

// ---- what the current account, savings and debts did ----
const spendAcc=cur=>inCur(cur).find(a=>!a.save)||null;
const stamp=id=>parseInt(String(id).replace(/^x-/,'').slice(0,8),36)||0;
const moveMonth=m=>String(m.date||'').slice(0,7);
function moveKind(m){
  if(m.debt)return'debt';
  if(items[m.to]?.save&&!items[m.from]?.save)return'in-savings';
  if(items[m.from]?.save&&!items[m.to]?.save)return'out-savings';
  return'transfer';
}
// everyday money in one currency: every account that is not savings
const everyday=cur=>inCur(cur).filter(a=>!a.save);
// how the everyday RON accounts, taken together, got to their total for one month; null before there were any
function flowOf(mon){
  const list=everyday('RON');if(!list.length||isSample())return null;
  const ids=new Set(list.map(a=>a.key)),made=list.map(a=>ym(new Date(stamp(a.key.slice(2))||Date.now()))).sort()[0];
  const own=e=>!e.acc||ids.has(e.acc),mine=ronOnly(months[mon]||[]).filter(own);
  if(mon<made&&!mine.some(e=>ids.has(e.acc)))return null;
  let end=total(list);
  Object.keys(months).filter(k=>k>mon).forEach(k=>months[k].forEach(e=>{if(ids.has(e.acc))end-=e.inc?e.amt:-e.amt}));
  // a transfer between two of them adds and takes away the same, so it drops out
  const delta=m=>(ids.has(m.to)?m.amt2:0)-(ids.has(m.from)?m.amt:0);
  of('x').filter(m=>moveMonth(m)>mon).forEach(m=>end-=delta(m));
  const f={mon,ids,where:list.length>1?list.length+L(' accounts',' conturi'):list[0].name,end:r2(end),income:r2(mine.reduce((t,e)=>t+earnOf(e),0)),spent:r2(mine.reduce((t,e)=>t+spendOf(e),0)),savings:0,debts:0,transfers:0};
  of('x').filter(m=>moveMonth(m)===mon).forEach(m=>{const d=delta(m);if(!d)return;const k=moveKind(m);f[k==='debt'?'debts':k==='transfer'?'transfers':'savings']+=d}); // 'transfers' is now only money to or from another currency
  ['savings','debts','transfers'].forEach(k=>f[k]=r2(f[k]));
  f.start=r2(f.end-f.income+f.spent-f.savings-f.debts-f.transfers);
  return f;
}
const signed=v=>(v<0?'−':'+')+money(Math.abs(v));
// everyday money in other currencies, shown beside the RON total and never converted into it
const otherMoney=()=>CURS.slice(1).map(c=>[c,total(everyday(c))]).filter(x=>x[1]);
function flowText(f){
  return [L('Start ','La început ')+money(f.start),...(f.income?[L('income ','venituri ')+signed(f.income)]:[]),...(f.spent?[L('spent ','cheltuit ')+signed(-f.spent)]:[]),
    ...(f.savings?[L('savings ','economii ')+signed(f.savings)]:[]),...(f.debts?[L('debts ','datorii ')+signed(f.debts)]:[]),...(f.transfers?[L('exchange ','schimb ')+signed(f.transfers)]:[])].join(' · ')
    +' → '+money(f.end)+' RON '+L('in ','în ')+f.where+'.'
    +(f.mon===ym(new Date())&&otherMoney().length?L(' Also ',' În plus: ')+otherMoney().map(([c,v])=>money(v)+' '+c).join(', ')+L(', not in this total.',', în afara acestui total.'):'');
}
// how a money move reads in a list
function moveText(m){
  const d=m.debt&&items[m.debt],k=moveKind(m),a=items[m.from],b=items[m.to];
  const cur=(a||b)?.cur||d?.cur||'RON',v=m.amt??m.amt2,unit=cur==='RON'?'':' '+cur;
  if(k==='debt'){
    const gave=d?(d.dir==='owed')===!!m.open:!!m.from,who=d?d.who:L('someone','cineva');
    const title=m.open?(gave?L('Lent to ','Împrumut dat: '):L('Borrowed from ','Împrumut luat: '))+who:gave?L('Paid back ','Returnat către ')+who:who+L(' paid me back',' mi-a returnat');
    return{ic:'money',title,sub:L('Debt','Datorie'),sum:(gave?'−':'+')+money(v)+unit};
  }
  const title=k==='in-savings'?L('To savings','În economii'):k==='out-savings'?L('From savings','Din economii'):L('Transfer','Transfer');
  return{ic:k==='transfer'?'habit':'growth',title,sub:[m.from&&accName(m.from),m.to&&accName(m.to)].filter(Boolean).join(' → '),
    sum:money(v)+unit+(a&&b&&a.cur!==b.cur?' → '+money(m.amt2)+' '+b.cur:'')};
}
// undoing a move also undoes what it did to its debt
function removeMove(m){
  const d=m.debt&&items[m.debt];
  if(d){const others=of('x').filter(x=>x.debt===m.debt&&x.key!==m.key);
    if(m.add)put(m.debt,{...d,amt:r2(d.amt-m.amt)});
    else if(d.auto||(m.open&&!others.length))drop(m.debt)}
  drop(m.key);
}

// ---- savings in RON, at rates the user sets ----
const rate=c=>c==='RON'?1:(set.rates||{})[c]||0;
const savedIn=c=>total(accounts().filter(a=>a.save&&a.cur===c));
const savingsTotal=()=>accounts().length?Math.max(0,r2(CURS.reduce((t,c)=>t+savedIn(c)*rate(c),0))):null;
function savingsNote(){
  const all=inCur('RON'),marked=accounts().filter(a=>a.save),parts=[];
  if(all.length)parts.push(L('Money you have now: ','Banii pe care îi ai acum: ')+money(total(all))+' RON.');
  if(!marked.length)parts.push(L('No account is marked as savings. Tap one under Accounts to mark it.','Niciun cont nu e marcat ca economii. Apasă pe unul la Conturi ca să-l marchezi.'));
  else CURS.slice(1).forEach(c=>{const v=savedIn(c);if(!v)return;
    parts.push(rate(c)?L('Includes ','Include ')+money(v)+' '+c+' = '+money(v*rate(c))+' RON.':money(v)+' '+c+L(' is not counted until you set its rate above.',' nu e inclus până pui cursul mai sus.'))});
  return parts.join(' ');
}
function ratesView(){
  if(typing('rates'))return;
  $('rates').replaceChildren(...CURS.slice(1).filter(c=>savedIn(c)).map(c=>el('div',{className:'sl'},el('label',{htmlFor:'rate'+c,textContent:'1 '+c+' ='}),
    el('input',{id:'rate'+c,type:'number',min:0,step:'0.0001',value:rate(c)||'',placeholder:L('your rate','cursul tău'),onchange:e=>{if(!guard())return;set.rates={...set.rates,[c]:Math.max(0,+e.target.value||0)};save('settings',set);e.target.blur();render()}}),el('span',{textContent:'RON'}))));
}

// ---- quick entry in plain words ----
const AMT='(?<amt>\\d+(?:[.,]\\d{1,2})?) ?(?<cur>ron|lei|mdl|eur|euro|€)?';
const WHO="(?<who>\\p{L}[\\p{L}'.-]*(?: \\p{L}[\\p{L}'.-]*)?)";
const rx=s=>new RegExp('^'+s.replace(/A/g,AMT).replace(/N/g,WHO)+'$','du');
// order matters: the more specific wording comes first
const SAY=[
  ['in','borrow',['N lent (?:me A|A to me)','(?:i )?borrowed A from N','N mi-a imprumutat A','m-am imprumutat cu A de la N','m-am imprumutat de la N cu A','am imprumutat A de la N']],
  ['out','owes',['i owe N A','(?:ii )?datorez (?:lui )?N A','ii datorez A lui N']],
  ['in','owes',['N owes me A','N imi datoreaza A','N imi e dator cu A']],
  ['out','lend',['(?:i )?lent A to N','(?:i )?lent (?:to )?N A','(?:l-am|am) imprumutat (?:pe )?N cu A','(?:i-am|am) imprumutat A lui N','(?:i-am )?imprumutat lui N A','am imprumutat lui N A']],
  ['in','',['N (?:paid|gave|sent|returned) (?:to )?me A','N (?:paid|gave|sent) A (?:to )?me','N returned A','(?:i )?(?:got|received|took) A from N','(?:i )?(?:got|received|took) from N A','N mi-a (?:dat|platit|trimis|returnat) A','(?:am )?(?:primit|luat) A de la N','(?:am )?(?:primit|luat) de la N A']],
  ['out','',['(?:i )?(?:paid|gave|sent|returned) A to N','(?:i )?(?:paid|gave|sent|returned) (?:to )?N A','(?:i-am|am) (?:dat|platit|trimis|returnat) A (?:lui )?N','(?:i-am|am) (?:dat|platit|trimis|returnat) (?:lui )?N A']]
].map(([dir,how,list])=>({dir,how,list:list.map(rx)}));
const curWord=c=>c?CUR[c]:null;
const FILL=['de','lei','ron','eur','euro','mdl','back','inapoi'];
// today, yesterday, or the day picked in the week strip
function takeDay(n){
  const m=n.match(/^(?:(today|azi|yesterday|ieri) )?(.*?)(?: (today|azi|yesterday|ieri))?$/),w=m[1]||m[3];
  return{rest:m[2],date:w==='yesterday'||w==='ieri'?dkey(addDays(new Date(),-1)):w?dkey(new Date()):entryDay()};
}
// an account named at the end: "... in cash", "... to revolut"
function takeTail(n){
  const w=n.split(' ');
  for(let i=Math.max(1,w.length-4);i<w.length;i++){
    let tail=w.slice(i),skip=['in','into','to','from','din','pe','by','cu','@'].includes(tail[0])?1:0;
    const hit=accounts().filter(a=>aliases(a).includes(tail.slice(skip).join(' ')));
    if(hit.length)return{rest:w.slice(0,i).join(' '),hit};
  }
  return{rest:n,hit:[]};
}
const pickHit=(hit,cur)=>[...hit].filter(a=>!cur||a.cur===cur).sort((a,b)=>(a.save?1:0)-(b.save?1:0)||(a.cur===(cur||'RON')?0:1)-(b.cur===(cur||'RON')?0:1)||(b.main?1:0)-(a.main?1:0))[0]||null;
const say=t=>{closeAsk();$('note').textContent=t};
const onDate=k=>k===dkey(new Date())?'':L(' on ',', ')+dayName(k);
const nowIn=id=>{const a=accById(id);return a?' '+a.name+': '+money(balance(a))+' '+a.cur+'.':''};
function closeAsk(){$('ask').hidden=true;$('ask').replaceChildren()}
function ask(question,choices){
  $('note').textContent='';
  $('ask').replaceChildren(el('div',{textContent:question}),...choices.map(([label,go],i)=>Object.assign(btn(label,()=>{closeAsk();if(guard())go()}),{className:i?'':'go'})),btn(L('Cancel','Renunță'),closeAsk));
  $('ask').hidden=false;
}
function plainEntry(inc,amt,cur,acc,word,date){
  const k=date.slice(0,7),w=norm(word),first=ALIAS[w]||w;
  const known=inc?first==='salary':CATS.includes(first);
  const cat=known?first:inc?'income':learnedCat(word)||'other';
  const e={id:Date.now().toString(36),cat,amt,inc,note:known?'':word.slice(0,80),day:+date.slice(8),...(acc?{acc:acc.key}:{}),...(cur==='RON'?{}:{cur})};
  months[k]=[...(months[k]||[]),e];save('m-'+k,{items:months[k]});month=k;render();
  const tick=inc?'':autoTick(date,'cat:'+cat);if(tick)render();
  say(L(`Added ${money(amt)} ${cur} to ${cat}.`,`Am adăugat ${money(amt)} ${cur} la ${catName(cat)}.`)+nowIn(e.acc)+tick);
}
// ---- savings ----
function saveMove(amt,from,to,date){
  put('x-'+uid(),{date,amt,amt2:amt,...(from?{from:from.key}:{}),...(to?{to:to.key}:{})});
  month=date.slice(0,7);render();
  say((to?.save?L('Saved ','Pus deoparte '):L('Took from savings ','Scos din economii '))+money(amt)+' '+(to||from).cur+onDate(date)+'.'+nowIn(from?.key)+nowIn(to?.key));
}
function quickSavings(n,date){
  const S='(?:my |cash |contul de )?(?:savings|economii)(?: account| cash)?';
  const verb='(?:(?:i )?(?:add|added|put|save|saved|move|moved|deposit|deposited)|(?:am )?(?:pus|adaugat|mutat|economisit)|pune|adauga|muta)';
  const give=n.match(new RegExp('^(?:'+verb+' )?'+AMT+'(?: (?:to|into|in|la|>|->|→))? '+S+'$','u'))||n.match(new RegExp('^(?:(?:i )?(?:save|saved)|(?:am )?pus deoparte) '+AMT+'$','u'));
  const take=!give&&n.match(new RegExp('^(?:(?:i )?(?:take|took|withdraw|withdrew)|(?:am )?(?:scos|luat)|scoate )? ?'+AMT+' (?:from|din) '+S+'$','u'));
  const m=give||take;if(!m)return false;
  const amt=num(m.groups.amt),cur=curWord(m.groups.cur)||'RON';if(!(amt>0))return false;
  const cur_=spendAcc(cur),marked=inCur(cur).filter(a=>a.save),cashOne=marked.find(a=>a.kind==='cash');
  if(take){
    const from=cashOne||marked[0];
    if(!from){say(L('You have no '+cur+' savings account yet.','Nu ai încă un cont de economii în '+cur+'.'));return true}
    saveMove(amt,from,cur_,date);return true;
  }
  const into=to=>{
    if(cur_)saveMove(amt,cur_,to,date);
    else ask(L(`You have no ${cur} current account. Add ${money(amt)} ${cur} to ${to.name} without taking it from anywhere?`,`Nu ai cont curent în ${cur}. Adaug ${money(amt)} ${cur} în ${to.name} fără să-i scad de undeva?`),[[L('Add it','Adaugă'),()=>saveMove(amt,null,to,date)]]);
  };
  if(cashOne){into(cashOne);return true}
  ask(L(`You have no ${cur} cash savings account. Create one and move ${money(amt)} ${cur} into it?`,`Nu ai un cont de economii cash în ${cur}. Îl creez și mut ${money(amt)} ${cur} în el?`),
    [[L('Create and move','Creează și mută'),()=>{const id='a-'+uid();put(id,{name:L('Savings ','Economii ')+cur,kind:'cash',cur,start:0,save:true,main:false});into({...items[id],key:id})}],
     ...marked.map(a=>[L('Use ','Folosește ')+a.name,()=>into(a)])]);
  return true;
}
// ---- money between me and someone ----
function newDebt(dir,who,amt,cur,acc,date,moved){
  const id='d-'+uid();put(id,{dir,who,amt,cur,due:'',note:'',date});
  if(moved)put('x-'+uid(),{debt:id,open:true,amt,amt2:amt,date,...(acc?{[dir==='owe'?'to':'from']:acc.key}:{})});
  month=date.slice(0,7);render();
  say((dir==='owe'?L('Saved: you owe ','Salvat: îi datorezi lui '):L('Saved: ','Salvat: '))+who+(dir==='owe'?' ':L(' owes you ',' îți datorează '))+money(amt)+' '+cur+'.'+(moved?nowIn(acc?.key):''));
}
function addToDebt(d,amt,acc,date){
  const {key,left,...v}=d;put(key,{...v,amt:r2(v.amt+amt)});
  put('x-'+uid(),{debt:key,open:true,add:true,amt,amt2:amt,date,...(acc?{[d.dir==='owe'?'to':'from']:acc.key}:{})});
  month=date.slice(0,7);render();
  say((d.dir==='owe'?L('You now owe ','Acum îi datorezi lui ')+d.who+' ':d.who+L(' now owes you ',' îți datorează acum '))+money(left+amt)+' '+d.cur+'.'+nowIn(acc?.key));
}
// pays the oldest debts first and returns what is left over
function payOff(list,amt,acc,date){
  let rest=amt;
  for(const d of list){const p=r2(Math.min(d.left,rest));if(!(p>0))break;rest=r2(rest-p);
    put('x-'+uid(),{debt:d.key,amt:p,amt2:p,date,...(acc?{[d.dir==='owe'?'from':'to']:acc.key}:{})})}
  month=date.slice(0,7);render();
  return rest;
}
// money that settles something which was never written down
function settledNow(dir,who,amt,cur,acc,date){
  const id='d-'+uid();put(id,{dir,who,amt,cur,due:'',note:'',date,auto:true});
  put('x-'+uid(),{debt:id,amt,amt2:amt,date,...(acc?{[dir==='owe'?'from':'to']:acc.key}:{})});
  month=date.slice(0,7);render();say(L('Saved ','Salvat ')+money(amt)+' '+cur+', '+who+'.'+nowIn(acc?.key));
}
function quickPerson(n,date,hit,source){
  // "paid me back" and "a dat inapoi" mean the same without the extra word
  const t=n.replace(/ (?:back|inapoi)(?= |$)/g,'').replace(/(\d) de (?=lei)/,'$1 ');
  for(const group of SAY){
    for(const r of group.list){
      const m=t.match(r);if(!m)continue;
      const amt=num(m.groups.amt);let who=m.groups.who;
      if(!(amt>0)||who.split(' ').some(w=>FILL.includes(w)))continue;
      if(['me','myself','him','her','them','it'].includes(who))continue;
      // the name with the capitals and accents as typed
      const at=plain(source.toLowerCase()).indexOf(who);
      if(at>=0)who=source.slice(at,at+who.length);
      who=who[0].toUpperCase()+who.slice(1);
      personMoney(group.dir,group.how,who,amt,curWord(m.groups.cur),hit,date);
      return true;
    }
  }
  return false;
}
function personMoney(dir,how,who,amt,cur,hit,date){
  const theirs=debts().filter(d=>d.left>0&&norm(d.who)===norm(who));
  const named=pickHit(hit,cur);
  if(!cur)cur=named?named.cur:theirs.length&&theirs.every(d=>d.cur===theirs[0].cur)?theirs[0].cur:'RON';
  const acc=named||spendAcc(cur),inbound=dir==='in';
  // the debt this money would add to, and the one it would pay off
  const mineDir=inbound?'owe':'owed',payDir=inbound?'owed':'owe';
  const same=theirs.filter(d=>d.cur===cur&&d.dir===mineDir),paying=theirs.filter(d=>d.cur===cur&&d.dir===payDir);
  const sum=money(amt)+' '+cur;
  // "paid rent 500" is a plain expense, not a person
  const word=norm(who),known=word==='rent'?'home':ALIAS[word]||word;
  if(!how&&!theirs.length&&(CATS.includes(known)||known==='salary'||learnedCat(word))){plainEntry(inbound,amt,cur,acc,word==='rent'?'home':who,date);return}
  if(how==='owes'){
    const d=theirs.find(x=>x.cur===cur&&x.dir===(dir==='out'?'owe':'owed'));
    if(d){ask(L(`There is already a debt with ${who} (${money(d.left)} ${cur}). Add ${sum} to it?`,`Există deja o datorie cu ${who} (${money(d.left)} ${cur}). Adaug ${sum} la ea?`),
      [[L('Add to it','Adaugă la ea'),()=>{const {key,left,...v}=d;put(key,{...v,amt:r2(v.amt+amt)});say(L('Debt updated.','Datorie actualizată.'))}]]);return}
    newDebt(dir==='out'?'owe':'owed',who,amt,cur,null,date,false);return;
  }
  const lendWord=how==='lend'||how==='borrow';
  if(!lendWord&&paying.length){
    const left=r2(paying.reduce((a,d)=>a+d.left,0));
    const done=()=>{const d=debts().filter(x=>x.cur===cur&&x.dir===payDir&&x.left>0&&norm(x.who)===norm(who)),still=r2(d.reduce((a,x)=>a+x.left,0));
      say((inbound?who+L(' paid you ',' ți-a dat '):L('You paid ','I-ai dat lui ')+who+' ')+sum+'. '+(still?(inbound?L('Still owes you ','Îți mai datorează '):L('You still owe ','Mai datorezi '))+money(still)+' '+cur+'.':L('Settled.','Achitat.'))+nowIn(acc?.key))};
    if(amt<=left){payOff(paying,amt,acc,date);done();return}
    const rest=r2(amt-left),restText=money(rest)+' '+cur;
    ask(inbound?L(`${who} only owes you ${money(left)} ${cur}. What is the extra ${restText}?`,`${who} îți datorează doar ${money(left)} ${cur}. Ce sunt cei ${restText} în plus?`):L(`You only owe ${who} ${money(left)} ${cur}. What is the extra ${restText}?`,`Îi datorezi lui ${who} doar ${money(left)} ${cur}. Ce sunt cei ${restText} în plus?`),
      [[inbound?L('I now owe them','Acum îi datorez'):L('They now owe me','Acum îmi datorează'),()=>{payOff(paying,left,acc,date);newDebt(mineDir,who,rest,cur,acc,date,true)}],
       [inbound?L('Just income','Doar venit'):L('Just an expense','Doar cheltuială'),()=>{payOff(paying,left,acc,date);plainEntry(inbound,rest,cur,acc,who,date)}]]);
    return;
  }
  if(same.length){addToDebt(same[0],amt,acc,date);return}
  const create=[inbound?L(`New debt: I owe ${who}`,`Datorie nouă: îi datorez lui ${who}`):L(`New debt: ${who} owes me`,`Datorie nouă: ${who} îmi datorează`),()=>newDebt(mineDir,who,amt,cur,acc,date,true)];
  const repay=[inbound?L('They paid back what they owed','Mi-a returnat o datorie'):L('I paid back what I owed','Am returnat o datorie'),()=>settledNow(payDir,who,amt,cur,acc,date)];
  const simple=[inbound?L('Just income','Doar venit'):L('Just an expense','Doar cheltuială'),()=>plainEntry(inbound,amt,cur,acc,who,date)];
  const where=acc?'':L(` No ${cur} current account, so no balance changes.`,` Nu ai cont curent în ${cur}, deci niciun sold nu se schimbă.`);
  ask((inbound?L(`${sum} from ${who}. What is it?`,`${sum} de la ${who}. Ce este?`):L(`${sum} to ${who}. What is it?`,`${sum} către ${who}. Ce este?`))+where,
    lendWord?[create,...(paying.length?[[L('It pays off the debt','Achită datoria'),()=>{const rest=payOff(paying,amt,acc,date);if(rest)plainEntry(inbound,rest,cur,acc,who,date);else say(L('Payment saved.','Plată salvată.'))}]]:[])]:[create,repay,simple]);
}
// tries the plain-word forms; true when the entry was understood
function quickWords(raw){
  const source=raw.normalize('NFC').replace(/[.!]+$/,'').replace(/\s+/g,' ');
  let n=plain(source.toLowerCase()).replace(/’/g,"'");
  if(!/\d/.test(n))return false;
  const day=takeDay(n);n=day.rest;
  if(day.date>dkey(new Date()))return false;
  if(quickSavings(n,day.date))return true;
  const tail=takeTail(n);
  return quickPerson(tail.rest,day.date,tail.hit,source);
}

let moneyView='month',openAcc=null,openDebt=null,openEnt=null,openIn='ents',openLim=null,draft={};
function setMoney(v){moneyView=v;openAcc=openDebt=openEnt=openLim=null;openIn='ents';draft={};document.activeElement?.blur();render()}
const options=(list,sel,first)=>[...(first?[el('option',{value:'',textContent:first})]:[]),...list.map(a=>el('option',{value:a.key,textContent:a.name+' · '+a.cur,selected:a.key===sel}))];
function fill(id,list,first,fallback){
  const s=$(id);if(document.activeElement===s)return;
  const keep=list.some(a=>a.key===s.value)||(first&&s.dataset.touched&&s.value==='')?s.value:(fallback||'');
  s.replaceChildren(...options(list,keep,first));
  if(!first&&!keep&&list[0])s.value=list[0].key;
}
function accountsView(){
  const all=accounts();
  $('noAcc').hidden=!!all.length;
  $('moveCard').hidden=all.length<2;
  const marked=all.some(a=>a.save);
  if(!typing('accList'))$('accList').replaceChildren(...(marked?[el('div',{className:'row between cur'},el('h3',{textContent:L('All savings','Toate economiile')}),el('b',{textContent:money(savingsTotal())+' RON'})),
    ...(CURS.some(c=>savedIn(c)&&!rate(c))?[el('div',{className:'soft',textContent:L('Set exchange rates on the Month screen, under savings, to count everything.','Pune cursurile la Luna, la economii, ca să fie inclus totul.')})]:[])]:[]),...CURS.filter(c=>all.some(a=>a.cur===c)).map(c=>{
    const list=inCur(c);
    return el('div',{},el('div',{className:'row between cur'},el('h3',{textContent:c}),el('b',{textContent:money(list.reduce((t,a)=>t+balance(a),0))+' '+c})),
      ...list.map(a=>{
        const bal=balance(a),open=openAcc===a.key,head=el('button',{type:'button',className:'acc',onclick:()=>{openAcc=open?null:a.key;document.activeElement?.blur();accountsView()}},
          chip(a.kind==='cash'?'money':'house'),el('span',{className:'g'},el('b',{textContent:a.name}),el('small',{textContent:(a.kind==='cash'?L('Cash','Numerar'):L('Bank','Bancă'))+(a.save?L(' · savings',' · economii'):'')+(list[0].key===a.key&&!a.save?L(' · used by default',' · folosit implicit'):'')})),el('b',{textContent:money(bal)}));
        head.setAttribute('aria-expanded',open);
        if(!open)return el('div',{className:'it'},head);
        const real=el('input',{type:'number',step:'0.01',value:bal,ariaLabel:L('Real balance of ','Soldul real: ')+a.name});
        const name=el('input',{className:'g',value:a.name,maxLength:30,ariaLabel:L('Account name','Numele contului')});
        const save_=()=>{if(!guard())return;const {key,...v}=a;const typed=num(real.value);openAcc=null;document.activeElement?.blur();
          put(key,{...v,name:name.value.trim()||v.name,start:Number.isFinite(typed)?r2((v.start||0)+typed-bal):v.start})};
        return el('div',{className:'it'},head,el('label',{className:'soft wide',textContent:L('Name','Nume')}),name,el('label',{className:'soft wide',textContent:L('What is really there now','Cât este de fapt acum')}),real,
          Object.assign(btn(L('Save','Salvează'),save_),{className:'go'}),
          btn(a.save?L('Not savings','Nu sunt economii'):L('Mark as savings','Marchează ca economii'),()=>{if(!guard())return;const {key,...v}=a;openAcc=null;document.activeElement?.blur();put(key,{...v,save:!a.save,main:false})}),
          ...(list[0].key===a.key||a.save?[]:[btn(L('Use by default','Folosește implicit'),()=>{if(!guard())return;list.forEach(o=>{const {key,...v}=o;items[key]={...v,main:key===a.key};save(key,items[key])});document.activeElement?.blur();render()})]),
          del(()=>{openAcc=null;drop(a.key)},L('Delete account','Șterge contul')));
      }));
  }));
  fill('mvFrom',all,null,spendAcc('RON')?.key);
  fill('mvTo',all.filter(a=>a.key!==$('mvFrom').value),null);
  const f=accById($('mvFrom').value),t=accById($('mvTo').value);
  $('mvGot').hidden=!(f&&t&&f.cur!==t.cur);
  $('mvGot').placeholder=t?L('Received in ','Primit în ')+t.cur:'';
  const moves=of('x').reverse().slice(0,15);
  $('movesCard').hidden=!moves.length;
  $('moves').replaceChildren(...moves.map(m=>{
    const d=m.debt&&items[m.debt],src=m.from?items[m.from]:items[m.to];
    const title=d?(m.open?L('Debt started: ','Datorie nouă: '):L('Debt payment: ','Plată datorie: '))+d.who:m.debt?L('Debt payment','Plată datorie'):accName(m.from)+' → '+accName(m.to);
    const sum=money(m.from?m.amt:m.amt2)+' '+(src?src.cur:d?d.cur:'')+(m.from&&m.to&&items[m.from]?.cur!==items[m.to]?.cur?' → '+money(m.amt2)+' '+(items[m.to]?.cur||''):'');
    return el('div',{className:'it'},el('span',{className:'g'},el('b',{textContent:title}),el('div',{className:'soft',textContent:[m.date,sum,d&&(m.from||m.to)?accName(m.from||m.to):''].filter(Boolean).join(' · ')})),del(()=>removeMove(m),L('Delete','Șterge')));
  }));
}
const paidOn=key=>r2(of('x').filter(m=>m.debt===key&&!m.open).reduce((t,m)=>t+(m.amt??m.amt2),0));
const debts=()=>of('d').map(d=>({...d,left:r2(d.amt-paidOn(d.key))}));
const sumByCur=list=>CURS.map(c=>[c,r2(list.filter(d=>d.cur===c).reduce((t,d)=>t+d.left,0))]).filter(x=>x[1]>0).map(([c,v])=>money(v)+' '+c).join(' · ')||'0';
const dueText=d=>d.due?L('due ','termen ')+dayDate(d.due).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'}):'';
function payDebt(d,amt,accId){
  const a=accById(accId),m={debt:d.key,amt,amt2:amt};
  if(a)m[d.dir==='owe'?'from':'to']=a.key;
  openDebt=null;document.activeElement?.blur();move(m);
  $('note').textContent=(r2(d.left-amt)<=0?L('Settled with ','Achitat cu '):L('Payment saved for ','Plată salvată pentru '))+d.who+'.';
}
function debtRow(d){
  const open=openDebt===d.key,late=d.due&&d.due<dkey(new Date())&&d.left>0;
  const head=el('button',{type:'button',className:'acc',onclick:()=>{openDebt=open?null:d.key;document.activeElement?.blur();debtsView()}},
    el('span',{className:'g'},el('b',{textContent:d.who}),el('small',{className:late?'late':'',textContent:[d.note,dueText(d),d.left<d.amt&&d.left>0?L('of ','din ')+money(d.amt):''].filter(Boolean).join(' · ')})),
    el('b',{textContent:money(d.left>0?d.left:d.amt)+' '+d.cur}));
  head.setAttribute('aria-expanded',open);
  const row=el('div',{className:'it'},head);
  if(!open)return row;
  if(d.left>0){
    const amt=el('input',{type:'number',step:'0.01',min:0.01,value:d.left,ariaLabel:L('Payment amount','Suma plătită')});
    const acc=el('select',{ariaLabel:L('Account','Cont')},...options(inCur(d.cur),spendAcc(d.cur)?.key),el('option',{value:'',textContent:L('No account','Fără cont')}));
    const due=el('input',{type:'date',value:d.due||'',ariaLabel:L('Due date','Termen'),onchange:e=>{if(!guard())return;const {key,left,...v}=d;e.target.blur();put(key,{...v,due:e.target.value})}});
    row.append(el('label',{className:'soft wide',textContent:d.dir==='owe'?L('I paid back','Am dat înapoi'):L('I got back','Am primit înapoi')}),amt,acc,
      Object.assign(btn(L('Save payment','Salvează plata'),()=>{const v=r2(num(amt.value));if(guard()&&v>0)payDebt(d,Math.min(v,d.left),acc.value)}),{className:'go'}),
      el('label',{className:'soft wide',textContent:L('Due date','Termen')}),due);
  }
  // deleting an open debt also undoes its moves; a settled one leaves balances as they are
  row.append(del(()=>{openDebt=null;if(d.left>0)of('x').filter(m=>m.debt===d.key).forEach(m=>drop(m.key));drop(d.key)},L('Delete debt','Șterge datoria')));
  return row;
}
function debtsView(){
  const all=debts(),open=all.filter(d=>d.left>0).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'));
  const owe=open.filter(d=>d.dir==='owe'),owed=open.filter(d=>d.dir==='owed'),done=all.filter(d=>d.left<=0).reverse();
  $('tOwe').textContent=sumByCur(owe);$('tOwed').textContent=sumByCur(owed);
  if(!typing('oweList'))$('oweList').replaceChildren(...(owe.length?owe.map(debtRow):[empty(L('You owe nothing.','Nu datorezi nimic.'))]));
  if(!typing('owedList'))$('owedList').replaceChildren(...(owed.length?owed.map(debtRow):[empty(L('Nobody owes you.','Nu îți datorează nimeni.'))]));
  $('settledCard').hidden=!done.length;
  if(!typing('settled'))$('settled').replaceChildren(...done.map(debtRow));
  const owing=document.querySelector('#segDir button[aria-pressed="true"]').dataset.v==='owe';
  const s=$('dbAcc'),list=inCur($('dbCur').value);
  if(document.activeElement!==s){
    const keep=list.some(a=>a.key===s.value)?s.value:'';
    s.replaceChildren(...options(list,keep,L("Don't change any balance","Nu schimba niciun sold")));
    for(const o of s.options)if(o.value)o.textContent=(owing?L('Money came into ','Banii au intrat în '):L('Money left ','Banii au ieșit din '))+o.textContent;
    s.value=keep;s.hidden=!list.length;
  }
}
function moneyViews(){
  document.querySelectorAll('#segMoney button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===moneyView));
  $('mMonth').hidden=moneyView!=='month';$('mAccounts').hidden=moneyView!=='accounts';$('mDebts').hidden=moneyView!=='debts';
  accountsView();debtsView();
}
document.querySelectorAll('#segMoney button').forEach(b=>b.onclick=()=>setMoney(b.dataset.v));
$('mvFrom').onchange=$('mvTo').onchange=e=>{e.target.blur();accountsView()};
$('dbCur').onchange=e=>{e.target.blur();debtsView()};
document.querySelectorAll('#segDir button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#segDir button').forEach(x=>x.setAttribute('aria-pressed',x===b));debtsView()});
$('quickCash').onclick=()=>{if(!guard())return;CURS.forEach((c,i)=>put('a-'+Date.now().toString(36)+i,{name:'Cash '+c,kind:'cash',cur:c,start:0,main:true}));
  $('note').textContent=L('Three cash accounts added. Tap one to set what is in it.','Am adăugat trei conturi cash. Apasă pe unul ca să pui suma.')};
$('accForm').onsubmit=ev=>{ev.preventDefault();if(!guard())return;const name=$('acName').value.trim();if(!name)return;const cur=$('acCur').value;
  put('a-'+uid(),{name,kind:$('acKind').value,cur,start:r2(num($('acBal').value)||0),save:$('acSave').checked,main:!$('acSave').checked&&!inCur(cur).some(a=>!a.save)});
  $('acName').value='';$('acBal').value='';$('acSave').checked=false;document.activeElement?.blur();render()};
$('moveForm').onsubmit=ev=>{ev.preventDefault();if(!guard())return;
  const f=accById($('mvFrom').value),t=accById($('mvTo').value),amt=r2(num($('mvAmt').value)),got=f&&t&&f.cur!==t.cur?r2(num($('mvGot').value)):amt;
  if(!f||!t||!(amt>0)||!(got>0)){$('note').textContent=L('Fill in both amounts.','Completează ambele sume.');return}
  move({from:f.key,to:t.key,amt,amt2:got});$('mvAmt').value='';$('mvGot').value='';$('note').textContent=L('Transfer saved.','Transfer salvat.')};
$('debtForm').onsubmit=ev=>{ev.preventDefault();if(!guard())return;
  const who=$('dbWho').value.trim(),amt=r2(num($('dbAmt').value));if(!who||!(amt>0))return;
  const dir=document.querySelector('#segDir button[aria-pressed="true"]').dataset.v,cur=$('dbCur').value,acc=$('dbAcc').value,id='d-'+uid();
  put(id,{dir,who,amt,cur,due:$('dbDue').value,note:$('dbNote').value.trim(),date:dkey(new Date())});
  if(items[acc])move({debt:id,open:true,amt,amt2:amt,[dir==='owe'?'to':'from']:acc});
  ['dbWho','dbAmt','dbDue','dbNote'].forEach(i=>$(i).value='');$('dbAcc').value='';document.activeElement?.blur();render();
  $('note').textContent=L('Debt saved.','Datorie salvată.')};

// ---- standalone app: encrypted storage, sync state, backup, account ----
function syncLine(){
  const s=$('status');s.dataset.state=sync.state;
  s.textContent=sync.state==='refused'?L('The database refused this account. Tell Claude.','Baza de date a refuzat acest cont. Spune-i lui Claude.'):sync.state==='error'?L('The last change was not saved. Check your entries.','Ultima modificare nu s-a salvat. Verifică datele.')
    :sync.damaged?L(sync.damaged+' entries could not be read on this device.',sync.damaged+' înregistrări nu au putut fi citite pe acest dispozitiv.')
    :sync.state==='first'?L('Getting your entries. This needs internet.','Se aduc datele. E nevoie de internet.')
    :sync.state==='loading'?L('Loading your entries…','Se încarcă datele…')
    :sync.state==='offline'?L('Offline. Showing what is on this device.','Offline. Arăt ce e pe acest dispozitiv.')
    :sync.state==='waiting'?L('Offline. Saved here, will sync later.','Offline. Salvat aici, se sincronizează mai târziu.')
    :sync.state==='saving'?L('Saving…','Se salvează…'):L('Synced.','Sincronizat.');
}
// docs: {id: data}, the same shapes the app saves
function takeDocs(docs){
  const next={},ni={},nh={},nl={},nw={},nm={};
  for(const [id,v] of Object.entries(docs)){
    if(id==='config')cfg={...cfg,...v};
    else if(ITEM.test(id))ni[id]=v;
    else if(id.startsWith('h-'))nh[id.slice(2)]=v.items||[];
    else if(id.startsWith('hl-'))nl[id.slice(3)]=v.days||{};
    else if(id.startsWith('wa-'))nw[id.slice(3)]=v.days||{};
    else if(id.startsWith('mo-'))nm[id.slice(3)]=v.days||{};
    else if(id==='settings'){set={...set,...v,limits:{...DEF,...v.limits}};if(set.lang)lang=set.lang==='ro'?'ro':'en';if(set.theme)theme=set.theme}
    else if(id.startsWith('m-'))next[id.slice(2)]=(v.items||[]).map(e=>({...e,amt:+e.amt||0,day:+e.day||1,cat:String(e.cat),note:String(e.note||'')}));
  }
  months=next;items=ni;hours=nh;hlog=nl;wlog=nw;mlog=nm;
}
const ITEM=/^[tpgjwbadxs]-/;
// returns the documents in a backup, or null when the text is not one
function readBackup(text){
  let b;try{b=JSON.parse(text)}catch{return null}
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v),mon=k=>/^\d{4}-\d{2}$/.test(k);
  if(!obj(b)||!obj(b.config)||!Array.isArray(b.config.habits)||!Array.isArray(b.config.skills)||!obj(b.settings)||!obj(b.items)||!obj(b.money))return null;
  const out={config:b.config,settings:b.settings};
  for(const [k,v] of Object.entries(b.items)){if(!ITEM.test(k)||!obj(v))return null;out[k]=v}
  for(const [from,pre,key,ok] of [['money','m-','items',Array.isArray],['studyHours','h-','items',Array.isArray],['habitLog','hl-','days',obj],['waterLog','wa-','days',obj],['moodLog','mo-','days',obj]])
    for(const [k,v] of Object.entries(b[from]||{})){if(!mon(k)||!ok(v))return null;out[pre+k]={[key]:v}}
  return out;
}
let restoreLabel=()=>{};
{let armed=false;const say=t=>$('restoreNote').textContent=t,label=()=>$('restore').textContent=armed?L('Tap again to replace everything','Apasă din nou ca să înlocuiești tot'):L('Replace with this backup','Înlocuiește cu această copie');
restoreLabel=label;
$('restoreText').oninput=()=>{armed=false;label();say('')};
$('restore').onclick=()=>{
  if(!guard()||!col)return;const docs=readBackup($('restoreText').value);
  if(!docs){armed=false;label();say(L('That is not a full Ledger backup. Nothing was changed.','Asta nu e o copie completă Ledger. Nu s-a schimbat nimic.'));return}
  const n=Object.values(docs).reduce((a,d)=>a+(Array.isArray(d.items)?d.items.length:0),0)+Object.keys(docs).filter(k=>ITEM.test(k)).length;
  if(!armed){armed=true;label();say(L('This backup holds '+n+' entries.','Copia are '+n+' înregistrări.'));return}
  armed=false;col.replaceAll(docs);
  const same=col.matches(docs);
  set={limits:{...DEF},sav:null,inc:null,spd:null};takeDocs(docs);
  $('restoreText').value='';label();applyPrefs();render();
  say(same?L('Done. All '+n+' entries are in and match the backup.','Gata. Toate cele '+n+' înregistrări sunt aici și se potrivesc cu copia.'):L('Some entries do not match the backup. Keep the old Ledger and tell Claude.','Unele înregistrări nu se potrivesc cu copia. Păstrează vechiul Ledger și spune-i lui Claude.'));
}}
// called once by main.js, after this device is unlocked
export function openLedger({openStore,email,lock,signOut,calendar:c}){
  calendar=c;calendar.load().then(d=>{if(d&&!gcal.at){gcal=d;week();timeline()}});
  $('email').textContent=email;$('lockDevice').onclick=lock;$('signOut').onclick=signOut;
  applyPrefs();render();
  col=openStore({
    onDocs:docs=>{takeDocs(docs);ready=true;applyPrefs();render();
      if(calendar.back?.ok){calendar.back=null;if(!set.gcal)setTimeout(()=>{set.gcal=true;save('settings',set);render()})}},
    onStatus:s=>{sync=s;syncLine();
      // only with the server's own copy in hand, so an old one on this device cannot undo newer changes
      if(ready&&s.state==='synced'&&of('p').some(p=>p.next)){moveSteps();render()}},
  });
}
