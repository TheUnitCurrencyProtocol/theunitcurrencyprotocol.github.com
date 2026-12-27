(()=>{const q=(s,p=document)=>p.querySelector(s),qa=(s,p=document)=>[...p.querySelectorAll(s)];const html=document.documentElement,nav=q('.navrow'),menu=q('#menu'),theme=q('#theme'),paper=q('#paper-body'),rail=q('#chapter-rail'),select=q('#chapter-select'),links=qa('#chapter-rail a'),chapters=links.map(a=>document.getElementById(a.hash.slice(1)));
html.classList.add('enhanced');
function reflect(){const light=html.dataset.theme==='light';theme.setAttribute('aria-label','Switch to '+(light?'dark':'light')+' mode');theme.title=theme.getAttribute('aria-label');q('meta[name=theme-color]').content=light?'#f3f3f3':'#101010'}reflect();
theme.addEventListener('click',()=>{html.dataset.theme=html.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('unit-paper-theme',html.dataset.theme)}catch(e){}reflect()});
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open')){closeMenu()}else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
document.addEventListener('click',e=>{if(!nav.contains(e.target)||e.target.closest('#navlinks a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});matchMedia('(min-width:721px)').addEventListener('change',closeMenu);
if(location.protocol==='file:')qa('[data-file-href]').forEach(a=>a.href=a.dataset.fileHref);
if(!paper||!rail||!select||!chapters.length)return;
let current=-1,pending=false;
function update(){pending=false;let range=paper.getBoundingClientRect(),vh=innerHeight,y=Math.min(132,Math.max(110,vh*.14));
rail.classList.toggle('in-range',range.top<=Math.max(0,(vh-rail.offsetHeight)/2+8)&&range.bottom>=Math.min(vh,(vh+rail.offsetHeight)/2-8));
let active=0;for(let i=0;i<chapters.length;i++){if(chapters[i].getBoundingClientRect().top<=y)active=i;else break}
if(active===current)return;current=active;links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');if(!rail.contains(document.activeElement))a.tabIndex=i===active?0:-1});select.value=chapters[active].id}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',schedule);document.fonts.ready.then(schedule);select.addEventListener('change',()=>{location.hash=select.value;schedule()});schedule();
rail.addEventListener('focusout',e=>{if(!rail.contains(e.relatedTarget))links.forEach((a,i)=>a.tabIndex=i===current?0:-1)});rail.addEventListener('keydown',e=>{const i=links.indexOf(document.activeElement);if(i<0)return;let n=e.key==='Home'?0:e.key==='End'?links.length-1:e.key==='ArrowDown'?Math.min(links.length-1,i+1):e.key==='ArrowUp'?Math.max(0,i-1):null;if(n!==null){e.preventDefault();links.forEach((a,j)=>a.tabIndex=j===n?0:-1);links[n].focus()}});
})();