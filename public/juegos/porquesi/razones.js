// Molino de las Razones (1-1-2027): aquí no se cazan trampas, se eligen razones. Cada saco es una razón: se mira dentro, se decide si vale y, al final,
// se saca una conclusión que no diga más (ni menos) de lo que dan los sacos. Datos en MOLER; los cuatro retos son RETOS.aspa, tesoro, burro y noche.
// Saco: t = lo que pone fuera, d = lo que hay dentro, v = 1 vale, 0 no vale (en «noche»: 'f' a favor, 'c' en contra, 0 no vale), f = falacia (si la hay), e = por qué.
// h = conclusiones: [texto, 1 si es la buena, qué se contesta].
window.MOLER={
 aspa:{i:'Hay que cambiar un aspa del molino',q:'¿Qué podemos decir con lo que ha salido?',
  s:[{t:'«Lo dice todo el pueblo»',d:'«Se lo conté yo a todos ayer, en la plaza.»',v:0,f:'mayoria',e:'Repiten lo que les contó Amparo. Que lo repitan muchos no añade ninguna razón.'},
   {t:'«Tiene una grieta»',d:'«El lunes cabía un dedo. Hoy caben dos.»',v:1,e:'Se ve, se mide y va a más.'},
   {t:'«La carpintera dice que no aguantará el invierno»',d:'«Ayer subió a mirarla. Ha arreglado cuarenta molinos.»',v:1,e:'Sabe de molinos y ha mirado este. Una experta así es una buena razón.'},
   {t:'«Si no la cambiamos, se acabará el pan en el mundo»',d:'«En el valle hay otros dos molinos. Y fuera del valle, muchísimos.»',v:0,f:'pendiente',e:'De un aspa rota a un mundo sin pan hay muchos pasos, y no los ha demostrado.'},
   {t:'«Quien no quiere cambiarla es un tacaño»',d:'«Hablo de mi cuñado. Un poco tacaño sí que es.»',v:0,f:'adhominem',e:'Puede que lo sea. La grieta mide lo mismo.'}],
  h:[['«Hay que cambiar el aspa antes de que llegue el invierno»',1],['«Hay que cambiar todas las aspas del molino»',0,'Los sacos solo hablan de una. Esa conclusión pide más harina de la que hay.'],['«No sabemos si al aspa le pasa algo»',0,'Hay una grieta que crece y una experta que la ha mirado. Algo sí sabemos.']]},
 tesoro:{i:'Debajo del molino hay un tesoro',q:'¿Qué podemos decir con lo que ha salido?',
  s:[{t:'«Lo decía mi abuelo, que fue capitán de barco»',d:'«A él se lo contó un señor en una feria. Verlo, no lo vio.»',v:0,f:'autoridad',e:'Ser capitán no le hacía ver debajo del suelo. Y no lo vio.'},
   {t:'«He encontrado una cuchara muy vieja»',d:'«Estaba en el camino, entre un botón y una herradura.»',v:0,e:'En un camino se pierden cosas todos los días. Una cuchara no lleva hasta un tesoro.'},
   {t:'«Nadie ha demostrado que no lo haya»',d:'«Con los unicornios digo lo mismo.»',v:0,f:'ignorancia',e:'Con esa razón habría un tesoro debajo de cada casa.'},
   {t:'«¡Me haría tanta ilusión!»',d:'«Ya he elegido sombrero para cuando sea rico.»',v:0,f:'emocion',e:'Tener ganas de que algo sea verdad no lo hace verdad.'}],
  h:[['«Con esto no hay motivo para creer que haya un tesoro. Seguro del todo, no lo sabemos»',1],['«Está demostrado que no hay ningún tesoro»',0,'Tampoco lo dice ningún saco. Que las razones sean malas no demuestra lo contrario: solo nos deja sin razones.'],['«Hay un tesoro, pero está muy hondo»',0,'A Ulises le encantaría. ¿Qué saco lo dice?']]},
 burro:{i:'Las zanahorias se las come el burro Anselmo',q:'¿Qué podemos decir con lo que ha salido?',
  s:[{t:'«Tiene cara de culpable»',d:'«La tiene desde que nació. Es su cara.»',v:0,e:'La cara no dice dónde estuvo anoche.'},
   {t:'«En el huerto hay huellas de herraduras»',d:'«Son de esta noche. Y en el valle solo lleva herraduras Anselmo.»',v:1,e:'Son recientes, y en el valle nadie más lleva herraduras. Apuntan a que pasó por el huerto.'},
   {t:'«Los burros son unos ladrones»',d:'«Conocí a uno que robaba sombreros. A uno.»',v:0,f:'generaliza',e:'Un burro no hace una regla para todos los burros.'},
   {t:'«Faltan zanahorias cuando el establo se queda abierto»',d:'«Lo apunté dos semanas. Abierto, cinco noches: faltaron las cinco. Cerrado, nueve noches: no faltó ninguna.»',v:1,e:'Ha comparado las noches con el establo abierto y cerrado, y lo ha apuntado todo.'},
   {t:'«Lo dicen mis tres vecinas»',d:'«Anoche las tres oyeron rebuznar en el huerto, cada una desde su casa.»',v:1,e:'Por fuera suena a «lo dice todo el mundo». Pero cada una lo oyó por su cuenta. Son tres pistas, no una repetida.'}],
  h:[['«Lo más probable es que sea Anselmo, aunque nadie lo ha visto»',1],['«Es Anselmo, y nada nos hará cambiar de idea»',0,'¿Nada? ¿Y si mañana faltan zanahorias con Anselmo encerrado? Siempre hay que dejar una puerta abierta. La del establo, no.'],['«Ha podido ser cualquiera, porque nadie lo ha visto»',0,'Verlo, no lo ha visto nadie. Pero las huellas, los rebuznos y la lista señalan a uno. Se puede saber bastante sin haberlo visto.']]},
 noche:{i:'El molino debería moler también de noche',dos:1,q:'Hay buenas razones en los dos platos. ¿Qué plan las tiene en cuenta todas?',
  s:[{t:'«Hay muchísima cola»',d:'«Aunque muela todo el día, la gente espera tres días.»',v:'f',e:'Es un problema de verdad, y moler más horas ayudaría.'},
   {t:'«Hace mucho ruido»',d:'«Hay tres casas al lado. Una noche probamos y allí no durmió nadie.»',v:'c',e:'Lo han probado, y a esas familias les afecta.'},
   {t:'«Mara siempre está en contra de todo»',d:'«Ayer estuvo a favor de la tarta.»',v:0,f:'adhominem',e:'Habla de Mara. Del molino no dice nada.'},
   {t:'«Aquí, de noche sopla más viento»',d:'«Lo apunta Amparo: en una hora de noche sale el doble de harina que en una de día.»',v:'f',e:'Está medido y apuntado.'},
   {t:'«O se muele toda la noche o se cierra el molino»',d:'«¿Solo hasta las diez? Ah. Eso también se puede, sí.»',v:0,f:'dilema',e:'Hay más opciones entre toda la noche y nunca.'},
   {t:'«A oscuras es peligroso»',d:'«La muela pesa mil kilos y hay que meter las manos cerca.»',v:'c',e:'Sin luz es más fácil hacerse daño.'}],
  h:[['«Moler hasta las diez, con buena luz, durante un mes. Y después ver cómo ha ido»',1],['«Moler toda la noche. Quien quiera dormir, que se tape los oídos»',0,'Arregla la cola. El ruido y el peligro siguen ahí, y eran buenas razones.'],['«No moler nunca de noche. Quien tenga prisa, que se aguante»',0,'Las tres casas duermen. La cola sigue igual, y también era una buena razón.']]}};
