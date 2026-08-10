/* ============================================================
   Nitiksha Sharma — Graphic Designer Portfolio
   Behaviour  ·  vanilla JS, no dependencies

   Content note: the three case studies, the six tools and the
   Inalsa role come straight from the portfolio deck. Anything
   the deck did not confirm (client, year, outcome, contact
   links, start date, exact proficiency) is left as a clearly
   marked placeholder — edit the data blocks below and the
   .todo spans in index.html before publishing.
   ============================================================ */

/* ---- real project data (from the deck) ---- */
const PROJECTS = [
  {n:"01", cat:"Brand Identity", title:"Modern Lifestyle Brand", yr:"Featured",
   grad:"g1", type:"Identity system",
   brief:"A complete brand identity system including logo design, color palette, typography and brand guidelines for a modern lifestyle brand.",
   tools:["Illustrator","InDesign","Photoshop"]},
  {n:"02", cat:"Editorial Design", title:"Print Magazine System", yr:"Featured",
   grad:"g2", type:"40+ page layout",
   brief:"A layout system for a print magazine — balancing bold imagery with a clean grid structure across 40+ pages of editorial content.",
   tools:["InDesign","Photoshop"]},
  {n:"03", cat:"Digital & Social", title:"Social Template Kit", yr:"Featured",
   grad:"g3", type:"Digital assets",
   brief:"A cohesive set of social templates and digital assets designed to extend a brand's visual language consistently across platforms.",
   tools:["Figma","Canva","Photoshop"]},
];

const TOOLS = [
  {n:"Adobe Illustrator", sq:"i-pink", ch:"◆", lvl:85, label:"Advanced"},
  {n:"Adobe InDesign", sq:"i-orange", ch:"▤", lvl:85, label:"Advanced"},
  {n:"Adobe Photoshop", sq:"i-pink", ch:"▣", lvl:80, label:"Advanced"},
  {n:"Figma", sq:"i-violet", ch:"✎", lvl:70, label:"Proficient"},
  {n:"Canva", sq:"i-orange", ch:"◈", lvl:75, label:"Proficient"},
  {n:"After Effects", sq:"i-violet", ch:"◐", lvl:55, label:"Working"},
];

/* render work cards */
const wg = document.getElementById('workgrid');
PROJECTS.forEach((p,i)=>{
  const el = document.createElement('article');
  el.className='proj reveal'; el.dataset.cat=p.cat; el.dataset.i=i;
  el.innerHTML=`
    <div class="proj-vis">
      <div class="grad ${p.grad}"></div>
      <div class="mark">${p.n}</div>
      <div class="ph-tag">Project visual</div>
      <div class="arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg></div>
      <div class="overlay">View case study
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg>
      </div>
    </div>
    <div class="proj-body">
      <div class="cat">${p.cat}</div>
      <h3>${p.title}</h3>
      <div class="yr">${p.yr}</div>
    </div>`;
  el.addEventListener('click',()=>openModal(i));
  wg.appendChild(el);
});

/* render tools */
const tg = document.getElementById('toolgrid');
TOOLS.forEach(t=>{
  const el=document.createElement('div');
  el.className='tool';
  el.innerHTML=`<div class="tn"><span class="sq ${t.sq}">${t.ch}</span>${t.n}</div>
    <div class="bar"><i data-w="${t.lvl}"></i></div>
    <div class="lvl">${t.label}</div>`;
  tg.appendChild(el);
});

/* filters */
document.getElementById('filters').addEventListener('click',e=>{
  if(!e.target.classList.contains('chip'))return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  e.target.classList.add('active');
  const f=e.target.dataset.f;
  document.querySelectorAll('.proj').forEach(p=>{
    p.classList.toggle('hide', !(f==='all'||p.dataset.cat===f));
  });
});

/* modal */
const scrim=document.getElementById('scrim');
function openModal(i){
  const p=PROJECTS[i];
  document.getElementById('mMark').textContent=p.n;
  document.getElementById('mHero').className='modal-hero '+p.grad;
  document.getElementById('mHero').style.cssText='';
  document.getElementById('mHero').classList.add(p.grad);
  document.getElementById('mCat').textContent=p.cat;
  document.getElementById('mTitle').textContent=p.title;
  document.getElementById('mfCat').textContent=p.cat;
  document.getElementById('mfTools').textContent=p.tools.length+' tools';
  document.getElementById('mfType').textContent=p.type;
  document.getElementById('mBrief').textContent=p.brief;
  const tr=document.getElementById('mTools'); tr.innerHTML='';
  p.tools.forEach(t=>{const s=document.createElement('span');s.textContent=t;tr.appendChild(s);});
  scrim.classList.add('open'); document.body.style.overflow='hidden';
}
function closeModal(){scrim.classList.remove('open');document.body.style.overflow='';}
document.getElementById('mClose').addEventListener('click',closeModal);
scrim.addEventListener('click',e=>{if(e.target===scrim)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

/* apply grad class to modal hero base */
document.getElementById('mHero').classList.add('g1');

/* nav scroll state */
const nav=document.getElementById('nav');
addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>40)});

/* burger */
const burger=document.getElementById('burger'), links=document.getElementById('navlinks');
burger.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

/* reveal on scroll + fill bars */
const io=new IntersectionObserver((ents)=>{
  ents.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      en.target.querySelectorAll?.('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');
      io.unobserve(en.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('#toolgrid').forEach(el=>io.observe(el));

/* cursor glow (skipped on touch / reduced motion) */
const glow=document.getElementById('glow');
if(matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  let tx=innerWidth/2, ty=innerHeight/2, cx=tx, cy=ty;
  addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;});
  (function loop(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;glow.style.left=cx+'px';glow.style.top=cy+'px';requestAnimationFrame(loop);})();
} else { glow.style.display='none'; }

/* subtle nib tilt to cursor */
const nib=document.getElementById('nib');
if(nib && matchMedia('(hover:hover)').matches){
  addEventListener('mousemove',e=>{
    const rx=(e.clientY/innerHeight-.5)*10, ry=(e.clientX/innerWidth-.5)*-10;
    nib.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  nib.style.transition='transform .3s ease';
}

document.getElementById('yr').textContent=new Date().getFullYear();
