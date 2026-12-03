(function(){
const root=document.documentElement,tb=document.getElementById('theme'),meta=document.querySelector('meta[name=theme-color]');
function applyTheme(t){root.setAttribute('data-theme',t);const l=t==='light';if(meta)meta.content=l?'#ffffff':'#0b1410';if(tb){const s=l?'Mudar para o tema escuro':'Mudar para o tema claro';tb.setAttribute('aria-label',s);tb.title=s}}
applyTheme(root.getAttribute('data-theme')==='light'?'light':'dark');
if(tb)tb.addEventListener('click',()=>{const n=root.getAttribute('data-theme')==='light'?'dark':'light';applyTheme(n);try{localStorage.setItem('ls-theme',n)}catch(e){}});
const b=document.getElementById('menu'),n=document.getElementById('links');
if(b&&n){b.addEventListener('click',()=>n.classList.toggle('open'));n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>n.classList.remove('open')))}
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
const vids=[...document.querySelectorAll('.vid video')];
if(vids.length){vids.forEach(v=>{v.muted=true;v.addEventListener('click',()=>{v.paused?v.play().catch(()=>{}):v.pause()})});
if(matchMedia('(prefers-reduced-motion: reduce)').matches){vids.forEach(v=>{v.controls=true;v.loop=false})}
else if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.5});vids.forEach(v=>io.observe(v))}}
const all=[...document.querySelectorAll('.shot')],lb=document.getElementById('lb');
if(!lb||!all.length)return;
const im=document.getElementById('lbi'),cp=document.getElementById('lbc');let cur=0,list=[];
const vis=()=>all.filter(s=>!s.hidden);
function show(i){cur=(i+list.length)%list.length;const s=list[cur].querySelector('img');im.src=s.src;im.alt=s.alt;cp.textContent=(cur+1)+' / '+list.length+' - '+list[cur].querySelector('figcaption').textContent}
function open(s){list=vis();show(list.indexOf(s));lb.classList.add('open');document.body.style.overflow='hidden';document.getElementById('lbx').focus()}
function close(){lb.classList.remove('open');document.body.style.overflow=''}
all.forEach(s=>s.querySelector('button').addEventListener('click',()=>open(s)));
document.getElementById('lbx').onclick=close;document.getElementById('lbp').onclick=()=>show(cur-1);document.getElementById('lbn').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
const chips=[...document.querySelectorAll('.chips button')];
chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.setAttribute('aria-pressed',x===c));const f=c.dataset.f;all.forEach(s=>s.hidden=!(f==='todas'||s.dataset.etapa===f))}));
})();
