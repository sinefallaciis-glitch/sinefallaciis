// El grupo del barrio (1-1-2027, en «Tu barrio»): aquí no se busca una trampa en la frase, se COMPRUEBA si es verdad. Tres mensajes, tres comprobaciones cada vez.
// Datos en GRUPO. t = mensaje; pin = primeras impresiones que acertaban (1 buena pinta, 0 mala, 2 no sabría decir); c = comprobaciones: [botón, lo que se encuentra, 2 prueba / 1 pista / 0 no sirve, por qué].
// h = lo que se contesta en el grupo: [texto, 1 si es la buena, qué se contesta]. libre = la buena vale también sin prueba. falta = qué se dice si aún no hay ninguna.
window.GRUPO=[
 {n:'El agua',de:'Un mensaje reenviado',pin:[1],t:'¡¡¡ATENCION!!! MAÑANA JUEVES CORTAN EL AGUA EN LA CALLE DEL OLMO DE 9 A 14. LLENAR CUBOS!!!! PASALO',
  c:[['Fijarme en cómo está escrito','Le faltan tildes y le sobran gritos.',0,'Escribir mal no es mentir. Puede ser un motivo para comprobar, pero no es la respuesta.'],
   ['Buscar el corte en la web de la compañía del agua','Entras con la dirección que viene en el recibo. En «Cortes previstos» pone: mañana, jueves, calle del Olmo, de 9 a 14.',2,'Es quien corta el agua: nadie lo sabe mejor. Y has entrado por tu cuenta, no desde el mensaje.'],
   ['Ver cuánta gente ha puesto un pulgar','Cuarenta y un pulgares y tres caras de susto.',0,'Dice que lo han leído. No dice que lo hayan comprobado.'],
   ['Preguntar a quien lo ha mandado','«Me lo pasó mi cuñada.» ¿Y a la cuñada? «Uf, ni idea.»',0,'Preguntar era buena idea. Esta vez, el hilo se pierde.'],
   ['Salir al portal, por si hay un aviso','Hay un papel de la compañía con el mismo día y las mismas horas. Llamas al número que viene en tu recibo y te lo confirman.',2,'Un papel lo imprime cualquiera. Lo que vale es la llamada, y al número de tu recibo.']],
  h:[['«Es verdad, lo he comprobado: el jueves no habrá agua de 9 a 14»',1],['«Es un bulo. ¿No veis lo mal escrito que está?»',0,'Está escrito fatal, sí. ¿Y eso qué dice del agua?'],['«Esto no hay manera de saberlo»',0,'Claro que la hay. Si es un corte previsto, la compañía lo sabe.']],
  fin:'Chema lo deja en el grupo. El jueves, en la calle del Olmo, todo el mundo tiene un cubo lleno.'},
 {n:'Las farolas',de:'Un vídeo muy bien hecho',pin:[0],dib:1,t:'Las cajitas nuevas de las farolas GRABAN todo lo que dices. Mira esta foto: por dentro llevan un micrófono. Tapa la de tu calle con nuestra pegatina. Solo 12 euros.',
  c:[['Ver el vídeo otra vez, más despacio','La música da todavía más miedo.',0,'Dentro del vídeo solo está lo que el vídeo quiere enseñarte. Para comprobarlo hay que salir.'],
   ['Buscar de dónde sale la foto','Aparece en una tienda de telefonillos. Es un telefonillo por dentro.',2,'La prueba que enseñaban era de otra cosa.'],
   ['Leer los comentarios','«¡Lo sabía!» «A mí me salió un anuncio de zapatillas después de hablar de zapatillas.»',0,'Mucha gente se lo cree, y una casualidad impresiona. Pero nadie cuenta que haya mirado la caja.'],
   ['Mirar quién ha hecho el vídeo','Una tienda. Solo vende pegatinas «antiescucha».',1,'Ganan dinero si te asustas. Eso no demuestra que mientan, pero es un buen motivo para seguir mirando.'],
   ['Buscar qué es la caja','Con el zoom del móvil se lee el modelo. El fabricante explica que es un sensor de luz: enciende la farola cuando oscurece. En su lista de piezas no hay ningún micrófono. El ayuntamiento, que las puso, dice lo mismo.',2,'Has ido a la caja de verdad, no a la del vídeo.']],
  h:[['«Ese vídeo no demuestra que las farolas graben. No compréis la pegatina»',1],['«¡Graban! Se ve en la foto»',0,'Se ve un micrófono. ¿De dónde ha salido la foto? ¿Es de esa caja?'],['«El vídeo es falso, así que en la calle nunca nos graba nadie»',0,'Ahora te has pasado. El vídeo habla de estas farolas. En la puerta del banco hay una cámara, y un cartel que avisa de ella.']],
  falta:'Cierto: el vídeo no demuestra nada. Pero en el grupo hay gente asustada, y van a preguntar qué es esa caja o de dónde sale la foto. Averigua algo más antes de contestar.',
  fin:'Chema escribe la respuesta en el grupo. Alguien contesta: «¿Y ahora qué hago con cuatro pegatinas?».'},
 {n:'La pintada',de:'Un mensaje de Rosa, la del quinto',pin:[0,2],dib:2,libre:1,t:'Ya sabemos quién ha pintado la puerta del garaje: el chico nuevo del tercero. Lo han visto con un espray. Que lo sepa todo el mundo.',
  c:[['Preguntar quién lo vio','Rosa se lo oyó a un vecino. El vecino dice: «Yo vi a alguien con capucha. De espaldas».',2,'«Lo han visto» se ha quedado en una espalda, y ese vecino no sabe de quién era.'],
   ['Mirar qué fotos cuelga el chico','Un perro, una bici y un mural que pintó en su instituto, con permiso.',0,'Ahora parece más culpable, ¿verdad? Cuando ya sospechas de alguien, todo encaja. Pintar un mural no es pintar un garaje.'],
   ['Contar las caras enfadadas','Veintitrés.',0,'Veintitrés personas enfadadas por la pintada. Estar enfadado no es haber visto quién la hizo.'],
   ['Hablar con él, sin acusarle','«¿Yo? El espray es para pintar mi bici. Está abajo, si quieres verla.» La bici está a medio pintar, de verde.',1,'Explica lo del espray. No lo aclara todo, pero era justo preguntarle antes de señalarle.'],
   ['Comparar la firma con otras pintadas','Hay una igual en la calle de al lado, y lleva ahí un año. El chico llegó al barrio hace un mes.',1,'Apunta a otra persona. Seguro, no: una firma se puede copiar.']],
  h:[['«No sabemos quién ha sido. Borro el mensaje: señala a alguien sin pruebas»',1],['«Ha sido él. Si tanta gente lo dice…»',0,'Lo dice mucha gente porque lo ha leído aquí. ¿Alguien le vio la cara?'],['«Está demostrado que no ha sido él»',0,'Tampoco lo sabemos. Y no hace falta: quien acusa es quien tiene que dar pruebas.']],
  fin:'Chema borra el mensaje y escribe a Rosa. Ella tarda un rato en contestar: «Es verdad. Voy a pedirle perdón».'}];
