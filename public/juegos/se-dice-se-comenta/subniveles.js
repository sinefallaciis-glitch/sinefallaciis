// Subniveles de «Se dice, se comenta». Cada uno recibe (ui, fin): dibuja en ui.pon(html) y llama a fin(limpio) al acabar
// («limpio» = sin fallos: da un punto de olfato). Los toques llegan a ui.toca=(dato,boton)=>{}.
window.SUB=(()=>{
const {persona,GENTE,gato}=ARTE;
const B=(d,t,c='sec')=>`<button class="${c}" data-t="${d}">${t}</button>`;
const cara=(k,b)=>`<svg viewBox="-42 -92 84 100" aria-hidden="true">${persona(k,0,0,1,b)}</svg>`;
const titulo=(n,t)=>`<p class="etq">Subnivel</p><h2>${n}</h2><p>${t}</p>`;
const pista=t=>`<div class="aviso" role="status">${t.split('|').map(x=>`<p>${x}</p>`).join('')}</div>`;

/* ---- 1. ¿Lo vio, se lo contaron o lo supone? ---- */
function como(ui,fin){
 const F=[['«Los niños se pusieron malos por la noche».','conto','Se lo dijo una vecina. Ella no estaba.'],
  ['«Ayer por la mañana los vi en la plaza, junto a la fuente».','vio','Esto sí lo vio. Pero ver a alguien junto a una fuente no es verlo enfermar.'],
  ['«Alguien ha tenido que echarle algo al agua».','supone','Nadie vio nada parecido. Rosario ha rellenado un hueco con una idea.'],
  ['«Fermín dice que olía raro».','conto','Habría que preguntar a Fermín.'],
  ['«Yo he pasado esta mañana y no he notado ningún olor».','vio','Esto lo ha comprobado ella misma. Y no encaja con el rumor.']];
 let i=0,mal=0,msg='';
 const N={vio:'Lo vio o lo notó',conto:'Se lo contaron',supone:'Lo supone'};
 const p=()=>ui.pon(`${titulo('¿Y cómo lo sabes?','Rosario habla deprisa. ¿De dónde sale cada frase?')}<div class="frase"><span class="cara">${cara('rosario','habla')}</span><p>${F[i][0]}</p></div><p class="peq">Frase ${i+1} de ${F.length}</p>${msg}<div class="tres">${Object.entries(N).map(([k,t])=>B(k,t)).join('')}</div>`);
 ui.toca=d=>{
  if(d==='sigue'){i++;msg='';return i<F.length?p():fin(!mal)}
  if(d===F[i][1]){ui.bien();ui.pon(`${titulo('¿Y cómo lo sabes?',F[i][0])}${pista(`<b>${N[d]}.</b> ${F[i][2]}`)}<div class="ops">${B('sigue',i<F.length-1?'Siguiente frase':'Terminar','go')}</div>`)}
  else{mal++;ui.mal();msg=pista('¿Estaba ella delante? Si no, ¿se lo dijo alguien o se lo imagina?');p()}
 };p();
}

/* ---- 2. La tabla de la excursión ---- */
// 24 alumnos: m = enfermo, a = bebió de la fuente, e = comió ensaladilla, b = iba atrás en el autobús.
const ALU=[];
const mete=(n,o)=>{for(let i=0;i<n;i++)ALU.push(o)};
mete(3,{m:1,e:1,a:1,b:1});mete(2,{m:1,e:1,a:1,b:0});mete(2,{m:1,e:1,a:0,b:1});mete(1,{m:1,e:1,a:0,b:0});
mete(1,{m:0,e:1,a:1,b:0});mete(1,{m:0,e:1,a:0,b:1});mete(4,{m:0,e:0,a:1,b:1});mete(5,{m:0,e:0,a:1,b:0});mete(2,{m:0,e:0,a:0,b:1});mete(3,{m:0,e:0,a:0,b:0});
function tabla(ui,fin){
 const Q={a:['La fuente','Bebieron','No bebieron'],e:['La ensaladilla','La comieron','No la comieron'],b:['El autobús','Iban atrás','Iban delante']};
 let k='',visto={},mal=0,fase=0,msg='';
 const al=x=>`<i class="${x.m?'malo':'sano'}">${x.m?'×':''}</i>`;
 const caja=(t,g)=>{const n=g.filter(x=>x.m).length;return `<div class="grupo"><b>${t}</b><div class="puntos" role="img" aria-label="${n} enfermos de ${g.length}">${[...g].sort((x,y)=>y.m-x.m).map(al).join('')}</div><span>${n} enfermos de ${g.length}</span></div>`};
 const pinta=()=>{
  const todo=Object.keys(visto).length===3;
  ui.pon(`${titulo('La tabla de la excursión','Cada círculo es un alumno; los que llevan una × se pusieron malos. Agrúpalos de tres formas y busca qué separa a los enfermos de los sanos.')}
  <div class="tres" role="group" aria-label="Agrupar por">${Object.entries(Q).map(([q,v])=>`<button class="sec" data-t="${q}" aria-pressed="${q===k}">${v[0]}</button>`).join('')}</div>
  <div class="grupos">${k?caja(Q[k][1],ALU.filter(x=>x[k]))+caja(Q[k][2],ALU.filter(x=>!x[k])):caja('Los 24 alumnos',ALU)}</div>${msg}
  ${todo?`<h3>¿Qué separa mejor a los enfermos de los sanos?</h3><div class="tres">${B('r-a','La fuente')}${B('r-e','La ensaladilla')}${B('r-b','El autobús')}</div>`:'<p class="peq">Mira las tres agrupaciones para poder contestar.</p>'}`);
 };
 const ines=()=>ui.pon(`${titulo('La pregunta de Inés','—Pero de los ocho enfermos, cinco bebieron de la fuente. ¡Más de la mitad! ¿No es sospechoso?')}${msg}<div class="ops">${B('i1','Sí: cinco de ocho es mucho')}${B('i2','También bebió más de la mitad de los sanos: 10 de 16')}${B('i3','No, porque la fuente tiene un cartel')}</div>`);
 ui.toca=d=>{
  if(Q[d]){k=d;visto[d]=1;msg='';return pinta()}
  if(d==='r-e'){ui.bien();fase=1;msg='';return ui.pon(`${titulo('La ensaladilla','')}${pista('De los que la comieron, enfermaron 8 de 10. De los que no, ninguno de 14. Eso sí que separa.')}<div class="ops">${B('ines','Contárselo a Inés','go')}</div>`)}
  if(d==='r-a'||d==='r-b'){mal++;ui.mal();k=d[2];msg=pista(d==='r-a'?'Mira las dos cajas: enferma uno de cada tres, hayan bebido o no.':'Atrás enferman 5 de 12 y delante 3 de 12: algo cambia, pero hay enfermos en los dos sitios. ¿Hay algo que separe mejor?');return pinta()}
  if(d==='ines'){return ines()}
  if(d==='i2'){ui.bien();return ui.pon(`${titulo('Los sanos también cuentan','')}${pista('Bebieron 5 de los 8 enfermos (el 62,5 %) y 10 de los 16 sanos (también el 62,5 %). Haber bebido no distingue a unos de otros.')}<div class="ops">${B('fin','Guardar la tabla','go')}</div>`)}
  if(d==='fin')return fin(!mal);
  mal++;ui.mal();msg=pista(d==='i1'?'¿Mucho comparado con qué? Mira cuántos de los sanos bebieron también.':'El cartel es de hace tres semanas. La respuesta está en la tabla.');ines();
 };pinta();
}

/* ---- 3. El hilo del rumor ---- */
function hilo(ui,fin){
 const P={rosario:[50,14],fermin:[84,28],teo:[84,62],eulogio:[50,84],paqui:[16,28],samuel:[16,62],movil:[50,48]};
 const F={rosario:['Yo lo sé por el que me pone el café por las mañanas.','fermin'],fermin:['Me lo contó el que me vende el periódico.','teo'],teo:['Lo leí en el móvil. Venía con foto y flechas.','movil'],movil:['«Foto exclusiva de un vecino de la finca».','eulogio'],paqui:['Me lo dijo una clienta de la plaza. Lleva moño y compra dos barras.','rosario'],samuel:['Lo comentaron cuando fui a por el pan.','paqui']};
 const O=['rosario','fermin','teo','movil','paqui','samuel'];
 let i=0,mal=0,msg='',lin=[];
 const nom=k=>k==='movil'?'Al Minuto':GENTE[k].n;
 const mapa=on=>`<div class="hilo"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lin.map(([a,b])=>`<path d="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}" stroke="#c8322b" stroke-width="3" vector-effect="non-scaling-stroke"/>`).join('')}</svg>${Object.entries(P).map(([k,[x,y]])=>`<button data-t="${on?k:''}" ${on&&k!==O[i]?'':'disabled'} class="nudo ${k===O[i]&&on?'habla':''}" style="left:${x}%;top:${y}%">${k==='movil'?'<span class="tel">📱</span>':cara(k)}<span>${nom(k)}</span></button>`).join('')}</div>`;
 const p=()=>ui.pon(`${titulo('Tira del hilo','Toca a quien se lo contó a cada uno.')}<div class="frase"><p><b>${nom(O[i])}:</b> ${F[O[i]][0]}</p></div>${msg}${mapa(1)}`);
 const q=()=>ui.pon(`${titulo('Tira del hilo','Todos los hilos llevan al mismo sitio. Con Olga, la de Aguas Brío, que se lo oyó a Fermín, son siete personas las que lo cuentan.')}${mapa(0)}<h3>¿Cuántas personas vieron algo?</h3>${msg}<div class="tres">${B('7','Siete')}${B('3','Tres')}${B('1','Una')}</div>`);
 ui.toca=d=>{
  if(i<O.length){if(d===F[O[i]][1]){ui.bien();lin.push([O[i],d]);i++;msg='';return i<O.length?p():q()}mal++;ui.mal();msg=pista('No encaja con lo que dice. Fíjate en la pista: ¿a quién describe?');return p()}
  if(d==='1'){ui.bien();return ui.pon(`${titulo('Una sola','')}${pista('Solo Eulogio vio algo. Que lo repitan siete personas no lo hace siete veces más seguro.')}<div class="ops">${B('fin','Guardar en el cuaderno','go')}</div>`)}
  if(d==='fin')return fin(!mal);
  mal++;ui.mal();msg=pista('Mira los hilos: ¿dónde acaban todos?');q();
 };p();
}

/* ---- 4. La huella ---- */
const pie=(x,y,e,un)=>`<g transform="translate(${x} ${y}) scale(${e})" fill="#4a2f20"><path d="M0 2Q-15 4-14 16Q-12 25 0 22Q12 25 14 16Q15 4 0 2Z"/><ellipse cx="-16" cy="-4" rx="5.500" ry="7.500"/><ellipse cx="-6" cy="-12" rx="5.500" ry="8"/><ellipse cx="6" cy="-12" rx="5.500" ry="8"/><ellipse cx="16" cy="-4" rx="5.500" ry="7.500"/>${un?'<path d="M-18-14L-20-21L-14-14ZM-8-22L-7-30L-3-22ZM8-22L7-30L3-22ZM18-14L20-21L14-14Z"/>':''}</g>`;
function huella(ui,fin){
 let mal=0,msg='';
 const p=()=>ui.pon(`${titulo('La huella','Has puesto una moneda de dos euros al lado. ¿Con cuál de estas tres encaja?')}
 <svg class="lamina" viewBox="0 0 300 120" role="img" aria-label="Huella redonda, sin uñas, un poco mayor que una moneda de dos euros"><rect width="300" height="120" fill="#c9a679"/><circle cx="100" cy="62" r="26" fill="#d9d9dc" stroke="#9a9aa2" stroke-width="2"/><circle cx="100" cy="62" r="18" fill="#e6c65a"/><text x="100" y="70" text-anchor="middle" font-size="22" font-weight="700" fill="#7a5b10" font-family="Georgia,serif">2 €</text>${pie(190,62,1.4)}</svg>${msg}
 <div class="tres huellas">${[['gato','Unos 3 cm, sin uñas',.75,0],['perro','Unos 6 cm, con uñas',1.1,1],['leo','Unos 9 cm, sin uñas',1.65,0]].map(([k,t,e,u])=>`<button class="sec" data-t="${k}"><svg viewBox="-50 -56 100 100" aria-hidden="true">${pie(0,0,e,u)}</svg>${t}</button>`).join('')}</div>`);
 ui.toca=d=>{
  if(d==='fin')return fin(!mal);
  if(d==='gato'){ui.bien();return ui.pon(`${titulo('Un gato','')}${pista('Unos tres centímetros y sin uñas marcadas. Los gatos las esconden al andar; los perros no pueden. Un leopardo tampoco suele marcarlas, pero su huella es unas tres veces mayor.')}<div class="ops">${B('fin','Guardar la foto','go')}</div>`)}
  mal++;ui.mal();msg=pista(d==='perro'?'Los perros suelen dejar marcas de uñas. Aquí no hay ninguna.':'La forma se parece, pero el tamaño no: la moneda mide 2,6 centímetros y la huella, solo un poco más.');p();
 };p();
}

/* ---- 5. Medir la foto ---- */
function foto(ui,fin){
 const SU=196,PO=150,GA=42; // suelo, alto del poste (1 m) y alto del animal hasta el lomo, en la lámina
 let a=60,b=100,mal=0,paso=0;
 const lam=()=>`<svg class="lamina" viewBox="0 0 320 220" role="img" aria-label="Animal negro junto a un poste de la valla"><rect width="320" height="220" fill="#27324f"/><path d="M0 130Q90 96 180 126T320 116V220H0Z" fill="#33476a"/><rect y="${SU}" width="320" height="24" fill="#2b3b2f"/><path d="M0 92H320M0 142H320" stroke="#6b5a4a" stroke-width="5"/><rect x="120" y="${SU-PO}" width="13" height="${PO}" fill="#a5835f"/><circle cx="126" cy="${SU-96}" r="4" fill="#6b4a32"/><g style="filter:blur(1.4px)">${gato(190,SU,GA/27)}</g>
 <g stroke="#ffc83d" stroke-width="2.500" ${paso>0?'opacity=".6"':''}><path d="M100 ${SU}V${SU-a}M90 ${SU}H110M90 ${SU-a}H140"/></g><g stroke="#5fe0c0" stroke-width="2.500" ${paso<1?'opacity="0"':''}><path d="M262 ${SU}V${SU-b}M252 ${SU}H272M160 ${SU-b}H272"/></g></svg>`;
 const p=(msg='')=>ui.pon(`${titulo('Medir la foto',paso?'Ahora ajusta la regla verde: del suelo al lomo del animal (la espalda, no las orejas).':'Sube la regla amarilla hasta la punta del poste. Ya sabes que mide un metro.')}<div id="lam">${lam()}</div>
 <label class="desl">${paso?'Regla verde':'Regla amarilla'}<input type="range" min="10" max="180" value="${paso?b:a}" id="ran"></label><p class="cuenta" id="cta"></p>${msg}<div class="ops">${B('ok',paso?'Aquí está el lomo':'Aquí acaba el poste','go')}</div>`,()=>{
  const r=document.getElementById('ran'),c=()=>{document.getElementById('cta').textContent=paso?`Si el poste mide 100 cm, el animal mide ${Math.round(b/a*100)} cm.`:''};
  r.oninput=()=>{paso?b=+r.value:a=+r.value;document.getElementById('lam').innerHTML=lam();c()};c()});
 ui.toca=d=>{
  if(d==='fin')return fin(mal<2);
  if(!paso){if(Math.abs(a-PO)<=5){ui.bien();a=PO;paso=1;return p()}mal++;ui.mal();return p(pista(a<PO?'Un poco más arriba: el poste sigue.':'Te has pasado del poste.'))}
  if(Math.abs(b-GA)<=5){ui.bien();b=GA;return ui.pon(`${titulo('Unos 28 centímetros','')}${lam()}${pista('Un gato grande. Una pantera, en ese mismo sitio, llegaría a más de la mitad del poste.')}<div class="ops">${B('fin','Guardar la medida','go')}</div>`)}
  mal++;ui.mal();p(pista(b<GA?'Más arriba: eso son las patas.':'Demasiado alto: baja hasta la línea de la espalda.'));
 };p();
}

/* ---- 6. La gráfica ---- */
function grafica(ui,fin){
 const V=[43,42,43,41,42,41],M=['ene','feb','mar','abr','may','jun'];
 let y0=40,mal=0,paso=0;
 const g=()=>{const f=v=>(v-y0)/(45-y0)*130;return `<svg class="lamina" viewBox="0 0 320 200" role="img" aria-label="Gráfica de barras; el eje empieza en ${y0}"><rect width="320" height="200" fill="#fff"/><g font-family="system-ui,sans-serif" font-size="12" fill="#241b35"><text x="34" y="164" text-anchor="end">${y0}</text><text x="34" y="36" text-anchor="end">45</text>${V.map((v,i)=>`<rect x="${48+i*44}" y="${160-f(v)}" width="30" height="${f(v)}" fill="${i<3?'#c8322b':'#1f8fb3'}"/><text x="${63+i*44}" y="178" text-anchor="middle">${M[i]}</text><text x="${63+i*44}" y="${154-f(v)}" text-anchor="middle" font-weight="700">${paso?v:''}</text>`).join('')}<text x="195" y="194" text-anchor="middle" fill="#1b6f8c">↑ llega Brío</text></g>${y0>30&&!paso?'<path d="M70 30L262 118M262 118L238 116M262 118L250 98" stroke="#241b35" stroke-width="6" fill="none" stroke-linecap="round"/>':''}<path d="M40 26V160H312" stroke="#241b35" stroke-width="2" fill="none"/></svg>`};
 const p=(msg='')=>ui.pon(`${titulo('La gráfica del desplome','Dolores de barriga al mes en Valdecotorra, según «Al Minuto». Mueve el punto donde empieza el eje y mira qué les pasa a las barras.')}<div id="lam">${g()}</div><label class="desl">El eje empieza en <b id="ej">${y0}</b><input type="range" min="0" max="40" value="${y0}" id="ran"></label>${msg}<div class="ops">${B('ok','Dejar el eje aquí','go')}</div>`,()=>{const r=document.getElementById('ran');r.oninput=()=>{y0=+r.value;document.getElementById('lam').innerHTML=g();document.getElementById('ej').textContent=y0}});
 const q=(msg='')=>ui.pon(`${titulo('¿Qué ha cambiado?','')}<div id="lam">${g()}</div>${msg}<div class="ops">${B('q1','Los datos: ahora son otros')}${B('q2','Solo el dibujo: los datos son los mismos')}${B('q3','Nada: sigue siendo un desplome')}</div>`);
 ui.toca=d=>{
  if(d==='fin')return fin(!mal);
  if(d==='ok'){if(y0===0){ui.bien();paso=1;return q()}mal++;ui.mal();return p(pista('En una gráfica de barras, el alto de la barra tiene que valer lo mismo que el número. ¿Desde dónde habría que empezar a contar?'))}
  if(d==='q2'){ui.bien();return ui.pon(`${titulo('El mismo dato, otro dibujo','')}<div>${g()}</div>${pista('Antes parecía que quedaba la tercera parte de los casos. En realidad, de 43 a 41. Cuando veas una bajada enorme, mira en qué número empieza el eje.')}<div class="ops">${B('fin','Guardar la gráfica','go')}</div>`)}
  mal++;ui.mal();q(pista(d==='q1'?'No has tocado ningún número: solo has movido el eje.':'Mira las barras ahora: ¿tú ves un desplome?'));
 };p();
}

/* ---- 7. El horario ---- */
function horas(ui,fin){
 const H=['Martes, 10:42','Miércoles, 13:15','Jueves, 18:05','Viernes, 9:10'];
 const S=[['olga','El martes estuve de reparto por la sierra, de nueve a doce. Allí no hay cobertura.',[0,1,1,1]],['fermin','Los miércoles, de una a cuatro, cocino cuarenta menús yo solo. Ni miro el móvil.',[1,0,1,1]],['lia','Por las mañanas, de ocho a dos, los móviles se quedan en una caja. Por las tardes lo tengo yo.',[0,0,1,0]],['teo','Yo abro de ocho a dos y de cinco a ocho. Ahí, sentado, con el móvil al lado.',[1,1,1,1]]];
 let i=0,r=[1,1,1,1],mal=0;
 const p=(msg='')=>ui.pon(`${titulo('¿Quién pudo publicarlo?','Marca a qué horas pudo publicar cada persona, si dice la verdad.')}<div class="frase"><span class="cara">${cara(S[i][0],'habla')}</span><p><b>${GENTE[S[i][0]].n}:</b> ${S[i][1]}</p></div><div class="horas">${H.map((h,j)=>`<button class="sec" data-t="h${j}" aria-pressed="${!r[j]}"><span>${h}</span><b class="${r[j]?'si':'no'}">${r[j]?'Pudo':'No pudo'}</b></button>`).join('')}</div>${msg}<div class="ops">${B('ok','Comprobar','go')}</div><p class="peq">Persona ${i+1} de 4. Toca una hora para cambiarla.</p>`);
 ui.toca=d=>{
  if(d==='fin')return fin(!mal);
  if(d[0]==='h'){const j=+d[1];r[j]=r[j]?0:1;p();ui.seguido();return document.querySelector(`[data-t=${d}]`).focus({preventScroll:true})}
  if(r.every((v,j)=>v===S[i][2][j])){ui.bien();i++;r=[1,1,1,1];if(i<4)return p(pista(`${GENTE[S[i-1][0]].n}: ${S[i-1][2].every(v=>v)?'pudo ser.':'descartada esa posibilidad: no pudo publicar los cuatro mensajes.'}`));
   return ui.pon(`${titulo('Queda uno','')}${pista('Solo Teo pudo publicar los cuatro mensajes en el momento. Pero hay aplicaciones que publican solas a la hora que les digas, y puede haber gente que no está en tu lista.')}<div class="ops">${B('fin','Apuntarlo como pista, no como prueba','go')}</div>`)}
  mal++;ui.mal();p(pista('Alguna hora no cuadra con lo que cuenta. Repásalas una a una.'));
 };p();
}

/* ---- 8. El careo ---- */
function careo(ui,fin,G,PR){
 const R=[['Yo vendo periódicos y chicles. De esa cuenta no sé nada.',{horas:'Le enseñas la lista de horas. Teo se queda mirándola.|—Bueno… a esas horas estoy aquí, sí.',kiosco:'—Rosario lo dijo aquí, y a los dos minutos estaba publicado. Con las mismas palabras.|Teo baja la vista.',flechas:'—Eulogio solo te enseñó la foto a ti.|Teo se pone rojo.'},'¿Con qué le contestas?'],
  ['Vale, la llevo yo. ¡Pero lo de la fuente lo sabía de buena tinta!',{kiosco:'—Lo comentó Rosario aquí mismo. ¿Ella lo había visto?|—No… Se lo habían contado. Y yo no pregunté más.',calma:'—¿Quién te lo dijo?|Teo tarda en contestar.|—Rosario. Y a ella, otra vecina. No pregunté más.'},'¿De buena tinta? ¿Qué le contestas?'],
  ['¿Y ahora qué vas a poner? ¿Que Brío me pagó para asustar al pueblo? ¡Es mentira!',{contrato:'—Te creo. El contrato es de dos días después.|Teo suelta todo el aire de golpe.',calma:'—No tengo ninguna prueba de eso, así que no lo voy a poner.|Teo suelta todo el aire de golpe.'},'¿Qué le contestas?']];
 let i=0,pac=3,mal=0;
 const tengo=Object.keys(PR).filter(k=>G.pr[k]&&k!=='confesion');
 const ex=[[],[['calma','Preguntarle quién se lo dijo']],[['calma','«No tengo pruebas de eso, así que no lo pondré»'],['acusa','«Todo encaja: Brío ganó dinero con el rumor»']]];
 const p=(msg='')=>ui.pon(`${titulo('Cara a cara con Teo',R[i][2])}<div class="frase"><span class="cara">${cara('teo',pac<2?'mal':'seria')}</span><p>${R[i][0]}</p></div><p class="peq">Paciencia de Teo: <span role="img" aria-label="${pac} de 3">${'●'.repeat(pac)}${'○'.repeat(3-pac)}</span></p>${msg}<div class="ops">${tengo.map(k=>B(k,`<small>Enseñar:</small> ${PR[k].n}`)).join('')}${ex[i].map(([k,t])=>B(k,t)).join('')}</div>`);
 ui.toca=d=>{
  if(d==='sigue'){i++;if(i<3)return p();G.careo=1;return fin(!mal)}
  if(d==='roto'){G.careo=0;return fin(false)}
  if(R[i][1][d]){ui.bien();return ui.pon(`${titulo('Cara a cara con Teo','')}${pista(R[i][1][d])}<div class="ops">${B('sigue','Seguir','go')}</div>`)}
  mal++;pac--;ui.mal();
  if(!pac)return ui.pon(`${titulo('Cara a cara con Teo','')}${pista('—Eso no tiene nada que ver con lo que te he dicho. ¡Ya está bien!')}<div class="ops">${B('roto','Seguir','go')}</div>`);
  p(pista(d==='acusa'?'—¿Encaja? ¡Que les viniera bien no quiere decir que lo hicieran!|Tiene razón. Y se enfada.':'—¿Y eso qué tiene que ver con lo que te acabo de decir?|Se está impacientando.'));
 };p();
}
return{como,tabla,hilo,huella,foto,grafica,horas,careo};
})();
