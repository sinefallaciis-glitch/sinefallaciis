// Motor común de los cuentos animados para tocar (24-12-2026). Todo propio, sin bibliotecas.
// Cada cuento (public/cuentos-animados/<cuento>/cuento.html) llama a Cuento.monta({…}) con:
//   titulo, descripcion   lo que se lee en la portada y lo que oye un lector de pantalla
//   defs, fondo           SVG del decorado (lienzo de 400 × 440; en pantallas anchas se ve también lo que haya a los lados)
//   act, dib              personajes, del fondo al frente, y su dibujo con los pies en (0,0)
//   col, nom              color del nombre y nombre de cada personaje; vuelan: los que no corren
//   voces                 frases grabadas: {'personaje|frase': archivo de la carpeta voz/}. Las crea scripts/voces-cuentos (ver su LEEME.md): si
//                         cambia una frase, hay que volver a crearlas; mientras tanto, esa frase sale solo escrita
//   halos                 {personaje:[altura del centro, radio]} del aro que invita a tocar, si no vale el de siempre
//   mel, baj              melodía y bajo (frecuencias; 0 = silencio); sonidos: {nombre:(nota,t)=>…}
//   portada()             coloca la escena del principio (y deja a cero lo que el cuento recuerde)
//   pasos                 el guion. Cada paso: q (quién habla), t (texto o función), e() (qué cambia en la escena) y, si hace falta,
//                         b (texto del botón), toca (personaje que hay que tocar), veces + vez(n) + bv (tocar varias veces),
//                         ops [[id, nombre, dibujo]] + op(id, eligióQuienJuega) (elegir), pausa (ms antes de seguir en el corto), callado (sin sonido al hablar), voz (lo que se lee en alto, si no es lo mismo que t).
//                         op puede devolver {t, ops} para enseñar otra elección, o {t} para comentar lo elegido y seguir.
//   fin()                 coloca la escena final y devuelve las preguntas para hablar
window.Cuento=(()=>{
let cfg;const $=s=>document.querySelector(s);
const ojos=(x,y,d=9,r=5)=>`<g class="ojos">${[-1,1].map(s=>`<circle cx="${x+s*d}" cy="${y}" r="${r}" fill="#2c1a26"/><circle cx="${x+s*d+r*.35}" cy="${y-r*.35}" r="${r*.36}" fill="#fff"/>`).join('')}</g>`;
const boca=(x,y,w=8)=>`<g class="boca"><path class="cerrada" d="M${x-w} ${y}q${w} ${w*1.1} ${w*2} 0" fill="none" stroke="#2c1a26" stroke-width="2.800" stroke-linecap="round"/><g class="abierta"><path d="M${x-w} ${y-1}h${w*2}q-1 ${w*1.7}-${w} ${w*1.7}t-${w}-${w*1.7}z" fill="#7a1f33"/><path d="M${x-w*.5} ${y+w*.95}q${w*.5}-${w*.5} ${w} 0q-${w*.4} ${w*.55}-${w*.5} ${w*.55}t-${w*.5}-${w*.55}z" fill="#f58a8a"/></g></g>`;
const moflete=(x,y,d,c='#ff8f7a')=>[-1,1].map(s=>`<ellipse cx="${x+s*d}" cy="${y}" rx="5" ry="3.400" fill="${c}" opacity=".6"/>`).join('');
const sombra=w=>`<ellipse cx="0" cy="0" rx="${w}" ry="${w*.17}" fill="#a8763f" opacity=".32"/>`;
const nube=(x,y,k,c)=>`<g class="${c}"><g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".9"><circle cx="0" cy="0" r="20"/><circle cx="24" cy="-9" r="25"/><circle cx="52" cy="0" r="19"/><rect x="-18" y="0" width="88" height="19" rx="9.500"/></g></g>`;
const ondas=(y,h)=>{let d=`M-1200 ${y}`;for(let x=-1200;x<1600;x+=60)d+=`q15 ${-h} 30 0t30 0`;return d+`V${y+80}H-1200z`};

document.body.innerHTML=`<div id="marco">
<svg id="esc" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" role="img" ></svg>
<div id="prog" aria-hidden="true"><i></i></div>
<div id="barra">
<button id="bVoz" aria-pressed="true" aria-label="Leer en voz alta"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10h5l7-6v20l-7-6H3z" fill="#2b6f8c"/><path class="on" d="M19 10q3 4 0 8M22.500 7q6 7 0 14" stroke="#2b6f8c" stroke-width="2.6" stroke-linecap="round" fill="none"/><path class="off" d="M5 24L24 4" stroke="#d23f2b" stroke-width="3.4" stroke-linecap="round"/></svg></button>
<button id="bSon" aria-pressed="true" aria-label="Música y sonidos"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M10 21V6l12-3v15" fill="none" stroke="#2b6f8c" stroke-width="3"/><ellipse cx="7" cy="21" rx="4.500" ry="3.500" fill="#2b6f8c"/><ellipse cx="19" cy="18" rx="4.500" ry="3.500" fill="#2b6f8c"/><path class="off" d="M4 25L25 3" stroke="#d23f2b" stroke-width="3.4" stroke-linecap="round"/></svg></button>
</div>
</div>
<div id="papel"></div>`;
/* ---------- Escena ---------- */
let pos={};
const pon=(a,x,y,s=1,c='')=>{const g=$('#a-'+a);const antes=pos[a];pos[a]={x,y,s:Math.abs(s)};g.style.transform=`translate(${x}px,${y}px) scale(${s},${Math.abs(s)})`;g.style.opacity=1;g.style.pointerEvents='';g.setAttribute('class','act '+c);
 if(antes&&Math.hypot(antes.x-x,antes.y-y)>25&&!cfg.vuelan?.includes(a)){g.classList.add('anda');setTimeout(()=>g.classList.remove('anda'),1000)}};
const quita=a=>{delete pos[a];const g=$('#a-'+a);g.style.opacity=0;g.style.pointerEvents='none'};
const clase=(a,c,si=true)=>[].concat(a).forEach(k=>$('#a-'+k).classList.toggle(c,si));
function globo(quien,html,k=1,suave){const g=$('#glo');if(!quien){g.style.opacity=0;g.style.transform='scale(.2)';return}
 const p=pos[quien],tx=p.x,ty=p.y-100*p.s,n=[];for(let i=1;i<=3;i++){const f=i/4.1,x=200+(tx-200)*(.25+f*.75),y=196+(ty-196)*f;n.push(`<ellipse cx="${x}" cy="${y}" rx="${15-i*3}" ry="${11-i*2}" stroke="#f0d9a8" stroke-width="3"/>`)}
 $('#colas').innerHTML=n.join('');$('#idea').innerHTML=html;g.style.opacity=1;g.style.transform=`scale(${k})`;if(!suave){g.style.transition='none';g.style.transform='scale(.3)';void g.getBoundingClientRect();g.style.transition='';g.style.transform=`scale(${k})`}}
const hilo=(a,b)=>{const p=pos[a],q=pos[b],x1=p.x,y1=p.y-38*p.s,x2=q.x,y2=q.y-38*q.s;$('#hilos').innerHTML+=`<path class="hilo" d="M${x1} ${y1}Q${(x1+x2)/2} ${Math.min(y1,y2)-46} ${x2} ${y2}" fill="none" stroke="#e8553f" stroke-width="6" stroke-linecap="round"/>`};
const halo=a=>{$('#fx').innerHTML='';if(!a)return;let x,y,r;{const p=pos[a],[h,k]=cfg.halos?.[a]||[46,60];[x,y,r]=[p.x,p.y-h*p.s,k*p.s]}$('#fx').innerHTML=`<circle class="halo" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="7" pointer-events="none"/>`};
const confeti=()=>{const c=['#e8553f','#ffd34f','#2b8c9b','#8a4bb0','#fff'];let h='';for(let i=0;i<34;i++)h+=`<rect class="conf" x="${-120+i*19}" y="-20" width="8" height="12" rx="2" fill="${c[i%5]}" style="animation-delay:-${(i*.37)%2.8}s;transform-origin:${-116+i*19}px -14px"/>`;$('#delante').innerHTML=h};


/* ---------- Voz, música y sonidos ---------- */
let voz=false,sonido=true,peli=false,i=-1,cuenta=0,reloj=0,ac,mus=0,turno=0;
// Voz: archivos ya grabados, no la voz robótica del dispositivo (Miguel, 25-12-2026). Un solo reproductor, para que el iPhone deje sonar todas las frases.
let hayVoz=false;const boca1=new Audio();boca1.preload='auto';
const archivo=(q,t)=>cfg.voces?.[(q||'')+'|'+t];
const calla=()=>{boca1.onended=boca1.onerror=null;boca1.pause()};
const nota=(f,t=0,d=.2,v=.08,tipo='triangle')=>{if(!sonido)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),q=ac.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,q);g.gain.setValueAtTime(.0001,q);g.gain.exponentialRampToValueAtTime(v,q+.015);g.gain.exponentialRampToValueAtTime(.0001,q+d);o.connect(g).connect(ac.destination);o.start(q);o.stop(q+d+.02);return o}catch(e){}};
const son=(k,t=0)=>{if(k==='toca')[523,784].forEach((f,j)=>nota(f,j*.07,.16));if(k==='idea')[392,494,587,784].forEach((f,j)=>nota(f,j*.06,.2,.06));if(k==='puf'){const o=nota(620,t,.5,.12,'sine');o&&o.frequency.exponentialRampToValueAtTime(70,ac.currentTime+t+.45)}if(cfg.sonidos?.[k])cfg.sonidos[k](nota,t);if(k==='gana')[523,659,784,1047,784,1047].forEach((f,j)=>nota(f,j*.12,.3))};
// Una melodía corta y propia, muy bajita, que se repite mientras dura el cuento.
function musica(){clearInterval(mus);let n=0;mus=setInterval(()=>{if(!sonido||document.hidden)return;const f=cfg.mel[n%cfg.mel.length];if(f)nota(f,0,.34,voz?.008:.018);if(n%4===0)nota(cfg.baj[(n/4)%cfg.baj.length],0,.6,voz?.012:.025,'sine');n++},300)}
const limpio=h=>h.replace(/<[^>]+>/g,'').replace('MO‑RAS','moras').replace(/[A-ZÁÉÍÓÚÑ]{2,}/g,m=>m.toLowerCase());
function lee(t,q,fin){calla();const yo=++turno;const acaba=()=>{if(yo===turno){habla();clearTimeout(reloj);fin&&fin()}};
 document.dispatchEvent(new CustomEvent('frase',{detail:[q||'',t]}));
 habla(q);clearTimeout(reloj);const largo=900+t.length*62,a=voz&&archivo(q,t);
 if(!a){reloj=setTimeout(acaba,largo);return}
 const falla=()=>{if(yo===turno){clearTimeout(reloj);reloj=setTimeout(acaba,largo)}};
 boca1.onended=acaba;boca1.onerror=falla;boca1.src='voz/'+a;boca1.play().catch(falla);reloj=setTimeout(acaba,largo*2+6000)}
