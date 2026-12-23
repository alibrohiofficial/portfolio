(() => {
  const pre = document.getElementById('ab-pre'),
        root = document.documentElement,
        start = performance.now(),
        MIN = 2000,   // kam az kam itni der dikhe (ms)
        MAX = 5000;   // slow internet par is se zyada na ruke
  let closed = false;

  function hide() {
    if (closed) return;
    closed = true;
    pre.classList.add('done');
    root.classList.remove('ab-lock');
    setTimeout(() => pre.remove(), 1000);
  }
  const onReady = () => setTimeout(hide, Math.max(0, MIN - (performance.now() - start)));

  root.classList.add('ab-lock');
  document.readyState === 'complete' ? onReady() : addEventListener('load', onReady);
  setTimeout(hide, MAX);
})();

const RATE=278; // 1 USD = PKR (yahan se rate badlein)
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
$('#rate').textContent=RATE;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv').forEach(e=>io.observe(e));
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('#links').classList.toggle('open'));
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
// projects
let filter='all',limit=15;
const press=(g,b)=>$$(g+' button').forEach(x=>x.setAttribute('aria-pressed',x===b));
const all=$$('.item');
function show(){const t=$('#q').value.toLowerCase(),g=$('#cat').value,dir=+$('#sort').value;
const list=dir?[...all].sort((a,b)=>dir*a.title.localeCompare(b.title)):all;
const m=list.filter(c=>(filter==='all'||c.dataset.k===filter)&&(!g||c.dataset.g.includes(g))&&c.title.toLowerCase().includes(t));
list.forEach(c=>{$('.grid').append(c);c.hidden=!m.slice(0,limit).includes(c)});
$('#more').hidden=m.length<=limit;$('#count').textContent=m.length?m.length+' projects':'No projects found. Try another search or category.'}
['q','cat','sort'].forEach(i=>document.getElementById(i).oninput=()=>{limit=15;show()});
$$('#filter button').forEach(b=>b.onclick=()=>{filter=b.dataset.f;limit=15;press('#filter',b);show()});
$('#more').onclick=()=>{limit+=15;show()};show();
$$('.card').forEach(c=>c.onclick=()=>{$('#vn').textContent=c.dataset.n;$('#vi').src=c.dataset.src;$('#vi').alt=c.dataset.n;$('#view').showModal();$('#view').scrollTop=0});
// coverflow
const car=$('#car'),cf=[...car.children],N=cf.length;let cur=0,x0=null,swiped=false;
const dots=cf.map((c,i)=>{const d=$('#dots').appendChild(document.createElement('button'));d.ariaLabel='Slide '+(i+1);d.onclick=()=>set(i);return d});
function set(i){cur=(i+N)%N;cf.forEach((c,k)=>{let o=(k-cur+N)%N;if(o>N/2)o-=N;const a=Math.abs(o);
c.style.transform=`translateX(calc(-50% + ${o*62}%)) translateZ(${-a*180}px) rotateY(${Math.sign(o)*-38}deg)`;
c.style.zIndex=10-a;c.style.opacity=a>2?0:1-a*.22;c.style.pointerEvents=a>2?'none':'';c.tabIndex=o?-1:0;c.classList.toggle('mid',!o);dots[k].classList.toggle('on',!o)})}
cf.forEach((c,i)=>{const open=c.onclick;c.onclick=()=>{if(swiped)return;i===cur?open():set(i)}});
$$('[data-go]').forEach(b=>b.onclick=()=>set(cur+ +b.dataset.go));
car.onpointerdown=e=>{x0=e.clientX;swiped=false};car.onpointerup=e=>{const d=e.clientX-x0;if(x0!==null&&Math.abs(d)>40){swiped=true;set(cur+(d<0?1:-1))}x0=null};
set(0);if(!calm)setInterval(()=>{if(!car.matches(':hover,:focus-within')&&!$('dialog[open]'))set(cur+1)},3500);
// pricing
$$('#cms button').forEach(b=>b.onclick=()=>{press('#cms',b);['shop','wp'].forEach(id=>document.getElementById(id).hidden=id!==b.dataset.t)});
$$('.sw input').forEach(i=>i.onchange=()=>{const p=i.closest('.plan').querySelector('.price'),u=+p.dataset.usd;p.textContent=i.checked?'Rs '+(u*RATE).toLocaleString('en-PK'):'$'+u;p.classList.remove('flip');void p.offsetWidth;p.classList.add('flip')});
// popup form
const q=$('#quote'),f=$('#form'),done=$('#done'),err=$('.err'),send=f.querySelector('[type=submit]');let timer;
$$('.order').forEach(b=>b.onclick=()=>{clearTimeout(timer);f.hidden=false;done.hidden=true;err.textContent='';q.showModal()});
$$('.x').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.onclick=e=>{if(e.target===d&&d.id==='view')d.close()});
f.onsubmit=async e=>{e.preventDefault();send.disabled=true;send.textContent='Sending…';err.textContent='';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();f.hidden=true;done.hidden=false;timer=setTimeout(()=>q.close(),4000)}
catch{err.textContent='Your request was not sent. Please try again, or email alibrohi.official@gmail.com.'}
send.disabled=false;send.textContent='Send request'};
// typing
if(!calm){const w=['Shopify stores','WordPress websites','custom plugins','fast, secure shops'];let i=0,n=14,d=-1;(function t(){n+=d;$('#type').textContent=w[i].slice(0,n);let ms=d>0?80:40;if(n===w[i].length){d=-1;ms=1600}else if(!n){d=1;i=(i+1)%w.length}setTimeout(t,ms)})()}

