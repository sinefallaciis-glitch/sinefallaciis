// Motor de «Porquesí»: bucle de dibujo, andar, diálogos, cuaderno, partidas y final. Mapa de archivos en LEEME.md.
(()=>{
const $=i=>document.getElementById(i),P=PIX,CALMA=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
/* ---------- sonido ---------- */
let son=lee('porquesi-sonido',true)!==false;
const A=(window.Sonido||(()=>new Proxy({},{get:()=>()=>{}})))(()=>son,['nota','gana','toca','papel','monedas','pasos','fallo','pajaros','viento']);
const SON={toca:()=>A.suena('toca',{v:.3}),habla:()=>A.suena('toca',{v:.18,tono:1.3}),golpe:()=>A.nota([523,784],.07,.35),mal:()=>A.nota([311,233],.12,.3),pregunta:()=>A.nota([880,1175],.09,.35),nuevo:()=>A.nota([523,659,784,1046],.09,.35),gana:()=>A.gana(),papel:()=>A.suena('papel',{v:.6}),moneda:()=>A.suena('monedas',{v:.5}),sube:()=>A.nota([392,523,659,784],.1,.35)};
const suena=k=>SON[k]&&SON[k]();
/* ---------- partida ---------- */
const V=1,CL=i=>'porquesi-'+i,MEM={};let G=null,hueco=0,puede=guarda('porquesi-prueba',1),reloj=Date.now();
const LOOKS=[{piel:'#f0c39b',pelo:'#7a3b1d',ropa:'#3b8fc0',panuelo:'#ffd35c'},{piel:'#a9714b',pelo:'#1d1512',ropa:'#c8437a',tipo:'largo',panuelo:'#ffd35c'},{piel:'#e6b48c',pelo:'#d9a93a',ropa:'#4f8a4a',tipo:'mono',panuelo:'#ffffff'},{piel:'#6b4430',pelo:'#2b1a12',ropa:'#e0a63a',gorro:'#8f3f8a',panuelo:'#3b8fc0'}];
const nueva=()=>({v:V,zona:'aldea',x:13,y:11,dir:'b',trozos:0,farol:0,espejo:0,vencido:0,final:null,monedas:5,xp:0,niv:1,mej:{clar:0,preg:0},fal:{},ses:{},gan:[],fl:{},cof:[],usados:[],fallos:0,aciertos:0,modo:'paseo',look:0,inicio:null,ms:0});
const salva=()=>{if(!G||G.directo)return;const t=Date.now();G.ms+=Math.min(t-reloj,18e4);reloj=t;MEM[hueco]=JSON.stringify(G);puede=guarda(CL(hueco),G)};
// Una partida rota o de otra versión cuenta como hueco vacío; si le falta algo nuevo, se rellena.
const partida=i=>{const g=lee(CL(i),null)||(MEM[i]?JSON.parse(MEM[i]):null);if(!g||g.v!==V||!Object.prototype.hasOwnProperty.call(MUNDO,g.zona))return null;const n={...nueva(),...g},ob=x=>x&&typeof x==='object'&&!Array.isArray(x);
 for(const k of['fal','ses','fl','mej'])if(!ob(n[k]))return null;for(const k of['gan','cof','usados'])if(!Array.isArray(n[k]))return null;for(const k of['x','y','niv','xp','monedas','trozos','ms'])if(!Number.isFinite(n[k]))return null;n.mej={clar:0,preg:0,...n.mej};n.look=LOOKS[n.look]?n.look:0;for(const k in n.fal)if(!FAL[k]&&!SES[k])delete n.fal[k];return n};
/* ---------- panel: todo lo que se lee y se toca ---------- */
let res=null,pausa=0;
const raya=h=>h.replace(/—(?=[\p{L}¡¿«])/gu,'—\u2060').replace(/(\S)—(?=[.,:])/g,'$1\u2060—');
// pide(html) enseña un panel y espera a que se pulse un botón con data-r.
function pide(html,tras){const p=$('panel');p.innerHTML=raya(html);p.hidden=false;p.scrollTop=0;pausa=performance.now()+320;document.body.classList.add('hablando');tras&&tras();const f=p.querySelector('.desl input,.nums input');(f||p).focus({preventScroll:true});mide();
 // Si la respuesta del juego queda fuera de la pantalla (debajo de una gráfica o de un dibujo), se baja hasta ella.
 const av=[...p.querySelectorAll('.nota:not(.suave),.resp,.fin')].pop();if(av)av.scrollIntoView({block:'nearest'});return new Promise(ok=>{res=ok})}
const cierra=()=>{$('panel').hidden=true;$('panel').innerHTML='';res=null;document.body.classList.remove('hablando');mide()};
$('panel').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b||b.disabled||!res||performance.now()<pausa)return;suena('toca');const r=res;res=null;r(b.dataset.r)});
const url=(k,e)=>{const c=P.bicho(k);if(!url.m)url.m={};return url.m[k]||(url.m[k]=c.toDataURL())};
const cara=(k,t='')=>`<img class="bicho ${t}" src="${url(k)}" alt="">`;
const TIL=(()=>{const[c,g]=P.lz(18,18);const b=P.tonos('#e0a63a');for(let y=0;y<10;y++){const w=2+y*.55;for(let x=-w;x<=w;x++)P.R(g,9+x,4+y,1,1,b[x<-w*.4?4:x<w*.4?2:1])}P.R(g,3,13,12,2,b[1]);P.R(g,8,1,2,3,b[1]);P.bola(g,9,16,1.500,1.500,b);P.R(g,6,8,2,2,'#1d1430');P.R(g,11,8,2,2,'#1d1430');P.R(g,8,11,3,1,'#5a1734');return P.contorno(c)})();
const tilin=`<img class="tilin" src="${TIL.toDataURL()}" alt="Tilín:">`;
/* ---------- lienzo ---------- */
const cv=$('c'),cx=cv.getContext('2d');let W=0,H=0,D=1,E=3,area={x:0,y:0,w:0,h:0};
function mide(){D=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.imageSmoothingEnabled=false;E=Math.max(2,Math.round(Math.min(W,H)/170*D))/D;
 const p=$('panel'),lado=W>H&&W>620,duelo=document.body.classList.contains('duelo');
 area=!duelo?{x:0,y:0,w:W,h:H}:lado?{x:0,y:0,w:W*.46,h:H}:{x:0,y:0,w:W,h:Math.min(H*.3,270)}}
addEventListener('resize',mide);
/* ---------- zonas y gente ---------- */
const sprites={},suelos={},spr=(k,o)=>sprites[k]||(sprites[k]=P.gente(o));
let Zo=null,yo={x:0,y:0,px:0,py:0,dir:'b',paso:0},ruta=[],meta=null,ocupado=true,tecla={},mira=[],avisar=null,campos=[];
const pos=g=>g.tras&&g.muro&&!g.muro(G)?g.tras:[g.x,g.y],ancho=g=>g.tras&&g.muro&&!g.muro(G)?1:(g.x2||g.x)-g.x+1;
const libre=(x,y)=>{const f=Zo.fijo[y];if(!f||f[x]===undefined||f[x])return false;return!Zo.gente.some(g=>{const[a,b]=pos(g);return b===y&&x>=a&&x<a+ancho(g)})};
function zona(k,x,y){Zo=MUNDO[k];G.zona=k;G.x=x;G.y=y;if(!suelos[k])suelos[k]=P.suelo(Zo.base,Zo.pal);yo.x=yo.px=x;yo.y=yo.py=y;ruta=[];meta=null;campos=[];for(let i=0;i<(Zo.particulas?46:0);i++)campos.push([Math.random(),Math.random(),Math.random()]);
 letrero(Zo.n);hud();A.calla('amb');if(k==='bosque'||k==='aldea')A.suena('pajaros',{canal:'amb',v:.22});if(k==='espejo')A.suena('viento',{canal:'amb',v:.25})}