const habla=q=>{document.querySelectorAll('.habla').forEach(e=>e.classList.remove('habla'));if(q)$('#a-'+q).classList.add('habla')};


/* ---------- Motor ---------- */
const papel=h=>{$('#papel').innerHTML=h};
const foco=()=>$('#papel button')?.focus({preventScroll:true});
const sigue=(ms,f)=>{const yo=turno;setTimeout(()=>{if(peli&&yo===turno)f()},ms)};
const botones=ops=>ops.map(o=>`<button class="op" data-op="${o[0]}">${o[2]||''}${o[1]}</button>`).join('');
let seguira,ops=null,ocupado=false,cambio=-1e4;
// Con 4 años se toca dos veces seguidas: tras cambiar de escena, los toques no cuentan durante medio segundo largo.
const pronto=()=>performance.now()-cambio<550;
function paso(n){cambio=performance.now();i=n;cuenta=0;ocupado=false;const p=cfg.pasos[n];if(!p)return fin();
 document.querySelectorAll('.toca').forEach(e=>e.classList.remove('toca'));const txt=typeof p.t==='function'?p.t():p.t;p.e?.();if(p.q&&!p.callado)son('idea');
 $('#prog i').style.width=(n+1)/cfg.pasos.length*100+'%';ops=p.ops;
 papel(`${p.q?`<p id="quien" style="background:${cfg.col[p.q]}">${cfg.nom[p.q]}</p>`:''}<p id="texto" aria-live="polite">${txt}</p><div class="bots"${peli&&!p.ops?' style="visibility:hidden"':''}>${p.ops?botones(p.ops):`<button class="go" data-si>${p.b||'Seguir'}</button>`}</div>`);
 if(p.toca){clase(p.toca,'toca');halo(p.toca)}else halo();foco();
 lee(limpio(p.voz??txt),p.q,seguira=()=>{if(!peli)return;if(p.ops)sigue(1500,()=>elige((p.auto||ops[ops.length-1][0]),false));else sigue(p.pausa||900,avanza)})}
