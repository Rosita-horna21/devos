// ===== CONTENT: edit the English here =====
const apps = [
 {id:'past',icon:'🕰️',name:'Timeline.exe',
  rule:'Simple Past = verb + -ed / irregular form (was, were, did)',
  en:[`Tim Berners-Lee <mark>created</mark> the web in 1989.`,
      `In 1996, CSS <mark>arrived</mark> and designers <mark>started</mark> to style pages.`,
      `Yesterday I <mark>wrote</mark> my first function and I <mark>did not break</mark> the site.`],
  es:`Tim Berners-Lee creó la web en 1989. En 1996 llegó CSS y los diseñadores empezaron a dar estilo a las páginas. Ayer escribí mi primera función y no rompí el sitio.`,
  q:[`Last week, we ___ a new landing page.`,['build','built','building'],1]},
 {id:'passive',icon:'📦',name:'BuildLog',
  rule:'Passive = to be + past participle (is/are/was/were + done)',
  en:[`The files <mark>are uploaded</mark> to the server every night.`,
      `The design <mark>is approved</mark> by the client.`,
      `The bug <mark>was fixed</mark> yesterday and the site <mark>was deployed</mark>.`],
  es:`Los archivos se suben al servidor cada noche. El diseño es aprobado por el cliente. El error fue corregido ayer y el sitio fue publicado.`,
  q:[`The website ___ by our team last month.`,['is built','was built','built'],1]},
 {id:'continuous',icon:'👥',name:'Status',
  rule:'Present Continuous = am / is / are + verb-ing',
  en:[`Ana <mark>is designing</mark> the logo right now.`,
      `Luis and I <mark>are coding</mark> the navigation menu.`,
      `I <mark>am not sleeping</mark> tonight. I <mark>am debugging</mark>!`],
  es:`Ana está diseñando el logo ahora mismo. Luis y yo estamos programando el menú. Esta noche no estoy durmiendo: estoy depurando.`,
  q:[`Right now, Luis ___ a bug.`,['fixes','is fixing','fixed'],1]},
 {id:'going',icon:'📅',name:'Calendar',
  rule:'Future plan = am / is / are + going to + verb',
  en:[`Tomorrow I <mark>am going to present</mark> the prototype.`,
      `We <mark>are going to launch</mark> the website next week.`,
      `She <mark>is not going to change</mark> the colors.`],
  es:`Mañana voy a presentar el prototipo. Vamos a lanzar el sitio web la próxima semana. Ella no va a cambiar los colores.`,
  q:[`Next week, they ___ launch the app.`,['are going to','is going to','going to'],0]},
 {id:'will',icon:'🔮',name:'Oracle AI',
  rule:'Will + verb = promises, offers, quick decisions, predictions',
  en:[`I <mark>will send</mark> you the files in five minutes.`,
      `The client <mark>will love</mark> the new design.`,
      `Oracle AI says: your website <mark>will get</mark> 10,000 visits!`],
  es:`Te enviaré los archivos en cinco minutos. Al cliente le encantará el nuevo diseño. Oracle AI dice: ¡tu sitio tendrá 10 000 visitas!`,
  q:[`Don't worry, I ___ help you with the CSS.`,['will','going to','am'],0]},
 {id:'modals',icon:'📜',name:'Rulebook',
  rule:'Modal + base verb: can, could, should, must, may, might',
  en:[`You <mark>must</mark> back up your code.`,
      `You <mark>should</mark> name your files clearly.`,
      `You <mark>can</mark> use Flexbox for the layout. It <mark>might</mark> be a cache problem.`],
  es:`Debes respaldar tu código. Deberías nombrar bien tus archivos. Puedes usar Flexbox para el diseño. Podría ser un problema de caché.`,
  q:[`Security rule: you ___ share your password.`,['must not','can','should'],0]},
 {id:'imperatives',icon:'💻',name:'Terminal',
  rule:'Imperative = base verb | Don\'t + verb | Let\'s + verb',
  en:[`<mark>Save</mark> your work!`,
      `<mark>Don't delete</mark> the database!`,
      `<mark>Let's push</mark> the code to GitHub.`],
  es:`¡Guarda tu trabajo! ¡No borres la base de datos! Subamos el código a GitHub.`,
  q:[`Warning: ___ touch the production server!`,['Not','Don\'t','Doesn\'t'],1]},
 {id:'reported',icon:'💬',name:'Client Chat',
  rule:'Reported speech: said + that + backshift (am → was, want → wanted)',
  en:[`Client: “I want a bigger logo.”`,
      `You: The client said that she <mark>wanted</mark> a bigger logo.`,
      `Ana said, “I am tired.” → Ana said that she <mark>was</mark> tired.`],
  es:`Cliente: «Quiero un logo más grande». Tú: El cliente dijo que quería un logo más grande. Ana dijo que estaba cansada.`,
  q:[`Luis said, “I am busy.” → Luis said that he ___ busy.`,['is','was','were'],1]}
];