let letT=0;const letrero=t=>{$('letrero').textContent=t;$('letrero').classList.add('ve');clearTimeout(letT);letT=setTimeout(()=>$('letrero').classList.remove('ve'),2200)};
function objetivo(){const n=(...l)=>l.filter(k=>G.gan.includes(k)).length;
 if(G.zona==='barrio'){const k=n('iker','paqui','vera','nando','sara','dani','chema');return n('sinfin')?`Has terminado. Puedes seguir paseando${k<7?' o ayudar a quien falta':''}.`:k<5?`Echa una mano a tus vecinos (${k} de 7). Con cinco ya puedes acabar.`:`Siéntate en el banco de tu portal, arriba a la derecha${k<7?', o ayuda a quien falta':''}.`}
 if(G.zona==='puerto'&&!n('redondo')){const k=n('remedios','ambrosio','praxedes')+(G.fl.oca?1:0)+(G.fl.vuelven?1:0);return k<5?`Ayuda a la gente del puerto (${k} de 5).`:'Habla con Don Redondo, el Contable Mayor.'}if(G.zona==='molino'&&!n('pillatodo')){const k=n('celia')+['m_aspa','m_tesoro','m_burro','m_noche'].filter(x=>G.fl[x]).length;return k<5?`Echa una mano a la gente del molino (${k} de 5).`:'Habla con el Bachiller Pillatodo, al sur del molino.'}if(G.directo)return'Has terminado. Puedes seguir paseando.';
 if(G.final)return n('sinfin')?'Has terminado. Puedes pasear y completar el cuaderno.':'Se ha abierto un camino al sur de la aldea: el de tu casa.';if(G.trozos>=3)return G.zona==='espejo'?'Acércate al espejo.':'Lleva los tres trozos a la Maestra Aldonza, en la aldea.';
 if(!G.fl.ini)return'Habla con la Maestra Aldonza, junto a la torre.';if(!G.gan.includes('bruno'))return'Quítale el bicho a Bruno, el de la gorra.';
 if(G.trozos<1){const k=n('amuleto','botas','llora','pomada');return G.zona!=='mercado'?'Ve al mercado, por el camino del este.':k<4?`Desmonta a los vendedores del mercado (${k} de 4).`:'Sube a la subasta y habla con Doña Ganga.'}
 if(G.trozos<2){if(!G.farol)return'Consigue un farol en el mercado.';const k=n('setas','zorros','lena','cueva');return G.zona!=='bosque'?'Ve al bosque, al norte de la aldea.':k<4?`Ayuda a la gente del bosque (${k} de 4).`:!G.fl.regla?'Adivina la regla del Guardián, en el puente.':'Habla con Su Canto, al norte del todo.'}
 const k=n('paje','norma','ministra');return G.zona!=='castillo'?'Ve al hotel de paja, al oeste de la aldea.':!G.fl.puente?'Entra en el hotel: habla con Fausto.':k<3?`Habla con la gente del hotel (${k} de 3).`:!G.fl.juicio?'Habla con la jueza.':'Planta cara a don Porfirio.'}
function hud(){if(!G)return;$('obj').textContent=objetivo();$('mon').textContent=G.monedas;$('mon').parentElement.hidden=!!G.directo;$('niv').textContent=G.niv;$('tro').innerHTML=[1,2,3].map(i=>`<i class="${G.trozos>=i?'si':''}"></i>`).join('');$('datos').setAttribute('aria-label',`Nivel ${G.niv}. ${G.monedas} monedas. ${G.trozos} de 3 trozos de campana.`)}
/* ---------- andar ---------- */
function camino(tx,ty,junto){const k=(x,y)=>y*100+x,v={[k(yo.x,yo.y)]:null},q=[[yo.x,yo.y]],vale=(x,y)=>junto?junto(x,y):x===tx&&y===ty;let mejor=null,md=1e9;
 while(q.length){const[x,y]=q.shift();if(vale(x,y)){const r=[];let c=[x,y];while(v[k(...c)]){r.unshift(c);c=v[k(...c)]}return r}const d=Math.abs(x-tx)+Math.abs(y-ty);if(d<md){md=d;mejor=[x,y]}
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[x+a,y+b];if(v[k(...n)]===undefined&&libre(...n)){v[k(...n)]=[x,y];q.push(n)}}}
 if(!junto&&mejor){return camino(...mejor)}return null}
const cosas=()=>[...Zo.gente.map(g=>{const[x,y]=pos(g);return{t:'g',g,x,y,w:ancho(g),n:g.n}}),...Zo.cofres.map((c,i)=>({t:'c',i,x:c[0],y:c[1],w:1,n:'Cofre'})),...Zo.carteles.map(c=>({t:'l',x:c[0],y:c[1],w:1,n:'Cartel',txt:c[2]}))];
const pegado=(o,x,y)=>(y===o.y&&(x===o.x-1||x===o.x+o.w))||((y===o.y-1||y===o.y+1)&&x>=o.x&&x<o.x+o.w);
function ve(o){const r=camino(o.x,o.y,(x,y)=>pegado(o,x,y));if(!r){Tilin('No llego hasta ahí desde aquí.');return}ruta=r;meta=o;if(!r.length)llega()}
function llega(){const o=meta;meta=null;if(!o||ocupado)return;yo.dir=o.y<yo.y?'a':o.y>yo.y?'b':o.x<yo.x?'l':'r';
 if(o.t==='g')return guion(o.g.habla(G),o.g);if(o.t==='l')return guion([o.txt]);
 const id=G.zona+o.i;if(G.cof.includes(id))return guion(['Está vacío. Lo has vaciado tú, por cierto.']);G.cof.push(id);const m=Zo.cofres[o.i][2];G.monedas+=m;suena('moneda');guion([`Dentro hay ${m} monedas.`])}
async function Tilin(t){await guion(['Tilín: '+t])}
function da(x,y){const s=Zo.sal.find(s=>x>=s.x&&x<s.x+(s.w||1)&&y>=s.y&&y<s.y+(s.h||1));if(!s)return false;
 if(s.si&&!s.si(G)){ruta=[];const[a,b]=[yo.x+(x===0?1:x===Zo.t.w-1?-1:0),yo.y+(y===0?1:y===Zo.t.h-1?-1:0)];if(libre(a,b)){yo.x=a;yo.y=b}guion(s.no(G));return true}
 funde(()=>{zona(...s.a);salva()});return true}