function avanza(){const p=cfg.pasos[i];if(!p||ocupado)return;
 if(p.veces){cuenta++;const t=p.vez(cuenta)||'';halo();
  if(t)$('#texto').textContent=t;
  if(cuenta<p.veces){$('#papel .go').textContent=p.bv||p.b;lee(t,p.q,()=>peli&&sigue(p.entre||250,avanza));return}
  ocupado=true;$('#papel .go').disabled=true;$('#papel .go').style.visibility='hidden';clase(p.toca||[],'toca',false);
  let ya=0;const sigo=()=>{if(++ya===2&&cfg.pasos[i]===p)paso(i+1)};lee(t,p.q,sigo);setTimeout(sigo,p.espera||1500);return}
 son('toca');paso(i+1)}
function elige(id,yo=true){const p=cfg.pasos[i];son('toca');const r=p.op?.(id,yo);if(!r)return paso(i+1);cambio=performance.now();
 halo();ops=r.ops;papel(`<p id="texto" aria-live="polite">${r.t}</p><div class="bots">${r.ops?botones(r.ops):'<button class="go" data-sig>Seguir</button>'}</div>`);foco();
 lee(limpio(r.t),r.q,seguira=()=>peli&&sigue(900,()=>r.ops?elige(r.ops[0][0],false):paso(i+1)))}
