// Motor de «Se dice, se comenta»: mapa, conversaciones, subniveles, portada, consecuencias y partida guardada.
// Los capítulos están en caso1.js, caso2.js…; los dibujos, en arte.js; los subniveles, en subniveles.js. Ver LEEME.md.
(()=>{
const $=id=>document.getElementById(id),{persona,GENTE,E}=ARTE;
const CALMA=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
/* ---------- sonido ---------- */
let son=lee('sdsc-sonido',true)!==false;
const A=(window.Sonido||(()=>new Proxy({},{get:()=>()=>{}})))(()=>son,['nota','gana','toca','papel','lapiz','tic']);
const S={toca:()=>A.suena('toca',{v:.35}),papel:()=>A.suena('papel',{v:.7}),bien:()=>A.nota([523,784]),mal:()=>A.nota([330,262],.14,.3),movil:()=>A.nota([880,660,880],.09,.3),gana:A.gana};
const pinSon=()=>$('bson').setAttribute('aria-pressed',son);
$('bson').onclick=()=>{son=!son;guarda('sdsc-sonido',son);pinSon();S.toca()};pinSon();
/* ---------- estado y partidas ---------- */
// G es la partida entera. Solo se guarda en momentos tranquilos (mapa, lugar, portada…): si se cierra a mitad de una
// conversación, se vuelve al momento anterior, con la pista sin gastar.
let G=null,hueco=0,puedeGuardar=guarda('sdsc-prueba',1),C=null;
const V=1,CLAVE=i=>'sdsc-partida-'+i;
const nueva=()=>({v:V,caso:0,fase:'intro',lugar:null,h:0,conf:50,lect:40,olf:0,pr:{},fl:{},rel:{paqui:0,eulogio:0},vis:{},tools:{},pub:[],ms:0});
let reloj=Date.now();
const MEM={}; // copia por si el navegador no deja guardar: al menos dura mientras no se cierre
const salva=()=>{const t=Date.now();G.ms+=Math.min(t-reloj,18e4);reloj=t;MEM[hueco]=JSON.stringify({G});puedeGuardar=guarda(CLAVE(hueco),{fecha:t,G})};
const partida=i=>{const p=lee(CLAVE(i),null)||(MEM[i]?JSON.parse(MEM[i]):null);return p&&p.G&&p.G.v===V&&CASOS[p.G.caso]?p:null};
const lim=n=>Math.max(0,Math.min(100,n));
const TOOLS={visto:['¿Lo viste o te lo contaron?','/falacias/carga-de-la-prueba/','Quien afirma algo tiene que poder decir cómo lo sabe'],comparar:['Mira también a los que no','/falacias/causa-falsa/','Que algo pase antes no quiere decir que sea la causa'],hilo:['Tira del hilo hasta el primero','/falacias/apelacion-a-la-mayoria/','Que lo repita mucha gente no lo hace verdad'],foto:['Compáralo con algo que conozcas','/recursos/tres-preguntas-antes-de-compartir/','Y antes de compartir una foto, hazte estas tres preguntas'],eje:['Mira en qué número empieza el eje','/sesgos/efecto-de-encuadre/','El mismo dato, contado de otra forma'],conviene:['Que le convenga no prueba que lo hiciera','/falacias/non-sequitur/','Cuando la conclusión no sale de lo que se ha dicho']};
/* ---------- pantalla ---------- */
let pausa=0;
const raya=h=>h.replace(/—(?=[\p{L}¡¿«])/gu,'—\u2060').replace(/(\S)—(?=[.,:])/g,'$1\u2060—');
function panel(h,tras){pausa=performance.now()+350;$('panel').innerHTML=raya(h);tras&&tras();$('panel').scrollTop=0;$('panel').focus({preventScroll:true});scrollTo({top:0,behavior:'auto'})}
// El cuaderno solo se abre en el mapa o en un lugar: a mitad de una conversación se perdería la pista.
const modo=m=>{document.body.dataset.modo=m;$('bcua').hidden=!['mapa','lugar'].includes(m)};
const escena=(e,q)=>{$('esc').innerHTML=(E[e]||E.redaccion)(G)+(q?(()=>{const [k,b]=q.split(':');return `<g class="entra"><ellipse cx="200" cy="312" rx="150" ry="34" fill="#0003"/>${persona(k,200,212,2.05,b||'normal')}</g>`})():'')};
const puntos=h=>{$('puntos').innerHTML=h||''};
const texto=l=>l.map(t=>{const m=t.match(/^([a-z]+):(.*)$/s);return m&&GENTE[m[1]]?`<p class="dice"><b>${GENTE[m[1]].n}</b>${m[2]}</p>`:`<p>${t}</p>`}).join('');
const llama=(f)=>typeof f==='function'?f(G):f;
function barra(){
 $('medidas').hidden=!G;
 if(!G)return;
 $('mconf').style.width=G.conf+'%';$('mlect').style.width=G.lect+'%';$('medidas').setAttribute('aria-label',`Confianza ${G.conf} de 100. Lectores ${G.lect} de 100.`);
}
const fichas=()=>{const q=C.horas-G.h;return `<span class="pistas" role="img" aria-label="Te quedan ${q} pistas de ${C.horas}">${Array.from({length:C.horas},(_,i)=>`<i class="${i<q?'si':''}"></i>`).join('')}</span>`};
/* ---------- menú y partidas ---------- */
function menu(){
 G=null;C=null;modo('menu');barra();puntos();$('esc').innerHTML=E.noche()+`${persona('reme',92,268,1.5,'seria')}${persona('teo',310,268,1.5,'habla')}<g><path d="M132 70H268Q280 70 280 82V124Q280 136 268 136H222L200 158L192 136H132Q120 136 120 124V82Q120 70 132 70Z" fill="#fff"/><text x="200" y="112" text-anchor="middle" font-size="21" font-weight="800" font-family="Georgia,serif" fill="#c8322b">¡¡Dicen que…!!</text></g>`;
 const min=ms=>Math.max(1,Math.round(ms/6e4));
 panel(`<h1>Se dice, se comenta</h1><p>Trabajas en el periódico de un pueblo donde los rumores corren más que las noticias. Investiga, decide qué publicas y aguanta lo que venga después.</p>
 <div class="huecos">${[1,2,3].map(i=>{const p=partida(i);return p?`<div class="hueco"><button class="go" data-m="sigue" data-i="${i}"><b>Partida ${i}</b><small>${p.G.fase==='fin'?'Terminada':`Capítulo ${p.G.caso+1}: ${CASOS[p.G.caso].n}`} · ${min(p.G.ms)} min</small></button><button class="borra" data-m="borra" data-i="${i}" aria-label="Borrar la partida ${i}">Borrar</button></div>`:`<div class="hueco"><button class="sec" data-m="nueva" data-i="${i}"><b>Partida ${i}</b><small>Empezar de cero</small></button></div>`}).join('')}</div>
 <p class="peq">Tres capítulos, unos 30 minutos por partida. ${puedeGuardar?'Se guarda sola en este dispositivo: puedes dejarla y seguir otro día.':'<b>Este navegador no deja guardar:</b> si cierras el juego, se pierde la partida.'}</p>`);
}
function borrar(i){panel(`<h2>¿Borrar la partida ${i}?</h2><p>No se puede deshacer.</p><div class="ops"><button class="go" data-m="menu">No, conservarla</button><button class="sec" data-m="borrasi" data-i="${i}">Sí, borrarla</button></div>`)}
function carga(i,p){hueco=i;G=p?{...nueva(),...p.G}:nueva();reloj=Date.now();C=CASOS[G.caso];
 try{({intro,mapa,lugar:()=>C.lugares[G.lugar]?trasPista():mapa(),portada:cierre,manana,balance,fin:final}[G.fase]||mapa)()}catch{mapa()}}
/* ---------- secuencias (principio de capítulo y consecuencias) ---------- */
let tras=null,cola=[];
function escenas(l,fin){cola=[...l];tras=fin;siguiente()}
function siguiente(){
 const x=cola.shift();if(!x)return tras();
 modo('charla');puntos();aplica(x);escena(x.e||'redaccion',x.q||quien(x));barra();if(x.movil)S.movil();
 const o=llama(x.o);
 panel(`${x.movil?movil(x.movil):''}${texto(llama(x.l)||[])}<div class="ops">${o?o.map((q,i)=>`<button class="sec" data-e="${q[1]}">${q[0]}</button>`).join(''):'<button class="go" data-m="sig">Seguir</button>'}</div>`);
}
const quien=x=>{const p=(llama(x.l)||[]).map(t=>t.match(/^([a-z]+):/)).find(m=>m&&GENTE[m[1]]);return p?p[1]:null};
const movil=t=>`<div class="movil"><b>Al Minuto</b><span>${t}</span></div>`;
function aplica(n){
 if(n.c)G.conf=lim(G.conf+n.c);if(n.k)G.lect=lim(G.lect+n.k);
 Object.assign(G.fl,n.f||{},n.fl||{});if(n.rel)G.rel[n.rel[0]]=(G.rel[n.rel[0]]||0)+n.rel[1];if(n.est)G.olf++;
}
function intro(){
 G.fase='intro';salva();modo('capitulo');puntos();barra();escena('mapa');
 panel(`<p class="etq">Capítulo ${C.id}</p><h1>${C.n}</h1><p>${C.lema}</p><div class="ops"><button class="go" data-m="empieza">Empezar</button><button class="sec" data-m="menu">Guardar y salir al menú</button></div>`);
}
/* ---------- el mapa y los lugares ---------- */
const abierto=l=>!l.si||l.si(G);
const libres=k=>{const l=C.lugares[k];return [...(l.g||[]).map(x=>[x[3],x[4]]),...(l.c||[]).filter(x=>!x[5]||x[5](G)).map(x=>[x[3],x[4]])].filter(([n])=>n!=='reme'&&!G.vis[n]).length};
function mapa(){
 G.fase='mapa';G.lugar=null;salva();modo('mapa');barra();escena('mapa');
 if(G.h>=C.horas)return finHoras();
 puntos(Object.entries(C.lugares).map(([k,l])=>`<button class="punto ${abierto(l)&&libres(k)?'':'ya'}" style="left:${l.x}%;top:${l.y}%" data-l="${k}">${l.n}</button>`).join(''));
 panel(`<p class="etq">Capítulo ${C.id}: ${C.n}</p><h2>${C.cierre}</h2><p>Pistas que te da tiempo a seguir: ${fichas()}</p><p class="peq">Toca un sitio del mapa. Moverse no gasta pistas; hablar o investigar, sí. En el cuaderno está todo lo que averiguas.</p><div class="ops"><button class="sec" data-m="cierre">Cerrar ya la edición y publicar</button><button class="sec" data-m="menu">Guardar y salir al menú</button></div>`);
}
function finHoras(){
 const vuelve=C.lugares.redaccion.c&&C.lugares.redaccion.c.some(x=>x[4]===0&&x[5]&&x[5](G));
 puntos();escena('redaccion','reme');
 panel(`${texto(['reme:Se acabó el día. Trae ese cuaderno.'])}${vuelve?'<p>Antes de cerrar, todavía puedes usar lo que has traído.</p>':''}<div class="ops">${vuelve?'<button class="go" data-n="medir" data-lug="redaccion">Medir la foto</button>':''}<button class="${vuelve?'sec':'go'}" data-m="cierre">Preparar la portada</button>${G.olf>=4&&!G.vis.extra&&Object.keys(C.lugares).some(k=>abierto(C.lugares[k])&&libres(k))?'<button class="sec" data-m="extra">Una pista más<small>Usas 4 puntos de olfato: hueles que falta algo</small></button>':''}<button class="sec" data-m="menu">Guardar y salir al menú</button></div>`);
}
function lugar(k){
 const l=C.lugares[k];
 if(!abierto(l)){modo('charla');puntos();escena(l.e);return panel(`<h2>${l.n}</h2><p>${l.no}</p><div class="ops"><button class="go" data-m="mapa">Volver al mapa</button></div>`)}
 G.fase='lugar';G.lugar=k;salva();
 if(G.h>=C.horas)return mapa();
 modo('lugar');barra();
 $('esc').innerHTML=E[l.e](G)+(l.g||[]).map(([q,x,y,,,s])=>persona(q,x,y,(s||1)*1.1)).join('');
 puntos([...(l.g||[]).map(([q,x,y,n,h,s])=>[GENTE[q].n,x/4,Math.min(88,y/3+(s?4:9)),n]),...(l.c||[]).filter(x=>!x[5]||x[5](G)).map(x=>x.slice(0,4))].map(([t,x,y,n])=>`<button class="punto ${G.vis[n]?'ya':''}" style="left:${x}%;top:${y}%" data-n="${n}">${t}${G.vis[n]?'<i role="img" aria-label=" (hecho)">✓</i>':''}</button>`).join(''));
 panel(`<h2>${l.n}</h2>${(l.g||[]).length?`<p>${l.g.map(([q])=>`<b>${GENTE[q].n}</b>, ${GENTE[q].r[0].toLowerCase()+GENTE[q].r.slice(1)}`).join(' · ')}</p>`:''}<p>Pistas: ${fichas()}</p><p class="peq">Toca a una persona o una cosa del dibujo.</p><div class="ops"><button class="go" data-m="mapa">Volver al mapa</button></div>`);
}
/* ---------- conversaciones ---------- */
const coste=n=>{for(const l of Object.values(C.lugares))for(const x of [...(l.g||[]),...(l.c||[])])if(x[3]===n)return x[4];return 0};
function entra(n){
 if(G.vis[n]){S.toca();const l=C.lugares[G.lugar];puntos();const p=(l.g||[]).find(x=>x[3]===n);modo('charla');escena(l.e,p&&p[0]);return panel(`<p>${p?`Ya has hablado con ${GENTE[p[0]].n}. Lo que te dijo está en tu cuaderno.`:'Eso ya lo has mirado. Está en tu cuaderno.'}</p><div class="ops"><button class="go" data-m="lugar">Seguir</button></div>`)}
 if(n!=='reme'){G.vis[n]=1;G.h+=coste(n)}
 nodo(n);
}
let actual=null;
function nodo(k){
 if(k==='@lugar')return trasPista();
 if(k==='@mapa')return mapa();
 if(k==='@cierre')return cierre();
 const n=C.nodos[k];actual=k;aplica(n);
 if(n.libera){delete G.vis[n.libera];G.h=Math.max(0,G.h-coste(n.libera))}
 const pr=[].concat(n.da||[]).filter(p=>!G.pr[p]);pr.forEach(p=>{G.pr[p]=1});
 const t=n.tool&&!G.tools[n.tool]?n.tool:null;if(t)G.tools[t]=1;
 modo('charla');puntos();barra();escena(n.e||(G.lugar?C.lugares[G.lugar].e:'redaccion'),n.q);
 pr.length||t?S.papel():S.toca();
 const o=llama(n.o),ir=llama(n.ir);
 panel(`${texto(llama(n.l))}${pr.map(p=>`<p class="apunta"><b>Al cuaderno:</b> ${C.pruebas[p].t}</p>`).join('')}${t?`<p class="tool"><b>Herramienta nueva:</b> ${TOOLS[t][0]}</p>`:''}
 <div class="ops">${o?o.map(q=>`<button class="sec" data-o="${q[1]}">${q[0]}</button>`).join(''):`<button class="go" data-o="${n.sub?'@sub':ir||'@lugar'}">${n.sub?'Vamos a ello':'Seguir'}</button>`}</div>`);
}
const UI={pon(h,t){panel(h,t);$('panel').querySelector('.aviso')?.scrollIntoView({block:'nearest'})},bien:S.bien,mal:S.mal,toca:null,seguido(){pausa=0}};
function sub(){
 const n=C.nodos[actual];modo('sub');puntos();
 SUB[n.sub](UI,limpio=>{UI.toca=null;if(limpio)G.olf++;nodo(llama(n.ir))},G,C.pruebas);
}
// Al acabar una pista: aviso de «Al Minuto», decisión de mitad de capítulo o vuelta al sitio.
function trasPista(){
 if(G.lugar){G.fase='lugar';salva()}
 if(!G.vis.avance&&G.h>=C.medio&&actual!=='reme'){G.vis.avance=1;return nodo('avance')}
 const a=C.avisos&&C.avisos[G.h];
 if(a&&!G.vis['av'+G.h]){G.vis['av'+G.h]=1;modo('charla');escena('noche');S.movil();return panel(`<p>Te vibra el bolsillo.</p>${movil(a)}<div class="ops"><button class="go" data-m="lugar">Guardar el móvil</button></div>`)}
 G.lugar?lugar(G.lugar):mapa();
}
/* ---------- cuaderno ---------- */
function cuaderno(){
 S.papel();modo('charla');puntos();escena('redaccion');
 const p=Object.keys(C.pruebas).filter(k=>G.pr[k]),t=Object.keys(G.tools);
 panel(`<h2>Tu cuaderno</h2>${p.length?`<ul class="notas">${p.map(k=>`<li><b>${C.pruebas[k].n}.</b> ${C.pruebas[k].t}</li>`).join('')}</ul>`:'<p>Todavía está en blanco. Habla con alguien.</p>'}${t.length?`<h3>Herramientas</h3><ul class="notas tools">${t.map(k=>`<li>${TOOLS[k][0]}</li>`).join('')}</ul>`:''}<div class="ops"><button class="go" data-m="cierracua">Cerrar el cuaderno</button></div>`);
}
/* ---------- la portada ---------- */
let tit=null,sel=[];
function cierre(){G.fase='portada';salva();barra();tit=null;sel=[];titulares()}
function titulares(){
 modo('sub');puntos();S.papel();
 const l=C.titulares.filter(t=>(!t.necesita||[].concat(t.necesita).some(k=>G.pr[k]))&&!(t.sin&&G.pr[t.sin])),ap=Object.keys(C.pruebas).filter(k=>G.pr[k]),q=C.horas-G.h;
 panel(`<p class="etq">La portada · 1 de 2</p><h2>¿Qué titular pones?</h2><p class="peq">Elige uno que puedas sostener con lo que has averiguado.</p>${ap.length?`<details class="apu"><summary>Repasar tus apuntes (${ap.length})</summary><ul class="notas">${ap.map(k=>`<li><b>${C.pruebas[k].n}.</b> ${C.pruebas[k].t}</li>`).join('')}</ul></details>`:''}<div class="ops tits">${l.map(t=>`<button class="sec" data-tit="${t.id}"><b>${t.t}</b><small>${t.b}</small></button>`).join('')}</div>${q>0?`<div class="ops"><button class="go" data-m="mapa">Seguir investigando (${q===1?'te queda 1 pista':`te quedan ${q} pistas`})</button></div>`:''}`);
}
function apoyos(foco){
 const p=Object.keys(C.pruebas).filter(k=>G.pr[k]);
 panel(`<p class="etq">La portada · 2 de 2</p><h2>${tit.t}</h2><p>¿En qué te apoyas? Elige hasta tres apuntes que demuestren <b>ese</b> titular.</p>${p.length?`<div class="ops pru">${p.map(k=>`<button class="sec" data-pr="${k}" aria-pressed="${sel.includes(k)}"><b>${C.pruebas[k].n}</b><small>${C.pruebas[k].t}</small></button>`).join('')}</div>`:'<p class="aviso">Tu cuaderno está en blanco.</p>'}<div class="ops"><button class="go" data-m="reme">Enseñárselo a Reme (${sel.length} de 3)</button><button class="sec" data-m="titulares">Cambiar el titular</button></div>`);
 if(foco)$('panel').querySelector(`[data-pr=${foco}]`)?.focus({preventScroll:true});
}
const apoyo=()=>sel.filter(k=>tit.pide.includes(k)).length;
function reme(){
 modo('charla');const con=sel.filter(k=>tit.contra.includes(k)),nada=sel.filter(k=>!tit.contra.includes(k)&&!tit.pide.includes(k)),n=apoyo(),l=[];
 l.push('reme:¿Y cómo lo sabemos?');
 con.forEach(k=>l.push(`reme:«${C.pruebas[k].n}» no apoya tu titular. Más bien apunta a otro sitio.`));
 nada.forEach(k=>l.push(`reme:«${C.pruebas[k].n}» es verdad, pero no demuestra lo que pone aquí.`));
 if(!sel.length)l.push('reme:No me traes nada. Un titular sin nada debajo es un rumor con mejor letra.');
 else if(!con.length&&!nada.length)l.push(['injusto','precipitado'].includes(tit.v)?'reme:Eso apoya una parte. El resto del titular lo pones tú.':n>=2?'reme:Se sostiene. Y si alguien pregunta, podemos enseñárselo.':'reme:Tienes un apoyo. Con uno solo, yo iría con pies de plomo.');
 if(tit.v==='injusto')l.push('reme:Y una cosa más: ¿hace falta señalar así a esa persona para contar lo que pasó?');
 if(tit.v==='insinua')l.push('reme:Además, una pregunta en un titular también afirma cosas. Solo que sin dar la cara.');
 if(tit.v==='equilibrio')l.push('reme:Y no es lo mismo una opinión que una medida. ¿De verdad valen igual?');
 escena('redaccion','reme:'+(con.length||!sel.length?'uy':n>=2?'normal':'seria'));
 panel(`${texto(l)}<div class="ops"><button class="go" data-m="imprime">Imprimir esta portada</button><button class="sec" data-m="titulares">Cambiarla</button></div>`);
}
const EF={precipitado:n=>[[-5,-3,-2,-2][n],6],ok:n=>[[2,8,14,16][n],6],prudente:n=>[[3,7,9,9][n],0],injusto:()=>[-7,8],insinua:()=>[-9,8],equilibrio:()=>[-6,1],falso:()=>[-16,12]};
const plana=(p,mini)=>{const c=CASOS[p.caso],t=c.titulares.find(x=>x.id===p.id);return `<article class="hoja ${mini?'mini':''}"><p class="cab">La Gaceta de Valdecotorra</p><p class="num">N.º ${p.caso+1} · Edición de la noche</p><h3>${t.t}</h3><p class="baj">${t.b}</p>${mini?'':`<svg viewBox="0 40 400 190" aria-hidden="true">${E[['plaza','monte','redaccion'][p.caso]||'mapa'](G)}</svg><div class="cols"><i></i><i></i><i></i></div>`}</article>`};
function imprime(){
 const [c,k]=EF[tit.v](apoyo());G.antes=[G.conf,G.lect];G.conf=lim(G.conf+c);G.lect=lim(G.lect+k);
 G.pub.push({caso:G.caso,id:tit.id,v:tit.v,n:apoyo()});G.fase='manana';salva();S.papel();modo('sub');puntos();
 panel(`${plana(G.pub[G.pub.length-1])}<div class="ops"><button class="go" data-m="manana">${C.despues||'A la mañana siguiente…'}</button></div>`);
}
function manana(){barra();const p=G.pub[G.pub.length-1];escenas(C.manana[p.id],balance)}
/* ---------- balance del capítulo y rectificación ---------- */
const MALAS=['falso','insinua','injusto','equilibrio'];
const DICE={precipitado:'Te adelantaste. Que algo parezca claro no es lo mismo que haberlo demostrado.',ok:'Contaste lo que podías demostrar, y sin pasarte.',prudente:'Contaste lo que se sabía y lo que no.',falso:'Lo que publicaste no era verdad.',insinua:'No afirmaste nada… pero lo insinuaste, y no era verdad.',injusto:'Había parte de verdad, pero hiciste daño a alguien sin necesidad.',equilibrio:'Pusiste al mismo nivel lo que estaba comprobado y lo que no.'};
function balance(){
 G.fase='balance';salva();barra();modo('sub');puntos();S.gana();
 const p=G.pub[G.pub.length-1],mala=MALAS.includes(p.v)&&!p.rec,t=Object.keys(C.pruebas),f=t.filter(k=>!G.pr[k]),d=(a,b)=>`${b} de 100 (${b>=a?'+':'−'}${Math.abs(b-a)})`,an=G.antes||[50,40];
 panel(`<p class="etq">Fin del capítulo ${C.id}</p>${plana(p,1)}<p>${DICE[p.v]}${p.v==='ok'&&p.n<2?' Aunque te apoyaste en poco: esta vez salió bien.':''}</p>
 <ul class="notas"><li><b>Confianza del pueblo:</b> ${d(an[0],G.conf)}</li><li><b>Lectores:</b> ${d(an[1],G.lect)}</li><li><b>Olfato:</b> ${G.olf} ${G.olf===1?'punto':'puntos'} (por buenas preguntas y subniveles sin fallos; con 4 puedes conseguir una pista más)</li><li><b>Apuntes:</b> ${t.length-f.length} de ${t.length}${f.length?'. No llegaste a verlo todo: en otra partida puedes tirar de otros hilos.':''}</li></ul>
 ${mala?`<h3>Hoy hay que decidir algo más</h3>${texto(['reme:La edición de ayer no estuvo bien. ¿Qué hacemos?'])}<div class="ops"><button class="sec" data-rec="portada">Rectificar en portada, igual de grande</button><button class="sec" data-rec="nota">Una nota pequeña en la página 14</button><button class="sec" data-rec="nada">No decir nada, a ver si se olvida</button></div>`:`<div class="ops"><button class="go" data-m="prox">${CASOS[G.caso+1]?'Dos semanas después…':'El final'}</button><button class="sec" data-m="menu">Guardar y salir al menú</button></div>`}`);
}
const REC={portada:[13,-3,'«Nos equivocamos. Esto es lo que pasó de verdad». Algunos se ríen. Otros recortan la página y la guardan.'],nota:[4,0,'La leen cuatro personas. Una es Reme, que levanta una ceja.'],nada:[-6,0,'No se olvida. Fermín la ha enmarcado y la tiene en el bar, detrás de la barra.']};
function rectifica(k){
 const p=G.pub[G.pub.length-1],[c,l,t]=REC[k];p.rec=k;const dos=k==='nada'&&G.pub.some(x=>x!==p&&x.rec==='nada');G.antes=[G.conf,G.lect];G.conf=lim(G.conf+c);G.lect=lim(G.lect+l);salva();barra();S.papel();modo('charla');escena('plaza');
 panel(`<p>${dos?'Tampoco esta se olvida. Fermín ya tiene dos enmarcadas. Dice que quedan bien juntas.':t}</p><div class="ops"><button class="go" data-m="prox">${CASOS[G.caso+1]?'Dos semanas después…':'El final'}</button></div>`);
}
function prox(){
 if(!CASOS[G.caso+1])return final();
 G.caso++;C=CASOS[G.caso];Object.assign(G,{h:0,pr:{},vis:{},lugar:null});delete G.fl.valla;if(G.caso>1)delete G.fl.pana;intro();
}
/* ---------- finales ---------- */
function calcula(){
 const u=G.pub[G.pub.length-1],mal=G.pub.filter(p=>MALAS.includes(p.v)),rec=mal.filter(p=>p.rec==='portada').length;
 if(u.v==='falso'&&u.rec!=='portada')return 'trama';
 if(G.fl.trato==='vendido')return 'pagina';
 if(mal.length>=2&&rec===mal.length&&G.conf>=45)return 'rectifica';
 if(u.id==='c'&&G.fl.teo==='gaceta'&&G.conf>=70)return 'juntos';
 if(G.conf>=65)return 'fiable';
 if(G.conf<40)return G.lect>=60?'ruido':'cierre';
 return 'sigue';
}
const FIN={
 juntos:['La Gaceta, al minuto','redaccion',['Teo tiene una mesa junto a la ventana. Oye rumores antes que nadie, y ahora los trae aquí en vez de publicarlos.','reme:Tú hueles la noticia. Tú la compruebas. Y yo cambio el tóner. No nos va mal.','En la puerta, alguien ha pegado un papel: «Aquí se pregunta cómo lo sabes».']],
 fiable:['Lo ha dicho La Gaceta','plaza',['No sois los más rápidos. Pero cuando en el bar alguien suelta un «dicen que…», otro contesta: «¿Y qué dice La Gaceta?».','reme:Eso no se compra con una página de publicidad.']],
 rectifica:['Donde dijimos','plaza',['Os equivocasteis más de una vez, y lo contasteis siempre en portada.','rosario:De vosotros me fío. Cuando metéis la pata, lo decís. ¿Sabes cuánta gente hace eso?']],
 sigue:['Mañana, otra edición','redaccion',['La Gaceta sigue abierta. Ni gloria ni desastre: un periódico pequeño que a veces acierta y a veces va con prisa.','reme:Mañana habrá otro rumor. Siempre lo hay. ¿Vienes?']],
 trama:['Una historia redonda','noche',['La trama del agua se lee en tres comarcas. También se lee, unas semanas después, la orden del juez que os obliga a desmentirla.','reme:Lo peor es que Brío sí se había aprovechado. Había una noticia de verdad, y la tapamos con otra mejor contada.']],
 pagina:['Página par, entera','brio',['La gráfica de Brío sale como una noticia más. Se paga la luz. Un lector la mide con una regla y escribe a la redacción.','reme:No me duele el dinero. Me duele que no supieras decirme cómo lo sabíamos.']],
 ruido:['Muy leídos, poco creídos','plaza',['Todo el pueblo os lee. En el bar, con risas, en voz alta.','reme:Queríamos ganar a «Al Minuto», y lo hemos conseguido: somos iguales.']],
 cierre:['Última edición','noche',['Reme baja la persiana. En el escaparate se queda la última portada, amarilleando.','reme:No nos cerró «Al Minuto». Nos cerró cada vez que no preguntamos. Si pudieras volver al primer día… ¿qué harías distinto?']]};
const PISTAF={juntos:'Convence a quien más corre de que pregunte primero.',fiable:'Que el pueblo se fíe de ti, aunque llegues más tarde.',rectifica:'Equivócate más de una vez, y da la cara cada vez.',sigue:'Ni gloria ni desastre.',trama:'Publica la historia que mejor suena.',pagina:'Acepta un trato que no deberías.',ruido:'Que te lea todo el mundo y no te crea nadie.',cierre:'Pierde la confianza y también los lectores.'};
const TEO={gaceta:'Teo cerró «Al Minuto» y ahora firma en La Gaceta una sección que se llama «Se dice, se comenta… y se comprueba».',cierra:'Teo cerró la cuenta. A los tres días apareció otra, «Al Segundo». Nadie sabe quién la lleva.',sigue:'«Al Minuto» sigue abierta. Ahora algunos mensajes empiezan así: «Esto me lo han contado, no lo he comprobado».'};
function final(){
 const k=G.final||calcula(),[t,e]=FIN[k],u=G.pub[G.pub.length-1];let l=FIN[k][2],vistos=lee('sdsc-finales',[]);if(!Array.isArray(vistos))vistos=[];
 if(k==='pagina'&&u.id==='e')l=['En la página 8, la gráfica de Brío sale como una noticia más. En la portada cuentas que esa misma gráfica engaña. Un lector recorta las dos y os las manda en un sobre.',l[1]];
 G.final=k;G.fase='fin';salva();if(!vistos.includes(k)){vistos.push(k);guarda('sdsc-finales',vistos)}
 modo('final');puntos();barra();S.gana();escena(e,k==='rectifica'?'rosario':k==='juntos'?'teo:habla':k==='cierre'||k==='ruido'||k==='pagina'?'reme:seria':'reme');
 panel(`<p class="etq">Final: ${vistos.length} de ${Object.keys(FIN).length} descubiertos</p><h1>${t}</h1>${texto(l)}${G.fl.teo?`<p>${k==='cierre'&&G.fl.teo==='gaceta'?'Teo cerró «Al Minuto». No le dio tiempo a estrenar su mesa.':TEO[G.fl.teo]}</p>`:''}
 <h3>Tus tres portadas</h3><div class="hojas">${G.pub.map(p=>plana(p,1)).join('')}</div>
 <h3>Lo que te llevas en el cuaderno</h3><ul class="notas">${Object.keys(G.tools).map(x=>`<li><b>${TOOLS[x][0]}</b><br> <a href="${TOOLS[x][1]}" target="_blank" rel="noopener">${TOOLS[x][2]}</a></li>`).join('')||'<li>Esta vez no has conseguido ninguna herramienta. Prueba a seguir otras pistas.</li>'}</ul>
 ${vistos.length<8?`<h3>Finales que te faltan</h3><ul class="notas">${Object.keys(FIN).filter(x=>!vistos.includes(x)).slice(0,3).map(x=>`<li>${PISTAF[x]}</li>`).join('')}</ul>`:''}<p class="caja">Confianza: ${G.conf} · Lectores: ${G.lect} · Olfato: ${G.olf}. Con otras pistas y otras portadas, Valdecotorra acaba de otra manera.</p>
 <div class="ops"><button class="go" data-m="menu">Volver al menú</button></div>`);
}
/* ---------- controles ---------- */
const M={extra(){G.vis.extra=1;G.olf-=4;G.h--;mapa()},menu(){if(G&&G.fase!=='fin'&&['mapa','lugar'].includes(G.fase))salva();menu()},sig:siguiente,empieza:()=>escenas(C.intro,mapa),mapa,cierre,titulares,reme,imprime,manana,prox,
 lugar(){G.lugar?lugar(G.lugar):mapa()},cierracua(){G.lugar?lugar(G.lugar):mapa()}};
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||b.id||b.disabled||performance.now()<pausa)return;const d=b.dataset;
 if(d.t!==undefined)return UI.toca&&UI.toca(d.t,b);
 if(d.m){if(d.m==='sigue')return S.toca(),carga(+d.i,partida(+d.i));if(d.m==='nueva')return S.toca(),carga(+d.i,null);if(d.m==='borra')return borrar(+d.i);if(d.m==='borrasi'){delete MEM[+d.i];try{localStorage.removeItem(CLAVE(+d.i))}catch{}return menu()}S.toca();return M[d.m]()}
 if(d.l){S.toca();return lugar(d.l)}
 if(d.n){if(d.lug)G.lugar=d.lug;return entra(d.n)}
 if(d.o)return d.o==='@sub'?sub():nodo(d.o);
 if(d.e){const t={'@teo1':'gaceta','@teo2':'cierra','@teo3':'sigue'}[d.e];if(t)G.fl.teo=t;S.toca();return siguiente()}
 if(d.tit){tit=C.titulares.find(x=>x.id===d.tit);sel=[];S.toca();return apoyos()}
 if(d.pr){S.toca();sel=sel.includes(d.pr)?sel.filter(x=>x!==d.pr):sel.length<3?[...sel,d.pr]:sel;const y=$('panel').scrollTop,z=scrollY;apoyos(d.pr);pausa=0;$('panel').scrollTop=y;scrollTo(0,z);return}
 if(d.rec)return rectifica(d.rec);
});
$('bcua').onclick=cuaderno;
menu();
})();
