// Arte de «Porquesí»: todo se dibuja aquí con código, píxel a píxel (nada de imágenes ajenas).
// suelo(mapa) pinta el terreno; OBJ son árboles, casas…; gente() crea personajes que andan; BICHOS son las falacias.
window.PIX=(()=>{
const lz=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};
const az=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mez=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const tonos=c=>[mez(c,'#1a1030',.55),mez(c,'#1a1030',.28),c,mez(c,'#fff6d8',.3),mez(c,'#fff6d8',.6)];
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
// Bola sombreada con luz arriba a la izquierda, en pocos tonos y con trama.
function bola(g,cx,cy,rx,ry,c,o={}){
 const p=Array.isArray(c)?c:tonos(c);
 for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){
  const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,d=u*u+v*v;if(d>1)continue;if(o.si&&!o.si(x,y,u,v))continue;
  const l=(-u*.55-v*.75+Math.sqrt(1-d)*.55)*.5+.5+((x+y)&1?.035:-.035);
  g.fillStyle=p[l>.93?4:l>.74?3:l>.46?2:l>.24?1:0];g.fillRect(x,y,1,1)}
}
function contorno(c,col='#1d1430'){
 const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data,a=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>120;
 g.fillStyle=col;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))g.fillRect(x,y,1,1);return c}
const linea=(g,x0,y0,x1,y1,c,e=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(g,Math.round(x0+(x1-x0)*i/n-e/2),Math.round(y0+(y1-y0)*i/n-e/2),e,e,c)};
/* ---------- terreno ---------- */
const PAL={
 aldea:{h:['#4f9a4a','#5aa852','#67b65b','#7cc56a'],c:['#c99a62','#d8ad74','#e4bf88'],f:['#ff7a8a','#ffd35c','#ffffff','#9a7bff']},
 mercado:{h:['#6f9f45','#7dae4d','#8cbc57','#a3cc69'],c:['#cfa86c','#dfbb80','#ecce98'],f:['#ff9a4a','#ffd35c','#ff6a6a','#ffffff']},
 bosque:{h:['#22584a','#296653','#31745b','#3f8766'],c:['#6d5a4a','#7d6957','#8f7a66'],f:['#7fe0ff','#c79bff','#ffef9a','#7fffc8']},
 castillo:{h:['#9a7a2e','#ad8b37','#c09d43','#d6b558'],c:['#7c5a6c','#8d6a7a','#9f7c8a'],f:['#ffd35c','#ff9a4a','#fff0b0','#d6705a']},
 espejo:{h:['#241f4d','#2b265a','#332d68','#403a7d'],c:['#5a57a0','#6b69b4','#8280cc'],f:['#bfe8ff','#d9c8ff','#ffffff','#8fd0ff']},
 puerto:{h:['#cdb27a','#dac18a','#e6d09c','#f1e0b4'],c:['#a39a92','#b5aca2','#cac2b6'],f:['#ffffff','#ff9ac0','#ffd35c','#7fd0ff']},
 molino:{h:['#a8953c','#b8a548','#c8b656','#dccb70'],c:['#b98f5c','#caa06b','#dbb480'],f:['#ff6a5a','#ffffff','#ffd35c','#8fb7ff']},
 barrio:{h:['#5c9455','#68a35e','#78b26b','#93c67f'],c:['#a9a6b4','#b9b6c4','#cbc8d4'],f:['#ff7a8a','#ffd35c','#ffffff','#c79bff']}};
const MAT={'~':'a',',':'c','=':'t','s':'s','p':'b','k':'k','z':'k'};
function suelo(m,zona){
 const W=m[0].length*16,H=m.length*16,[c,g]=lz(W,H),im=g.createImageData(W,H),D=im.data,P=PAL[zona],rnd=az(7+zona.length*13);
 const nx=[],q=n=>{const a=[];for(let i=0;i<n;i++)a.push(rnd());return a},N=q(4096),ru=(x,y,e)=>{x/=e;y/=e;const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t),n=(a,b)=>N[((a*57+b*131)%4096+4096)%4096];return(n(i,j)*(1-s(u))+n(i+1,j)*s(u))*(1-s(v))+(n(i,j+1)*(1-s(u))+n(i+1,j+1)*s(u))*s(v)};
 const mat=(x,y)=>{const f=m[Math.max(0,Math.min(m.length-1,y>>4))],k=f[Math.max(0,Math.min(f.length-1,x>>4))];return MAT[k]||'h'};
 const M=new Uint8Array(W*H),ID={h:0,c:1,a:2,s:3,t:4,b:5,k:6};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const r=mat(x,y);if('stbk'.includes(r)){M[y*W+x]=ID[r];continue}const k=mat(Math.round(x+(ru(x,y,9)-.5)*13),Math.round(y+(ru(x+500,y+90,9)-.5)*13));M[y*W+x]=ID['stbk'.includes(k)?r:k]}
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:M[y*W+x];
 const AG=zona==='espejo'?['#3a3f8f','#4a55b0','#6c80d8']:zona==='bosque'?['#1d5a70','#25708a','#3b93ab']:['#2f7fb8','#3b95cc','#63b8e2'];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const k=at(x,y),n=ru(x,y,14),r=N[(x*31+y*17*7)&4095];let col;
  if(k===0){col=P.h[n<.33?0:n<.68?1:2];if(r>.965)col=P.h[3];if(r<.03)col=P.h[0];if([1,2].includes(at(x,y+1)))col=mez(P.h[0],'#1a1030',.3);else if([1,2].includes(at(x,y-1)))col=P.h[3]}
  else if(k===1){col=P.c[n<.4?0:n<.75?1:2];if(r>.97)col=mez(P.c[0],'#1a1030',.2);if(at(x,y-1)===0||at(x-1,y)===0)col=mez(P.c[0],'#1a1030',.28)}
  else if(k===2){const o=Math.sin(x*.35+Math.sin(y*.5)*2)+Math.sin(y*.9);col=AG[o>1.35?2:n<.5?0:1];if(at(x,y-1)!==2&&at(x,y-1)>=0)col=mez(AG[0],'#1a1030',.4);if(at(x,y-2)!==2&&at(x,y-1)===2)col=AG[2]}
  else if(k===3){const fx=(x+((y>>3)&1)*8)%16,fy=y%8;col=fx===0||fy===0?mez(P.c[0],'#1a1030',.32):fx===1||fy===1?mez(P.c[2],'#ffffff',.18):P.c[((x+((y>>3)&1)*8)>>4)*7+(y>>3)*3&1?1:2];if(r>.98)col=P.c[0]}
  else if(k===4){const v=y%5;col=v===0?'#5b3a24':v===1?'#b9824f':r>.93?'#8a5c38':'#a16f42';if(at(x-1,y)!==4||at(x+1,y)!==4)col='#4a2e1c'}
  // asfalto ('k') con su línea en medio, y paso de cebra ('z')
  else if(k===6){const c=m[y>>4][x>>4],arr=(m[(y>>4)-1]||[])[x>>4],raya=c==='k'&&arr==='k'&&(m[(y>>4)-2]||[])[x>>4]!=='k'&&y%16<2&&(x>>3)%3<2;col=c==='z'&&(y>>3)%2?'#e9e6ee':raya?'#d8d3e2':n<.45?'#4d4a5e':'#565368';if(r>.95)col=mez(col,'#1a1030',.2)}
  else{const a=((x>>4)+(y>>4))&1;col=a?P.c[1]:P.c[0];if(x%16===0||y%16===0)col=mez(P.c[0],'#1a1030',.3);else if(x%16===1||y%16===1)col=P.c[2]}
  const h=hex(col),i=(y*W+x)*4;D[i]=h[0];D[i+1]=h[1];D[i+2]=h[2];D[i+3]=255}
 g.putImageData(im,0,0);
 // hierbas, flores y piedrecitas
 m.forEach((f,j)=>[...f].forEach((k,i)=>{const x=i*16,y=j*16;
  if(k==='f'||(k==='.'&&rnd()<.1))for(let q=0;q<(k==='f'?5:1);q++){const a=x+2+rnd()*12|0,b=y+3+rnd()*10|0,co=P.f[rnd()*4|0];R(g,a,b+1,1,3,P.h[0]);R(g,a-1,b,3,1,co);R(g,a,b-1,1,3,co);R(g,a,b,1,1,'#fff3b0')}
  if(MAT[k]===undefined&&rnd()<.5){const a=x+2+rnd()*11|0,b=y+4+rnd()*9|0;R(g,a,b,1,3,P.h[3]);R(g,a+2,b+1,1,2,P.h[3]);R(g,a-1,b+1,1,2,P.h[0])}
  if(k===','&&rnd()<.25){const a=x+3+rnd()*9|0,b=y+3+rnd()*9|0;R(g,a,b,3,2,mez(P.c[0],'#1a1030',.18));R(g,a,b,2,1,P.c[2])}}));
 return c}