function fin(){cambio=performance.now();i=cfg.pasos.length;peli=false;halo();const pr=cfg.fin();confeti();
 papel(`<h1>Fin</h1><ul>${pr.map(x=>`<li>${x}</li>`).join('')}</ul><div class="bots"><button class="go" data-otra>Otra vez</button></div>`);foco();lee('Fin. '+pr.join(' '))}
function portada(){i=-1;peli=false;turno++;clearTimeout(reloj);calla();habla();halo();['cosas','hilos','delante'].forEach(x=>$('#'+x).innerHTML='');$('#prog i').style.width=0;cfg.portada();
 papel(`<h1>${cfg.titulo}</h1><p class="peq">Un cuento para tocar. De 4 a 8 años.</p><div class="bots"><button class="go" data-ini="toca">Jugar el cuento</button><button class="go b" data-ini="peli">Verlo solo, como un corto</button></div>`)}
const pulsa=(id,v)=>$(id).setAttribute('aria-pressed',v);
let tocadaVoz=false;
function monta(c){cfg=c;$('#esc').setAttribute('aria-label',c.descripcion);
 $('#esc').innerHTML=c.defs+c.fondo+`<g id="hilos"></g><g id="cosas"></g>`+c.act.map(a=>`<g class="act" id="a-${a}" data-a="${a}" style="opacity:0;pointer-events:none">${c.dib[a]()}</g>`).join('')+`<g id="delante"></g><g id="glo" style="opacity:0"><g id="colas" fill="#fffdf6"></g><path id="nub" d="M86 196Q42 190 56 150Q30 112 78 94Q92 48 144 62Q176 28 218 54Q266 32 292 72Q346 76 338 120Q368 158 322 180Q300 210 262 196Q226 218 192 200Q138 220 86 196z" fill="#fffdf6" stroke="#f0d9a8" stroke-width="4"/><g id="idea"></g></g><g id="fx"></g>`;
 document.addEventListener('click',e=>{const b=e.target.closest('button,[data-a]');if(!b||(pronto()&&!b.closest('#barra')))return;
  if(b.dataset.ini){peli=b.dataset.ini==='peli';if(hayVoz&&!tocadaVoz)voz=true;pulsa('#bVoz',voz);musica();return paso(0)}
  if('otra' in b.dataset)return portada();
  if('sig' in b.dataset){son('toca');return paso(i+1)}
  if('si' in b.dataset&&!b.disabled)return avanza();
  if(b.dataset.op)return elige(b.dataset.op);
  if(b.dataset.a&&cfg.pasos[i]?.toca===b.dataset.a&&$('#papel [data-si]:not([disabled])'))return avanza();
  if(b.dataset.a&&i>=0){nota(300+Math.random()*300,0,.15);clase(b.dataset.a,'rie');setTimeout(()=>clase(b.dataset.a,'rie',false),700)}});
 $('#bVoz').onclick=()=>{voz=!voz;tocadaVoz=true;pulsa('#bVoz',voz);if(!voz)calla();const t=$('#texto');if(i>=0&&cfg.pasos[i]&&t&&!(cfg.pasos[i].veces&&cuenta))lee(limpio(t.innerHTML),cfg.pasos[i].q,seguira)};
 hayVoz=!!cfg.voces;$('#bVoz').hidden=!hayVoz;
 $('#bSon').onclick=()=>{sonido=!sonido;pulsa('#bSon',sonido);nota(523)};
 addEventListener('pagehide',()=>{calla();clearInterval(mus)});
 portada()}
return {$,ojos,boca,moflete,sombra,nube,ondas,pon,quita,clase,globo,hilo,halo,confeti,nota,son,monta,donde:a=>pos[a],esPaso:p=>cfg.pasos[i]===p};
})();
