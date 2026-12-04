document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.getElementById('menuToggle'), panel=document.getElementById('navPanel');
  if(toggle&&panel){toggle.addEventListener('click',()=>{const open=panel.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
  document.querySelectorAll('.nav-dropdown-toggle').forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation();btn.closest('.nav-dropdown')?.classList.toggle('open');}));
  document.addEventListener('click',e=>{if(!e.target.closest('.nav-dropdown')) document.querySelectorAll('.nav-dropdown.open').forEach(x=>x.classList.remove('open'));});
  const path=location.pathname; document.querySelectorAll('.nav-link').forEach(a=>{if(a.tagName==='A'&&a.getAttribute('href')===path)a.classList.add('active');});
  // WhatsApp-first phone behaviour: any legacy tel link opens a pre-filled WhatsApp enquiry instead.
  document.querySelectorAll('a[href^="tel:"]').forEach(a=>{const digits=(a.getAttribute('href').replace(/\D/g,'')||'919250923361');a.href=`https://wa.me/${digits}?text=Hello%20IvyPro%2C%20I%20want%20to%20make%20an%20enquiry.`;a.target='_blank';a.rel='noopener';});
  const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');reveal.unobserve(e.target)}}),{threshold:.08});
  document.querySelectorAll('.service-card,.info-card,.article-card,.stat-card,.split-image').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
});