const funde=f=>{ocupado=true;$('velo').classList.add('ve');setTimeout(()=>{f();$('velo').classList.remove('ve');ocupado=false},CALMA?30:320)};
/* ---------- guiones ---------- */
async function guion(l,g){
 ocupado=true;ruta=[];
 const corre=async l=>{for(const p of l){
  if(typeof p==='string'){const m=p.match(/^([\p{L} .]{2,18}): ([\s\S]*)$/u);suena('habla');if(m&&m[1]==='Tilín')await pide(`<div class="dicho2">${tilin}<p class="dice"><b>Tilín</b>${m[2]}</p></div>${SIG}`);else await pide(`${m?`<p class="dice"><b>${m[1]}</b>${m[2]}</p>`:`<p>${p}</p>`}${SIG}`)}
  else if(p.op){const r=await pide(`<h3>¿Qué dices?</h3><div class="ops">${p.op.map((o,i)=>`<button class="sec" data-r="${i}">${o[0]}</button>`).join('')}</div>`);if(await corre(p.op[+r][1])===false)return false}
  else if(p.f)p.f(G);
  else if(p.duelo){document.body.classList.add('duelo');const ok=await DUELO.jugar(p.duelo,g||{n:'?'},G,G.zona,UI);document.body.classList.remove('duelo');if(!ok)return false}
  else if(p.reto){if(!await RETOS[p.reto](G,UI))return false}
  else if(p.trozo){G.trozos=p.trozo;salva();suena('gana');const q=PREG[p.trozo];await pide(`<div class="centro"><img class="campana" src="${P.campana(3-p.trozo).toDataURL()}" alt=""><h2>¡Trozo de campana! (${p.trozo} de 3)</h2></div><p>Al tocarlo, suena una pregunta. Es un comodín nuevo para los duelos:</p><p class="nota"><b>${q.n}</b> ${q.c}</p>${SIG}`)}
  else if(p.panel)await pide(p.panel(G)+SIG);
  else if(p.ir){cierra();await new Promise(ok=>funde(()=>{zona(...p.ir);ok()}));ocupado=true}
  else if(p.fin){salva();await fin()}}
  return true};
 await corre(l);cierra();hud();ocupado=false;salva();cv.focus({preventScroll:true})}
const SIG='<div class="ops"><button class="go" data-r="x">Seguir</button></div>';
/* ---------- subir de nivel ---------- */
async function nivel(){while(G.xp>=G.niv*45){G.xp-=G.niv*45;G.niv++;suena('sube');const r=await pide(`<p class="etq">¡Nivel ${G.niv}!</p><h2>Piensas un poco mejor</h2><p>¿Qué ayuda quieres para los próximos duelos?</p><div class="ops"><button class="sec" data-r="clar">Más aguante<small>Tu barra verde será más larga (de ${100+G.mej.clar*20} a ${120+G.mej.clar*20}). Podrás fallar más veces sin perder el duelo.</small></button><button class="sec" data-r="preg">Un comodín más<small>Los comodines son los botones azules: si te atascas, tocas uno y te ayuda. Tendrás ${4+G.mej.preg} en cada duelo, en vez de ${3+G.mej.preg}. Usarlos es opcional.</small></button></div>`);G.mej[r]++}hud()}
/* ---------- escena del duelo ---------- */
let du=null;
const UI={pide,salva,son:suena,cara,tilin,nivel,
 barras(o){const b=$('barras');if(!o){b.hidden=true;return}b.hidden=false;b.innerHTML=`<div><span>${o.quien}<small>${o.que}</small></span><b><i style="width:${o.conv/o.convMax*100}%"></i></b></div><div class="tu"><span>Tú<small>aguante</small></span><b><i style="width:${o.clar/o.clarMax*100}%"></i></b></div>`;b.setAttribute('aria-label',`${o.quien}, ${o.que}: ${Math.round(o.conv/o.convMax*100)} por ciento. Tu aguante: ${o.clar} de ${o.clarMax}.`)},
 escena:{abre(o){du={...o,k:o.bicho,t0:performance.now(),g:0,h:0,til:0,num:[],chi:[],fin:0,hab:0};mide()},cierra(){du=null;mide()},golpe(n){du.g=performance.now();du.num.push([performance.now(),'-'+n,1]);for(let i=0;i<14;i++)du.chi.push([performance.now(),Math.random()*6.28,.4+Math.random()])},herida(n){du.h=performance.now();du.num.push([performance.now(),'-'+n,0])},tilin(){du.til=performance.now()},habla(){du.hab=performance.now()},bicho(k){if(k&&k!==du.k&&du.k!=='reflejo'&&!JEFES[du.k]){if(du.k==='movil')for(let i=0;i<14;i++)du.chi.push([performance.now(),Math.random()*6.28,.4+Math.random()]);du.k=k}},vence(){du.fin=performance.now()},pierde(){du.h=performance.now()}}};
const FON={aldea:['#8fd0f0','#d8f0e0','#5aa852','#3f7f45'],mercado:['#ffd98a','#fff0c8','#dfa85c','#b5784a'],bosque:['#173a44','#2f6b62','#22584a','#123830'],castillo:['#d98a5c','#ffd9a0','#8d6a7a','#5a3f55'],espejo:['#0f0d2b','#2f2a6a','#332d68','#1b1740'],puerto:['#7cc8ee','#fff1d0','#d8bf8a','#3b95cc'],molino:['#8fcdf0','#fff3c8','#c8b04e','#a8953c'],barrio:['#f0a98a','#ffe3bd','#8f8c9c','#8a7a9a'],noche:['#141236','#3a3270','#4a4668','#2a2450']};
const fondos={};
function fondo(z){return fondos[z]||(fondos[z]=(()=>{const[c,g]=P.lz(200,110),F=FON[z],r=P.az(z.length*31);for(let y=0;y<110;y++)for(let x=0;x<200;x+=1){const t=y/78+((x+y)&1?.02:-.02);P.R(g,x,y,1,1,P.mez(F[0],F[1],Math.max(0,Math.min(1,Math.floor(t*9)/9))))}
 if('espejo bosque noche'.includes(z))for(let i=0;i<60;i++)P.R(g,r()*200,r()*60,1,1,'#dfe8ff');else for(let i=0;i<4;i++){const x=r()*190,y=8+r()*26;P.bola(g,x,y,9,4,'#ffffff');P.bola(g,x+9,y+1,7,3,'#ffffff')}
 for(let x=0;x<200;x++){const h=60+Math.sin(x*.05+z.length)*8+Math.sin(x*.13)*3;P.R(g,x,h,1,60,P.mez(F[3],F[1],.35))}
 const dec={aldea:()=>P.arbol('#3f9a4a',1),mercado:()=>P.puesto('#d9574f','fruta'),bosque:()=>P.pino('#1f5a4a',2),castillo:()=>P.muro(),espejo:()=>P.pino('#2a2560',3),puerto:()=>P.barco('#b5493f'),molino:()=>P.trigo(),barrio:()=>P.bloque('#d9b0a0','#3b6fa0'),noche:()=>P.bloque('#6a5f8a','#3b3f7a')}[z]();for(let i=0;i<7;i++)g.drawImage(dec,i*32-10+r()*8,72-dec.height*.8);
 for(let y=70;y<110;y++)for(let x=0;x<200;x++)P.R(g,x,y,1,1,(x*7+y*13)%23===0?P.mez(F[2],'#ffffff',.25):y<72?P.mez(F[2],'#ffffff',.3):F[2]);return c})())}
