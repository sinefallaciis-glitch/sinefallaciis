// Los duelos de «Porquesí». Un turno completo: 1) encontrar el trozo con trampa (o ver que no la hay), 2) ponerle nombre, 3) contestar.
// Para que no se repita siempre lo mismo, solo el primero es completo: después se alternan nombrar y contestar, y con los vecinos entran las rondas cortas de rondas.js.
window.DUELO=(()=>{
const baraja=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
const flojo=(G,k)=>{const f=G.fal[k]||{ok:0,mal:0};return (f.mal+1)/(f.ok+f.mal+1.5)};
// Qué argumento toca: primero lo nuevo de este duelo; en medio, repaso de lo que peor se da y argumentos sin trampa.
function mazo(c,G,zona){
 if(c.jefe)return[...JEFES[c.jefe]];if(c.caso)return[...HOY[c.caso]];
 if(c.espejo){const p=Object.keys(G.fal).filter(k=>FAL[k]).sort((a,b)=>flojo(G,b)-flojo(G,a)).slice(0,2),ex=p.map(k=>toma(ARG.filter(a=>a.f===k),G));const l=[...ESPEJO];l.splice(2,0,ex[0]);l.splice(4,0,ex[1]);return l.filter(Boolean)}
 return null}
function toma(l,G){const lib=l.filter(a=>!G.usados.includes(ARG.indexOf(a))),q=(lib.length?lib:l),a=q[Math.random()*q.length|0];if(a)G.usados.push(ARG.indexOf(a));return a}
function siguiente(st,c,G,zi,U){
 if(st.mazo){if(!st.mazo.length)st.mazo=st.fallados.length?st.fallados.splice(0):baraja(st.todo);return st.mazo.shift()}
 const t=st.turno,pr=()=>toma(ARG.filter(a=>c.pool.includes(a.f)),G),li=()=>toma(ARG.filter(a=>a.f===null&&a.z===zi),G),re=()=>{const o=(c.rep||[]).filter(k=>G.fal[k]).sort((a,b)=>flojo(G,b)-flojo(G,a));return o.length?toma(ARG.filter(a=>a.f===o[0]),G):null};
 if(!st.plan)st.plan=zi?['p',...baraja(['frase','arregla','pareja']).slice(0,2),'r','l','frase']:['p','frase','p','arregla'];
 const q=st.plan[t%st.plan.length],k=c.pool[0],sin=l=>l.filter(a=>!a.g);
 if(q==='frase')return{ronda:RONDAS.frase(k,G,U)};if(q==='arregla'){const r=RONDAS.arregla(k);return{ronda:r||RONDAS.frase(k,G,U)}}
 if(q==='pareja'){const b=toma(sin(ARG.filter(a=>a.f===null&&a.z===zi)),G),a=toma(sin(ARG.filter(a=>a.f===k)),G);if(a&&b)return{ronda:RONDAS.pareja(k,a,b)}}
 return(q==='l'?li():q==='r'?re():null)||pr()}

async function jugar(c,quien,G,zona,U){
 const zi={mercado:1,bosque:2,castillo:3,puerto:4,molino:5}[zona]||0,max=100+G.mej.clar*20,reto=G.modo==='reto',ESC=U.escena;
 const st={turno:0,mazo:mazo(c,G,zona),fallados:[],vistos:[]};st.todo=st.mazo&&[...st.mazo];
 let conv=c.conv,clar=max,car=3+G.mej.preg,racha=0,xp=0;
 const info=k=>FAL[k]||SES[k],conocidas=()=>c.espejo?Object.keys(SES):Object.keys(G.fal).filter(k=>FAL[k]);
 ESC.abre({quien,bicho:c.jefe||(c.caso?'movil':c.espejo?'reflejo':c.pool[0]),zona:c.fondo||zona});
 const barras=()=>U.barras({quien:c.nom||quien.n,que:c.nom?'fuerza':'convicción',conv:Math.max(0,conv),convMax:c.conv,clar:Math.max(0,clar),clarMax:max,car});
 // En los casos de hoy (c.nom) los mensajes cuentan una historia: lo fallado vuelve antes del último, y se gana al resolverlos todos.
 const vuelve=a=>{if(!c.nom)st.fallados.push(a);else st.mazo.splice(Math.max(0,st.mazo.length-1),0,a)};
 const pega=n=>{conv=c.nom?Math.max(8,conv-n):conv-n;ESC.golpe(n);U.son('golpe');barras()},pierde=n=>{n=reto?n:Math.round(n*.85);clar-=n;G.fallos++;racha=0;ESC.herida(n);U.son('mal');barras()};
 const carta=k=>`<span class="cara">${U.cara(k)}</span>`;
 const ficha=k=>{const f=info(k);return `<div class="nueva">${FAL[k]?U.cara(k,'g'):''}<div><p class="etq">${FAL[k]?'Falacia':'Sesgo'}</p><h2>${f.n}${f.l?` <small>(${f.l})</small>`:''}</h2><p><b>${f.d}</b></p></div></div>${f.s?`<p>${U.tilin} <b>Cómo pillarla:</b> ${f.s}</p>`:''}<p><b>Cómo contestar:</b> ${f.a}</p>`};
 barras();
 while(conv>0&&clar>0){
  if(c.nom&&!st.mazo.length){conv=0;barras();break}
  const a=siguiente(st,c,G,zi,U);
  if(a.ronda){st.turno++;const R=a.ronda;ESC.habla();const b=R.bien;const r=await U.pide(R.html);const si=b(r);
   if(si){G.aciertos++;xp+=10;racha++;pega(32+Math.min(racha,3)*4)}else pierde(10);
   if(R.k&&G.fal[R.k])G.fal[R.k][si?'ok':'mal']++;
   await U.pide(`<div class="fin ${si?'bien':'regular'}"><h3>${si?(racha>1?`¡Eso es! ${racha} seguidas`:'¡Eso es!'):'Esa no. Era esta:'}</h3>${R.fin(r)}</div><div class="ops"><button class="go" data-r="x">Seguir</button></div>`);continue}
  const rep=c.nom&&st.vistos.includes(a);st.vistos.push(a);st.turno++;
  let extra='',dato='',graf=a.g,fuera=-1,menos=false,sinFloja=false,fallo=0,msg='',err=0,aviso=0,duda=0,ok=null;if(rep)msg='<p class="nota suave">Volvemos a uno que se te atragantó.</p>';if(c.caso)ESC.bicho('movil');ESC.habla();
  const razones=(vivas=true,marca=[])=>`<p class="quien">${rep?'Repaso. ':''}${a.de||(c.espejo?'Tu reflejo piensa':quien.n+' dice')}:</p>${graf?GRAF(graf):''}<div class="dicho ${a.de?'pantalla':''}">${a.t.map((t,i)=>vivas?`<button class="trozo" data-r="t${i}" ${i===fuera?'disabled':''}>${t}</button>`:`<span class="trozo ${marca.includes(i)?'mal':''}">${t}</span>`).join(' ')}</div>${vivas?extra+dato:''}`;
  const dice=()=>a.p.replace('__CIEGO__',G.inicio==='menos'?`Al empezar dijiste que caes en menos trampas que la mayoría. ${G.fallos?`Hoy has fallado ${G.fallos} veces.`:'Hoy no has fallado ni una vez. Eso no quiere decir que no falles nunca.'}`:G.fallos?`Bueno… hoy he fallado ${G.fallos} veces. Pero eso no cuenta, ¿no?`:'Hoy no he fallado ni una vez. Así que no fallo nunca, ¿no?');
  /* 1. ¿dónde está la trampa? */
  while(ok===null){
   const r=await U.pide(`${razones()}${msg}<p class="peq">Toca el trozo donde está la trampa.</p><div class="ops"><button class="sec" data-r="no">No veo trampa: tiene razón</button></div>
   <div class="preg"><p class="peq">${car?`¿Te atascas? Te ${car===1?'queda 1 pista':`quedan ${car} pistas`} en este duelo:`:'No te quedan pistas en este duelo.'}</p>${PREG.slice(0,G.trozos+1).map((p,i)=>`<button class="azul" data-r="q${i}" ${!car||(i===0&&extra)||(i===1&&menos)||(i===2&&fuera>=0)||(i===3&&duda)?'disabled':''}>${p.n}</button>`).join('')}</div>`);
   msg='';
   if(r[0]==='q'){car--;barras();U.son('pregunta');ESC.tilin();const q=+r[1];
    if(q===0){const pt=dice();extra=`<p class="resp"><b>${a.de?'¿Cómo lo sabemos?':'¿Cómo lo sabes?'}</b> ${pt}</p>`}
    if(q===1){menos=true;if(a.c)dato=`<p class="resp"><b>¿Comparado con qué?</b> ${a.c}</p>${a.g2?GRAF(a.g2):''}`;msg=`<p class="nota">${a.c?'Y si':'Si'} hay que ponerle nombre, habrá dos cartas menos entre las que elegir.</p>`}
    if(q===2){const l=a.t.map((_,i)=>i).filter(i=>!(a.k||[]).includes(i));if(l.length&&(a.f||Math.random()<.8))fuera=l[Math.random()*l.length|0];else fuera=9;sinFloja=true;msg=`<p class="nota">${fuera<9?'El trozo gris queda descartado.':'Ningún trozo se puede descartar.'} Y si toca contestar, habrá una mala respuesta menos.</p>`}
    if(q===3){duda=1;msg=`<p class="nota">${a.f?'Hay trampa: con esas razones no basta.':'Aquí no hay trampa: tiene razón.'}</p>`}
    continue}
   if(r==='no'){
    if(!a.f){ok='limpia';break}
    pierde(12);err++;fallo++;msg=`<p class="nota mala">Tiene trampa. Vuelve a leerlo: ¿qué trozo no se sostiene?</p>`;continue}
   const i=+r[1];
   if(!a.f){pierde(12);ok='injusto';break}
   if(a.k.includes(i)){ok='si';break}
   // en la falacia de la falacia, el trozo citado suele llevar otra trampa de verdad: el primer toque ahí no cuenta como fallo
   if(a.f==='falacia'&&!aviso){aviso=1;U.son('pregunta');msg='<p class="nota">Puede que ahí haya una mala razón. Pero buscamos la trampa de quien habla ahora: ¿qué da por hecho sin haberlo mirado?</p>';continue}
   fallo++;err++;pierde(6);
   if(fallo>1){ok='si';msg=`<p class="nota">La trampa estaba aquí: «${a.t[a.k[a.k.length-1]]}»</p>`;break}
   msg=a.f==='falacia'?'<p class="nota mala">Esa no es la que buscamos. Mira qué conclusión saca quien habla.</p>':'<p class="nota mala">Por ahí no se cuela. Busca el salto: la razón que no sostiene lo que se quiere demostrar.</p>'}
  if(a.g2)graf=a.g2;
  if(ok==='limpia'||ok==='injusto'){
   const b=ok==='limpia';if(b){G.aciertos++;xp+=12;racha++;pega(30+Math.min(racha,3)*4)}else vuelve(a);
   const L=G.limpias=G.limpias||{ok:0,mal:0};b?L.ok++:L.mal++;
   await U.pide(`${razones(false)}<div class="fin ${b?'bien':'regular'}"><h3>${b?'Bien visto: tiene razón':'Aquí no había trampa'}</h3><p>${a.e}</p>${b?'<p class="peq">Dar la razón a quien la tiene también gana duelos.</p>':'<p class="peq">Ver trampas por todas partes también es equivocarse.</p>'}</div><div class="ops"><button class="go" data-r="x">Seguir</button></div>`);continue}
  if(!err){pega(9);xp+=4}
  /* 2. ¿cómo se llama? (el primer turno es completo; luego se alterna con contestar, y lo que ya se reconoce bien no se vuelve a preguntar) */
  const k=a.f,bolsa=FAL[k]?G.fal:G.ses,sabe=bolsa[k]&&bolsa[k].ok>3&&bolsa[k].ok>bolsa[k].mal*2,nom=!rep&&!sabe&&(!st.pasos||st.pasos%2===1),con=!st.pasos||!nom;let dicho='';st.pasos=(st.pasos||0)+1;ESC.bicho(FAL[k]?k:null);
  if(!bolsa[k]){bolsa[k]={ok:0,mal:0};U.son('nuevo');xp+=8;
   await U.pide(`${msg}<p class="etq">${FAL[k]?'¡Bicho nuevo: '+FAL[k].b+'!':'¡Sesgo nuevo!'}</p>${ficha(k)}<div class="ops"><button class="go" data-r="x">Al cuaderno</button></div>`);
  }else if(!nom)dicho=`<p class="nota suave"><b>${info(k).n}.</b> ${info(k).d}</p>`;
  else if(conocidas().length>1){
   const esF=!!FAL[k],pos=(esF?Object.keys(G.fal).filter(x=>FAL[x]):Object.keys(SES)).filter(x=>x!==k&&![...(a.x||[]),...(PARECEN[k]||[])].includes(x)),n=Math.max(1,Math.min(pos.length,(reto?4:3)-(menos?2:0))),op=baraja([k,...baraja(pos).slice(0,n)]);
   const r=await U.pide(`${razones(false,a.k)}${msg}<h3>¿Qué trampa es?</h3><div class="cartas">${op.map(x=>`<button class="carta" data-r="${x}">${FAL[x]?carta(x):''}<span><b>${info(x).n}</b>${reto?'':`<small>${info(x).d}</small>`}</span></button>`).join('')}</div>`);
   if(r===k){bolsa[k].ok++;G.aciertos++;xp+=8;pega(12)}else{bolsa[k].mal++;err++;pierde(10);
    await U.pide(`${razones(false,a.k)}<div class="fin regular"><h3>Se parece, pero no</h3><p><b>${info(r).n}:</b> ${info(r).d}</p><p><b>Lo de aquí es «${info(k).n}»:</b> ${info(k).d}</p></div><div class="ops"><button class="go" data-r="x">Entendido</button></div>`)}
  }
  if(clar<=0)break;
  if(!con){if(!err){racha++;pega(18)}if(err&&st.mazo)vuelve(a);await U.pide(`${razones(false,a.k)}<div class="fin ${err?'regular':'bien'}"><h3>${err?'Desmontada':racha>1?`¡Limpio! ${racha} seguidas`:'¡Limpio!'}</h3><p>${a.e}</p></div><div class="ops"><button class="go" data-r="x">Seguir</button></div>`);continue}
  /* 3. ¿qué contestas? */
  const rs=baraja([['b',a.r[0]],['t',a.r[1][0]],...(sinFloja?[]:[['f',a.r[2]]])]);
  const r=await U.pide(`${razones(false,a.k)}${msg}${dicho}<p class="resp">${a.de?'Miras un poco más.':'Y añade:'} ${dice()}</p><h3>¿Qué contestas?</h3><div class="ops">${rs.map(([z,t])=>`<button class="sec" data-r="${z}">${t}</button>`).join('')}</div>`);
  let h;
  if(r==='b'){G.aciertos++;xp+=6;if(!err)racha++;pega((nom?14:26)+(racha>1?Math.min(racha,4)*3:0));h=`<h3>${err?'Desmontada':racha>1?`¡Limpio! ${racha} seguidas`:'¡Limpio!'}</h3><p>${a.e}</p>`}
  else if(r==='t'){err++;pierde(12);const f=FAL[a.r[1][1]];h=`<h3>¡Ay! Te ha salido una trampa a ti</h3><p><b>${f.n}:</b> ${f.d}</p><p>Habría servido: ${a.r[0]}</p><p class="peq">${a.e}</p>`}
  else{err++;pierde(5);h=`<h3>Eso deja la trampa en pie</h3><p>No es mala frase, pero la trampa sigue ahí. Habría servido: ${a.r[0]}</p><p class="peq">${a.e}</p>`}
  if(err&&st.mazo)vuelve(a);
  await U.pide(`${razones(false,a.k)}<div class="fin ${r==='b'?'bien':'regular'}">${h}</div><div class="ops"><button class="go" data-r="x">Seguir</button></div>`);
 }
 const gana=conv<=0;G.xp+=xp;
 if(gana){const mon=c.nom?0:c.jefe?25:c.espejo?0:10;G.monedas+=mon;if(!G.gan.includes(c.id))G.gan.push(c.id);ESC.vence();U.son('gana');
  const k=c.pool&&c.pool[0],l=c.jefe||c.caso?[...new Set((JEFES[c.jefe]||HOY[c.caso]).map(a=>a.f).filter(Boolean))]:null;
  await U.pide(`<h2>${c.caso?'¡Caso resuelto!':c.jefe||c.espejo?'¡Duelo ganado!':'¡Fuera, bicho!'}</h2>${mon?`<p>+${mon} monedas · +${xp} de experiencia</p>`:`<p>+${xp} de experiencia</p>`}${k?`<div class="real"><p class="etq">Fuera de Porquesí</p><p><b>${FAL[k].n}.</b> ${FAL[k].v}</p></div>`:l?`<p>${c.caso?'Lo que había detrás: ':'Venían mezcladas: '}${l.map(x=>'«'+FAL[x].n+'»').join(', ')}.</p>`:''}<div class="ops"><button class="go" data-r="x">Seguir</button></div>`);
  await U.nivel()}
 else{ESC.pierde();const p=Object.keys(G.fal).filter(k=>FAL[k]&&G.fal[k].mal).sort((a,b)=>flojo(G,b)-flojo(G,a))[0];
  const r=await U.pide(`<h2>Te has hecho un lío</h2><p>${U.tilin} No pasa nada. Pensar cansa. Respira y vuelve cuando quieras: lo aprendido no se pierde.</p>${p?`<div class="real"><p class="etq">La que más se te resiste</p><p><b>${FAL[p].n}.</b> ${FAL[p].s}</p></div>`:''}<div class="ops"><button class="go" data-r="otra">Intentarlo otra vez</button><button class="sec" data-r="x">Dejarlo por ahora</button></div>`);
  if(r==='otra'){ESC.cierra();return jugar(c,quien,G,zona,U)}}
 ESC.cierra();U.barras(null);return gana}
return{jugar,baraja}})();