/* ---------- objetos ---------- */
const memo={},M=(k,f)=>memo[k]||(memo[k]=f());
function arbol(c1,v){return M('ar'+c1+v,()=>{const[c,g]=lz(40,52),r=az(v*77+5);
 R(g,17,36,7,14,'#6b4530');R(g,17,36,2,14,'#8a5d40');R(g,22,36,2,14,'#4a2e22');R(g,14,48,4,2,'#6b4530');R(g,23,48,4,2,'#4a2e22');
 [[20,29,16,10],[12,24,10,9],[28,24,10,9],[20,17,13,12],[14,14,8,7],[26,13,8,7]].forEach(([x,y,a,b])=>bola(g,x+r()*2-1,y+r()*2-1,a,b,c1));
 for(let i=0;i<26;i++){const x=6+r()*28|0,y=6+r()*28|0;if(g.getImageData(x,y,1,1).data[3])R(g,x,y,2,1,tonos(c1)[r()<.5?3:1])}
 return contorno(c)})}
function pino(c1,v){return M('pi'+c1+v,()=>{const[c,g]=lz(34,58),t=tonos(c1);R(g,14,46,6,10,'#5b3a2c');R(g,14,46,2,10,'#7a5140');
 for(let k=0;k<4;k++){const y0=2+k*11,w0=5+k*3.4;for(let y=0;y<17;y++){const w=w0*(y/16)+1.5;for(let x=-w;x<=w;x++){const l=x/w;R(g,17+x,y0+y,1,1,t[y>14?0:l<-.45?3:l<.25?2:1])}}}
 return contorno(c)})}
const arbusto=c1=>M('bu'+c1,()=>{const[c,g]=lz(18,16);bola(g,6,9,5,5,c1);bola(g,12,9,5,5,c1);bola(g,9,7,6,6,c1);R(g,6,6,1,1,'#ff7a8a');R(g,11,9,1,1,'#ff7a8a');R(g,9,4,1,1,'#ffd35c');return contorno(c)});
const roca=()=>M('ro',()=>{const[c,g]=lz(18,16);bola(g,9,9,8,6,'#8f93a5');R(g,5,8,4,1,'#6d7085');R(g,10,11,3,1,'#6d7085');return contorno(c)});
const seta=()=>M('se',()=>{const[c,g]=lz(16,18);R(g,6,9,4,7,'#f3e3c8');R(g,9,9,1,7,'#cdb795');bola(g,8,7,7,6,'#d94f6a',{si:(x,y)=>y<10});R(g,4,5,2,2,'#fff');R(g,9,3,2,2,'#fff');R(g,11,7,2,1,'#fff');return contorno(c)});
function casa(pared,tejado,v=0){return M('ca'+pared+tejado+v,()=>{const W=64,[c,g]=lz(W+8,74),p=tonos(pared),t=tonos(tejado),o=4;
 R(g,o+3,34,W-6,36,p[2]);R(g,o+3,34,W-6,4,p[1]);R(g,o+W-9,34,6,36,p[1]);R(g,o+3,66,W-6,4,'#8a8494');for(let i=0;i<8;i++)R(g,o+4+i*7,66,1,4,'#6d6778');
 [[3],[W-6]].forEach(([x])=>R(g,o+x,34,3,33,'#7a5140'));R(g,o+3,49,W-6,2,'#7a5140');
 for(let y=0;y<30;y++){const e=Math.max(0,8-y*.55);for(let x=e;x<W-e;x++){const f=y%6,k=(x+(y/6&1)*4)%8;R(g,o+x,6+y,1,1,f===5?t[0]:k===0?t[1]:f===0?t[4]:t[y<8?3:2])}}
 R(g,o,35,W,2,t[0]);
 R(g,o+44,0,9,12,'#a5654e');R(g,o+44,0,2,12,'#c98468');R(g,o+43,0,11,2,'#7c4635');
 const px=v?14:27;R(g,o+px,50,11,18,'#5b3a24');R(g,o+px+1,51,9,17,'#8a5a38');R(g,o+px+4,51,1,17,'#6d452c');R(g,o+px+8,59,1,2,'#ffd35c');
 (v?[33,48]:[10,46]).forEach(x=>{R(g,o+x-1,41,11,11,'#5b3a24');R(g,o+x,42,9,9,'#ffe08a');R(g,o+x,42,9,3,'#fff3c4');R(g,o+x+4,42,1,9,'#5b3a24');R(g,o+x,46,9,1,'#5b3a24');R(g,o+x-1,52,11,3,'#7a5140');for(let i=0;i<4;i++)R(g,o+x+i*3-1,51,2,2,['#ff7a8a','#ffd35c','#ffffff'][i%3])});
 return contorno(c)})}
const campanario=()=>M('camp',()=>{const[c,g]=lz(56,122),p=tonos('#d9c9b0');R(g,10,38,36,80,p[2]);R(g,10,38,4,80,p[3]);R(g,38,38,8,80,p[1]);
 for(let y=40;y<116;y+=6)for(let x=10+(y%12?0:5);x<44;x+=10){R(g,x,y,8,1,p[1]);R(g,x,y,1,5,p[1])}
 R(g,6,112,44,7,'#8a8494');R(g,6,34,44,5,p[1]);R(g,6,33,44,2,p[4]);
 R(g,16,44,24,26,'#1d1430');bola(g,28,46,12,10,'#1d1430');R(g,26,40,4,9,'#6d452c');[18,24].forEach((x,i)=>{});
 for(let y=0;y<32;y++){const w=2+y*.72;for(let x=-w;x<=w;x++)R(g,28+x,2+y,1,1,tonos('#b5493f')[y%5===4?0:x<-w*.4?3:x<w*.35?2:1])}
 R(g,27,0,2,4,'#ffd35c');R(g,22,94,12,24,'#5b3a24');R(g,23,95,10,23,'#8a5a38');bola(g,28,95,6,5,'#8a5a38');R(g,31,106,1,2,'#ffd35c');
 R(g,24,78,8,9,'#5b3a24');R(g,25,79,6,7,'#ffe08a');return contorno(c)});
const campana=(roto=0)=>M('cp'+roto,()=>{const[c,g]=lz(40,40),b=tonos('#e0a63a');for(let y=0;y<26;y++){const w=y<4?4+y*1.6:y>21?15+(y-21):10+Math.pow((y-4)/17,2)*5;for(let x=-w;x<=w;x++){const a=x/w;if(roto===3&&x>2&&y>6)continue;if(roto>=2&&x<-3&&y>12)continue;if(roto>=1&&Math.abs(x-2)<1&&y>10)continue;R(g,20+x,7+y,1,1,b[a<-.65?1:a<-.2?4:a<.35?2:a<.75?1:0])}}
 R(g,17,2,6,6,b[1]);R(g,19,3,2,3,'#1d1430');if(!roto)bola(g,20,35,3,3,b);return contorno(c)});