// counters, scroll effects, ripple
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);if(calm)return;const b=e.target,n=+b.dataset.n;let s;requestAnimationFrame(function f(t){s??=t;const p=Math.min((t-s)/1600,1);b.textContent=Math.round(n*(1-(1-p)**3))+'+';if(p<1)requestAnimationFrame(f)})}));
$$('.stats [data-n]').forEach(b=>co.observe(b));
const onScroll=()=>{const h=document.documentElement.scrollHeight-innerHeight,t=$('#top'),l=$('#tl'),r=l.getBoundingClientRect();t.style.setProperty('--p',scrollY/h*360+'deg');t.classList.toggle('on',scrollY>500);l.style.setProperty('--f',Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height)))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=b.appendChild(document.createElement('span'));s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';setTimeout(()=>s.remove(),600)});



const bar = document.getElementById('progress-bar');
function updateBar() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
  bar.style.transform = `scaleX(${progress})`;
}
window.addEventListener('scroll', updateBar, { passive: true });
window.addEventListener('resize', updateBar);
window.addEventListener('load', updateBar);
updateBar();





(() => {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== Settings: yahan se animation control karein =====
  const CFG = {
    density: 11000,   // kam number = zyada particles
    maxCount: 160,
    linkDist: 140,    // lines kitni door tak judein
    speed: 0.35,
    mouseDist: 200,
    colors: ['rgb(110,235,212)','rgb(244,200,108)','rgb(244,199,107)','rgb(255,255,255)']
  };

  let W, H, dots = [], last = 0;
  const mouse = { x: -9999, y: -9999 };

  function makeDot() {
    const depth = 0.4 + Math.random() * 0.6;   // 3D jaisi gehrai
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * W, y: Math.random() * H,
      vx: Math.cos(angle) * CFG.speed * depth,
      vy: Math.sin(angle) * CFG.speed * depth,
      r: 0.8 + depth * 1.6, depth
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(CFG.maxCount, Math.round(W * H / CFG.density));
    dots = Array.from({ length: count }, makeDot);
    if (still) draw(0, 0);
  }

  // CSS jaisa 300% wide, aage peeche behta gradient
  function flowingGradient(t) {
    const p = (1 - Math.cos(t / 8000 * Math.PI * 2)) / 2;
    const x = -2 * W * p;
    const g = ctx.createLinearGradient(x, 0, x + 3 * W, 0);
    CFG.colors.forEach((c, i) => g.addColorStop(i / (CFG.colors.length - 1), c));
    return g;
  }

  function line(a, b, alpha, width) {
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function draw(t, step) {
    ctx.clearRect(0, 0, W, H);
    const paint = flowingGradient(t);
    ctx.strokeStyle = ctx.fillStyle = paint;

    for (const d of dots) {
      d.x += d.vx * step; d.y += d.vy * step;
      if (d.x < 0 || d.x > W) { d.vx *= -1; d.x = Math.max(0, Math.min(W, d.x)); }
      if (d.y < 0 || d.y > H) { d.vy *= -1; d.y = Math.max(0, Math.min(H, d.y)); }
    }

    for (let i = 0; i < dots.length; i++) {
      const a = dots[i], near = [];
      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < CFG.linkDist) {
          line(a, b, (1 - dist / CFG.linkDist) * 0.55 * a.depth, 0.8);
          near.push(b);
        }
      }
      // Geometric effect: qareebi points se halke triangles
      if (near.length > 1) {
        ctx.globalAlpha = 0.035;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(near[0].x, near[0].y);
        ctx.lineTo(near[1].x, near[1].y);
        ctx.fill();
      }

      // Mouse ke saath connection
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < CFG.mouseDist) line(a, mouse, (1 - md / CFG.mouseDist) * 0.9, 1.2);

      // Dot aur us ka glow
      ctx.globalAlpha = 0.12;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r * 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop(t) {
    const step = Math.min((t - last) / 16.67, 3);   // har screen par same speed
    last = t;
    draw(t, step);
    requestAnimationFrame(loop);
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') mouse.x = mouse.y = -9999; });
  document.documentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });

  resize();
  if (!still) requestAnimationFrame(loop);
})();


