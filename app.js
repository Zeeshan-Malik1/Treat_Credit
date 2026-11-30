const page = document.body.dataset.page;
// A brief, decorative snow burst and a gentle Jingle Bells phrase.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const snow = document.createElement('div');
  snow.className = 'festive-snow';
  snow.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 42; i++) {
    const flake = document.createElement('span');
    flake.textContent = Math.random() < .5 ? '❄' : '❅';
    flake.style.setProperty('--snow-x', `${Math.random() * 100}vw`);
    flake.style.setProperty('--snow-y', `${Math.random() * 78}vh`);
    flake.style.setProperty('--snow-delay', `${Math.random() * 800}ms`);
    flake.style.setProperty('--snow-size', `${17 + Math.random() * 27}px`);
    flake.style.setProperty('--snow-duration', `${13.2 + Math.random() * .8}s`);
    flake.style.setProperty('--snow-drift', `${-30 + Math.random() * 60}px`);
    snow.append(flake);
  }
  const caneArt = '<svg viewBox="0 0 32 48" aria-hidden="true"><path d="M22 46V15a10 10 0 0 0-20 0v5" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M22 46V15a10 10 0 0 0-20 0v5" fill="none" stroke="#d94259" stroke-width="7" stroke-dasharray="8 7" stroke-linecap="round"/></svg>';
  [12, 38, 66, 90].forEach((x, i) => {
    const cane = document.createElement('span');
    cane.className = 'falling-candy-cane';
    cane.setAttribute('aria-hidden', 'true');
    cane.innerHTML = caneArt;
    cane.style.setProperty('--cane-x', `${x + (Math.random() * 4 - 2)}vw`);
    cane.style.setProperty('--cane-y', `${Math.random() * 65}vh`);
    cane.style.setProperty('--cane-delay', `${Math.random() * 900}ms`);
    cane.style.setProperty('--cane-duration', `${13.3 + Math.random() * .7}s`);
    cane.style.setProperty('--snow-drift', `${-22 + Math.random() * 44}px`);
    cane.style.setProperty('--cane-size', `${23 + Math.random() * 11}px`);
    snow.append(cane);
  });
  document.body.append(snow);
  window.setTimeout(() => snow.remove(), 15000);

  let jinglePlayed = false;
  const playJingle = () => {
    if (jinglePlayed) return;
    jinglePlayed = true;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const context = new AudioContext();
      // The opening Jingle Bells phrase, in C major.
      const E4=329.63, G4=392.00, C4=261.63, D4=293.66, F4=349.23;
      const notes = [E4,E4,E4,E4,E4,E4,E4,G4,C4,D4,E4,
        F4,F4,F4,F4,F4,E4,E4,E4,E4,G4,G4,F4,D4,C4];
      const beat = .2;
      notes.forEach((frequency, i) => {
        const start = context.currentTime + i * beat;
        [[1,.055],[2,.018],[3.01,.008]].forEach(([partial,volume])=>{
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.value = frequency * partial;
          gain.gain.setValueAtTime(.0001, start);
          gain.gain.exponentialRampToValueAtTime(volume, start + .012);
          gain.gain.exponentialRampToValueAtTime(.0001, start + .19);
          oscillator.connect(gain).connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + .21);
        });
      });
      window.setTimeout(() => context.close(), 5500);
    } catch { /* Audio is optional when unavailable or blocked. */ }
  };
  try {
    const attempt = window.AudioContext || window.webkitAudioContext;
    if (!attempt) throw new Error('Web Audio unavailable');
    const context = new attempt();
    if (context.state === 'running') {
      context.close();
      playJingle();
    } else {
      context.close();
      throw new Error('Autoplay blocked');
    }
  } catch {
    const firstInteraction = () => {
      window.removeEventListener('click', firstInteraction);
      window.removeEventListener('keydown', firstInteraction);
      playJingle();
    };
    window.addEventListener('click', firstInteraction, {once: true});
    window.addEventListener('keydown', firstInteraction, {once: true});
  }
}
const links = [['home','Home','index.html'],['menu','Menu','menu.html'],['order','Order','order.html'],['contact','Contact','contact.html']];
document.querySelector('#header').innerHTML = `<div class="nav-wrap"><a class="logo" href="index.html" aria-label="Treat Credit home"><img src="images/logo.png" alt="Treat Credit" width="83" height="83"></a><nav aria-label="Main navigation">${links.map(([key,label,url])=>`<a href="${url}" ${key===page?'aria-current="page"':''}>${label}</a>`).join('')}</nav></div>`;
document.querySelector('#footer').innerHTML = `<div class="footer-wrap"><a class="footer-brand" href="index.html">Treat Credit<span class="pink">.</span></a><small>© ${new Date().getFullYear()} Treat Credit · Billingham</small><nav aria-label="Footer navigation">${links.map(([,label,url])=>`<a href="${url}">${label}</a>`).join('')}</nav></div>`;
const hours = [['Monday','Closed'],['Tuesday','Closed'],['Wednesday','4:30 pm – 12:00 am'],['Thursday','4:30 pm – 12:00 am'],['Friday','4:30 pm – 1:00 am'],['Saturday','4:30 pm – 1:00 am'],['Sunday','4:30 pm – 12:00 am']];
document.querySelectorAll('[data-hours]').forEach(el=>el.innerHTML=`<dl>${hours.map(([day,time])=>`<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}</dl>`);
if(page==='menu'){
  let active=0;
  function render(index, scroll=false){
    active=(index+MENU.length)%MENU.length;
    const sheet=MENU[active];
    document.querySelector('#sheet-label').textContent=`MENU ${active+1} OF ${MENU.length}`;
    document.querySelector('#menu-content').innerHTML=sheet.sections.map(section=>`<section class="note${active===0?' christmas-note':''}">${active===0?'<span class="christmas-sticker sticker-star" aria-hidden="true">⭐</span><span class="christmas-sticker sticker-tree" aria-hidden="true">🎄</span>':''}<h2>${section.title}</h2>${section.note?`<p class="note-description">${section.note}${section.upgrade?`<span class="note-upgrade">${section.upgrade}</span>`:''}</p>`:''}${section.items.map(([name,price,description])=>`<article class="menu-item"><div class="item-heading"><h3>${name}</h3>${price?`<span class="price-leader" aria-hidden="true"></span><span class="price">${price}</span>`:''}</div>${description?`<p>${description}</p>`:''}</article>`).join('')}${active===0?`<span class="christmas-sticker sticker-cane" aria-hidden="true"><svg viewBox="0 0 32 48"><path d="M22 46V15a10 10 0 0 0-20 0v5" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M22 46V15a10 10 0 0 0-20 0v5" fill="none" stroke="#d94259" stroke-width="7" stroke-dasharray="8 7" stroke-linecap="round"/></svg></span>`:''}</section>`).join('');
    history.replaceState(null,'',`#menu-${active+1}`);
    if(scroll)document.querySelector('.sheet-controls').scrollIntoView({block:'start'});
  }
  document.querySelector('#prev').onclick=()=>render(active-1);
  document.querySelector('#next').onclick=()=>render(active+1);
  document.querySelector('#next-bottom').onclick=()=>render(active+1,true);
  function renderFromHash(){
    const initial=Number(location.hash.replace('#menu-',''));
    render(Number.isInteger(initial)&&initial>=1&&initial<=MENU.length?initial-1:0);
  }
  window.addEventListener('hashchange',renderFromHash);
  renderFromHash();
}

