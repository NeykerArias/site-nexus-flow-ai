const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const menu=$('#menu-button'),mobile=$('#mobile-menu');
if(menu&&mobile){menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',open);document.body.style.overflow=open?'hidden':'';});$$('a',mobile).forEach(a=>a.addEventListener('click',()=>{mobile.classList.remove('open');document.body.style.overflow='';}));}
addEventListener('scroll',()=>document.body.classList.toggle('scrolled',scrollY>24),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.14});
$$('.reveal').forEach(el=>io.observe(el));
$$('.counter').forEach(el=>{const target=+el.dataset.count;const obs=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;obs.disconnect();const start=performance.now();const step=n=>{const p=Math.min(1,(n-start)/1300);el.textContent=Math.round(target*(1-Math.pow(1-p,3))).toLocaleString('pt-BR');if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);});obs.observe(el);});
const flows={
 whatsapp:{title:'Agente comercial no WhatsApp',steps:['Lead chega e é identificado','Agente qualifica necessidade e urgência','Proposta e follow-up automáticos','CRM atualizado para o vendedor'],metric:'Resposta em segundos, mesmo fora do horário.'},
 email:{title:'Agente de e-mail e propostas',steps:['Mensagem classificada por intenção','Dados do cliente enriquecidos','Rascunho comercial personalizado','Envio aprovado e registrado'],metric:'Menos caixa de entrada, mais conversa qualificada.'},
 crm:{title:'Automação do funil comercial',steps:['Etapa do CRM monitorada','Tarefa criada para o responsável','Cliente recebe próximo passo','Gestor vê gargalos em tempo real'],metric:'Nenhuma oportunidade esquecida no caminho.'}};
const flowButtons=$$('[data-flow]');
function setFlow(key){const f=flows[key];if(!f)return;flowButtons.forEach(b=>b.classList.toggle('active',b.dataset.flow===key));const title=$('#flow-title'),list=$('#flow-steps'),metric=$('#flow-metric');if(title)title.textContent=f.title;if(metric)metric.textContent=f.metric;if(list)list.innerHTML=f.steps.map((s,i)=>`<li><span>0${i+1}</span>${s}</li>`).join('');}
flowButtons.forEach(b=>b.addEventListener('click',()=>setFlow(b.dataset.flow)));setFlow('whatsapp');
const cases=$$('.case-slide');let caseIndex=0;
function showCase(i){if(!cases.length)return;caseIndex=(i+cases.length)%cases.length;cases.forEach((c,n)=>c.classList.toggle('active',n===caseIndex));const dots=$$('.case-dot');dots.forEach((d,n)=>d.classList.toggle('active',n===caseIndex));}
$$('.case-dot').forEach((d,i)=>d.addEventListener('click',()=>showCase(i)));$('#case-prev')?.addEventListener('click',()=>showCase(caseIndex-1));$('#case-next')?.addEventListener('click',()=>showCase(caseIndex+1));showCase(0);
const leads=$('#leads'),hours=$('#hours');
function calc(){if(!leads||!hours)return;const l=+leads.value,h=+hours.value;$('#leads-value').textContent=l;$('#hours-value').textContent=h;$('#saved-hours').textContent=Math.round(h*4.33*.68);$('#extra-leads').textContent=Math.round(l*.23);}
leads?.addEventListener('input',calc);hours?.addEventListener('input',calc);calc();
$$('.faq-item button').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.parentElement,open=item.classList.contains('open');$$('.faq-item').forEach(i=>{i.classList.remove('open');i.querySelector('button')?.setAttribute('aria-expanded','false');});if(!open){item.classList.add('open');btn.setAttribute('aria-expanded','true');}}));
const form=$('#contact-form');
form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=`Nome: ${d.get('nome')}\nEmpresa: ${d.get('empresa')}\nE-mail: ${d.get('email')}\nInteresse: ${d.get('interesse')}\nProcesso atual: ${d.get('processo')}`;location.href=`mailto:ariastecnologias@gmail.com?subject=${encodeURIComponent('Teste gratuito - Nexus Flow AI')}&body=${encodeURIComponent(body)}`;$('#form-success')?.classList.remove('hidden');});
if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.from('.hero-copy > *',{y:34,opacity:0,duration:.9,stagger:.09,ease:'power3.out'});gsap.from('.hero-visual',{scale:.96,opacity:0,duration:1.1,delay:.15,ease:'power3.out'});}

/* Upgrade sênior: Lenis + ScrollTrigger, parallax, tilt, transição de página */
(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced)return;
 if(window.Lenis){const lenis=new Lenis({lerp:.09});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);}}
 if(window.gsap&&window.ScrollTrigger){
  gsap.utils.toArray('.hero-visual,.flow-stage,.roi-card,.cta').forEach(el=>{
   gsap.fromTo(el,{clipPath:'inset(10% 5% 10% 5% round 34px)'},{clipPath:'inset(0% 0% 0% 0% round 34px)',ease:'none',scrollTrigger:{trigger:el,start:'top 96%',end:'top 45%',scrub:1}});});
  gsap.utils.toArray('h2').forEach(el=>gsap.from(el,{y:56,opacity:0,filter:'blur(8px)',duration:1.05,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  gsap.to('.hero-visual',{yPercent:7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
  gsap.to('.agent-card',{y:-26,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 }
 $$('.bento article').forEach(card=>{
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');card.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
   if(matchMedia('(hover:hover)').matches)card.style.transform=`perspective(900px) rotateX(${((e.clientY-r.top)/r.height-.5)*-5}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*5}deg) translateY(-6px)`;});
  card.addEventListener('pointerleave',()=>card.style.transform='');});
 const curtain=document.createElement('div');curtain.className='page-curtain';curtain.innerHTML=Array.from({length:7},(_,i)=>`<span style="transition-delay:${i*40}ms"></span>`).join('');document.body.appendChild(curtain);
 $$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{const href=a.getAttribute('href');if(href===location.pathname.split('/').pop()||e.metaKey||e.ctrlKey)return;e.preventDefault();curtain.classList.add('active');setTimeout(()=>location.href=href,560);}));
})();