const $ = s => document.querySelector(s);
const done = new Set();
let z = 10, openCount = 0;

// ===== Boot screen =====
const lines = ['> Loading DevOS...','> Checking coffee level... OK','> Connecting to the agency...','> Fork contribution by isaacruzz2024-rhc... OK','> Welcome, Developer.'];
let li = 0, ci = 0;
const bootEl = $('#bootText');
function typeBoot(){
  if (li >= lines.length) return setTimeout(endBoot, 500);
  bootEl.textContent += lines[li][ci++] || '';
  if (ci >= lines[li].length){ bootEl.textContent += '\n'; li++; ci = 0; setTimeout(typeBoot, 250); }
  else setTimeout(typeBoot, 28);
}
function endBoot(){ $('#boot').classList.add('off'); }
$('#boot').addEventListener('click', endBoot);
typeBoot();

// ===== Clock =====
const tick = () => $('#clock').textContent = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
tick(); setInterval(tick, 30000);

// ===== Icons =====
const iconsBox = $('#icons');
// Optional realistic icons: put img/<id>.png (see img/LEEME.txt). If missing, the emoji is used.
const pic = (id, emoji) => `<img src="img/${id}.png" alt="" onerror="this.replaceWith(document.createTextNode('${emoji}'))">`;
const colors = ['#ff6a00','#fff200','#b6ff00','#00f0ff','#a855ff','#ff2bd6','#00ff85','#ff3355'];
const topics = ['Simple Past','Passive Voice','Present Continuous','Going to','Will','Modal Verbs','Imperatives','Reported Speech'];
apps.forEach((a, i) => {
  const b = document.createElement('button');
  b.className = 'icon'; b.id = 'ico-' + a.id;
  b.style.setProperty('--c', colors[i]); b.style.setProperty('--d', (i * .25) + 's');
  b.innerHTML = `<b>${pic(a.id, a.icon)}</b><span>${a.name}</span><em>${topics[i]}</em>`;
  b.onclick = () => openApp(a);
  iconsBox.appendChild(b);
});
const mail = document.createElement('button');
mail.className = 'icon mail locked'; mail.id = 'ico-mail';
mail.innerHTML = `<b>${pic('mail','✉️')}</b><span>Email.docx 🔒</span><em>Final mission</em>`;
mail.onclick = () => done.size === apps.length ? openMail() : toast('Finish the 8 apps first!');
iconsBox.appendChild(mail);

// ===== Helpers =====
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('show'), 2600);
}
function strip(html){ const d = document.createElement('div'); d.innerHTML = html; return d.textContent; }
function speak(text){
  if (!('speechSynthesis' in window)) return toast('Your browser has no voice.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .9; speechSynthesis.speak(u);
}

function makeWindow(id, title, html){
  const old = document.getElementById('win-' + id);
  if (old){ old.style.zIndex = ++z; return null; }
  const w = document.createElement('section');
  w.className = 'window'; w.id = 'win-' + id; w.style.zIndex = ++z;
  w.style.left = `calc(50% - 215px + ${(openCount % 5) * 30 - 60}px)`;
  w.style.top = 70 + (openCount % 5) * 26 + 'px';
  openCount++;
  w.innerHTML = `<div class="titlebar"><span>${title}</span><button aria-label="Close">✖</button></div><div class="content">${html}</div>`;
  document.body.appendChild(w);
  w.querySelector('button').onclick = () => w.remove();
  drag(w);
  return w;
}

function drag(w){
  const bar = w.querySelector('.titlebar');
  bar.addEventListener('pointerdown', e => {
    if (e.target.tagName === 'BUTTON') return;
    w.style.zIndex = ++z; bar.setPointerCapture(e.pointerId);
    const dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
    const move = ev => { w.style.left = ev.clientX - dx + 'px'; w.style.top = Math.max(0, ev.clientY - dy) + 'px'; };
    const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); };
    bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up);
  });
}

