/* WhatsApp del negocio: 52 + 10 dígitos. Cámbialo solo aquí. */
const WHATSAPP='527713456933';
{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
// menú
const menu=$('.menu-toggle'),nav=$('.nav'),abre=o=>{nav.classList.toggle('is-open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');menu.textContent=o?'×':'☰'};
menu.onclick=()=>abre(!nav.classList.contains('is-open'));nav.onclick=e=>e.target.closest('a')&&abre(false);
// proceso
const steps=[['Entendemos','Escuchamos el objetivo, las personas que usarán el producto y el problema que tiene que resolver.'],['Diseñamos','Definimos estructura, contenido y experiencia visual. Revisamos una propuesta concreta antes de construir.'],['Construimos','Desarrollamos con código real, cuidando rendimiento, accesibilidad y uso en celular.'],['Afinamos','Probamos el recorrido, corregimos fricciones y dejamos una base clara para seguir creciendo.']],tabs=$$('.process-tab');
const paso=i=>{tabs.forEach((t,k)=>{t.classList.toggle('active',k===i);t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});$('#phase').textContent=`FASE 0${i+1} / 04`;$('#phase-title').innerHTML=steps[i][0]+'<span>.</span>';$('#phase-text').textContent=steps[i][1];if(!still)$('.process-panel').animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:520,easing:'cubic-bezier(.6,.05,.2,1)'})};
tabs.forEach((b,i)=>{b.onclick=()=>paso(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const k=(i+d+4)%4;paso(k);tabs[k].focus()}}});
// preguntas
$$('.faq-question').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);b.nextElementSibling.hidden=o;b.querySelector('.faq-plus').classList.toggle('rotated',!o)});
// apariciones
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12});$$('[data-reveal]').forEach(e=>io.observe(e));
// formulario
$('.contact-direct').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola, NORTE. Quiero hablar sobre un proyecto de software.')}`;
$('#telefono').textContent=WHATSAPP.slice(2).replace(/(\d{3})(\d{3})(\d{4})/,'$1 $2 $3');
// cada servicio llega al formulario ya elegido
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>{$('#service').value=a.dataset.service}));
// los espacios no cuentan como mensaje
$('#idea').oninput=e=>{const v=e.target.value;e.target.setCustomValidity(v.length>=10&&v.trim().length<10?'Cuéntanos un poco más: al menos 10 caracteres.':'')};
$('.brief-form').onsubmit=e=>{e.preventDefault();const u=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, NORTE. ${$('#service').selectedIndex?'Me interesa: '+$('#service').value:'Aún no tengo claro qué necesito'}.\nMi idea o necesidad: ${$('#idea').value.trim()}`)}`,a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.click()};
// tarjetas
$$('.service-card').forEach(c=>{c.onpointermove=e=>{if(e.pointerType==='touch'||still)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.cssText=`--spot-x:${x*100}%;--spot-y:${y*100}%;--ty:${(x-.5)*9}deg;--tx:${(.5-y)*7}deg`};c.onpointerleave=()=>c.style.cssText=''});
// frase por palabras
const fr=$('#frase'),parte=n=>[...n.childNodes].forEach(t=>{if(t.nodeType===3){const f=document.createDocumentFragment();t.data.split(/(\s+)/).forEach(w=>{if(w.trim()){const b=document.createElement('b');b.textContent=w;f.append(b)}else f.append(w)});t.replaceWith(f)}else parte(t)});parte(fr);const pal=[...fr.querySelectorAll('b')];
// plano -> página
const px=$('.parallax-section'),web=$('.parallax-website'),wire=$('.wire');wire.querySelectorAll(':scope>rect,:scope>path,:scope>circle').forEach(e=>e.setAttribute('pathLength',1));
const beats=['.story-one','.story-two','.story-three'].map($),V=(e,o)=>{for(const k in o)e.style.setProperty(k,o[k])};
const escena=()=>{const r=px.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=cl(-r.top/(r.height-innerHeight)),en=cl(1-r.top/innerHeight),a=sm(0,.5,p),sc=cl((p-.2)/.44),fin=sm(.76,.88,p),esc=innerWidth<861;
  V(web,{'--traza':sm(.35,1,en)*.55+sm(0,.14,p)*.45,'--scan':sc,'--barra':sc>0&&sc<1?1:0,'--on':sc,'--rx':mix(esc?22:26,0,a)+'deg','--ry':mix(esc?-10:-24,0,a)+'deg','--rz':mix(esc?3:7,0,a)+'deg','--wz':mix(-260,0,a)-fin*700+'px','--wy':mix(50,0,a)-fin*40+'px'});
  V(px,{'--scroll-progress':p,'--scene-opacity':1-fin,'--copy-opacity':sm(.86,.95,p)});
  [1-sm(.2,.26,p),sm(.27,.33,p)*(1-sm(.46,.52,p)),sm(.53,.59,p)*(1-fin)].forEach((o,i)=>beats[i].style.opacity=o)};