(()=>{
const SIG='<div class="ops"><button class="go" data-r="x">Seguir</button></div>',PIN=[['Mala pinta',0],['Buena pinta',1],['No sabría decir',2]],TIPO=['No servía','Una pista','Una prueba'];
const pila=n=>`<svg class="pila" viewBox="0 0 76 30" role="img" aria-label="Batería: ${n===1?'queda 1 comprobación':`quedan ${n} comprobaciones`}"><rect x="2" y="2" width="64" height="26" rx="6" fill="#fff" stroke="#1d1430" stroke-width="4"/><path d="M71 10V20" stroke="#1d1430" stroke-width="6" stroke-linecap="round"/>${[0,1,2].map(i=>i<n?`<rect x="${7+i*19}" y="7" width="16" height="16" rx="2" fill="${n>1?'#3fae7a':'#e0803a'}"/>`:'').join('')}</svg>`;
// los dibujos de los mensajes: el vídeo de la farola y la pintada
const DIB={1:`<svg class="foto" viewBox="0 0 240 110" role="img" aria-label="Fotograma del vídeo: una farola de noche, con una caja que parece un ojo rojo."><rect width="240" height="110" rx="8" fill="#1a1838"/><path d="M0 110V74H34V58H62V82H96V110ZM168 110V66H196V80H240V110Z" fill="#2b2856"/><path d="M128 110V34Q128 20 110 20H96" fill="none" stroke="#8f93a5" stroke-width="6"/><path d="M78 16H106V26H78Z" fill="#ffe08a"/><path d="M78 26H106L128 92H54Z" fill="#ffe08a" opacity=".22"/><rect x="119" y="42" width="22" height="26" rx="3" fill="#4a4668" stroke="#0e0c24" stroke-width="2"/><circle cx="130" cy="55" r="7" fill="#ff4a3a"/><circle cx="130" cy="55" r="13" fill="none" stroke="#ff4a3a" stroke-width="2" opacity=".6"/><circle cx="130" cy="55" r="20" fill="none" stroke="#ff4a3a" stroke-width="2" opacity=".3"/><path d="M12 99H228" stroke="#8f93a5" stroke-width="4" stroke-linecap="round"/><path d="M12 99H84" stroke="#ff4a3a" stroke-width="4" stroke-linecap="round"/></svg>`,
 2:`<svg class="foto" viewBox="0 0 240 90" role="img" aria-label="La puerta de un garaje con un garabato morado."><rect width="240" height="90" rx="8" fill="#c9a98a"/><path d="M30 90V12H210V90Z" fill="#b9bccb" stroke="#1d1430" stroke-width="3"/><path d="M30 30H210M30 48H210M30 66H210" stroke="#8f93a5" stroke-width="3"/><path d="M62 70Q60 24 78 26T72 52Q96 20 102 34T92 70Q112 30 124 32T118 66Q138 74 142 46T160 30Q176 34 166 52T184 66M58 78Q120 70 188 78" fill="none" stroke="#7a3fb0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
// p: por dónde va (se guarda: si se deja a medias, se sigue por el mismo mensaje). i = mensaje, pin = primeras impresiones, h = lo comprobado, b = batería
RETOS.grupo=async(G,U)=>{
 const p=G.fl.p_grupo=G.fl.p_grupo||{i:0,pin:[],h:[],b:3};
 while(p.i<GRUPO.length){
  const C=GRUPO[p.i],sale='<button class="deja" data-r="fuera">Dejarlo para luego</button>',
   msj=()=>`<p class="etq">Mensaje ${p.i+1} de ${GRUPO.length}</p><p class="quien">${C.de}:</p><div class="dicho pantalla">${C.dib?DIB[C.dib]:''}<p>${C.t}</p></div>`;
  if(p.pin[p.i]===undefined){const r=await U.pide(`${msj()}<h3>Antes de comprobar nada, ¿qué pinta tiene?</h3><div class="ops">${PIN.map(x=>`<button class="sec" data-r="${x[1]}">${x[0]}</button>`).join('')}</div>${sale}`);if(r==='fuera')return false;p.pin[p.i]=+r;U.salva()}
  const no={};let m='';
  while(true){
   const ult=p.h[p.h.length-1],ant=p.h.slice(0,-1);
   const r=await U.pide(`${msj()}${ant.length?`<details><summary>Lo que ya has mirado (${ant.length})</summary><ul class="notas">${ant.map(i=>`<li><b>${C.c[i][0]}.</b> ${C.c[i][1]}</li>`).join('')}</ul></details>`:''}${ult!==undefined?`<p class="resp"><b>${C.c[ult][0]}.</b> ${C.c[ult][1]}</p>`:''}${m}
    <h3>${p.h.length?'¿Y ahora?':'¿Qué compruebas?'}</h3>${p.h.length<C.c.length?pila(p.b):'<p class="peq">Ya lo has mirado todo.</p>'}${p.b?`<div class="ops">${C.c.map((c,i)=>p.h.includes(i)?'':`<button class="azul" data-r="c${i}">${c[0]}</button>`).join('')}</div>`:p.h.length<C.c.length?'<div class="ops"><button class="azul" data-r="carga">Pedirle el cargador a Chema</button></div>':''}${p.h.length?'<div class="ops"><button class="go" data-r="ya">Ya sé qué contestar</button></div>':''}${sale}`);
   m='';
   if(r==='fuera')return false;
   if(r==='carga'){p.b=3;U.salva();U.son('pregunta');m='<p class="nota">Chema te deja el cargador. «Tranquilidad. Mejor tarde que mal.»</p>';continue}
   if(r[0]==='c'){p.h.push(+r.slice(1));p.b--;U.salva();U.son('papel');continue}
   // qué se contesta en el grupo
   const q=await U.pide(`${msj()}<ul class="notas">${p.h.map(i=>`<li>${C.c[i][1]}</li>`).join('')}</ul><h3>¿Qué contesta Chema en el grupo?</h3><div class="ops">${DUELO.baraja([0,1,2]).map(j=>`<button class="sec" data-r="${j}" ${no[j]?'disabled':''}>${C.h[j][0]}</button>`).join('')}<button class="azul" data-r="v">Volver: quiero mirar algo más</button></div>`);
   if(q==='v')continue;
   const h=C.h[+q];
   if(!h[1]){no[q]=1;U.son('mal');m=`<p class="nota mala">${h[2]}</p>`;continue}
   const pr=p.h.some(i=>C.c[i][2]===2);
   if(!pr&&!C.libre){U.son('pregunta');m=`<p class="nota">${C.falta||'Puede ser. Pero si en el grupo preguntan «¿cómo lo sabes?», ¿qué enseñas? Con lo que has mirado, todavía no hay respuesta.'}</p>`;continue}
   U.son('gana');G.aciertos++;G.xp+=15;const vi=p.h;p.i++;p.h=[];p.b=3;U.salva();
   const li=([c,i])=>`<li class="${c[2]?'vale':'piedra'}"><p><b>${TIPO[c[2]]}.</b> ${c[0]}</p>${vi.includes(i)?'':`<p>${c[1]}</p>`}<p>${c[3]}</p></li>`,lis=f=>[2,1,0].flatMap(z=>C.c.map((c,i)=>[c,i]).filter(([c,i])=>c[2]===z&&f(i))).map(li).join(''),no2=lis(i=>!vi.includes(i));
   await U.pide(`<h3>${C.n}: resuelto</h3><p>${C.fin}</p>${!pr?'<p class="nota">No has encontrado ninguna prueba, y no te hacía falta: sin pruebas no se señala a nadie.</p>':''}<h3>De qué servía cada cosa</h3><ul class="sacos">${lis(i=>vi.includes(i))}</ul>${no2?`<details><summary>Lo que no has mirado</summary><ul class="sacos">${no2}</ul></details>`:''}${SIG}`);
   break}
  await U.nivel()}
 const a=GRUPO.filter((C,i)=>C.pin.includes(p.pin[i])).length,duda=p.pin.includes(2);
 G.fl.grupo=1;if(!G.gan.includes('chema'))G.gan.push('chema');U.salva();
 await U.pide(`<p class="etq">Para llevarte fuera del juego</p><h2>Comprobar no es mirar más rato</h2><p>El mensaje del agua parecía un bulo y era verdad. El vídeo de las farolas estaba muy bien hecho y no demostraba nada. ${a===3?'Con la primera impresión acertaste los tres. Otro día puede fallar.':`Con la primera impresión acertaste ${a} de 3. Comprobando, los tres.`}${duda?' Y cuando dijiste «no sabría decir», hiciste bien: para eso se comprueba.':''}</p><ul class="notas"><li><b>Sal del mensaje.</b> Volver a leerlo no lo hace más verdad.</li><li><b>Ve a quien lo sabe de primera mano,</b> y llega por tu cuenta, no por el enlace que te mandan.</li><li><b>Busca de dónde sale la foto.</b> A veces es de otra cosa.</li><li><b>«No lo sé» también es una respuesta.</b> Y si un mensaje señala a alguien sin pruebas, no se reenvía.</li></ul>${SIG}`);
 return true}})();
