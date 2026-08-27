// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});
const obs=()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
obs();
// sticky nav + scroll effects, rAF-throttled, cached node lists
const nav=document.querySelector('header.nav');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let parallaxEls=[],progressEls=[],stuck=null,ticking=false;
const collect=()=>{parallaxEls=[...document.querySelectorAll('[data-parallax]')];progressEls=[...document.querySelectorAll('[data-progress]')].map(el=>({el,steps:[...el.querySelectorAll('[data-step]')],last:-1}))};
collect();
const frame=()=>{
  ticking=false;
  const s=scrollY>40;
  if(nav&&s!==stuck){stuck=s;nav.classList.toggle('stuck',s)}
  const wide=innerWidth>900&&!reduce.matches;
  for(const el of parallaxEls){
    if(!wide){if(el.style.transform)el.style.transform='';continue}
    const r=el.getBoundingClientRect();
    if(r.bottom<-200||r.top>innerHeight+200)continue;
    const c=(r.top+r.height/2-innerHeight/2)/innerHeight;
    el.style.transform=`translate3d(0,${(c*parseFloat(el.dataset.parallax)).toFixed(1)}px,0)`;
  }
  for(const p of progressEls){
    const r=p.el.getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight)continue;
    const v=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight||1)));
    p.el.style.setProperty('--p',v.toFixed(3));
    if(p.steps.length){const i=Math.min(p.steps.length-1,Math.floor(v*p.steps.length*0.999));if(i!==p.last){p.steps.forEach((s,n)=>s.classList.toggle('on',n===i));p.last=i}}
  }
};
const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{collect();onScroll()},{passive:true});
onScroll();
// duplicate marquee content for seamless loop
document.querySelectorAll('.marquee').forEach(m=>{const ul=m.querySelector('ul');if(ul)m.append(ul.cloneNode(true))});
// tiny cart (order page + nav count)
const CART_KEY='tamr.cart.v1';
window.tamrCart={
  read(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch(e){return[]}},
  write(v){localStorage.setItem(CART_KEY,JSON.stringify(v));this.paint()},
  add(name,price,note){const c=this.read(),f=c.find(i=>i.name===name&&i.note===note);f?f.q++:c.push({name,price,note,q:1});this.write(c)},
  setQ(i,q){const c=this.read();q<=0?c.splice(i,1):c[i].q=q;this.write(c)},
  total(){return this.read().reduce((s,i)=>s+i.price*i.q,0)},
  paint(){const n=this.read().reduce((s,i)=>s+i.q,0);document.querySelectorAll('[data-cart-count]').forEach(e=>{e.textContent=n;e.style.display=n?'':'none'});document.dispatchEvent(new Event('cart:change'))}
};
tamrCart.paint();
window.tamrObserve=()=>{obs();collect();onScroll()};
// mobile menu
const burger=document.querySelector('.burger');
if(burger)burger.addEventListener('click',()=>{const open=document.body.classList.toggle('menu-open');burger.setAttribute('aria-expanded',String(open))});
document.querySelectorAll('nav.links a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu-open');burger&&burger.setAttribute('aria-expanded','false')}));