if(still){V(web,{'--scan':1,'--traza':1});V(px,{'--scene-opacity':1,'--copy-opacity':1})}
// galería
const hall=$('.hall'),grid=$('.portfolio-grid'),cards=$$('.portfolio-card'),mq=matchMedia('(min-width:1000px) and (min-height:620px)');let viaje=0,centros=[];
const pasillo=()=>{const on=mq.matches&&!still;document.documentElement.classList.toggle('pasillo',on);cards.forEach(c=>c.style.transform='');if(!on){hall.style.removeProperty('--alto');return}const w=grid.clientWidth;centros=cards.map(c=>c.offsetLeft-grid.offsetLeft+c.offsetWidth/2);viaje=centros[5]+cards[5].offsetWidth/2-w;hall.style.setProperty('--alto',innerHeight+viaje*1.15+'px')};
const recorre=()=>{if(!viaje||!document.documentElement.classList.contains('pasillo'))return;const r=hall.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=cl((88-r.top)/(r.height-innerHeight+88)),w=grid.clientWidth,x=p*viaje;
  cards.forEach((c,i)=>{const o=(centros[i]-x-w/2)/w,d=cl(o,-1.2,1.2)*cl(Math.abs(o)*2.4-.35);c.style.transform=`translate3d(${-x}px,0,${-Math.abs(d)*240}px) rotateY(${-d*30}deg)`;c.style.opacity=''});hall.style.setProperty('--h',p)};
cards.forEach((c,i)=>c.addEventListener('focusin',()=>{if(!document.documentElement.classList.contains('pasillo')||!c.querySelector(':focus-visible'))return;scrollTo({top:hall.getBoundingClientRect().top+scrollY-88+(hall.offsetHeight-innerHeight+88)*cl((centros[i]-grid.clientWidth/2)/viaje)})}));
// avance, frase y pie
const giro=$('.ticker-track');let ya=scrollY,vel=0;const general=()=>{const d=document.documentElement,h=d.scrollHeight-innerHeight;d.style.setProperty('--page-progress',cl(scrollY/h)*100+'%');
  const f=fr.getBoundingClientRect(),q=still?1:cl((innerHeight*.86-f.top)/(innerHeight*.5));pal.forEach((b,i)=>b.style.setProperty('--p',cl(q*(pal.length+2)-i)/1));$('.statement-section').style.setProperty('--f',q)};
let k=0;const todo=()=>{k=0;if(!still)escena();recorre();general()},pide=()=>{if(!k)k=requestAnimationFrame(todo)};
const arma=()=>{pasillo();todo()};arma();addEventListener('scroll',pide,{passive:true});addEventListener('resize',arma);document.fonts?.ready.then(arma);
const gran=$('#gran');addEventListener('pointermove',e=>{if(e.pointerType==='touch'||still)return;const r=gran.getBoundingClientRect();if(r.top<innerHeight){V(gran,{'--gx':(e.clientX-r.left)/r.width*100+'%','--gy':(e.clientY-r.top)/r.height*100+'%'})}},{passive:true});
// ampliar concepto
const N=['Verde','Agenda','Nodo','Brasa','Pulso','Faro'],mo=$('.portfolio-modal'),mi=mo.querySelector('img'),mb=mo.querySelector('button');let de=null;const cierra=()=>{mo.hidden=true;mi.removeAttribute('src');document.body.style.overflow='';de?.focus({preventScroll:true});de=null};
$$('[data-project]').forEach(b=>b.onclick=()=>{const i=+b.dataset.project;de=b;mo.querySelector('.portfolio-modal-top span').textContent=N[i].toUpperCase()+' / CONCEPTO VISUAL';mi.src=b.querySelector('img').src;mi.alt='Concepto visual ampliado de '+N[i];mo.hidden=false;$('.portfolio-modal-view').scrollTo(0,0);document.body.style.overflow='hidden';mb.focus()});
mo.onclick=e=>e.target===mo&&cierra();mb.onclick=cierra;addEventListener('keydown',e=>{if(e.key==='Escape'){mo.hidden?abre(false):cierra()}if(!mo.hidden&&e.key==='Tab'){e.preventDefault();mb.focus()}});
}