const puesto=(c1,g1)=>M('pu'+c1+g1,()=>{const[c,g]=lz(52,50),t=tonos(c1);R(g,4,14,3,34,'#6b4530');R(g,45,14,3,34,'#6b4530');R(g,3,31,46,14,'#a16f42');R(g,3,31,46,3,'#c98f5c');for(let i=0;i<6;i++)R(g,3+i*8,34,1,11,'#6b4530');
 const F={fruta:['#e0483e','#ffb43a','#6fbf4a'],frasco:['#7fd0ff','#c79bff','#ff9ac0'],farol:['#ffd35c','#ffd35c','#ffb43a'],pescado:['#9fc4dc','#c8dce8','#7fa8c9'],pan:['#d99a4e','#e6b06a','#c98240']}[g1];for(let i=0;i<9;i++){if(g1==='frasco'){R(g,6+i*5,25,3,6,F[i%3]);R(g,6+i*5,23,2,2,'#fff')}else if(g1==='farol'){if(i%2)continue;R(g,6+i*5,22,5,8,'#5b3a24');R(g,7+i*5,24,3,5,F[0])}else bola(g,7+i*4.6,28-(i%2)*2,3,3,F[i%3])}
 for(let x=0;x<50;x++)for(let y=0;y<13;y++){const f=(x>>3)&1,e=y>10&&((x%8)<1||(x%8)>6);if(e)continue;R(g,1+x,4+y,1,1,f?(y<3?'#ffffff':y>9?'#cfc4d6':'#f3ecf2'):t[y<3?3:y>9?1:2])}
 return contorno(c)});
const fuente=()=>M('fu',()=>{const[c,g]=lz(52,48),p=tonos('#b4b7c9');bola(g,26,34,24,11,p);bola(g,26,32,20,8,['#2f7fb8','#2f7fb8','#3b95cc','#63b8e2','#c8efff']);R(g,23,14,6,18,p[2]);R(g,23,14,2,18,p[4]);R(g,28,14,1,18,p[0]);bola(g,26,15,10,4,p);bola(g,26,14,7,2.500,'#63b8e2');bola(g,26,8,3,4,p);return contorno(c)});
const pozo=()=>M('pz',()=>{const[c,g]=lz(36,42);R(g,4,8,3,26,'#6b4530');R(g,29,8,3,26,'#6b4530');for(let y=0;y<10;y++)for(let x=-y*1.6-3;x<=y*1.6+3;x++)R(g,18+x,1+y,1,1,tonos('#b5493f')[y%4===3?0:x<-3?3:2]);R(g,7,14,22,2,'#8a5a38');R(g,17,15,1,9,'#d8c9a0');bola(g,18,32,16,9,'#9a9db0');bola(g,18,29,12,5,'#1d1430');linea(g,24,33,27,38,'#3a3450',1);linea(g,27,38,25,41,'#3a3450',1);return contorno(c)});
const cartel=()=>M('ct',()=>{const[c,g]=lz(18,20);R(g,8,9,3,10,'#6b4530');R(g,1,2,16,9,'#a16f42');R(g,1,2,16,2,'#c98f5c');R(g,4,5,10,1,'#4a2e1c');R(g,4,7,7,1,'#4a2e1c');return contorno(c)});
const cofre=a=>M('co'+a,()=>{const[c,g]=lz(18,18);R(g,2,8,14,8,'#a1602e');R(g,2,8,14,2,'#c98446');if(a){R(g,2,2,14,5,'#7c4420');R(g,3,6,12,3,'#1d1430')}else{bola(g,9,8,7,5,'#c07a3c',{si:(x,y)=>y<9});R(g,8,8,3,4,'#ffd35c')}R(g,4,3,1,13,'#ffd35c');R(g,13,3,1,13,'#ffd35c');return contorno(c)});
const farola=()=>M('fa',()=>{const[c,g]=lz(12,34);R(g,5,10,2,22,'#3b3450');R(g,3,30,6,3,'#3b3450');R(g,2,2,8,9,'#3b3450');R(g,3,4,6,6,'#ffe08a');R(g,4,5,3,3,'#fffbe0');return contorno(c)});
const caja=()=>M('cj',()=>{const[c,g]=lz(16,16);R(g,1,2,14,13,'#a16f42');R(g,1,2,14,2,'#c98f5c');R(g,1,8,14,1,'#6b4530');R(g,4,2,1,13,'#6b4530');R(g,11,2,1,13,'#6b4530');return contorno(c)});
const barril=()=>M('ba',()=>{const[c,g]=lz(14,18);bola(g,7,9,6,8,'#a16f42');R(g,1,5,12,1,'#5b4a4a');R(g,1,12,12,1,'#5b4a4a');bola(g,7,3,5,2,'#6b4530');return contorno(c)});
const valla=()=>M('va',()=>{const[c,g]=lz(16,16);R(g,0,6,16,2,'#c9a06c');R(g,0,11,16,2,'#a57c4c');R(g,2,3,3,12,'#d8b27e');R(g,11,3,3,12,'#d8b27e');R(g,4,3,1,12,'#8a6238');R(g,13,3,1,12,'#8a6238');return c});
const muro=()=>M('mu',()=>{const[c,g]=lz(16,30),r=az(9),t=tonos('#d9b24a');for(let y=0;y<30;y++)for(let x=0;x<16;x++)R(g,x,y,1,1,t[y<10?(r()<.35?4:3):(r()<.3?1:r()<.6?3:2)]);for(let i=0;i<16;i++){const a=r()*13|0,b=11+r()*17|0;R(g,a,b,3,1,t[r()<.5?0:4])}R(g,0,10,16,1,t[0]);R(g,0,20,16,2,'#8a5a38');R(g,0,20,16,1,'#b07a48');R(g,0,28,16,2,t[0]);return c});
const espejo=()=>M('es',()=>{const[c,g]=lz(48,70);bola(g,24,34,21,32,'#d6a94a');bola(g,24,34,17,28,['#4a55b0','#5b6cc8','#7f96e6','#b7c8ff','#eef3ff']);linea(g,14,44,30,16,'#ffffff',2);linea(g,22,50,34,28,'#dfe8ff',1);R(g,12,64,24,5,'#a5803a');return contorno(c)});
const trono=()=>M('tr',()=>{const[c,g]=lz(36,50);R(g,5,4,26,42,'#b5493f');R(g,8,9,20,20,'#d9685a');R(g,3,2,5,44,'#e0b23a');R(g,28,2,5,44,'#e0b23a');bola(g,5,3,3,3,'#ffd35c');bola(g,30,3,3,3,'#ffd35c');R(g,6,29,24,9,'#d9685a');R(g,6,38,24,8,'#8f3730');return contorno(c)});
/* ---------- el puerto ---------- */
const barco=c1=>M('bq'+c1,()=>{const[c,g]=lz(72,78),t=tonos(c1);R(g,33,4,3,50,'#6b4530');R(g,33,4,1,50,'#8a5d40');
 for(let y=0;y<34;y++){const w=6+y*.62;for(let x=0;x<w;x++)R(g,38+x,9+y,1,1,x>w-2?'#cfc4d6':(y%12<2?t[3]:'#fff6e8'));const w2=3+y*.45;for(let x=0;x<w2;x++)R(g,31-x,12+y*.9,1,1,x>w2-2?'#cfc4d6':'#f3ecf2')}
 R(g,36,2,9,4,t[2]);R(g,43,3,2,3,t[1]);
 for(let y=0;y<19;y++){const a=4+Math.max(0,y-4)*.55,b=68-Math.pow(y/18,1.6)*13;for(let x=a;x<b;x++)R(g,x,52+y,1,1,y<2?t[4]:y<5?t[2]:y%5===4?'#5b3a24':x<a+4?'#c98f5c':x<b-12?'#a16f42':'#8a5a38')}
 [16,28,40,52].forEach(x=>{bola(g,x,60,2.5,2.5,'#ffe08a')});R(g,4,48,9,5,'#8a5a38');R(g,4,48,9,1,'#c98f5c');contorno(c);
 for(let i=0;i<9;i++)R(g,2+i*8,71+(i%2),6,2,i%2?'#c8efff':'#63b8e2');return c});