function dibujaDuelo(t){const a=area,s=Math.max(a.w/200,a.h/110);cx.save();cx.beginPath();cx.rect(a.x,a.y,a.w,a.h);cx.clip();const hs=du.h&&t-du.h<320&&!CALMA?Math.sin(t*.09)*5:0;cx.translate(hs,0);
 cx.drawImage(fondo(du.zona),a.x+a.w/2-100*s,a.y+a.h-110*s,200*s,110*s);
 const e=Math.max(1.2,Math.min(a.h/150,a.w/190)),sy=a.y+a.h-14*e,by=CALMA?0:Math.sin(t*.003)*3*e;
 const sombra=(x,y,w)=>{cx.fillStyle='#0004';cx.beginPath();cx.ellipse(x,y,w,w*.24,0,0,7);cx.fill()};
 const f=du.fin?Math.min(1,(t-du.fin)/900):0,ent=CALMA?1:Math.min(1,(t-du.t0)/450),gol=du.g&&t-du.g<260;
 // quien discute y su bicho
 const ox=a.x+a.w*.74,q=du.quien;
 if(q.sp){const S=spr('n'+q.id,q.sp).b[0],w=20*e*2.6;sombra(ox+a.w*.12,sy,w*.32);cx.drawImage(S,ox+a.w*.12-w/2,sy-28*e*2.6+4,w,28*e*2.6)}
 const bs=e*(JEFES[du.k]?1.3:1.08),bw=100*bs;
 if(du.k==='reflejo'){const S=spr('yo'+G.look,LOOKS[G.look]).b[0],w=20*e*3.7,hh=28*e*3.7;cx.save();cx.globalAlpha=(.85-f*.85);cx.filter='hue-rotate(150deg) saturate(.7) brightness(.85)';cx.translate(ox,0);cx.scale(-1,1);cx.drawImage(S,-w/2,sy-hh+by*.5,w,hh);cx.restore();cx.fillStyle='#bfe8ff';const k=e*3.7;cx.globalAlpha=1-f;cx.fillRect(ox-3*k,sy-hh+by*.5+8*k,k,2*k);cx.fillRect(ox+2*k,sy-hh+by*.5+8*k,k,2*k);cx.globalAlpha=1}
 else{sombra(ox-a.w*.06,sy+2,bw*.34*(1-f));cx.save();cx.globalAlpha=(1-f)*ent;cx.translate(ox-a.w*.06+(gol&&!CALMA?Math.sin(t*.08)*4*e:0),sy-bw/2-by-4*e-f*60*e);cx.scale((1-f*.6)*(1+(CALMA?0:Math.sin(t*.004)*.02)),(1-f*.6)*(1-(CALMA?0:Math.sin(t*.004)*.02)));cx.rotate(f*1.4);if(gol)cx.filter='brightness(1.7)';cx.drawImage(P.bicho(du.k),-bw/2,-bw/2,bw,bw);cx.restore()}
 // tú y Tilín
 const Y=spr('yo'+G.look,LOOKS[G.look]).r[0],w=20*e*2.9,hx=a.x+a.w*.2;sombra(hx,sy+4,w*.32);cx.drawImage(Y,hx-w/2,sy-28*e*2.9+8,w,28*e*2.9);
 const tt=du.til&&t-du.til<700?1-(t-du.til)/700:0,ts=18*e*(1.5+tt);cx.save();cx.translate(hx+w*.62,sy-28*e*2.5-by);cx.rotate(CALMA?0:Math.sin(t*.02)*tt*.6);cx.drawImage(TIL,-ts/2,-ts/2,ts,ts);cx.restore();if(tt){cx.strokeStyle=`rgba(255,226,120,${tt})`;cx.lineWidth=3;cx.beginPath();cx.arc(hx+w*.62,sy-28*e*2.5,Math.max(0,1-tt)*90*e,0,7);cx.stroke()}
 du.chi=du.chi.filter(c=>t-c[0]<520);du.chi.forEach(([z,an,v])=>{const k=(t-z)/520;cx.fillStyle=['#ffd35c','#fff6d8','#ff9a4a'][v*7%3|0];const d=k*70*e*v;cx.fillRect(ox-a.w*.06+Math.cos(an)*d,sy-bw/2+Math.sin(an)*d+k*k*30*e,4*e*(1-k),4*e*(1-k))});
 du.num=du.num.filter(n=>t-n[0]<950);cx.textAlign='center';du.num.forEach(([z,n,ene])=>{const k=(t-z)/950;cx.globalAlpha=1-k*k;cx.font=`800 ${15*e+8}px system-ui`;cx.lineWidth=5;cx.strokeStyle='#1d1430';cx.fillStyle=ene?'#ffd35c':'#ff8a7a';const x=ene?ox-a.w*.06:hx,y=sy-(ene?bw:30*e*2.8)-k*22*e+14;cx.strokeText(n,x,y);cx.fillText(n,x,y);cx.globalAlpha=1});
 if(hs){cx.fillStyle='#d9382f33';cx.fillRect(a.x-9,a.y,a.w+18,a.h)}cx.restore()}