(()=>{
const SIG='<div class="ops"><button class="go" data-r="x">Seguir</button></div>',CX=['f','c',0],NOM={f:'A favor',c:'En contra',0:'No vale',1:'Vale'};
// un saco, cerrado o abierto
const saco=ab=>`<svg class="sacoi" viewBox="0 0 64 72" aria-hidden="true"><g stroke="#1d1430" stroke-width="3" stroke-linejoin="round"><path d="M14 26Q4 46 8 62Q32 72 56 62Q60 46 50 26Z" fill="#d9b27a"/>${ab?'<ellipse cx="32" cy="24" rx="20" ry="8" fill="#4a2e1c"/><path d="M12 24Q8 14 18 16Q32 8 46 16Q56 14 52 24" fill="none" stroke="#1d1430"/>':'<path d="M14 26Q32 32 50 26L44 20H20Z" fill="#b9824f"/><path d="M20 20L14 6Q24 12 32 5Q40 12 50 6L44 20Z" fill="#e6c795"/>'}</g><path d="M18 46H46M20 53H40" stroke="#8a5a38" stroke-width="3" stroke-linecap="round"/></svg>`;
// la muela: gira y suelta harina (n = cuántos sacos buenos)
const muela=n=>`<svg class="muela" viewBox="0 0 240 96" aria-hidden="true"><g stroke="#1d1430" stroke-width="3" stroke-linejoin="round"><path d="M92 6H148L132 30H108Z" fill="#a16f42"/><rect x="62" y="58" width="116" height="18" rx="5" fill="#8f93a5"/><rect x="66" y="32" width="108" height="24" rx="6" fill="#b4b7c9"/><path d="M52 76H188V90H52Z" fill="#a16f42"/></g><g class="rayas" stroke="#6d7085" stroke-width="3"><path d="M78 36V52M98 36V52M118 36V52M138 36V52M158 36V52"/></g>${n?`<path d="M${196} 92Q${204+n} ${86-n*12} ${212+n*2} ${86-n*12}Q${222+n*2} ${86-n*12} ${232} 92Z" fill="#fffdf4" stroke="#1d1430" stroke-width="3" stroke-linejoin="round"/>`:''}</svg>`;
// la balanza del caso con dos lados: a favor y en contra
const balanza=(a,b)=>{const g=Math.max(-12,Math.min(12,(b-a)*6)),pl=(x,n)=>{const y=34+(x<120?-g:g)*.9,k=[...Array(n).keys()].map(i=>`<path d="M${x-17+i*17} ${y+33}q-3-14 2-17h11q5 3 2 17z" fill="#d9b27a" stroke="#1d1430" stroke-width="2"/>`).join('');return `<path d="M${x} ${y}L${x-26} ${y+34}H${x+26}Z" fill="none" stroke="#8a6a2a" stroke-width="2"/>${k}<path d="M${x-30} ${y+34}H${x+30}Q${x+22} ${y+46} ${x} ${y+46}Q${x-22} ${y+46} ${x-30} ${y+34}Z" fill="#d6a94a" stroke="#1d1430" stroke-width="3"/>`};
 return `<svg class="balanza" viewBox="0 0 240 102" role="img" aria-label="Balanza. A favor: ${a}. En contra: ${b}."><path d="M120 22V98M96 99H144" stroke="#1d1430" stroke-width="6" stroke-linecap="round"/><path d="M60 ${34-g*.9}L180 ${34+g*.9}" stroke="#a5803a" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="34" r="7" fill="#ffd35c" stroke="#1d1430" stroke-width="3"/>${pl(60,a)}${pl(180,b)}</svg><p class="lados"><span>A favor: ${a}</span><span>En contra: ${b}</span></p>`};
async function moler(k,G,U){
 // lo decidido se guarda: si se deja a medias, se sigue por el mismo saco
 const C=MOLER[k],n=C.s.length,{e:eleg,m:mira}=G.fl['p_'+k]=G.fl['p_'+k]||{e:[],m:[]},cta=z=>eleg.filter(x=>x===z).length;
 for(let i=eleg.length;i<n;i++){const s=C.s[i];
  while(true){
   const r=await U.pide(`<p class="idea"><small>La idea</small>«${C.i}»</p><p class="etq">Saco ${i+1} de ${n}</p><div class="saco">${saco(mira[i])}<p>${s.t}</p></div>${mira[i]?`<p class="resp"><b>Dentro pone:</b> ${s.d}</p>`:''}${mira[i]?'':'<div class="ops"><button class="azul" data-r="mira">Mirar dentro</button></div>'}<div class="ops ${C.dos?'':'dos'}">${C.dos?'<button class="sec" data-r="f">Buena razón a favor</button><button class="sec" data-r="c">Buena razón en contra</button><button class="sec" data-r="0">No vale</button>':'<button class="sec" data-r="1">Vale: al molino</button><button class="sec" data-r="0">No vale: fuera</button>'}</div>${C.dos&&i?`<p class="peq">Llevas ${cta('f')} a favor y ${cta('c')} en contra.</p>`:''}<button class="deja" data-r="fuera">Dejarlo para luego</button>`);
   if(r==='fuera')return false;
   if(r==='mira'){mira[i]=1;U.son('papel');continue}
   eleg[i]=r==='1'?1:r==='0'?0:r;break}}
 const mal=C.s.map((s,i)=>i).filter(i=>eleg[i]!==C.s[i].v),buenas=C.s.filter(s=>s.v).length,sin=mal.some(i=>!mira[i]);
 U.son(mal.length?'mal':'gana');
 const fila=i=>{const s=C.s[i],m=mal.includes(i);return `<li class="${s.v?'vale':'piedra'} ${m?'ojo':''}"><p><b>${NOM[s.v]}${s.f?`: ${FAL[s.f].n.toLowerCase()}`:''}.</b> ${s.t}</p><p>${m?`<b>Tú: ${NOM[eleg[i]].toLowerCase()}.</b> `:''}${s.e}</p></li>`};
 await U.pide(`${C.dos?balanza(2,2):muela(buenas)}<h3>${mal.length?`Casi: ${mal.length===1?'un saco estaba':mal.length+' sacos estaban'} mal puesto${mal.length>1?'s':''}`:'¡Todos en su sitio!'}</h3>${sin?`<p class="nota">${mal.length===1?'No miraste dentro. Por fuera, una buena razón y una mala se parecen mucho.':'En alguno no miraste dentro. Por fuera, una buena razón y una mala se parecen mucho.'}</p>`:''}${buenas?'':'<p>La muela gira y gira, y no cae ni un polvo de harina. No había ni un saco bueno.</p>'}<ul class="sacos">${[...mal,...C.s.map((_,i)=>i).filter(i=>!mal.includes(i))].map(fila).join('')}</ul>${SIG}`);
 const orden=DUELO.baraja([0,1,2]),no={};let m='';
 while(true){
  const r=await U.pide(`<p class="idea"><small>La idea era</small>«${C.i}»</p>${m?'<details><summary>Ver los sacos buenos</summary>':''}<ul class="notas">${C.s.filter(s=>s.v).map(s=>`<li>${C.dos?`<b>${NOM[s.v]}.</b> `:''}${s.t}: ${s.d}</li>`).join('')||'<li>Ningún saco bueno.</li>'}</ul>${m?'</details>':''}${m}<h3>${C.q}</h3><div class="ops">${orden.map(j=>`<button class="sec" data-r="${j}" ${no[j]?'disabled':''}>${C.h[j][0]}</button>`).join('')}</div>`);
  const h=C.h[+r];if(h[1])break;no[r]=1;U.son('mal');m=`<p class="nota mala">${h[2]}</p>`}
 U.son('gana');G.fl['m_'+k]=1;G.xp+=15;await U.nivel();return true}
for(const k in MOLER)RETOS[k]=(G,U)=>moler(k,G,U)})();
