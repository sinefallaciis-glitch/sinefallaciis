// Jefes con su propia forma de jugar (1-1-2027: a Miguel se le hacían repetitivos los duelos). Cada uno es PLANTA[jefe] = {f, que, juega(J)}.
// f = falacias que salen; que = lo que mide su barra; J lo prepara duelo.js: pide, pega(n), pierde(n), vivo(), bien(k), mal(k), reto, baraja, U y G.
// juega(J) devuelve cuando se ha terminado; si en el modo Reto se acaba el aguante, devuelve false y se repite el duelo.
(()=>{
const SIG='<div class="ops"><button class="go" data-r="x">Seguir</button></div>';
const min=s=>s[0].toLowerCase()+s.slice(1),def=k=>`<b>${FAL[k].n}:</b> ${min(FAL[k].d)}`;
// Un fallo: se explica y se vuelve a intentar. Si no queda aguante, se explica y se acaba (true).
const cae=async(J,n,html)=>{J.pierde(n);if(J.vivo())return false;await J.pide(`<div class="fin regular">${html}</div>${SIG}`);return true};
// Elegir entre varias contestaciones: o = [texto, 1 si es la buena, qué se explica si no]. Devuelve false si se acaba el aguante.
const elige=async(J,html,o,n,cl='sec')=>{const ord=J.baraja(o.map((_,i)=>i)),no={};let m='';
 while(true){const r=+await J.pide(`${html}${m}<div class="ops">${ord.map(i=>`<button class="${cl} frase" data-r="${i}" ${no[i]?'disabled':''}>${o[i][0]}</button>`).join('')}</div>`);
  if(o[r][1]){J.pega(n);return true}
  no[r]=1;if(await cae(J,8,`<p>${o[r][2]}</p>`))return false;m=`<p class="nota mala">${o[r][2]}</p>`}};

/* ---------- Doña Ganga: desinflar el cartel. Cada frase sube el precio; se quitan las que no dicen nada de la campana y, al final, se busca lo que el cartel se calla ---------- */
// t = frase, n = lo que sube, p = qué contesta a «¿Cómo lo sabes?», f = falacia (null: buena razón), o = trampas que salen como opción, e = por qué, m = si se quita una buena
const CARTEL=[
 {t:'Pesa ocho kilos.',n:16,f:null,o:['autoridad','emocion'],p:'Ahí está la balanza. Pésala tú, si quieres.',e:'Habla de la campana y se puede comprobar.',m:'Esto sí habla de la campana, y se puede comprobar en la balanza. Que lo diga Doña Ganga no lo hace falso.'},
 {t:'Suena de maravilla: lo dice todo el mercado.',n:20,f:'mayoria',o:['emocion','dilema'],p:'¿Oírla? Oírla, lo que se dice oírla… no la ha oído nadie.',e:'Lo dice todo el mercado y no la ha oído nadie. Repetir algo no lo hace verdad.'},
 {t:'Es de la mejor calidad. Palabra del Gran Danzarini, famosísimo bailarín.',n:18,f:'autoridad',o:['adhominem','dilema'],p:'De campanas no sabe. Pero ¡cómo gira!',e:'La fama no enseña a distinguir una buena campana. De bailes, que opine lo que quiera.'},
 {t:'Es de bronce del bueno. Lo dice el herrero.',n:8,f:null,o:['autoridad','mayoria'],p:'La miró una tarde entera. Lleva treinta años con el bronce. Ahí lo tienes: pregúntale.',e:'El herrero entiende de metales, ha mirado este y se le puede preguntar. Fiarse de quien sabe es una buena razón.',m:'Al herrero no lo han elegido por famoso. Sabe de metales y ha mirado este. Fiarse de alguien así es razonable.'},
 {t:'Si no la vendo, mis nietos pasarán frío.',n:15,f:'emocion',o:['autoridad','mayoria'],p:'No tengo nietos. Tengo un canario, y lleva bufanda.',e:'Aunque los nietos existieran, la campana sería la misma. La pena no dice cómo es.'},
 {t:'¿Cara? Eso solo lo dicen los tacaños.',n:13,f:'adhominem',o:['autoridad','mayoria'],p:'¿Que si es cara? De eso prefiero no hablar.',e:'Habla de quien se queja, no del precio. Hasta un tacaño puede tener razón.'}];
const CALLA=[
 ['Que está rota y no suena',1,'Doña Ganga carraspea. «Un detallito de nada.» Y baja el precio catorce monedas.'],
 ['De dónde ha salido',1,'Doña Ganga mira al suelo. «Pues… de por ahí.» Si no es suya, no puede venderla: ni por noventa monedas ni por una.'],
 ['Cuánta gente la ha mirado hoy',0,'Mucha, seguro. Pero mirar no es comprobar, y la campana sería la misma. Busca algo que, al saberlo, te haría cambiar de idea.'],
 ['Quién ha pintado el cartel',0,'Puede darte curiosidad. Pero la campana sería la misma. Busca algo que, al saberlo, te haría cambiar de idea.']];
const ganga={f:['mayoria','autoridad','emocion','adhominem','dilema'],que:'precio',async juega(J){
 let precio=CARTEL.reduce((a,l)=>a+l.n,0),m='';const hecho={},ve=[],ord=J.baraja(CARTEL.map((_,i)=>i)),calla=J.baraja(CALLA.map((_,i)=>i));
 const cartel=(como='toca')=>`<div class="cartel"><p class="precio"><small>Campana de torre</small><b>${precio}</b> monedas</p>${[...ord.filter(i=>!hecho[i]),...ord.filter(i=>hecho[i]&&(como!=='fin'||!CARTEL[i].f))].map(i=>{const l=CARTEL[i];return hecho[i]?`<p class="linea ${l.f?'fuera':'vale'}"><span>${l.f?`<s>${l.t}</s>`:l.t}</span><small>${l.f?`${FAL[l.f].n}: −${l.n}`:`Se queda: ${l.n}`}</small></p>`:como==='toca'?`<button class="linea" data-r="${i}"><span>${l.t}</span><small>+${l.n}</small></button>`:`<p class="linea"><span>${l.t}</span><small>+${l.n}</small></p>`}).join('')}${ve.map(i=>`<p class="linea aviso"><span>${i?'No se sabe de dónde ha salido':'Está rota y no suena'}</span><small>Lo que se callaba</small></p>`).join('')}</div>`;
 await J.pide(`<p class="dice"><b>Doña Ganga</b>¡Noventa monedas! ¡Y cada palabra de este cartel las vale!</p>${cartel('mira')}<p>${J.U.tilin} Este cartel está hinchado. Cada frase sube el precio, pero no todas son una buena razón para pagar más. Ve una por una.</p><div class="ops"><button class="go" data-r="x">Desinflar el cartel</button></div>`);
 while(ord.some(i=>!hecho[i])){
  const i=+await J.pide(`${m}<h3>${m?'¿Cuál miras ahora?':'Toca una frase del cartel'}</h3>${cartel()}`),l=CARTEL[i],op=J.baraja([...(l.f?[l.f]:[]),...l.o]),no={};m='';let nota='',fallos=0;
  while(!hecho[i]){
   const r=await J.pide(`<p class="idea"><small>En el cartel, +${l.n} monedas</small>«${l.t}»</p><p class="resp"><b>Le preguntas: «¿Cómo lo sabes?».</b> ${l.p}</p>${nota}<h3>¿Qué haces con esta frase?</h3><div class="ops"><button class="sec" data-r="queda" ${no.queda?'disabled':''}>Dejarla: esto sí cuenta</button>${op.map(k=>`<button class="sec" data-r="${k}" ${no[k]?'disabled':''}>Tacharla: ${min(FAL[k].n)}${J.reto?'':`<small>${FAL[k].d}</small>`}</button>`).join('')}</div>`);
   const ok=l.f?r===l.f:r==='queda',fin=()=>{hecho[i]=1;if(l.f){precio-=l.n;J.pega(l.n)}};
   const L=J.G.limpias=J.G.limpias||{ok:0,mal:0};if(!l.f)L[ok?'ok':'mal']++;
   if(ok){fin();J.bien(l.f);m=`<p class="nota ${l.f?'':'buena'}"><b>${l.f?`Tachada. ${FAL[l.f].n}.`:'Se queda.'}</b> ${l.e}</p>`;break}
   no[r]=1;J.mal(l.f);fallos++;
   const x=!l.f?l.m:r==='queda'?'Vuelve a leer lo que te ha contestado. ¿Te da una buena razón para pagar más?':`${def(r)} Aquí no pasa eso.`;
   if(fallos>1||!l.f){fin();if(await cae(J,10,`<p>${x}</p><p>${l.e}</p>`))return false;m=`<p class="nota mala">${l.f?`${x} Era esta. ${def(l.f)} ${l.e}`:`${x} Se queda.`}</p>`;break}
   if(await cae(J,10,`<p>${x}</p><p>Era esta. ${def(l.f)}</p>`))return false;nota=`<p class="nota mala">${x}</p>`}}
 // lo que el cartel se calla
 m=`${m}<p>${J.U.tilin} Ya no quedan trampas a la vista. Pero un cartel también engaña callándose cosas.</p>`;const no={};
 while(ve.length<2){
  const r=+await J.pide(`${m}${cartel('fin')}<h3>${ve.length?'Falta otra cosa importante. ¿Cuál?':'Se calla dos cosas importantes. ¿Cuáles?'}</h3><div class="ops">${calla.map(i=>ve.includes(i)?'':`<button class="sec" data-r="${i}" ${no[i]?'disabled':''}>${CALLA[i][0]}</button>`).join('')}</div>`),c=CALLA[r];
  if(c[1]){ve.push(r);J.bien();if(!r){precio-=14;J.pega(14)}m=`<p class="nota buena">${c[2]}</p>`}
  else{no[r]=1;if(await cae(J,8,`<p>${c[2]}</p>`))return false;m=`<p class="nota mala">${c[2]}</p>`}}
 const r=await elige(J,`${m}<p class="dice"><b>Doña Ganga</b>¡Se acabó! O me das diez monedas o la fundo para hacer cucharas.</p><h3>¿Qué contestas?</h3>`,[
  ['«O la devuelve a la torre, que es de donde salió.»',1],
  ['«Venga, diez. Mejor eso que acabar en cucharas.»',0,'Has elegido entre las dos salidas que te ha puesto ella. ¿No hay ninguna más?'],
  ['«¿Diez? Me sigue pareciendo mucho dinero.»',0,'Así discutes el precio, pero sigues dentro de sus dos opciones.']],10);
 if(!r)return false;J.bien('dilema');
 await J.pide(`<div class="fin bien"><h3>Cartel desinflado</h3><p>${def('dilema')} Se había callado la tercera opción, que es la que no le conviene.</p><p class="peq">De noventa monedas, sesenta y seis eran trampas. Y las otras veinticuatro no contaban que está rota ni de dónde salió.</p></div>${SIG}`);return true}};

/* ---------- Su Canto: hacer la prueba. No se discute: se elige qué probar, se dice antes qué tendría que pasar y se mira ---------- */
const cielo=(sol,canta,hora,txt)=>`<svg class="cielo ${sol?'sale':''}" viewBox="0 0 240 92" role="img" aria-label="${txt}"><rect width="240" height="92" fill="#1b2450"/><g fill="#dfe8ff"><path d="M28 14h2v2h-2zM66 26h2v2h-2zM98 10h2v2h-2zM150 20h2v2h-2zM196 12h2v2h-2zM222 30h2v2h-2zM120 34h2v2h-2z"/></g><rect class="dia" width="240" height="92" fill="#ffd9a0"/><circle class="sol" cx="176" cy="52" r="17" fill="#ffb43a" stroke="#fff1c8" stroke-width="4"/><path d="M0 70Q60 52 120 66T240 62V92H0Z" fill="#22584a"/><path d="M0 92V62L10 44L20 64L32 40L44 70V92Z" fill="#173a44"/><g transform="translate(74 34)"><path d="M4 14L-6 6L-3 18L-8 20L2 28Z" fill="#2f8f7a"/><ellipse cx="11" cy="23" rx="12" ry="10" fill="#d96a2a"/><path d="M14 20L17 4H25L23 22Z" fill="#f0a040"/><circle cx="21" cy="6" r="6" fill="#ffc06a"/><path d="M15 1L17-5L20-1L23-6L26 1Z" fill="#d9382f"/><path d="M26 4L33 ${canta?2:7}L26 9Z" fill="#ffd35c"/><circle cx="22" cy="5" r="1.500" fill="#1d1430"/><path d="M8 32V38M14 32V38" stroke="#ffb43a" stroke-width="2"/></g>${canta?'<g fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"><path d="M114 30q5 7 0 14M121 26q8 11 0 22M128 22q11 15 0 30"/></g>':''}<text x="232" y="85" text-anchor="end">${hora}</text></svg>`;
const NOCHE={
 igual:{t:'Que cante a su hora y mirar con mucha atención',si:['Saldrá el sol','No saldrá el sol'],ojo:'Ojo: aquí canta a su hora. Si es él quien lo levanta, hoy también tenía que salir.',sol:1,canta:1,hora:'Al amanecer',ve:'Canta. Y sale el sol, como todos los días.',ap:'Canta a su hora: sale el sol.',
  e:'Si lo levanta él, tenía que salir. Si sale solo, también. Cuando las dos ideas esperan lo mismo, la prueba no ayuda a elegir, por mucho que mires.'},
 medio:{t:'Que cante a medianoche',si:['Saldrá el sol a medianoche','Seguirá siendo de noche'],ojo:'Ojo: eso es lo que esperas tú. Con su idea, si canta, sale el sol. También a medianoche.',sol:0,canta:1,hora:'Medianoche',ve:'Canta con todas sus fuerzas. Sigue siendo de noche. Una lechuza se queja.',ap:'Canta a medianoche: no sale el sol.',
  e:'Con su idea, tenía que amanecer, y no ha amanecido. Cantar no basta. Queda por saber si al menos es necesario.',dice:'¡Es que a medianoche el sol tiene el sueño muy pesado!'},
 calla:{t:'Que una mañana no cante',si:['Seguirá siendo de noche','Saldrá el sol'],ojo:'Ojo: eso es lo que esperas tú. Con su idea, sin canto no hay sol.',sol:1,canta:0,hora:'Al amanecer',ve:'Su Canto se tapa el pico con las dos alas. Silencio. Y sale el sol, a su hora.',ap:'No canta: sale el sol.'}};
const CADENA=['Si me callo una mañana, no saldrá el sol.','Sin sol no habrá maíz.','Y sin maíz, ¡comeremos piedras!'];
const gallo={f:['causa','pendiente','ignorancia'],que:'convicción',async juega(J){
 const G=J.G,vis=[],no={};let m='';
 await J.pide(`<p class="dice"><b>Su Canto</b>Yo canto. Y entonces sale el sol. ¡Yo levanto el día!</p><p>${J.U.tilin} Lo primero es verdad: una cosa va detrás de la otra. ¿Y si no es por ella? Hoy no vamos a discutirlo. Vamos a probarlo.</p><div class="ops"><button class="go" data-r="x">Preparar la prueba</button></div>`);
 const cuad=()=>vis.length?`<ul class="notas">${vis.map(k=>`<li>${NOCHE[k].ap}</li>`).join('')}</ul>`:'';
 // lo que tendría que pasar si él tuviera razón, y lo que pasa
 const prueba=async k=>{const N=NOCHE[k],ord=J.baraja([0,1]);
  const r=await J.pide(`<p class="idea"><small>La prueba</small>${N.t}</p><h3>Si es él quien levanta el sol, ¿qué tendría que pasar?</h3><div class="ops">${ord.map(i=>`<button class="sec" data-r="${i}">${N.si[i]}</button>`).join('')}</div>`);
  let x='';if(r==='1'){x=`<p>${N.ojo}</p>`;if(await cae(J,6,x))return false}else J.bien();
  vis.push(k);if(k!=='igual')J.pega(k==='calla'&&!vis.includes('medio')?80:40);
  await J.pide(`${x?`<div class="nota mala">${x}</div>`:''}${cielo(N.sol,N.canta,N.hora,N.ve)}<p><b>${N.ve}</b></p>${N.e?`<p class="resp">${N.e}</p>`:`<p class="resp">Con su idea, tenía que seguir siendo de noche.</p>`}${N.dice?`<p class="dice"><b>Su Canto</b>${N.dice}</p><p>${J.U.tilin} Puede ser. Eso también habría que comprobarlo.</p>`:''}${SIG}`);return true};
 while(!vis.includes('calla')){
  const r=await J.pide(`${m}${cuad()}<h3>${vis.length?'¿Y ahora qué probamos?':'¿Qué prueba hacemos?'}</h3><div class="ops">${['igual','medio','calla'].filter(k=>!vis.includes(k)).map(k=>`<button class="sec" data-r="${k}">${NOCHE[k].t}</button>`).join('')}<button class="sec" data-r="gallinas" ${no.g?'disabled':''}>Preguntar a las sesenta gallinas del bosque</button></div>`);m='';
  if(r==='gallinas'){no.g=1;const x='Cuarenta dicen que sí, que lo levanta él. Diecinueve, que no. Una pregunta qué es el sol. Ya sabes lo que opinan. De lo que hace el sol, todavía nada.';if(await cae(J,6,`<p>${x}</p>`))return false;m=`<p class="nota mala">${x}</p>`;continue}
  if(r!=='calla'){if(!await prueba(r))return false;continue}
  // no quiere callarse: hay que convencerlo
  let n='';const ya={};
  while(true){const q=+await J.pide(`<p class="dice"><b>Su Canto</b>¿Callarme yo? ¡Jamás!</p><div class="dicho">${CADENA.map((t,i)=>`<button class="trozo" data-r="${i}" ${ya[i]?'disabled':''}>${t}</button>`).join(' ')}</div>${n}<p class="peq">Toca el paso que habría que demostrar antes que los demás.</p>`);
   if(!q){J.bien('pendiente');J.pega(25);break}
   ya[q]=1;J.mal('pendiente');const x=q===1?'Sin sol, el maíz no crece. Ese paso es verdad. ¿Y el de antes?':'Exagera, sí. Pero a las piedras solo se llega si todo lo de antes es verdad. ¿Dónde empieza la cadena?';if(await cae(J,8,`<p>${x}</p>`))return false;n=`<p class="nota mala">${x}</p>`}
  const ca=J.baraja(['ignorancia','generaliza','autoridad']);let o;const mal={};n=`<p class="nota">Ahí se rompe: de callarse una mañana a quedarse sin sol hay un salto, y nadie lo ha comprobado. ${def('pendiente')}</p>`;
  const nadie='<p class="dice"><b>Su Canto</b>Nadie ha demostrado que el sol salga sin mí. ¡Luego sale por mí!</p>';
  while((o=await J.pide(`${n}${nadie}<h3>¿Qué trampa es?</h3><div class="cartas">${ca.map(k=>`<button class="carta" data-r="${k}" ${mal[k]?'disabled':''}><span class="cara">${J.U.cara(k)}</span><span><b>${FAL[k].n}</b>${J.reto?'':`<small>${FAL[k].d}</small>`}</span></button>`).join('')}</div>`))!=='ignorancia'){mal[o]=1;J.mal('ignorancia');const x=`${def(o)} Aquí no pasa eso. Mira de dónde saca el «luego».`;if(await cae(J,10,`<p>${x}</p>`))return false;n=`<p class="nota mala">${x}</p>`}
  J.bien('ignorancia');J.pega(15);
  if(!await elige(J,`<p class="nota">${def('ignorancia')}</p>${nadie}<h3>¿Qué contestas?</h3>`,[
   ['«No está demostrado porque nunca ha dejado comprobarlo. Comprobémoslo.»',1],
   ['«Nadie ha demostrado que lo levante usted. Luego no lo levanta.»',0,'Es la misma trampa, del revés. No saber si algo es verdad no demuestra que sea mentira.'],
   ['«Pues yo creo que no lo levanta usted.»',0,'Puede que aciertes. Pero es tu opinión contra la suya, y así no avanzáis.']],15))return false;J.bien();
  await J.pide(`<p class="dice"><b>Su Canto</b>¿Y si no amanece? ¿Eh? ¿Y si no amanece?</p><p class="dice"><b>Tilín</b>Si se hace tarde y sigue de noche, cantas. Estaremos todos aquí, contigo.</p><p class="dice"><b>Su Canto</b>…Una mañana. Solo una.</p>${SIG}`);
  if(!await prueba('calla'))return false}
 if(!await elige(J,`${cuad()}<h3>¿Qué hemos demostrado?</h3>`,[
  ['Que el sol también sale sin su canto',1],
  ['Nada: solo ha sido una mañana',0,'Para saber qué pasa «casi siempre», una vez es poco. Pero él decía que sin su canto nunca hay sol. Para romper un «nunca», basta con una vez.'],
  ['Que su canto no sirve para nada',0,'Despierta a medio bosque todas las mañanas. De eso, la prueba no dice nada.']],25))return false;J.bien('causa');
 if(!await elige(J,`<p class="dice"><b>Su Canto</b>Ha salido sin mí… ¡Ha salido él solo!</p><p class="dice"><b>Su Canto</b>Pero el trozo de campana no os lo doy. Desde que lo guardo no ha entrado ni un tigre en el bosque. ¡Los espanta!</p><h3>¿Qué le preguntas primero, para ver si puede ser por el trozo?</h3>`,[
  ['«¿Cuántos tigres entraban antes de tenerlo?»',1],
  ['«¿Cuántos han entrado desde que lo tiene?»',0,'Ninguno: eso ya lo ha dicho. Falta algo con lo que compararlo.'],
  ['«¿Los espanta con el brillo o con el ruido?»',0,'Con esa pregunta ya das por hecho que los espanta. Primero hay que saber si lo hace.']],30))return false;J.bien('causa');
 await J.pide(`<p class="dice"><b>Su Canto</b>¿Antes? Antes… tampoco. Aquí nunca ha habido tigres.</p><div class="fin bien"><h3>Dos veces la misma trampa</h3><p>${def('causa')}</p><p>Con el sol bastó cambiar una cosa y mirar. Con los tigres, bastó preguntar por el antes: tampoco había ninguno.</p></div>${SIG}`);return true}};
/* ---------- Don Porfirio: entenderse. Se quita la paja de lo que ha apuntado, se le repite bien lo que dice él, se busca dónde se cierra su círculo y se llega al motivo de verdad ---------- */
// t = trozo de su nota, p = 1 si lo ha añadido él, e = qué se explica al tocarlo
const DICHO='Quiero arreglar la campana. Cuándo suena, lo decidimos entre todos.';
const NOTA=[
 {t:'Quiere arreglar la campana',e:'Eso sí lo has dicho, y con las mismas palabras.'},
 {t:'para que suene a todas horas',p:1,e:'Has dicho que cuándo suena se decide entre todos, no que suene a todas horas.'},
 {t:'y mis huéspedes no vuelvan a dormir.',p:1,e:'De sus huéspedes no has dicho nada. Eso le preocupa a él.'},
 {t:'Quiere que el pueblo decida cuándo suena,',e:'Eso sí lo has dicho. Lo ha puesto con otras palabras, pero significa lo mismo.'},
 {t:'o sea, que cada cual haga lo que le dé la gana.',p:1,e:'Decidir entre todos es ponerse de acuerdo, no que cada cual vaya a lo suyo.'}];
// Cada tarjeta es un «porque» de la anterior. La última repite la primera: ahí se cierra el círculo.
const VUELTA=['En mi hotel está prohibido preguntar.','Porque preguntar es de mala educación.','Porque aquí no pregunta nadie.','Porque no está permitido.'];
// Qué ensaya con los huéspedes: q = lo que le dicen, r = lo que contesta, f = trampa (null: buena respuesta), e = por qué
const ENSAYO=[
 {f:'circular',q:'¿Por qué hay que dejar la llave al salir?',r:'Porque la llave no se puede sacar del hotel.',e:'«Hay que dejarla» y «no se puede sacar» son lo mismo. Un motivo sería, por ejemplo, que ya se han perdido seis.'},
 {f:'paja',q:'¿Podrían poner una silla en el pasillo?',r:'¡O sea, que quiere convertirme el pasillo en un teatro!',e:'Ha pedido una silla, no un teatro. Hay que contestar a lo de la silla.'},
 {f:'tuquoque',q:'Creo que se han equivocado en mi cuenta.',r:'Pues usted se equivocó ayer de habitación.',e:'Puede que se hayan equivocado los dos. Pero la cuenta sigue sin revisar.'},
 {f:null,q:'¿Por qué el desayuno se acaba a las nueve?',r:'No lo sé. Lo pregunto en la cocina y se lo digo antes de comer.',e:'No ha dado ningún motivo, porque no lo sabe. Lo dice, y va a averiguarlo. Eso es contestar bien.'}];
const rey={f:['paja','circular','tuquoque'],que:'cerrazón',async juega(J){
 const U=J.U,po=t=>`<p class="dice"><b>Don Porfirio</b>${t}</p>`,tu=t=>`<p class="idea"><small>Le dices</small>«${t}»</p>`;
 await J.pide(`${tu(DICHO)}${po('¡Lo apunto! Para que conste. Todo lo que se dice en mi hotel, lo apunto.')}<p>${U.tilin} Primero, que te entienda. Después, que te dé un motivo de verdad.</p><div class="ops"><button class="go" data-r="x">Leer lo que ha apuntado</button></div>`);
 // 1. Quitar la paja: lo que ha añadido él
 const ya={};let m='',que=()=>NOTA.filter((l,i)=>l.p&&!ya[i]).length;
 while(que()){
  const i=+await J.pide(`${tu(DICHO)}<div class="paja q${que()}"><span>${U.cara('paja','g')}</span><div>${m}<p><b>Esto es lo que ha apuntado.</b> Toca lo que ha añadido él. ${que()>1?`Quedan ${que()} trozos.`:'Queda un trozo.'}</p></div></div><div class="dicho">${NOTA.map((l,i)=>ya[i]&&l.p?`<s class="trozo">${l.t}</s>`:`<button class="trozo" data-r="${i}" ${ya[i]?'disabled':''}>${l.t}</button>`).join(' ')}</div>`),l=NOTA[i];ya[i]=1;
  if(l.p){J.bien();J.pega(12);m=`<p class="nota buena"><b>Fuera «${l.t.replace(/\.$/,'')}».</b> ${l.e}</p>`}
  else{J.mal('paja');if(await cae(J,8,`<p>${l.e}</p>`))return false;m=`<p class="nota mala">${l.e}</p>`}}
 J.bien('paja');
 await J.pide(`${m}<p class="nota">${def('paja')}</p><p>Don Porfirio iba a discutir con ese muñeco, no contigo. Ahora la nota dice lo que has dicho.</p>${po('Hum. Así suena menos terrible.')}<div class="ops"><button class="go" data-r="x">Ahora, escucharlo a él</button></div>`);
 // 2. Al revés: repetirle bien lo suyo
 if(!await elige(J,`${po('¡Esa campana sonaba a las cuatro de la madrugada! ¡Tengo once páginas de quejas! ¡Que no vuelva a sonar en la vida!')}<p>${U.tilin} Antes de contestar, dile lo que has entendido. Si lo has entendido bien, dirá que sí.</p><h3>¿Cómo se lo dices?</h3>`,[
  ['«Sonaba de madrugada, sus huéspedes se quejaban y por eso no quiere que vuelva a sonar.»',1],
  ['«Lo que pasa es que usted no soporta que la gente pregunte.»',0,'Eso no lo ha dicho. A lo mejor aciertas, pero se lo has añadido tú. Ahora el muñeco de paja es tuyo.'],
  ['«Le molesta un poco que la campana suene por la noche.»',0,'Once páginas de quejas no son «un poco». Encoger lo que dice alguien también es cambiarlo.']],30))return false;J.bien('paja');
 await J.pide(`${po('…Exacto. Eso es. Es la primera vez que alguien me lo repite bien.')}<p>${U.tilin} Y en eso tiene razón: así no hay quien duerma. Hacer trampas no quita que tenga un problema de verdad.</p>${tu('Lo del ruido lo entiendo. Pero ¿por qué no se puede preguntar en su hotel?')}<div class="ops"><button class="go" data-r="x">A ver qué contesta</button></div>`);
 // 3. El círculo
 m='';
 for(let n=1;n<VUELTA.length;n++){const fin=n===VUELTA.length-1,no={};let nota='';
  while(true){
   const r=await J.pide(`${nota?'':m||'<p>Cada tarjeta es un «porque» de la anterior.</p>'}<div class="vuelta">${VUELTA.slice(0,n+1).map((t,i)=>i<n?`<button class="linea" data-r="${i}" ${no[i]?'disabled':''}><span>${t}</span></button>`:`<p class="linea ult"><span>${t}</span></p>`).join('')}</div>${nota}<h3>La última tarjeta, ¿dice algo nuevo?</h3><p class="peq">Si repite una de antes con otras palabras, toca esa. Si no, sigue preguntando.</p><div class="ops"><button class="sec" data-r="nuevo" ${no.nuevo?'disabled':''}>Es nuevo. «¿Y eso por qué?»</button></div>`);
   if(r===(fin?'0':'nuevo')){J.bien(fin?'circular':null);J.pega(fin?19:8);m=fin?'':`<p class="nota buena">${n>1?'Era nueva: es un motivo flojo, pero no lo había dado antes. Le preguntas otra vez «¿por qué?».':'Era nueva. Falta saber si es verdad, pero es un paso. Le preguntas otra vez «¿por qué?».'}</p>`;break}
   no[r]=1;J.mal('circular');
   const x=fin?(r==='nuevo'?'Compara «no está permitido» con las tarjetas de antes. Una ya lo decía.':'No es esa. Busca una que signifique lo mismo que «no está permitido».'):n>1?'Hasta ahora no había dicho que no pregunte nadie. Es un motivo flojo, pero es nuevo.':'Hasta ahora no había hablado de educación. Puede ser un mal motivo, pero es nuevo.';
   if(await cae(J,8,`<p>${x}</p>`))return false;nota=`<p class="nota mala">${x}</p>`}}
 const aro=`<div class="vuelta cerrada">${VUELTA.map(t=>`<p class="linea"><span>${t}</span></p>`).join('')}</div>`;
 if(!await elige(J,`${aro}<p class="nota">«No está permitido» es lo mismo que «está prohibido». Has vuelto a la primera tarjeta: es un círculo. ${def('circular')}</p><h3>¿Cómo sales de ahí?</h3>`,[
  ['«Todavía no me ha dado un motivo que valga. ¿Qué pasaría si un huésped le preguntara algo?»',1],
  ['«¿Y por qué no está permitido?»',0,'Otro «por qué» te da otra vuelta: «porque es de mala educación», «porque no pregunta nadie»… Pregunta por algo que no esté en las tarjetas.'],
  ['«O me da un motivo ahora mismo, o es que no lo tiene.»',0,'Solo dos salidas: eso es un falso dilema. Falta otra: que tenga un motivo y le cueste contarlo. Si lo arrinconas, le costará más.']],25))return false;J.bien('circular');
 // 4. Y tú más
 if(!await elige(J,`${po('¿Que mis motivos no valen? ¿Que no contesto? ¡Pues tú tampoco! ¡Te he preguntado la hora y te has quedado mirando las nubes!')}<p>${U.tilin} Te la ha preguntado, sí. Y es verdad que no le has contestado.</p><h3>¿Qué contestas?</h3>`,[
  ['«Es verdad. Son las cinco. ¿Y qué pasaría si le preguntaran algo?»',1],
  ['«¡Pues anda que usted, que lleva once años sin contestar a nadie!»',0,'Otro «y tú más». Ya van dos, y la pregunta sigue sin respuesta.'],
  ['«Perdone. Entonces no pregunto más.»',0,'Está bien pedir perdón por lo de la hora. Pero no haber contestado a una pregunta no te quita el derecho a hacer otra.']],25))return false;J.bien('tuquoque');
 await J.pide(`<p class="nota">${def('tuquoque')}</p>${po('…Pues pasaría que no sabría qué contestar.')}${po('El lunes me preguntaron por qué el desayuno se acaba a las nueve. Y no lo sé. Cuando llegué, ya era así. Me da miedo que se note.')}<p>${U.tilin} Eso no estaba en el círculo. Por fin, un motivo de verdad. No hace buena la norma, pero ahora ya se puede hablar.</p><div class="ops"><button class="go" data-r="x">Ensayar con él</button></div>`);
 // 5. Ensayar: dos trampas al azar y la buena respuesta
 const en=J.baraja([...J.baraja(ENSAYO.filter(x=>x.f)).slice(0,2),ENSAYO[3]]);m=`<p>Don Porfirio ensaya con sus huéspedes. Tú le dices qué tal.</p>`;
 for(const x of en){const no={};let nota='',fallos=0;
  while(true){
   const r=await J.pide(`${nota?'':m}<p class="dice"><b>Huésped</b>${x.q}</p>${po(x.r)}${nota}<h3>¿Qué tal ha contestado?</h3><div class="ops"><button class="sec" data-r="bien" ${no.bien?'disabled':''}>Bien: esa respuesta vale</button>${['paja','circular','tuquoque'].map(k=>`<button class="sec" data-r="${k}" ${no[k]?'disabled':''}>${FAL[k].n}${J.reto?'':`<small>${FAL[k].d}</small>`}</button>`).join('')}</div>`);
   const ok=r===(x.f||'bien'),L=J.G.limpias=J.G.limpias||{ok:0,mal:0};if(!x.f&&!fallos)L[ok?'ok':'mal']++;
   if(ok){J.bien(x.f);J.pega(14);m=`<p class="nota buena">${x.f?`<b>${FAL[x.f].n}.</b> `:'<b>Bien.</b> '}${x.e}</p>`;break}
   no[r]=1;fallos++;J.mal(x.f);
   const z=!x.f?'Aquí no hay trampa. Vuelve a leerlo: ¿se ha inventado algo?':r==='bien'?(x.f==='circular'?'¿Le ha dado un motivo o ha repetido la norma? Vuelve a leerlo.':'¿Le ha contestado a lo que le decía? Vuelve a leerlo.'):`${def(r)} Aquí no pasa eso.`;
   if(fallos>1){if(await cae(J,8,`<p>${z}</p><p>${x.e}</p>`))return false;J.pega(14);m=`<p class="nota mala">${/leerlo/.test(z)?'':z+' '}Era esta: <b>${x.f?FAL[x.f].n.toLowerCase():'una buena respuesta'}</b>. ${x.e}</p>`;break}
   if(await cae(J,8,`<p>${z}</p>`))return false;nota=`<p class="nota mala">${z}</p>`}}
 await J.pide(`${m}${po('«No lo sé». Anda. Lo he dicho, y el hotel sigue en pie.')}<div class="fin bien"><h3>Círculo roto</h3><p>Has quitado la paja de su nota, le has repetido bien lo que decía y has hecho una pregunta que no estaba en el círculo. Debajo de tanto «porque sí» había un «no lo sé».</p></div>${SIG}`);return true}};
window.PLANTA={ganga,gallo,rey};
})();