const astillero=()=>M('as',()=>{const[c,g]=lz(84,62);for(let i=0;i<3;i++){linea(g,16+i*26,60,24+i*26,44,'#6b4530',3);linea(g,32+i*26,60,24+i*26,44,'#6b4530',3)}
 for(let y=0;y<20;y++){const a=5+Math.max(0,y-3)*.7,b=79-Math.pow(y/19,1.6)*15;for(let x=a;x<b;x++){const falta=(y>4&&y<14)&&((x>44&&x<62));R(g,x,28+y,1,1,falta?((x|0)%6<2?'#7a5140':'#2b1a12'):y%5===4?'#8a5a38':x<b-12?'#d9a86a':'#b9824f')}}
 R(g,40,2,3,28,'#8a5d40');linea(g,41,4,66,14,'#6b4530',3);linea(g,65,14,65,26,'#d8c9a0',1);R(g,60,26,11,4,'#d9a86a');linea(g,8,58,30,20,'#a5763a',2);linea(g,14,59,36,21,'#a5763a',2);for(let i=0;i<7;i++)linea(g,11+i*3.2,53-i*5.4,16+i*3.2,54-i*5.4,'#c99a5a',1);return contorno(c)});
const faro=()=>M('fr',()=>{const[c,g]=lz(48,126);for(let y=0;y<84;y++){const w=9+y*.085;for(let x=-w;x<=w;x++){const roja=(y/14|0)%2===0,t=tonos(roja?'#c8433a':'#f0ece4');R(g,24+x,32+y,1,1,t[x<-w*.45?3:x<w*.3?2:1])}}
 R(g,8,114,32,9,'#8a8494');R(g,8,114,32,2,'#b4b0be');R(g,11,29,26,4,'#3b3450');for(let i=0;i<7;i++)R(g,11+i*4,23,1,6,'#3b3450');R(g,11,22,26,1,'#3b3450');R(g,16,14,16,15,'#ffe08a');R(g,18,16,6,11,'#fffbe0');R(g,23,14,2,15,'#3b3450');for(let y=0;y<9;y++){const w=2+y;R(g,24-w,5+y,w*2,1,tonos('#c8433a')[y<4?3:2])}R(g,23,1,2,5,'#3b3450');
 R(g,19,100,10,15,'#5b3a24');R(g,20,101,8,14,'#8a5a38');[48,72].forEach(y=>{R(g,21,y,6,8,'#5b3a24');R(g,22,y+1,4,6,'#ffe08a')});return contorno(c)});
/* ---------- el molino ---------- */
// cuadro = giro de las aspas (0-7); rota = le falta un trozo de un aspa
const molino=(cuadro=0,rota=0)=>M('ml'+cuadro+rota,()=>{const[c,g]=lz(100,124),cx=50,cy=42;
 for(let y=0;y<82;y++){const w=14+y*.14;for(let x=-w;x<=w;x++)R(g,cx+x,36+y,1,1,tonos('#f0e6d6')[x<-w*.5?3:x<w*.35?2:1])}
 for(let i=0;i<26;i++){const r=az(i+3);R(g,40+r()*22,50+r()*62,4,1,'#d3c4ae')}
 for(let y=0;y<22;y++){const w=3+y*.72;for(let x=-w;x<=w;x++)R(g,cx+x,16+y,1,1,tonos('#b5493f')[y%5===4?0:x<-w*.4?3:x<w*.35?2:1])}
 R(g,24,114,52,6,'#8a8494');R(g,43,94,14,22,'#5b3a24');R(g,44,95,12,21,'#8a5a38');R(g,49,95,1,21,'#6d452c');R(g,53,105,1,2,'#ffd35c');
 [[38,76],[56,70]].forEach(([x,y])=>{R(g,x,y,7,9,'#5b3a24');R(g,x+1,y+1,5,7,'#ffe08a')});
 contorno(c);const[d,q]=lz(100,124);
 for(let k=0;k<4;k++){const a=cuadro*Math.PI/16+k*Math.PI/2+.35,u=Math.cos(a),v=Math.sin(a),L=rota&&k===3?21:39;
  for(let i=9;i<L;i++)for(let j=1;j<11;j++){const x=cx+u*i-v*j,y=cy+v*i+u*j;R(q,x,y,1,1,i%7===2||j===10||j===5?'#8a5a38':'#fff6e0');R(q,x+.5,y,1,1,i%7===2||j===10||j===5?'#8a5a38':'#fff6e0')}
  linea(q,cx,cy,cx+u*(L+1),cy+v*(L+1),'#6b4530',3)}
 bola(q,cx,cy,4,4,'#ffd35c');contorno(d);g.drawImage(d,0,0);return c});
const trigo=()=>M('tg',()=>{const[c,g]=lz(20,26),r=az(5);for(let i=0;i<9;i++){const x=2+i*2,h=12+r()*6|0;R(g,x,25-h,1,h,'#b98a2e');R(g,x-1,22-h,2,5,i%2?'#ffd766':'#e8b53c');R(g,x,20-h,1,2,'#fff0b0')}return contorno(c)});
const huerto=()=>M('hu',()=>{const[c,g]=lz(84,34);R(g,2,6,80,26,'#7a5436');for(let j=0;j<3;j++){R(g,2,11+j*9,80,2,'#5b3a24');for(let i=0;i<8;i++){const x=6+i*10;if(j===1&&i>2&&i<6){bola(g,x+1,9+j*9,3,2,'#4a2e1c');continue}R(g,x,8+j*9,3,3,'#ff8a3a');R(g,x-1,3+j*9,1,5,'#4f9a3a');R(g,x+1,2+j*9,1,6,'#6fbf4a');R(g,x+3,3+j*9,1,5,'#4f9a3a')}}return contorno(c)});
const burro=()=>M('bo',()=>{const[c,g]=lz(44,38),t='#9a8f9c';[[12],[17],[28],[33]].forEach(([x],i)=>{R(g,x,24,3,11,i%2?'#7d7480':'#8d8390');R(g,x,34,3,3,'#3b3450')});bola(g,23,20,14,8,t);linea(g,11,18,9,8,t,7);R(g,5,-1+1,3,10,'#8d8390');R(g,11,0,3,10,'#8d8390');R(g,6,2,1,7,'#e0b4b8');bola(g,8,12,6,5,t);bola(g,4,15,4,3,'#e6dfe6');R(g,7,10,2,2,'#1d1430');R(g,2,14,1,1,'#3b3450');linea(g,36,16,40,27,'#7d7480',2);R(g,39,27,3,5,'#3b3450');R(g,13,8,2,9,'#3b3450');R(g,1,18,7,2,'#ff8a3a');R(g,-1+1,17,2,1,'#6fbf4a');return contorno(c)});
const hoyo=()=>M('hy',()=>{const[c,g]=lz(34,24);bola(g,25,13,8,7,'#8a5f3c');bola(g,13,16,11,6,'#8a5f3c');bola(g,13,16,8,4,['#1d1430','#1d1430','#2b1a12','#2b1a12','#3a2418']);linea(g,25,2,22,15,'#c98f5c',2);R(g,20,14,5,5,'#b4b7c9');return contorno(c)});
/* ---------- el barrio de hoy ---------- */
const bloque=(pared,toldo,v=0)=>M('bl'+pared+toldo+v,()=>{const W=78,H=112,[c,g]=lz(W,H),p=tonos(pared),t=tonos(toldo),r=az(v*31+pared.charCodeAt(2)+toldo.charCodeAt(3));
 R(g,3,10,72,98,p[2]);R(g,3,10,4,98,p[3]);R(g,68,10,7,98,p[1]);R(g,1,7,76,5,p[1]);R(g,1,7,76,2,p[4]);R(g,3,104,72,5,'#6d6778');
 R(g,14,1,2,7,'#3b3450');R(g,10,2,10,1,'#3b3450');R(g,56,1,10,7,p[0]);
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){const x=10+i*21,y=18+j*21,luz=r()<.45;R(g,x-1,y-1,15,14,p[0]);R(g,x,y,13,12,luz?'#ffe08a':'#7fa8c9');R(g,x,y,13,3,luz?'#fff3c4':'#a9cbe4');R(g,x+6,y,1,12,p[0]);
  if((i+j+v)%3===0){for(let k=0;k<15;k++)R(g,x-1+k,y-2,1,6,(k>>1)&1?'#fff6e8':t[2])}
  if((i+j)%2){R(g,x-2,y+10,17,1,'#3b3450');for(let k=0;k<17;k+=2)R(g,x-2+k,y+10,1,6,'#3b3450');R(g,x-2,y+15,17,1,'#3b3450');if(r()<.7)bola(g,x+3+r()*7,y+10,3,2,'#5aa852')}}
 if(v===1){R(g,8,84,62,20,'#2c2450');R(g,10,86,24,16,'#ffe08a');R(g,10,86,24,4,'#fff3c4');R(g,38,86,13,18,'#5b3a24');R(g,40,88,9,10,'#ffe08a');R(g,54,86,14,16,'#ffe08a');for(let k=0;k<66;k++)R(g,6+k,79,1,8+(k%8>5?-1:0),(k>>3)&1?'#fff6e8':t[2])}
 else{R(g,30,82,18,22,p[0]);R(g,32,84,14,20,'#5b3a24');R(g,33,85,5,18,'#a9cbe4');R(g,40,85,5,18,'#7fa8c9');R(g,28,79,22,4,t[1]);R(g,28,79,22,1,t[4]);[10,56].forEach(x=>{R(g,x-1,85,13,12,p[0]);R(g,x,86,11,10,'#ffe08a');R(g,x+5,86,1,10,p[0])})}
 return contorno(c)});