/* ---------- dibujar el mundo ---------- */
const COL={aldea:['#3f9a4a','#58a84a','#c9892f'],mercado:['#6fa03a','#c98a2f','#8cb04a'],bosque:['#1f6a55','#2a7a5a','#2a5a7a'],castillo:['#c98a2f','#b5662f','#d9a83a'],espejo:['#3a358a','#4a4aa8','#5a4aa0'],puerto:['#5a9a55','#6fae5a','#4a8a5a'],molino:['#7a9a3a','#8fae4a','#c9952f'],barrio:['#4f9a55','#68a84a','#3f8a5a']};
const DIB={'#':(i,j)=>P.arbol(COL[Zo.pal][(i*7+j*3)%3],(i+j)%3),P:(i,j)=>P.pino(COL[Zo.pal][(i*5+j*3)%3],0),o:()=>P.arbusto(COL[Zo.pal][0]),r:P.roca,v:P.valla,w:P.muro,c:P.caja,b:P.barril,l:P.farola,m:P.seta,t:P.trigo};
let camx=0,camy=0;
function dibujaMundo(t){
 const T=16*E,vw=W/T,vh=H/T,mw=Zo.t.w,mh=Zo.t.h,cxo=yo.px+.5-vw/2,cyo=yo.py+.5-vh/2+(W<H?1:0);camx=mw<vw?(mw-vw)/2:Math.max(0,Math.min(mw-vw,cxo));camy=mh<vh?(mh-vh)/2:Math.max(-2.5,Math.min(mh-vh+2.5,cyo));
 const X=v=>Math.round((v-camx)*T*D)/D,Y=v=>Math.round((v-camy)*T*D)/D;cx.fillStyle=P.PAL[Zo.pal].h[0];cx.fillRect(0,0,W,H);cx.drawImage(suelos[G.zona],X(0),Y(0),mw*T,mh*T);for(let q=1;q<4;q++){cx.drawImage(suelos[G.zona],0,0,mw*16,16,X(0),Y(-q),mw*T,T+1);cx.drawImage(suelos[G.zona],0,(mh-1)*16,mw*16,16,X(0),Y(mh+q-1),mw*T,T+1)}
 // brillos del agua
 if(!CALMA){cx.fillStyle='#ffffff88';for(let j=Math.max(0,camy|0);j<Math.min(mh,camy+vh+1);j++)for(let i=Math.max(0,camx|0);i<Math.min(mw,camx+vw+1);i++)if(Zo.t.m[j][i]==='~'){const f=(t*.0006+i*.37+j*.71)%1;if(f<.35)cx.fillRect(X(i+.2+((i*7+j*5)%5)/9),Y(j+.3+((i*3+j)%4)/7),E*(3+2*Math.sin(f*9)),E)}}
 const L=[],img=(c,x,y,b)=>L.push([b,()=>cx.drawImage(c,X(x+.5)-c.width*E/2,Y(y+1)-c.height*E+E,c.width*E,c.height*E)]);
 const S=(x,y,w=6)=>{cx.fillStyle='#1d143040';cx.beginPath();cx.ellipse(X(x+.5),Y(y+.93),w*E,w*E*.38,0,0,7);cx.fill()};
 for(let j=Math.max(0,(camy|0)-1);j<Math.min(mh,camy+vh+4);j++)for(let i=Math.max(0,(camx|0)-2);i<Math.min(mw,camx+vw+2);i++){const c=Zo.t.m[j][i],f=DIB[c];if(f){if('#P'.includes(c))S(i,j,9);img(f(i,j),i,j,j)}}
 Zo.t.obj.forEach(o=>{const c=o.img(G,CALMA?0:t);L.push([o.y,()=>cx.drawImage(c,X(o.x+o.w/2)-c.width*E/2,Y(o.y+1)-c.height*E+2*E,c.width*E,c.height*E)])});
 Zo.carteles.forEach(([x,y])=>img(P.cartel(),x,y,y));Zo.cofres.forEach(([x,y],i)=>img(P.cofre(G.cof.includes(G.zona+i)?1:0),x,y,y));
 const aviso=(x,y)=>{cx.fillStyle='#ffd35c';cx.strokeStyle='#1d1430';cx.lineWidth=E;cx.font=`900 ${13*E}px system-ui`;cx.textAlign='center';const yy=Y(y+1)-30*E+(CALMA?0:Math.sin(t*.006)*E);cx.strokeText('!',X(x+.5),yy);cx.fillText('!',X(x+.5),yy)};
 Zo.gente.forEach(g=>{if(g.inv){if(g.caso&&!G.gan.includes(g.id)&&g.toca(G))L.push([998,()=>aviso((g.x+g.x2)/2,g.y+.6)]);return}const[x,y]=pos(g),xx=x+(ancho(g)-1)/2,cerca=Math.abs(x-yo.x)+Math.abs(y-yo.y)<4,dir=cerca?(Math.abs(yo.x-xx)>Math.abs(yo.y-y)?(yo.x<xx?'l':'r'):yo.y<y?'a':'b'):'b',c=spr('n'+g.id,g.sp)[dir][0],r=CALMA?0:Math.sin(t*.003+x)*.5>.3?E*.5:0;
  L.push([y+.1,()=>{S(xx,y,g.jefe?8:6);const k=g.jefe?1.25:1;cx.drawImage(c,X(xx+.5)-10*E*k,Y(y+1)-28*E*k+r,20*E*k,28*E*k);
   if((g.bicho||g.jefe)&&!G.gan.includes(g.id)){const b=P.bicho(g.jefe||g.bicho),s=(g.jefe?30:21)*E,yy=CALMA?0:Math.sin(t*.004+x)*2*E;cx.drawImage(b,X(xx+.5)+4*E,Y(y+1)-(g.jefe?58:44)*E+yy,s,s)}
   else if(g.id==='aldonza'&&(!G.fl.ini||G.trozos>=3&&!G.final)||(g.id==='quino'&&G.trozos&&!G.farol)||(g.id==='guarda'&&!G.fl.regla)||(g.id==='fausto'&&!G.fl.puente)||(g.id==='jueza'&&!G.fl.juicio)||(g.avisa&&g.avisa(G))||(g.caso&&!G.gan.includes(g.id)))aviso(xx,y)
   }]);if(cerca)L.push([999,()=>{cx.font=`700 ${Math.max(11,5.500*E)}px system-ui`;cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#1d1430cc';cx.fillStyle='#fff';cx.strokeText(g.n,X(xx+.5),Y(y+1)+7*E);cx.fillText(g.n,X(xx+.5),Y(y+1)+7*E)}])});
 const mov=ruta.length||Math.abs(yo.px-yo.x)+Math.abs(yo.py-yo.y)>.02,fr=mov?[1,0,2,0][(yo.paso*2|0)%4]:0;
 L.push([yo.py+.05,()=>{S(yo.px,yo.py);cx.drawImage(spr('yo'+G.look,LOOKS[G.look])[yo.dir][fr],X(yo.px+.5)-10*E,Y(yo.py+1)-28*E,20*E,28*E);if(G.fl.ini){const tx=X(yo.px+.5)+(yo.dir==='l'?9:-9)*E,ty=Y(yo.py+1)-25*E+(CALMA?0:Math.sin(t*.005)*2*E);cx.drawImage(TIL,tx-6*E,ty-6*E,12*E,12*E)}}]);
 L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
 if(meta||ruta.length){const o=ruta[ruta.length-1];if(o){cx.strokeStyle='#fff8';cx.lineWidth=E;cx.beginPath();cx.ellipse(X(o[0]+.5),Y(o[1]+.8),6*E,3*E,0,0,7);cx.stroke()}}
 // luz
 cx.globalCompositeOperation='multiply';cx.fillStyle=Zo.luz;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over';
 if(Zo.oscuro){const x=X(yo.px+.5),y=Y(yo.py+.3),r=T*(6+(CALMA?0:Math.sin(t*.004)*.12)),g=cx.createRadialGradient(x,y,T*1.5,x,y,r*1.5);g.addColorStop(0,'rgba(255,214,130,.12)');g.addColorStop(.35,'rgba(10,8,40,.05)');g.addColorStop(1,`rgba(10,8,40,${Zo.oscuro+.2})`);cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 else{const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'#0000');g.addColorStop(1,'#1d143055');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 cx.globalCompositeOperation='lighter';for(let j=Math.max(0,(camy|0)-1);j<Math.min(mh,camy+vh+3);j++)for(let i=Math.max(0,(camx|0)-1);i<Math.min(mw,camx+vw+1);i++)if('lm'.includes(Zo.t.m[j][i])&&(Zo.t.m[j][i]==='l'||Zo.oscuro)){const x=X(i+.5),y=Y(j+1)-(Zo.t.m[j][i]==='l'?26:8)*E,r=T*2.2,g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,Zo.t.m[j][i]==='l'?'rgba(255,200,100,.35)':'rgba(120,220,255,.3)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,r*2,r*2)}
 campos.forEach(([a,b,c])=>{const z=Zo.particulas==='estrella',x=((a*mw+(CALMA||z?0:Math.sin(t*.0004+c*9)*1.5)))-camx,y=((b*mh+(CALMA||z?0:Math.cos(t*.0005+c*7)))-camy),o=CALMA?.6:.3+.7*Math.abs(Math.sin(t*.0015+c*12));cx.fillStyle=z?`rgba(220,230,255,${o})`:`rgba(190,255,150,${o})`;cx.fillRect(x*T,y*T,E*(c>.7?2:1),E*(c>.7?2:1))});cx.globalCompositeOperation='source-over'}
/* ---------- bucle ---------- */
let ult=performance.now();const DIR={ArrowUp:[0,-1,'a'],w:[0,-1,'a'],ArrowDown:[0,1,'b'],s:[0,1,'b'],ArrowLeft:[-1,0,'l'],a:[-1,0,'l'],ArrowRight:[1,0,'r'],d:[1,0,'r']};
function anda(dt){const v=dt/145;for(const k of['x','y']){const p='p'+k,d=yo[k]-yo[p];if(Math.abs(d)>.001){yo[p]+=Math.sign(d)*Math.min(Math.abs(d),v);yo.paso+=v*.5}}
 if(Math.abs(yo.px-yo.x)+Math.abs(yo.py-yo.y)>.001||ocupado)return;yo.px=yo.x;yo.py=yo.y;if(yo.nuevo){yo.nuevo=0;if(da(yo.x,yo.y))return}
 if(!ruta.length&&!meta){const k=Object.keys(tecla).find(k=>tecla[k]&&DIR[k]);if(k){const[a,b,d]=DIR[k];yo.dir=d;if(libre(yo.x+a,yo.y+b))ruta=[[yo.x+a,yo.y+b]]}}
 if(ruta.length){const[x,y]=ruta.shift();if(!libre(x,y)){ruta=[];return}yo.dir=x<yo.x?'l':x>yo.x?'r':y<yo.y?'a':'b';yo.x=x;yo.y=y;yo.nuevo=1;G.x=x;G.y=y}else if(meta)llega()}
function bucle(){const t=performance.now(),dt=Math.min(60,t-ult);ult=t;cx.setTransform(D,0,0,D,0,0);cx.imageSmoothingEnabled=false;if(G&&Zo){anda(dt);if(du){cx.fillStyle='#1d1430';cx.fillRect(0,0,W,H);dibujaDuelo(t)}else dibujaMundo(t)}else titulo(t);requestAnimationFrame(bucle)}
function titulo(t){const s=Math.max(W/200,H/110);cx.drawImage(fondo('aldea'),W/2-100*s,H-110*s,200*s,110*s);const lado=W>H&&W>700,e=Math.min(W/260,H/330)*(lado?1.35:1),x0=lado?W*.26:W/2,y0=lado?H*.96:H*.5,c=P.campanario();cx.drawImage(c,x0-28*e*1.4,y0-122*e*1.4,56*e*1.4,122*e*1.4);['causa','paja','dilema','emocion','ignorancia'].forEach((k,i)=>{const a=[-1.5,-1.02,1.02,1.5,.62][i],yy=[.02,.42,.38,.02,.72][i],by=CALMA?0:Math.sin(t*.002+i*1.7)*5*e,z=(lado?74:62)*e;cx.drawImage(P.bicho(k),x0+a*66*e-z/2,y0-z*.9-yy*110*e+by,z,z)})}
/* ---------- mandos ---------- */
cv.addEventListener('pointerdown',e=>{if(!G||ocupado||du)return;const T=16*E,x=e.clientX/T+camx,y=e.clientY/T+camy;let best=null,bd=1.25;cosas().forEach(o=>{const d=Math.hypot(x-(o.x+o.w/2),(y-(o.y+.1))*.8);if(d<bd+(o.w-1)/2&&(o.t!=='g'||!o.g.inv||true)){bd=d;best=o}});suena('toca');if(best)return ve(best);meta=null;const r=camino(Math.max(0,Math.min(Zo.t.w-1,Math.floor(x))),Math.max(0,Math.min(Zo.t.h-1,Math.floor(y))));ruta=r||[]});
// Escape no cierra el juego entero: cierra el menú abierto o abre la pausa.
addEventListener('keydown',()=>document.body.classList.add('teclado'),true);addEventListener('pointerdown',()=>document.body.classList.remove('teclado'),true);
let enMenu=false;addEventListener('keydown',e=>{if(e.key!=='Escape')return;e.stopImmediatePropagation();e.preventDefault();if(enMenu){const b=[...document.querySelectorAll('#panel [data-r]')].pop();b&&b.click()}else if(G&&!ocupado)pausaM()},true);
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.length===1?e.key.toLowerCase():e.key;if(!G||ocupado||e.target.closest&&e.target.closest('#panel,#hud'))return;if(DIR[k]){tecla[k]=1;ruta=ruta.slice(0,0);meta=null;e.preventDefault()}if(k===' '||k==='Enter'||k==='e'){const o=cosas().find(o=>pegado(o,yo.x,yo.y));if(o){e.preventDefault();meta=o;ruta=[];llega()}}if(k==='c')cuaderno();if(k==='i')irA()});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;delete tecla[k]});addEventListener('blur',()=>{tecla={}});
/* ---------- menús ---------- */
const abre=async f=>{if(ocupado||!G)return;ocupado=true;enMenu=true;ruta=[];meta=null;await f();enMenu=false;cierra();ocupado=false;cv.focus({preventScroll:true})};
const cuaderno=()=>abre(async()=>{suena('papel');while(true){const F=Object.keys(FAL),v=F.filter(k=>G.fal[k]),S=Object.keys(SES);
 const r=await pide(`<h2>Tu cuaderno</h2><p>Falacias: ${v.length} de ${F.length}. Sesgos: ${Object.keys(G.ses).length} de ${S.length}.</p><div class="album">${F.map(k=>G.fal[k]?`<button data-r="${k}">${cara(k)}<span>${FAL[k].n}</span></button>`:`<span class="falta">${cara(k,'sombra')}<span>¿?</span></span>`).join('')}</div><h3>Sesgos: las trampas de tu cabeza</h3><div class="ops">${S.map(k=>G.ses[k]?`<button class="sec" data-r="${k}">${SES[k].n}</button>`:'').join('')||'<p class="peq">Todavía ninguno. Los encontrarás en los retos del mundo.</p>'}</div><div class="ops"><button class="go" data-r="fuera">Cerrar</button></div>`);
 if(r==='fuera')return;const f=FAL[r]||SES[r],m=(G.fal[r]||G.ses[r]);suena('papel');
 await pide(`${FAL[r]?`<div class="nueva">${cara(r,'g')}<div><p class="etq">${f.b}</p><h2>${f.n}${f.l?` <small>(${f.l})</small>`:''}</h2><p><b>${f.d}</b></p></div></div>`:`<p class="etq">Sesgo</p><h2>${f.n}</h2><p><b>${f.d}</b></p>`}${f.s?`<p><b>Cómo pillarla:</b> ${f.s}</p>`:''}<p><b>${FAL[r]?'Cómo contestar':'Remedio'}:</b> ${f.a}</p>${f.v?`<div class="real"><p class="etq">Fuera de Porquesí</p><p>${f.v}</p></div>`:''}${m.ok+m.mal?`<p>La has reconocido ${m.ok} de ${m.ok+m.mal} veces.</p>`:''}<p><a href="${f.u}" target="_blank" rel="noopener">Leer la ficha completa</a></p><div class="ops"><button class="go" data-r="x">Volver al cuaderno</button></div>`)}});
const irA=()=>abre(async()=>{const l=cosas().filter(o=>o.t==='g'),s=Zo.sal;const r=await pide(`<h2>¿A dónde vas?</h2><div class="ops">${l.map((o,i)=>`<button class="sec" data-r="g${i}">${o.n}${(o.g.bicho||o.g.jefe)&&!G.gan.includes(o.g.id)?'<small>Tiene un bicho</small>':o.g.avisa&&o.g.avisa(G)?'<small>Necesita ayuda</small>':o.g.caso&&!G.gan.includes(o.g.id)&&!o.g.inv?'<small>Necesita ayuda</small>':o.g.caso&&!G.gan.includes(o.g.id)&&o.g.toca&&o.g.toca(G)?'<small>Te toca</small>':''}</button>`).join('')}${s.map((x,i)=>`<button class="sec" data-r="s${i}">Salir hacia: ${MUNDO[x.a[0]].n}</button>`).join('')}<button class="go" data-r="fuera">Quedarme aquí</button></div>`);
 if(r==='fuera')return;const o=r[0]==='g'?l[+r.slice(1)]:null,x=s[+r.slice(1)];setTimeout(()=>{if(o)ve(o);else ruta=camino(x.x,x.y)||[]},30)});
const pausaM=()=>abre(async()=>{const r=await pide(`<h2>Pausa</h2><p>${G.directo?'Esta partida suelta no se guarda':'La partida se guarda sola'}${G.directo||puede?'':', pero este navegador no deja guardar: si cierras, se pierde'}.</p><div class="ops"><button class="sec" data-r="modo">Dificultad: ${G.modo==='reto'?'Reto':'Paseo'}<small>${G.modo==='reto'?'Sin definiciones a la vista y los fallos duelen más':'Con las definiciones a la vista'}. Pulsa para cambiar.</small></button><button class="sec" data-r="menu">${G.directo?'Salir al menú de Porquesí':'Guardar y salir al menú'}</button><button class="go" data-r="x">Seguir jugando</button></div>`);if(r==='modo'){G.modo=G.modo==='reto'?'paseo':'reto';salva()}if(r==='menu'){salva();setTimeout(menu,20)}});
$('bcua').onclick=cuaderno;$('bir').onclick=irA;$('bmenu').onclick=pausaM;
const pinSon=()=>$('bson').setAttribute('aria-pressed',son);$('bson').onclick=()=>{son=!son;guarda('porquesi-sonido',son);pinSon();if(!son)A.calla();else suena('toca');cv.focus({preventScroll:true})};pinSon();
async function menu(){
 G=null;Zo=null;ocupado=true;$('hud').hidden=true;A.calla('amb');document.body.classList.add('menu');
 while(true){const m=x=>Math.max(1,Math.round(x/6e4));
  const r=await pide(`<h1>Porquesí</h1><p>Un lugar donde nadie pregunta por qué. Las trampas de las palabras han echado patas, y hay que devolverlas a su sitio.</p><div class="ops">${[1,2,3].map(i=>{const g=partida(i);return g?`<div class="hueco"><button class="go" data-r="c${i}">Partida ${i}<small>${g.final&&g.zona!=='barrio'?(g.gan.includes('sinfin')?'Terminada':'Terminada, con un camino nuevo al sur'):MUNDO[g.zona].n} · nivel ${g.niv} · ${Object.keys(g.fal).length} de ${Object.keys(FAL).length} falacias · ${m(g.ms)} min</small></button><button class="borra" data-r="b${i}" aria-label="Borrar la partida ${i}">Borrar</button></div>`:`<button class="sec" data-r="n${i}">Partida ${i}<small>Empezar de cero</small></button>`}).join('')}</div><p class="peq">${puede?'Se guarda sola en este dispositivo.':'<b>Este navegador no deja guardar:</b> si cierras el juego, se pierde la partida.'} Se juega tocando, con ratón o con teclado.</p>`);
  const i=+r[1];if(r[0]==='b'){const q=await pide(`<h2>¿Borrar la partida ${i}?</h2><p>No se puede deshacer.</p><div class="ops"><button class="go" data-r="no">No, conservarla</button><button class="sec" data-r="si">Sí, borrarla</button></div>`);if(q==='si'){delete MEM[i];try{localStorage.removeItem(CL(i))}catch{}}continue}
  hueco=i;reloj=Date.now();const g=r[0]==='c'?partida(i):await crea();document.body.classList.remove('menu');G={...nueva(),...g};break}
 zona(G.zona,G.x,G.y);if(!libre(yo.x,yo.y)){const[x,y]=Zo.ini;yo.x=yo.px=x;yo.y=yo.py=y}cierra();$('hud').hidden=false;hud();ocupado=false;salva();cv.focus({preventScroll:true})}
async function crea(){const g=nueva();
 await pide(`<p class="etq">Hace no mucho</p><p>En Porquesí había una campana que sonaba sola cada vez que alguien preguntaba <b>«¿por qué?»</b>.</p><p>Sonaba al amanecer. Sonaba en la siesta. Sonaba a las cuatro de la madrugada, porque siempre hay alguien que pregunta.</p>${SIG}`);
 await pide(`<p>Una noche, la campana dejó de sonar. Estaba rota en tres trozos.</p><p>Desde entonces, en Porquesí las cosas se hacen <b>porque sí</b>. Y las trampas que se escondían en las palabras, sin nadie que las molestara, han crecido. Han echado patas. Algunas, plumas.</p>${SIG}`);
 g.look=+await pide(`<h2>¿Quién eres?</h2><div class="looks">${LOOKS.map((l,i)=>`<button data-r="${i}" aria-label="Personaje ${i+1}"><img src="${P.gente(l).b[0].toDataURL()}" alt=""></button>`).join('')}</div>`);
 g.inicio=await pide(`<h2>Una pregunta antes de empezar</h2><p>Comparado con la mayoría de la gente, ¿cuánto crees que caes en trampas al pensar?</p><div class="ops"><button class="sec" data-r="menos">Menos que la mayoría</button><button class="sec" data-r="igual">Más o menos igual</button><button class="sec" data-r="mas">Más que la mayoría</button></div><p class="peq">Contesta con sinceridad. Alguien te lo recordará.</p>`);
 g.modo=await pide(`<h2>¿Cómo quieres jugar?</h2><div class="ops"><button class="sec" data-r="paseo">Paseo<small>Las cartas llevan la definición y los fallos duelen menos</small></button><button class="sec" data-r="reto">Reto<small>Sin definiciones, más cartas entre las que elegir y fallos que duelen</small></button></div><p class="peq">Se puede cambiar cuando quieras.</p>`);
 return g}
/* ---------- final ---------- */
async function fin(){
 if(G.final)await pide(`<p>La Maestra vuelve a reunir a todo el pueblo en la plaza. Se puede cambiar de idea.</p>${SIG}`);
 else await pide(`<div class="centro"><img class="campana" src="${P.campana(0).toDataURL()}" alt=""></div><p>Bajas de la torre. La Maestra ha unido los tres trozos. Todo el pueblo está en la plaza: Ganga, Su Canto, don Porfirio, Bruno con su gorra.</p>${G.fl.culpa?'<p>Aldonza sigue un poco apartada. Le haces un hueco a tu lado.</p>':''}<p>La campana vuelve a estar entera. Falta decidir una cosa.</p>${SIG}`);
 if(!G.final&&G.fl.acuso){const q=G.fl.acuso,n={ganga:'Doña Ganga',gallo:'Su Canto',rey:'Don Porfirio'}[q],p=await pide(`<p>${n} te mira de reojo. Delante de la jueza dijiste que había sido cosa suya, y no tenías pruebas.</p><h3>¿Qué haces?</h3><div class="ops"><button class="sec" data-r="si">Acercarte y pedir perdón</button><button class="sec" data-r="no">Hacer como si nada</button></div>`);
  await pide(`<p>${p==='si'?{ganga:'Tarda en contestar. «A mí me ha pasado con clientes. Anda, ven».',gallo:'Carraspea y te regala una pluma, muy digno: «Para que veas lo que prueba».',rey:'«Acertaste», dice, «pero sin poder demostrarlo. Hiciste mal. Y yo, peor».'}[q]:'Mira hacia otro lado. Tú también. La plaza se hace un poco más larga.'}</p>${SIG}`)}
 const r=await pide(`<h2>¿Qué hacemos con la campana?</h2><p>Todos te miran. Doscientas doce firmas pidieron silencio. Y sin preguntas, el pueblo se llenó de bichos. Las dos cosas son verdad.</p>${G.fl.m_noche?`<p>${tilin} Como en el molino: hay buenas razones en los dos platos.</p>`:''}<div class="ops"><button class="sec" data-r="sola">Colgarla como antes<small>Que suene sola con cada «¿por qué?», sea la hora que sea</small></button><button class="sec" data-r="cuerda">Colgarla con una cuerda<small>Que la toque quien tenga una pregunta. De ocho de la tarde a diez de la mañana, no</small></button><button class="sec" data-r="muchas">Fundirla en doscientas doce campanillas<small>Una para cada persona. Que cada cual decida cuándo suena</small></button></div>`);
 const T={sola:['Porque sí, no','Esa noche suena once veces. Nadie duerme. Por la mañana, con ojeras, el pueblo se reúne y discute durante horas qué hacer con el ruido. Preguntan, contestan, se escuchan. «Al menos», dice Aldonza, «ahora discutimos bien».'],cuerda:['De diez a ocho','El primer día no la toca nadie. El segundo, Lía. El tercero hay cola. A las ocho en punto se hace el silencio, y a las diez de la mañana ya hay alguien esperando con la mano en la cuerda.'],muchas:['Doscientas doce','Al principio se oye un tintineo por aquí y otro por allá. Algunas campanillas se quedan en un cajón. Otras no paran. Tomás hace sonar la suya un martes, con la brocha en la mano: «Oye, ¿por qué los martes?».']}[r];
 G.final=r;const fv=lee('porquesi-finales',[]),vf=Array.isArray(fv)?fv:[];if(!vf.includes(r)){vf.push(r);guarda('porquesi-finales',vf)}salva();const v=Object.keys(G.fal).filter(k=>FAL[k]),ord=v.map(k=>[k,G.fal[k]]).filter(x=>x[1].ok+x[1].mal).sort((a,b)=>b[1].mal/(b[1].ok+b[1].mal)-a[1].mal/(a[1].ok+a[1].mal)),pe=ord[0]&&ord[0][1].mal?ord[0][0]:null,to=G.aciertos+G.fallos;suena('gana');
 await pide(`<p class="etq">Final: ${vf.length} de 3 descubiertos</p><h1>${T[0]}</h1><p>${T[1]}</p><p>${tilin} ${{menos:'Al empezar dijiste que caes en menos trampas que la mayoría.',igual:'Al empezar dijiste que caes en trampas más o menos como todo el mundo.',mas:'Al empezar dijiste que caes en más trampas que la mayoría.'}[G.inicio]||''} Has acertado ${G.aciertos} veces y has fallado ${G.fallos}. ${G.inicio==='menos'?'Casi todo el mundo cree caer menos que los demás. No puede ser verdad para todos.':'Saber que se puede fallar es el primer paso. El segundo es revisarse.'}</p><ul class="notas"><li><b>${v.length} de ${Object.keys(FAL).length}</b> falacias en el cuaderno${NUEVAS.some(k=>!G.fal[k])?`. Las que faltan andan por ${[NUEVAS.slice(0,3).every(k=>G.fal[k])?'':'el puerto, al este del mercado',G.fal.falacia?'':'el molino, al este del bosque'].filter(Boolean).join(', y por ')||'ahí'}`:''}</li><li><b>${Object.keys(G.ses).length} de ${Object.keys(SES).length}</b> sesgos${G.gan.includes('redondo')?'':'. Los que faltan andan por el puerto, al este del mercado'}</li>${pe?`<li>La que más se te resiste: <b>${FAL[pe].n}</b>. <a href="${FAL[pe].u}" target="_blank" rel="noopener">Repasarla</a></li>`:''}<li>Argumentos buenos reconocidos: <b>${(G.limpias||{ok:0}).ok}</b></li></ul>${G.gan.includes('sinfin')?'':'<p>Al sur de la aldea se ha abierto un camino. Lleva a un sitio que conoces de sobra.</p>'}<div class="ops"><button class="go" data-r="x">Volver a la aldea</button></div>`);
 zona('aldea',14,11);G.x=14;G.y=11}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!ocupado)salva()});