if(page==='home'){
  const treats=[
    ['Kanafa milkshake','images/kanafa-milkshake-matching.png'],
    ['Kanafa strawberry pot','images/kanafa-strawberry-pot-matching.png'],
    ['Canned Kinder Matilda cake','images/kinder-matilda-matching.png'],
    ['Passion Fruit Red Bull Glitter Mocktail','images/passion-fruit-mocktail.png'],
    ['Cherry Red Bull Glitter Mocktail','images/cherry-mocktail.png'],
    ['Kinder Bueno Iced Latte','images/kinder-bueno-latte.png'],
    ['Vanilla Iced Matcha','images/vanilla-matcha.png'],
    ['Ferrero Rocher Milkshake','images/ferrero-rocher-milkshake.png']
  ];
  const photo=document.querySelector('#best-treat-image');
  const caption=document.querySelector('#best-treat-name');
  let active=0;
  let timer;
  let ready=false;
  function start(){
    clearInterval(timer);
    if(!ready||document.hidden)return;
    timer=setInterval(()=>{
      active=(active+1)%treats.length;
      const [name,src]=treats[active];
      photo.src=src;
      photo.alt=name;
      caption.textContent=name;
    },1950);
  }
  document.addEventListener('visibilitychange',start);
  Promise.allSettled(treats.map(([,src])=>{
    const preload=new Image();
    preload.src=src;
    return preload.decode();
  })).then(()=>{ready=true;start();});
}

// Show the arrival note once per tab, including direct menu visits.
let welcomeSeen=false;
try { welcomeSeen=sessionStorage.getItem('treat-credit-welcome')==='seen'; } catch {}
if(!welcomeSeen){
  const welcome=document.createElement('dialog');
  welcome.className='queue-welcome';
  welcome.setAttribute('aria-labelledby','queue-title');
  welcome.setAttribute('aria-describedby','queue-description queue-cash-note');
  welcome.innerHTML=`<button class="queue-close" type="button" aria-label="Close welcome">&times;</button><span class="queue-sticker" aria-hidden="true">Worth every<br>sweet second.</span><div class="queue-art" aria-hidden="true"><span>&#10022;</span><img src="images/car.gif" alt=""><span>&#9825;</span></div><span class="eyebrow">HEY, SWEET THING</span><h2 id="queue-title">Queue up to<br> be served <span>&#9825;</span></h2><p id="queue-description">Pull up, stay cosy in your car and join the queue alongside the cones. We&#8217;ll be with you for something sweet!</p><p class="queue-cash-note" id="queue-cash-note"><strong>A little note</strong>We prefer cash as it retains 100% of its value.</p><a class="button" href="menu.html">Peek at the menu</a><button class="queue-dismiss text-link" type="button">Got it, sweet!</button><span class="queue-signoff handwritten">Good things come to those who queue.</span>`;
  document.body.append(welcome);
  const previousFocus=document.activeElement;
  const markSeen=()=>{try { sessionStorage.setItem('treat-credit-welcome','seen'); } catch {}};
  welcome.querySelector('.queue-close').onclick=()=>welcome.close();
  welcome.querySelector('.queue-dismiss').onclick=()=>welcome.close();
  welcome.querySelector('a').onclick=markSeen;
  welcome.addEventListener('close',()=>{
    markSeen();
    document.documentElement.classList.remove('welcome-open');
    if(previousFocus instanceof HTMLElement)previousFocus.focus();
  });
  welcome.showModal();
  document.documentElement.classList.add('welcome-open');
}