const coche=c1=>M('cc'+c1,()=>{const[c,g]=lz(52,30),t=tonos(c1);bola(g,26,12,16,10,t);R(g,12,7,12,7,'#bfe0f4');R(g,27,7,12,7,'#a5cde6');R(g,24,3,3,12,t[1]);R(g,3,14,46,9,t[2]);R(g,3,14,46,2,t[4]);R(g,3,21,46,3,t[1]);R(g,2,16,3,4,'#fff3c4');R(g,47,16,3,4,'#d9382f');[13,38].forEach(x=>{bola(g,x,24,5,5,'#26212f');bola(g,x,24,2,2,'#b9b6c4')});return contorno(c)});
const parada=()=>M('pd',()=>{const[c,g]=lz(56,46);R(g,3,6,3,38,'#3b3450');R(g,50,6,3,38,'#3b3450');R(g,8,12,40,22,'#bfe0f4');R(g,8,12,40,3,'#e6f4fc');linea(g,14,30,26,16,'#ffffff',2);R(g,1,3,54,5,'#b5303f');R(g,1,3,54,1,'#e07a6a');R(g,12,33,32,3,'#a16f42');R(g,14,36,2,7,'#3b3450');R(g,40,36,2,7,'#3b3450');R(g,40,13,8,12,'#ffd35c');return contorno(c)});
const tablon=()=>M('tb',()=>{const[c,g]=lz(38,38);R(g,5,8,3,28,'#5b3a24');R(g,30,8,3,28,'#5b3a24');R(g,1,4,36,22,'#a16f42');R(g,3,6,32,18,'#d9b27a');R(g,0,2,38,3,'#b5303f');[[5,8,8,10,'#fffdf4'],[15,7,7,8,'#ffe08a'],[24,9,9,12,'#fffdf4'],[14,17,8,6,'#bfe0f4']].forEach(([x,y,w,h,k])=>{R(g,x,y,w,h,k);R(g,x+w/2-1|0,y,2,2,'#d9382f');for(let j=3;j<h-1;j+=2)R(g,x+1,y+j,w-3,1,'#8f93a5')});return contorno(c)});
const banco=()=>M('bc',()=>{const[c,g]=lz(36,22);R(g,2,3,32,3,'#b9824f');R(g,2,8,32,3,'#a16f42');R(g,1,13,34,3,'#c98f5c');[4,29].forEach(x=>{R(g,x,2,2,19,'#3b3450')});return contorno(c)});
/* ---------- personajes: 4 direcciones × 3 pasos ---------- */
function gente(o){
 const F={};for(const d of['b','a','l'])F[d]=[0,1,2].map(p=>{const[c,g]=lz(20,28),X=2,pi=tonos(o.piel),pe=tonos(o.pelo),ro=tonos(o.ropa),pa=o.pant||'#3b3450',s=p===1?1:0,z=p===2?1:0,y0=p?1:0;
  if(o.falda){R(g,X+4,20,8,4,ro[1]);R(g,X+5,24,2,2-s,pa);R(g,X+9,24,2,2-z,pa)}else{R(g,X+5,21,3,5-s*2,pa);R(g,X+8,21,3,5-z*2,pa);R(g,X+5,25-s*2,3,1,'#5b3a24');R(g,X+8,25-z*2,3,1,'#5b3a24')}
  R(g,X+4,14+y0,8,8-y0,ro[2]);R(g,X+4,14+y0,2,7,ro[3]);R(g,X+11,14+y0,1,8-y0,ro[1]);
  if(d==='l'){R(g,X+7,15+y0+s,2,5,ro[1]);R(g,X+7,20+y0+s,2,1,pi[2])}else{R(g,X+3,15+y0+s,1,5,ro[1]);R(g,X+12,15+y0+z,1,5,ro[1]);R(g,X+3,19+y0+s,1,2,pi[2]);R(g,X+12,19+y0+z,1,2,pi[2])}
  bola(g,X+8,8+y0,6,6,[pi[1],pi[2],pi[2],pi[2],pi[3]]);
  const t=o.tipo||'corto';
  if(d==='b'){bola(g,X+8,5+y0,6.500,5,pe,{si:(x,y)=>y<6+y0||(x<X+4&&y<9+y0)||(x>X+11&&y<9+y0)});R(g,X+5,8+y0,1,2,'#1d1430');R(g,X+10,8+y0,1,2,'#1d1430');R(g,X+4,10+y0,1,1,'#f09a8a');R(g,X+11,10+y0,1,1,'#f09a8a');R(g,X+7,11+y0,2,1,pi[0]);
   if(t==='largo'){R(g,X+1,6+y0,2,10,pe[1]);R(g,X+13,6+y0,2,10,pe[1])}}
  else if(d==='a'){bola(g,X+8,7+y0,6.500,6.500,pe);if(t==='largo')R(g,X+3,8+y0,10,8,pe[1])}
  else{bola(g,X+8,5+y0,6.500,5.500,pe,{si:(x,y)=>y<6+y0||x>X+8});R(g,X+4,8+y0,1,2,'#1d1430');R(g,X+2,9+y0,1,1,pi[2]);if(t==='largo')R(g,X+10,7+y0,4,9,pe[1])}
  if(t==='mono')bola(g,X+(d==='l'?11:8),1.500+y0,3,2.500,pe);
  if(t==='calvo'&&d!=='a'){bola(g,X+8,5+y0,5.500,4,[pi[1],pi[2],pi[2],pi[3],pi[4]])}
  if(o.barba&&d!=='a'){R(g,X+(d==='l'?2:4),11+y0,d==='l'?6:8,3,pe[2]);R(g,X+(d==='l'?3:5),14+y0,d==='l'?4:6,1,pe[1])}
  if(o.gorro){const q=tonos(o.gorro);bola(g,X+8,4+y0,7,4.500,q,{si:(x,y)=>y<5+y0});R(g,X+(d==='l'?0:1),5+y0,d==='l'?14:14,1,q[0])}
  if(o.corona){R(g,X+4,0+y0,8,3,'#ffd35c');[4,7,11].forEach(k=>R(g,X+k,-1+y0,1,2,'#fff0a0'))}
  if(o.capa){const q=tonos(o.capa);if(d==='a')R(g,X+3,14+y0,10,9,q[2]);else{R(g,X+2,14+y0,2,9,q[1]);R(g,X+12,14+y0,2,9,q[1])}}
  if(o.panuelo&&d!=='a')R(g,X+4,13+y0,8,2,o.panuelo);
  return contorno(c)});
 F.r=F.l.map(c=>{const[d,g]=lz(20,28);g.translate(20,0);g.scale(-1,1);g.drawImage(c,0,0);return d});return F}