window.__p={get G(){return G},get yo(){return yo},ve:n=>{const o=cosas().find(o=>o.t==='g'&&o.g.id===n);if(o)ve(o)},zona:(...a)=>zona(...a),libre:()=>!ocupado};
// Entrada directa a una zona suelta (juego.html?ir=barrio, ?ir=puerto o ?ir=molino): para clase o para quien no tiene una hora. No toca ninguna partida guardada.
const NUEVAS=['francotirador','composicion','equivalencia','falacia'];
const SUELTAS={barrio:{n:'Tu barrio',d:'Un rumor, una llamada rara, un anuncio. Alguien te enseña su móvil y tú buscas la trampa. Si la hay.',m:'Es la última zona de «Porquesí» y se puede jugar suelta. Una media hora. No se guarda.',q:'Toca el trozo del mensaje que no se sostiene',xy:[14,3]},
 puerto:{n:'Puerto de los Números',d:'Un puerto donde basta con decir un número para tener razón. Tú preguntas de dónde sale. A veces, el número es bueno.',m:'Es una zona de «Porquesí» y se puede jugar suelta. Una media hora. No se guarda.',q:'Toca el trozo que no se sostiene',xy:[2,14]},
 molino:{n:'Molino de las Razones',d:'Aquí mucha gente tiene razón y la explica fatal. Tú eliges qué razones valen y hasta dónde llegan.',m:'Es una zona de «Porquesí» y se puede jugar suelta. Una media hora. No se guarda.',q:'En los duelos, toca el trozo que no se sostiene',xy:[2,14]}};
