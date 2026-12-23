const Z='https://wa.me/5535999909716?text=';
const hero=document.querySelector('.hero'),track=document.querySelector('.track'),fit=()=>{const h=Math.max(innerHeight,620);hero.style.height=hero.style.minHeight=h+'px'};fit();
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;fit()}});
const slides=[...document.querySelectorAll('.slides img')],bars=[...document.querySelectorAll('.bars i')],lines=[...document.querySelectorAll('h1 span')],subs=[...document.querySelectorAll('.sub b')];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=v=>Math.min(1,Math.max(0,v)),ease=v=>v*v*(3-2*v);
const mods=[...document.querySelectorAll('.mods li')],fach=document.querySelector('.fach img'),prog=document.querySelector('.prog'),hint=document.querySelector('.hint');
let cur=0,intro=still?1:0,t0;
function draw(p){
 const f=ease(cl((p-.18)/.22))+ease(cl((p-.56)/.22)),step=Math.round(f);
 slides.forEach((s,k)=>{s.style.opacity=k==0?1:cl(f-k+1);s.style.transform=`scale(${1.04+.1*cl(p*2.2-k*.6)})`});
 lines.forEach((l,k)=>{const v=k==0?intro:ease(cl((p-[0,.18,.56][k])/.2));l.style.opacity=v;l.style.translate=`${(1-v)*(k%2?90:-90)}px 0`;l.style.setProperty('--u',cl(v*1.6-.6))});
 bars.forEach((x,k)=>x.classList.toggle('on',k==step));subs.forEach((x,k)=>x.classList.toggle('on',k==step));
 hint.style.opacity=1-cl(p*8);
}
if(!still){document.documentElement.classList.add('js')}
function frame(t){
 t0??=t;intro=still?1:ease(cl((t-t0)/900));
 const r=track.getBoundingClientRect(),p=cl(-r.top/(r.height-hero.offsetHeight||1));
 cur=still?p:cur+(p-cur)*.12;draw(still?1:cur);
 if(still){slides.forEach((s,k)=>s.style.opacity=k==2?1:0);return}
 const H=innerHeight,max=document.documentElement.scrollHeight-H;prog.style.scale=`${cl(scrollY/max)} 1`;
 mods.forEach((m,k)=>{const q=m.getBoundingClientRect(),v=ease(cl((H-q.top)/(H*.45)));m.style.translate=`${(1-v)*(k%2?45:-45)}%`});
 const q=fach.parentElement.getBoundingClientRect();if(q.bottom>0&&q.top<H)fach.style.translate=`0 ${((q.top+q.height/2)/H-.5)*-50}px`;
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const sp=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));
const key=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
function hrs(d){const k=key(d),w=d.getDay();
 if(k==20261224||k==20261230)return[7];
 if(k>=20261225&&k<=20261227||k>=20261231&&k<=20270103)return[];
 if(k==20261228||k==20261229)return[6,7,8,17,18,19];
 if(w==0)return[];if(w==6)return[8];
 const h=[6,7,8,9,16,17,18,19,20];return w==5?h.slice(0,-1):h}
const days=[...Array(7)].map((_,n)=>{const d=new Date(sp);d.setDate(d.getDate()+n);return d});
const nm=(d,n)=>n==0?'Hoje':n==1?'Amanhã':['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][d.getDay()];
const dm=d=>String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
const left=(d,n)=>hrs(d).filter(h=>n>0||h>sp.getHours());
const box=document.querySelector('.days'),out=document.querySelector('.hours'),ask=document.querySelector('#ask');
function pick(n){const d=days[n],h=left(d,n);[...box.children].forEach((b,k)=>b.setAttribute('aria-pressed',k==n));
 out.innerHTML=h.length?h.map(x=>`<a href="${Z+encodeURIComponent(`Oi! Consigo fazer a aula experimental dia ${dm(d)} às ${x}h?`)}" target="_blank" rel="noopener">${x}h</a>`).join(''):'<p>Sem aula nesse dia. Escolhe outro aí em cima.</p>';
 ask.href=Z+encodeURIComponent(`Oi! Quero saber os horários do dia ${dm(d)}.`)}
days.forEach((d,n)=>{const b=document.createElement('button');b.innerHTML=nm(d,n)+'<b>'+dm(d)+'</b>';b.onclick=()=>pick(n);box.append(b)});
const first=Math.max(0,days.findIndex((d,n)=>left(d,n).length));pick(first);
const nx=left(days[first],first)[0];
document.querySelector('.next').textContent='Próxima aula: '+(first<2?nm(days[first],first).toLowerCase():dm(days[first]))+', às '+nx+'h.';
if(key(sp)>20270103)document.querySelector('.fim').remove();
if(!still){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
 const add=(sel,kind,gap=0)=>document.querySelectorAll(sel).forEach((el,k)=>{el.classList.add('rv',kind);el.style.transitionDelay=(k%8)*gap+'ms';io.observe(el)});
 add('main h2','left');add('.next,.note,.fim h3,.info h3,.info h3+p,.kids p,address,footer','up');add('.days button','up',70);add('.fim dt,.fim dd','left',60);
 add('.squat img','right');add('ol li','left',110);add('.tag','pop');add('figure','zoom',100);add('.kids>img','pop');add('.stars i','pop',130);add('.info small','up');add('.links a','up',90);
 const n=document.querySelector('.count');new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();let s;const go=t=>{s??=t;const v=cl((t-s)/1300);n.textContent=Math.round(75*(1-(1-v)**3));v<1&&requestAnimationFrame(go)};requestAnimationFrame(go)}).observe(n);
}
const fz=document.querySelector('.fz');new IntersectionObserver(e=>fz.classList.toggle('off',e[0].intersectionRect.height>innerHeight*.35),{threshold:[...Array(41)].map((_,k)=>k/40)}).observe(document.querySelector('.track'));