/* ---------- bichos: las falacias, de cerca (96 × 96) ---------- */
const ojo=(g,x,y,r=5,m=1,c='#1d1430')=>{bola(g,x,y,r,r*1.1,['#cfd6ee','#e9edfb','#ffffff','#ffffff','#ffffff']);bola(g,x+m,y+1,r*.55,r*.65,[c,c,c,c,mez(c,'#ffffff',.5)]);R(g,x+m-1,y-1,2,2,'#fff')};
const boca=(g,x,y,w,h=5)=>{bola(g,x,y,w,h,['#3a0f24','#5a1734','#6e1d3e','#6e1d3e','#8a2a4c'],{si:(a,b)=>b>=y-1});for(let i=-w+2;i<w-2;i+=4)R(g,x+i,y-1,2,2,'#fff')};
const B={
 adhominem:g=>{bola(g,48,64,34,24,'#6c6f58');bola(g,28,50,14,14,'#6c6f58');bola(g,66,46,16,17,'#6c6f58');bola(g,48,44,20,20,'#7d8066');ojo(g,40,42,6);ojo(g,56,42,6);boca(g,48,56,12,7);linea(g,76,60,88,40,'#6c6f58',7);bola(g,89,36,6,6,'#50523f');[[14,76],[82,80],[30,86],[60,88]].forEach(([x,y])=>bola(g,x,y,5,3,'#50523f'));linea(g,34,33,43,37,'#3a2418',2);linea(g,62,33,53,37,'#3a2418',2)},
 dilema:g=>{const a='#3fae7a',b='#d9574f';for(let i=0;i<22;i++)bola(g,48+Math.sin(i*.5)*6,88-i*1.5,13-i*.2,6,i%4<2?a:'#ffd35c');linea(g,46,58,24,36,a,10);linea(g,50,58,72,36,b,10);bola(g,22,28,15,12,a);bola(g,74,28,15,12,b);ojo(g,17,25,4,-1);ojo(g,28,25,4,-1);ojo(g,69,25,4);ojo(g,80,25,4);boca(g,20,34,7,4);boca(g,76,34,7,4)},
 mayoria:g=>{[[24,72],[48,76],[72,72],[34,52],[62,52],[48,32]].forEach(([x,y],i)=>{[[-9,0],[9,0],[0,-6],[0,5],[-6,-5],[6,-5]].forEach(([u,v])=>bola(g,x+u,y+v,8,7,'#f0ead8'));bola(g,x,y+1,7,7,'#4a3f58');ojo(g,x-3,y-1,2.500,i%2);ojo(g,x+3,y-1,2.500,i%2);R(g,x-2,y+4,4,1,'#f0ead8')})},
 emocion:g=>{const c='#5fb4e8';for(let y=0;y<30;y++){const w=y*.75;for(let x=-w;x<=w;x++)R(g,48+x,10+y,1,1,tonos(c)[x<-w*.3?3:x<w*.4?2:1])}bola(g,48,58,28,28,c);ojo(g,36,56,10,0,'#2a3a7a');ojo(g,60,56,10,0,'#2a3a7a');R(g,32,51,4,4,'#fff');R(g,56,51,4,4,'#fff');linea(g,42,75,48,71,'#1d3a6a',2);linea(g,48,71,54,75,'#1d3a6a',2);[[26,72],[70,74],[22,86],[76,88]].forEach(([x,y])=>bola(g,x,y,4,6,'#a8dcf8'));linea(g,24,42,34,38,'#1d3a6a',2);linea(g,72,42,62,38,'#1d3a6a',2)},
 autoridad:g=>{for(let y=0;y<46;y++){const w=14+y*.55;for(let x=-w;x<=w;x++)R(g,48+x,46+y,1,1,tonos('#5a3f9a')[Math.abs(x)<2?4:x<-w*.4?3:x<w*.3?2:1])}bola(g,48,42,16,17,'#1d1430');ojo(g,42,42,4);ojo(g,55,42,4);for(let y=0;y<15;y++)for(let x=-34+y*2.2;x<=34-y*2.2;x++)R(g,48+x,24+(y-7),1,1,tonos('#2c2450')[y<6?3:2]);R(g,34,26,28,8,'#2c2450');linea(g,76,24,78,42,'#ffd35c',2);bola(g,78,45,4,5,'#ffd35c');bola(g,48,64,8,8,'#ffd35c');R(g,45,63,6,2,'#a5762a');linea(g,20,60,10,78,'#5a3f9a',9);R(g,4,76,12,14,'#f4e8c8')},
 causa:g=>{for(let i=0;i<12;i++){const a=i*Math.PI/6;linea(g,66+Math.cos(a)*17,28+Math.sin(a)*17,66+Math.cos(a)*25,28+Math.sin(a)*25,'#ffb43a',3)}bola(g,66,28,16,16,'#ffd35c');[['#2f8f7a',22,40],['#d9574f',16,50],['#3b6fc0',20,60]].forEach(([c,x,y])=>bola(g,x,y,16,7,c));bola(g,44,64,24,20,'#e08a3a');bola(g,54,44,12,16,'#e8a04a');bola(g,56,34,11,10,'#f0b060');R(g,50,18,4,8,'#d9382f');R(g,55,16,4,10,'#d9382f');R(g,60,19,4,7,'#d9382f');for(let i=0;i<8;i++)R(g,66+i,34+i/2,1,8-i,'#ffd35c');bola(g,64,46,3,6,'#d9382f');ojo(g,58,32,4);linea(g,38,82,36,92,'#ffb43a',3);linea(g,52,82,54,92,'#ffb43a',3)},
 generaliza:g=>{for(let i=0;i<4;i++)bola(g,24+i*9,74+(i%2)*3,9,8,['#6fbf4a','#7fcf58'][i%2]);for(let i=0;i<4;i++)linea(g,24+i*9,80,22+i*9,90,'#3f7a2c',2);linea(g,54,66,58,52,'#6fbf4a',8);bola(g,60,40,28,28,'#a5803a');bola(g,60,40,23,23,['#9fd0e8','#bfe4f4','#dff4ff','#ffffff','#ffffff']);bola(g,60,42,13,14,['#2b1a44','#4a2f7a','#6a45a8','#8a62cc','#c0a0f0']);bola(g,61,43,6,8,'#1d1430');R(g,54,34,5,5,'#fff');linea(g,46,24,54,30,'#fff',3);boca(g,18,72,5,3)},
 pendiente:g=>{for(let x=0;x<96;x++){const y=54+x*.36;for(let k=y;k<96;k++)R(g,x,k,1,1,k<y+3?'#ffffff':'#bcd3ea')}bola(g,46,42,32,32,['#9fb8dc','#bfd4ee','#e4effc','#ffffff','#ffffff']);ojo(g,36,38,6);ojo(g,56,36,7);boca(g,47,54,13,8);[[20,26],[66,60],[30,64],[62,20]].forEach(([x,y])=>linea(g,x,y,x+7,y+4,'#8fa9d0',2));bola(g,86,66,6,6,'#e4effc');bola(g,8,40,4,4,'#e4effc');R(g,18,50,5,3,'#7a5140');linea(g,74,28,86,18,'#7a5140',3)},
 ignorancia:g=>{const c=['#8f8fd0','#b0b0e6','#d4d4f6','#eeeeff','#ffffff'];bola(g,48,40,26,28,c);for(let x=22;x<75;x++){const h=36+Math.sin(x*.42)*6;for(let y=40;y<40+h;y++)R(g,x,y,1,1,c[x<34?3:x<60?2:1])}ojo(g,38,38,7,0,'#4a2f7a');ojo(g,58,38,7,0,'#4a2f7a');bola(g,48,56,6,8,'#4a2f7a');linea(g,20,50,8,40,c[2],7);linea(g,76,50,88,40,c[2],7);R(g,82,14,8,3,'#ffd35c');R(g,88,16,3,7,'#ffd35c');R(g,84,22,5,3,'#ffd35c');R(g,84,28,3,3,'#ffd35c')},
 paja:g=>{const t=tonos('#e0b84a');R(g,45,50,6,44,'#7a5140');R(g,14,54,68,5,'#7a5140');for(let i=0;i<70;i++){const r=az(i)();linea(g,16+(i%2)*60+r*4,54+az(i+9)()*10,10+(i%2)*72+r*6,62+az(i+3)()*12,t[1+(i%4)],1)}for(let y=0;y<34;y++){const w=15+y*.2;for(let x=-w;x<=w;x++)R(g,48+x,48+y,1,1,(x>>3)+(y>>3)&1?'#b5493f':'#8f3730')}bola(g,48,34,17,17,'#e8cf8a');linea(g,38,30,44,36,'#3a2418',2);linea(g,44,30,38,36,'#3a2418',2);linea(g,53,30,59,36,'#3a2418',2);linea(g,59,30,53,36,'#3a2418',2);for(let i=0;i<9;i++)R(g,39+i*2,42+(i%2)*2,2,2,'#3a2418');bola(g,48,20,26,5,'#6b4a8a');bola(g,48,14,14,11,'#6b4a8a');R(g,35,17,26,3,'#ffd35c');for(let i=0;i<14;i++)linea(g,36+i*2,82,33+i*2.300,94,t[i%5],1);bola(g,82,46,6,5,'#2b2440');bola(g,87,41,4,4,'#2b2440');R(g,90,41,4,2,'#ffb43a')},
 circular:g=>{for(let i=0;i<64;i++){const a=-1.1+i/63*5.6,r=30;bola(g,48+Math.cos(a)*r,52+Math.sin(a)*r,11-Math.max(0,i-40)*.32,11-Math.max(0,i-40)*.32,i%6<3?'#e07a3a':'#ffc06a')}bola(g,62,24,15,12,'#e07a3a');ojo(g,60,20,5,1);ojo(g,72,22,4,1);boca(g,72,31,9,6);linea(g,78,30,74,37,'#ffc06a',4)},
 tuquoque:g=>{bola(g,46,58,22,26,'#3fae5a');bola(g,34,62,10,20,'#2f7fb8');for(let i=0;i<3;i++)linea(g,34+i*5,80,26+i*4,94,['#d9382f','#ffd35c','#2f7fb8'][i],5);bola(g,54,32,19,18,'#3fae5a');bola(g,58,32,10,11,'#f4f0e0');ojo(g,58,29,6,1);for(let i=0;i<13;i++)for(let k=0;k<15-i;k++)R(g,68+i,26+i*.8+k*.7,1,1,i<4?'#ffd35c':'#e0a63a');bola(g,68,43,5,4,'#a5762a');linea(g,44,14,38,4,'#d9382f',4);linea(g,50,13,50,2,'#ffd35c',4);linea(g,56,14,62,4,'#d9382f',4);linea(g,64,60,84,58,'#2f7fb8',7);R(g,84,55,8,4,'#1d1430')},
 // puerto
 francotirador:g=>{[[30,26],[24,22],[18,18],[12,14],[6,10]].forEach(([r],i)=>bola(g,46,42,r,r,i%2?['#e9e2d2','#f4efe4','#ffffff','#ffffff','#ffffff']:'#d9382f'));R(g,30,66,6,24,'#8a5a38');R(g,56,66,6,24,'#8a5a38');ojo(g,35,36,7,1);ojo(g,57,36,7,-1);boca(g,46,54,11,6);[[8,18],[84,72],[14,80],[80,14],[88,44]].forEach(([x,y])=>{bola(g,x,y,3,3,'#3b3450')});linea(g,72,58,88,30,'#a16f42',4);linea(g,86,34,90,25,'#d8d3e2',4);bola(g,91,21,4,6,'#d9382f');linea(g,20,58,8,66,'#d9382f',5);[[46,12],[76,42],[46,72]].forEach(([x,y])=>R(g,x-1,y-1,3,3,'#7a1a1a'))},
 composicion:g=>{const k=['#d9a86a','#3b95cc','#e0a63a','#d9574f','#6fbf4a','#8f6fc0'],caja=(x,y,w,h,c)=>{const t=tonos(c);R(g,x,y,w,h,t[2]);R(g,x,y,w,3,t[4]);R(g,x,y,3,h,t[3]);R(g,x+w-3,y,3,h,t[1]);R(g,x,y+h-2,w,2,t[0])};[[6,72,22,20],[28,74,20,18],[48,70,24,22],[72,74,18,18],[14,52,24,20],[38,52,20,22],[58,50,24,20],[26,32,22,20],[48,30,22,22],[36,12,24,20]].forEach(([x,y,w,h],i)=>caja(x,y,w,h,k[i%6]));ojo(g,37,42,7,1);ojo(g,58,41,7,-1);boca(g,48,60,14,8);linea(g,14,62,2,48,'#8a5a38',5);linea(g,82,60,94,46,'#8a5a38',5);R(g,43,17,10,2,'#1d1430');R(g,43,23,7,2,'#1d1430')},
 equivalencia:g=>{const o=tonos('#d6a94a');R(g,45,26,6,58,o[2]);R(g,45,26,2,58,o[4]);R(g,28,84,40,7,o[1]);R(g,28,84,40,2,o[4]);linea(g,10,30,86,30,'#d6a94a',5);[12,84].forEach(x=>{linea(g,x,32,x-9,58,'#8a6a2a',1);linea(g,x,32,x+9,58,'#8a6a2a',1)});bola(g,14,60,14,6,o,{si:(x,y)=>y>=59});bola(g,82,60,14,6,o,{si:(x,y)=>y>=59});bola(g,14,55,4,3,'#b9b6c4');R(g,18,54,3,1,'#ff9ac0');bola(g,82,45,13,13,'#7d86a8');bola(g,72,45,5,8,'#9aa3c0');linea(g,76,48,72,57,'#7d86a8',4);ojo(g,80,41,2.5,-1);bola(g,48,24,17,15,o);ojo(g,41,21,5,1);ojo(g,55,21,5,-1);boca(g,48,31,8,4)},
 // molino
 falacia:g=>{const r='#c8433a';bola(g,48,16,13,12,'#a16f42');R(g,43,24,10,18,'#8a5a38');R(g,43,24,3,18,'#c98f5c');for(let y=0;y<32;y++){const w=26+y*.35;for(let x=-w;x<=w;x++)R(g,48+x,40+y,1,1,tonos('#b9824f')[y<3?4:x<-w*.4?3:x<w*.35?2:1])}R(g,10,72,76,9,r);R(g,10,72,76,2,'#ec8a7a');for(let i=0;i<7;i++)bola(g,14+i*11.5,82+(i%3)*2,3,4+(i%2)*3,r);ojo(g,36,52,7,1);ojo(g,60,52,7,-1);linea(g,26,41,41,46,'#3a2418',3);linea(g,70,41,55,46,'#3a2418',3);boca(g,48,64,10,5);linea(g,22,58,7,46,'#b9824f',6);linea(g,74,58,90,46,'#b9824f',6);linea(g,1,38,12,49,r,3);linea(g,12,38,1,49,r,3)},
 // jefes
 sello:g=>{const r='#c8433a';[[14,26],[82,26],[10,58],[86,58]].forEach(([x,y],i)=>{linea(g,48,52,x,y+8,'#8a5a38',6);R(g,x-3,y-12,6,10,'#a16f42');bola(g,x,y-13,5,4,'#c98f5c');R(g,x-10,y-3,20,8,'#b9824f');R(g,x-10,y+4,20,4,r)});bola(g,48,56,27,30,'#5a3f6a');for(let y=0;y<26;y++){const w=8+y*.4;for(let x=-w;x<=w;x++)R(g,48+x,58+y,1,1,'#f4e8c8')}ojo(g,38,42,8,1);ojo(g,59,42,8,-1);linea(g,27,30,45,36,'#1d1430',3);linea(g,70,30,52,36,'#1d1430',3);boca(g,48,56,11,6);linea(g,38,68,58,80,r,4);linea(g,58,68,38,80,r,4);for(let y=0;y<10;y++)R(g,48-26+y*2,20-y+4,52-y*4,1,tonos('#2c2450')[y>6?3:2]);R(g,34,12,28,9,'#2c2450');R(g,34,18,28,3,r);[30,48,66].forEach((x,i)=>bola(g,x,88+(i%2)*3,5,5,r))},
 cifra:g=>{const c='#8a4fb0';for(let i=0;i<8;i++){const s=i<4?-1:1,k=i%4,x0=48+s*(6+k*5),x1=48+s*(16+k*9),y1=[92,88,80,66][k];for(let q=0;q<16;q++){const u=q/15,x=x0+(x1-x0)*u+Math.sin(u*5+k)*3*s,y=62+(y1-62)*u+Math.sin(u*3.1)*6;bola(g,x,y,6-u*3.2,6-u*3.2,i%2?'#7a429c':c)}}
  bola(g,48,38,27,30,c);bola(g,38,18,6,4,'#b888d8');ojo(g,37,38,9,1);ojo(g,60,38,9,-1);[37,60].forEach(x=>{for(let a=0;a<40;a++)R(g,x+Math.cos(a*.157)*11,38+Math.sin(a*.157)*11.5,2,2,'#ffd35c')});R(g,47,37,3,2,'#ffd35c');boca(g,48,57,10,6);
  R(g,1,40,22,24,'#fffaf0');R(g,1,40,22,1,'#1d1430');[[4,8],[9,12],[14,19]].forEach(([x,h],i)=>R(g,x,62-h,4,h,['#5a8fc0','#5a8fc0','#b5303f'][i]));R(g,2,62,20,1,'#1d1430');
  R(g,75,36,20,24,'#fffaf0');bola(g,85,48,8,8,'#ffd35c');for(let y=40;y<48;y++)R(g,85,y,y-39+0,1,'#b5303f');linea(g,64,10,82,2,'#ffd35c',3);R(g,60,8,6,6,'#ffb43a')},
 ganga:g=>{for(let y=0;y<40;y++){const w=24+y*.35;for(let x=-w;x<=w;x++)R(g,48+x,56+y,1,1,tonos('#c8437a')[Math.abs(x%12)<2?4:x<-w*.3?3:x<w*.4?2:1])}bola(g,48,38,20,20,'#f0c09a');bola(g,48,20,24,14,'#7a2f8a');bola(g,28,30,9,14,'#7a2f8a');bola(g,68,30,9,14,'#7a2f8a');ojo(g,40,38,5);ojo(g,57,38,5);boca(g,48,51,10,7);R(g,30,60,36,4,'#ffd35c');[36,44,52,60].forEach(x=>bola(g,x,66,3,3,'#ffd35c'));linea(g,20,64,8,44,'#f0c09a',7);R(g,0,32,18,12,'#fffaf0');R(g,3,36,12,1,'#b5493f');R(g,3,39,9,1,'#b5493f');linea(g,76,64,88,46,'#f0c09a',7);linea(g,88,48,90,32,'#8a5a38',3);R(g,82,24,16,9,'#a16f42');bola(g,48,8,5,5,'#ffd35c')},
 gallo:g=>{for(let i=0;i<16;i++){const a=i*Math.PI/8;linea(g,48,40,48+Math.cos(a)*52,40+Math.sin(a)*52,i%2?'#ffd35c':'#ffb43a',4)}['#2f8f7a','#3b6fc0','#7a4fc0','#d9574f'].forEach((c,i)=>bola(g,16+i*3,34+i*12,18,8,c));bola(g,46,68,28,24,'#d96a2a');bola(g,54,42,16,22,'#f0a040');bola(g,56,28,14,13,'#ffc06a');[44,51,58,65].forEach((x,i)=>bola(g,x,12-(i%2)*4,4,8,'#d9382f'));for(let i=0;i<12;i++)R(g,68+i,28+i/2,1,11-i*.9,'#ffd35c');bola(g,68,44,4,8,'#d9382f');ojo(g,60,26,5);linea(g,54,17,64,20,'#8f1f1a',2);R(g,40,56,24,4,'#ffd35c');bola(g,52,64,6,6,'#ffe9a0')},
 rey:g=>{for(let y=0;y<44;y++){const w=22+y*.5;for(let x=-w;x<=w;x++)R(g,48+x,52+y,1,1,Math.abs(x)<7?'#f4f0e0':tonos('#b5303f')[x<-w*.4?3:x<w*.3?2:1])}for(let i=0;i<10;i++)R(g,44+(i%2)*6,56+i*4,2,2,'#1d1430');bola(g,48,52,24,7,'#f4f0e0');bola(g,48,36,18,18,'#f0c8a0');bola(g,48,48,16,11,['#a58a3a','#c9a84a','#e0c060','#f4dc8a','#fff0b8']);ojo(g,41,34,5);ojo(g,56,34,5);R(g,43,46,10,2,'#5a1734');for(let x=30;x<67;x++)R(g,x,14,1,10,x%2?'#e0b23a':'#ffd35c');[30,42,54,66].forEach(x=>{for(let i=0;i<9;i++)R(g,x-(4-i/2.200),14-9+i,Math.max(1,9-Math.abs(i-8)),1,'#ffd35c')});[36,48,60].forEach((x,i)=>bola(g,x,19,3,3,['#d9382f','#3fae7a','#3b6fc0'][i]));linea(g,82,92,86,40,'#e0b23a',4);bola(g,86,36,7,7,'#ffd35c')},
 // el móvil: por fuera no se ve ningún bicho
 movil:g=>{R(g,26,8,44,82,'#2c2450');R(g,24,12,48,74,'#2c2450');R(g,24,12,2,74,'#6a5fa0');R(g,29,15,38,66,'#dfe8f7');R(g,29,15,38,9,'#8fb4d8');R(g,42,10,12,2,'#6a5fa0');[[31,28,26,'#ffffff'],[39,43,26,'#bfe8c8'],[31,58,30,'#ffffff']].forEach(([x,y,w,k])=>{R(g,x,y,w,11,k);R(g,x+3,y+3,w-8,2,'#7d86a8');R(g,x+3,y+7,w-14,1,'#a9b2cc')});bola(g,48,76,4,3,'#8fb4d8');bola(g,72,14,10,10,'#d9382f');R(g,71,8,3,8,'#fff');R(g,71,18,3,3,'#fff')},
 sinfin:g=>{for(let i=0;i<46;i++){const a=i*.21,x=48+Math.sin(a)*(26+i*.25),y=92-i*1.15;bola(g,x,y,9,5,i%8<4?'#6a4fc0':'#8f7ae0')}R(g,24,6,48,70,'#1d1730');R(g,22,10,52,62,'#1d1730');R(g,22,10,2,62,'#6a5fa0');for(let y=0;y<58;y++)for(let x=0;x<42;x++)R(g,27+x,12+y,1,1,mez('#3b2f8f','#e05a9a',Math.floor(y/58*7)/7));ojo(g,38,32,8,0,'#3b2f8f');ojo(g,58,32,8,0,'#3b2f8f');R(g,30,20,14,2,'#1d1730');R(g,52,20,14,2,'#1d1730');boca(g,48,54,15,9);[[78,14,'1'],[14,30,''],[84,44,''],[12,58,'']].forEach(([x,y],i)=>{bola(g,x,y,8-i,8-i,'#d9382f');R(g,x-1,y-4,2,5,'#fff');R(g,x-1,y+2,2,2,'#fff')});linea(g,22,62,8,78,'#6a4fc0',6);linea(g,74,62,88,74,'#6a4fc0',6)},
 reflejo:null};
const bicho=k=>M('bi'+k,()=>{const[c,g]=lz(100,100);g.translate(2,2);B[k](g);g.setTransform(1,0,0,1,0,0);return contorno(c)});
return{lz,R,az,mez,tonos,bola,contorno,linea,suelo,arbol,pino,arbusto,roca,seta,casa,campanario,campana,puesto,fuente,pozo,cartel,cofre,farola,caja,barril,valla,muro,espejo,trono,barco,astillero,faro,molino,trigo,huerto,burro,hoyo,bloque,coche,parada,banco,tablon,gente,bicho,PAL,BICHOS:Object.keys(B)};
})();