async function directo(z){const S=SUELTAS[z];ocupado=true;document.body.classList.add('menu','suelto');const fal={};Object.keys(FAL).filter(k=>!NUEVAS.includes(k)).forEach(k=>fal[k]={ok:0,mal:0});
 const modo=await pide(`<h1>${S.n}</h1><p>${S.d}</p><div class="ops"><button class="go" data-r="paseo">Empezar<small>Con la definición de cada falacia a la vista</small></button><button class="sec" data-r="reto">Empezar en modo reto<small>Sin definiciones, y los fallos duelen más</small></button></div><p class="peq">${S.m}</p>`);
 await pide(`<div class="dicho2">${tilin}<p class="dice"><b>Tilín</b>¡Hola! Soy un trozo de campana y huelo las trampas de las palabras. Yo las llamo bichos.</p></div><p>${S.q}, ponle nombre y contesta. Y si tiene razón, se la das.</p><p>¿Te atascas? Usa un comodín: son los botones azules, y cada uno te ayuda de una forma. Cada fallo baja tu barra verde: si se vacía, pierdes el duelo y puedes repetirlo.</p>${SIG}`);
 document.body.classList.remove('menu','suelto');G={...nueva(),fal,modo,directo:1,trozos:3,farol:1,fl:{ini:1,casa:1}};zona(z,...S.xy);cierra();$('hud').hidden=false;hud();ocupado=false;cv.focus({preventScroll:true})}
mide();requestAnimationFrame(bucle);{const z=new URLSearchParams(location.search).get('ir');if(Object.hasOwn?Object.hasOwn(SUELTAS,z):SUELTAS[z])directo(z);else menu()}
})();