// ===== App window =====
function openApp(a){
  const body = `
    <div class="rule">${a.rule}</div>
    <div class="text">${a.en.map(s => `<p>${s}</p>`).join('')}</div>
    <div class="tools"><button data-t="es">🌎 ES / EN</button><button data-t="say">🔊 Listen</button></div>
    <div class="quiz"><b>Quiz:</b> ${a.q[0]}<div class="opts">${a.q[1].map((o,i) => `<button data-i="${i}">${o}</button>`).join('')}</div></div>`;
  const w = makeWindow(a.id, `${a.icon} ${a.name}`, body);
  if (!w) return;
  let es = false;
  const text = w.querySelector('.text');
  w.querySelector('[data-t=es]').onclick = () => {
    es = !es; text.innerHTML = es ? `<p>${a.es}</p>` : a.en.map(s => `<p>${s}</p>`).join('');
  };
  w.querySelector('[data-t=say]').onclick = () => speak(strip(a.en.join(' ')));
  w.querySelectorAll('.opts button').forEach(btn => btn.onclick = () => {
    const ok = +btn.dataset.i === a.q[2];
    btn.classList.add(ok ? 'ok' : 'bad');
    if (!ok) return toast('Not yet. Read the rule and try again!');
    toast('Correct! 🎉');
    if (!done.has(a.id)){ done.add(a.id); $('#ico-' + a.id).classList.add('done'); progress(); }
  });
}

function progress(){
  $('#score').textContent = `⭐ ${done.size} / ${apps.length}`;
  if (done.size === apps.length){
    $('#ico-mail span').textContent = 'Email.docx 🔓'; $('#ico-mail').classList.replace('locked','ready');
    toast('Mission unlocked: write your final email!');
    setTimeout(openMail, 1200);
  }
}

// ===== Final email =====
const checks = [
  ['Simple Past', /\b(was|were|did|\w+ed)\b/i],
  ['Passive voice', /\b(is|are|was|were)\s+\w+(ed|en)\b/i],
  ['Present Continuous', /\b(am|is|are)\s+\w+ing\b/i],
  ['Going to', /going to/i],
  ['Will', /\bwill\b/i],
  ['Modal verbs', /\b(can|could|should|must|may|might)\b/i],
  ['Imperatives', /\b(don't|let's)\b/i],
  ['Reported speech', /\b(said|told)\s+(that|me|us)\b/i]
];
function openMail(){
  const w = makeWindow('mail', '✉️ Email_to_Client.docx', `
    <p><b>Mission:</b> write your final report to the client in English. Use all 8 structures!</p>
    <textarea id="mailText" placeholder="Dear client,&#10;Last week we created your homepage. The logo was approved...&#10;Tomorrow we are going to..."></textarea>
    <div class="tools"><button class="check">✅ Check grammar structures</button></div>
    <ul class="list" id="mailList"></ul>`);
  if (!w) return;
  w.querySelector('.check').onclick = () => {
    const t = $('#mailText').value;
    let n = 0;
    $('#mailList').innerHTML = checks.map(([name, re]) => { const ok = re.test(t); if (ok) n++; return `<li>${ok ? '✅' : '⬜'} ${name}</li>`; }).join('');
    toast(n === checks.length ? 'Perfect! Send it to your teacher 🚀' : `${n} / ${checks.length} structures found`);
  };
}
