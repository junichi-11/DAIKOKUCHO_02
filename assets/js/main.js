const header=document.querySelector('[data-header]');
const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>40);
window.addEventListener('scroll',onScroll);onScroll();
const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.plan-tabs button').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('.plan-tabs button').forEach(b=>b.classList.remove('active'));document.querySelectorAll('.plan-img').forEach(i=>i.classList.remove('active'));btn.classList.add('active');document.getElementById(btn.dataset.plan).classList.add('active')})});
