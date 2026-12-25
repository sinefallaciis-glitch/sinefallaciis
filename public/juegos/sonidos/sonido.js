// Sonidos grabados para los juegos, en vez de pitidos (Miguel, 25-12-2026). El origen de cada uno está en CREDITOS.md.
// const A=Sonido(()=>son,['nota','fallo',…]);   la lista se descarga con el primer toque, para que nada llegue tarde
// A.suena('foto',{t:segundos,tono:1,v:.5});  A.nota([523,659],.12);  A.bien(); A.mal(); A.calla();
// A.suena('lluvia',{canal:'amb'}) sustituye a lo que hubiera en ese canal; A.calla('amb') lo corta.
// Si el juego está sin sonido, no suena nada y se corta lo que estuviera sonando.
window.Sonido=(activo,lista=[])=>{
 const COMUN=['nota','gana','toca','puf','soplo','bocado'],DO=523.25,bufs={},vivos=new Set(),turno={};let ac=null,listo=false;
 const abre=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
 const carga=k=>bufs[k]=bufs[k]||fetch((COMUN.includes(k)?'/cuentos-animados/sonidos/':'/juegos/sonidos/')+k+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((s,n)=>{const q=ac.decodeAudioData(b,s,n);q&&q.catch&&q.catch(()=>{})})).catch(()=>{delete bufs[k];return null});
 const para=o=>{try{o.stop()}catch(e){}vivos.delete(o)};
 // Sin nada, corta todo lo que suena; con un canal, solo lo de ese canal (el ambiente de una escena, por ejemplo).
 const calla=c=>{turno[c]=(turno[c]||0)+1;vivos.forEach(o=>(!c||o.canal===c)&&para(o))};
 const vale=()=>activo()&&!document.hidden;
 function suena(k,{t=0,tono=1,v=.5,canal=''}={}){
  if(!vale())return calla();
  if(canal)calla(canal);
  const mio=turno[canal],pide=performance.now();
  try{abre();Promise.all([carga(k),ac.state==='running'||ac.resume()]).then(([b])=>{
   // Si ha tardado más de medio segundo (red lenta, audio parado por una llamada), ya no viene a cuento.
   const va=(performance.now()-pide)/1e3;if(!b||!vale()||va>.5||(canal&&mio!==turno[canal]))return;
   const o=ac.createBufferSource(),g=ac.createGain();o.buffer=b;o.playbackRate.value=tono;o.canal=canal;g.gain.value=v;o.connect(g);g.connect(ac.destination);
   vivos.add(o);o.onended=()=>vivos.delete(o);o.start(ac.currentTime+Math.max(0,t-va))}).catch(()=>{})}catch(e){}
 }
 const nota=(fs,paso=.11,v=.4)=>fs.forEach((f,i)=>suena('nota',{t:i*paso,tono:f/DO,v}));
 // Con el primer toque se abre el sonido (los móviles no lo dejan antes) y se descarga la lista.
 const prepara=()=>{if(!activo())return;try{abre();if(!listo){listo=true;lista.forEach(carga)}}catch(e){}};
 ['pointerdown','touchend','click','keydown'].forEach(x=>addEventListener(x,prepara,true));
 document.addEventListener('visibilitychange',()=>document.hidden&&calla());
 return{suena,nota,calla,bien:()=>nota([523,659,784]),mal:()=>suena('fallo'),gana:()=>suena('gana')};
};
