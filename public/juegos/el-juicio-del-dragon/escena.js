// Sala y personajes de «El juicio del dragón»: piezas sencillas de Three.js (r128), sin archivos de fuera.
// JU.sala() monta la sala; JU.persona(id) y JU.dragon() devuelven un muñeco con .cara(gesto), .habla(sí/no) y .mueve(t,dt); las personas, también .lengua(color) y .saca(sí/no).
(()=>{
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI;
const mate=new T.MeshLambertMaterial({vertexColors:true}),luz=new T.MeshBasicMaterial({vertexColors:true});
const une=(l,mat=mate)=>{const P=[],N=[],C=[],c=new T.Color(),m=new T.Matrix4(),q=new T.Quaternion();
 for(const [g0,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx] of l){const g=g0.index?g0.toNonIndexed():g0.clone();m.compose(V(x,y,z),q.setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz));g.applyMatrix4(m);c.set(col);
  const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}for(let i=0;i<p.length;i+=3)C.push(c.r,c.g,c.b);g.dispose()}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));
 const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=mat===mate;return o};
const caja=new T.BoxGeometry(1,1,1),bola=new T.SphereGeometry(1,22,16),cil=new T.CylinderGeometry(1,1,1,22),cono=new T.ConeGeometry(1,1,16),toro=new T.TorusGeometry(1,.16,10,28),media=new T.SphereGeometry(1,22,10,0,PI*2,0,PI/2),tronco=new T.CylinderGeometry(.62,1,1,22);
const B=(c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>[caja,c,x,y,z,rx,ry,rz,sx,sy,sz],E=(c,x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>[bola,c,x,y,z,rx,ry,rz,sx,sy,sz],Ci=(c,x,y,z,r,h,rx=0,ry=0,rz=0)=>[cil,c,x,y,z,rx,ry,rz,r,h,r],Co=(c,x,y,z,r,h,rx=0,ry=0,rz=0)=>[cono,c,x,y,z,rx,ry,rz,r,h,r],To=(c,x,y,z,r,g=1,rx=0,ry=0,rz=0)=>[toro,c,x,y,z,rx,ry,rz,r,r,r*g];
const grupo=(p,x,y,z,...h)=>{const g=new T.Group();g.position.set(x,y,z);h.forEach(o=>g.add(o));p.add(g);return g};

// ---------- Personas ----------
// Los gestos mueven cejas, párpados, boca y brazos: [ceja, alto de ceja, párpado, boca (curva), brazos, inclinación]
const GESTOS={normal:[0,0,.1,.35,0,0],enfado:[.5,-.05,.28,-.7,.55,.1],contento:[-.12,.07,.05,1,.45,-.05],sorpresa:[-.3,.16,-.1,0,1.5,-.12],apuro:[-.5,.06,.2,-.45,.15,.12],piensa:[.2,.1,.3,-.1,.7,.05]};
const ROPA={
 paca:{piel:'#f1c7a5',pelo:'#8a4b2a',ropa:'#e9a23b',alto:1,ancho:1.15,extra:c=>{c.cab.add(une([E('#fffaf0',0,.62,-.02,.5,.34,.5),E('#fffaf0',-.28,.72,0,.27),E('#fffaf0',.28,.72,0,.27),E('#fffaf0',0,.84,0,.3),Ci('#fffaf0',0,.44,-.02,.5,.18)]));c.cu.add(une([B('#fffaf0',0,.75,.46,.72,.95,.1),B('#fffaf0',0,1.28,.4,.5,.3,.1,-.2)]))}},
 fermin:{piel:'#e8b48a',pelo:'#8f959e',ropa:'#5f7a4a',alto:.95,ancho:1.1,calvo:1,bigote:'#8f959e',extra:c=>{c.cab.add(une([Ci('#4a5b3a',0,.46,0,.56,.12),E('#5f7a4a',0,.5,-.04,.55,.26,.55),B('#4a5b3a',0,.44,.5,.6,.07,.35,.15)]));c.cu.add(une([To('#c4553a',0,1.42,.02,.36,1.8,PI/2),B('#c4553a',.18,1.12,.42,.2,.6,.1,0,0,-.1)]))}},
 lola:{piel:'#8a5a3c',pelo:'#2b2130',ropa:'#6a5acd',alto:1.12,ancho:.88,ojeras:1,extra:c=>{c.cab.add(une([E('#2b2130',0,.56,-.12,.34),E('#2b2130',-.46,.05,-.12,.24,.5,.26),E('#2b2130',.46,.05,-.12,.24,.5,.26)]));c.cu.add(une([E('#fff3c4',-.2,1.02,.4,.07),E('#fff3c4',.2,.72,.5,.09),E('#fff3c4',-.25,.45,.56,.08),To('#d8d0ff',0,1.4,.02,.32,1.6,PI/2)]))}},
 pinon:{piel:'#f6d6bd',pelo:'#e0762c',ropa:'#8f2f5c',alto:1.06,ancho:1,bigote:'#e0762c',gafas:1,extra:c=>{c.cab.add(une([E('#e0762c',-.35,.5,0,.28),E('#e0762c',.35,.5,0,.28),E('#e0762c',0,.62,0,.34)]));c.cu.add(une([Co('#ffd166',-.17,1.3,.42,.13,.3,0,0,-PI/2),Co('#ffd166',.17,1.3,.42,.13,.3,0,0,PI/2),E('#ffd166',0,1.3,.44,.07),E('#ff8a3c',.32,.98,.42,.12,.09,.1),Ci('#4d7a3a',.32,1.08,.42,.02,.08)]))}},
 tomas:{piel:'#c98a5e',pelo:'#3b2a22',ropa:'#3d6fb0',alto:1.02,ancho:.95,sudor:1,extra:c=>{c.cab.add(une([Ci('#2f5a94',0,.5,0,.54,.24),Ci('#3d6fb0',0,.64,0,.6,.1),B('#1f3d66',0,.4,.48,.7,.05,.36,.18),Ci('#ffd166',0,.52,.53,.09,.04,PI/2)]));c.cu.add(une([B('#8a5a30',.56,.62,.16,.3,.46,.56),B('#6b4423',.56,.8,.18,.34,.14,.6),B('#6b4423',.02,1.02,.44,.1,1.15,.06,0,0,.72),B('#ffffff',.56,.95,.1,.05,.3,.36,0,0,.1)]))}},
 nadia:{piel:'#d9a578',pelo:'#c0392b',ropa:'#2f7f86',alto:1.04,ancho:.92,extra:c=>{c.cab.add(une([E('#c0392b',-.46,-.12,-.12,.18,.42,.18),E('#c0392b',.46,-.12,-.12,.18,.42,.18),E('#ffd166',-.46,-.5,-.12,.09),E('#ffd166',.46,-.5,-.12,.09)]));c.cu.add(une([B('#235f65',-.2,1.1,.4,.12,.62,.08),B('#235f65',.2,1.1,.4,.12,.62,.08),B('#235f65',0,.68,.5,.62,.4,.08)]));c.bd.add(une([Ci('#5b4632',.02,-.62,.12,.03,1.5,.2),B('#3b3b46',.02,.1,.26,.24,.3,.24),E('#ffe08a',.02,.1,.26,.12)]))}},
 berta:{piel:'#e8b48a',pelo:'#d9477f',ropa:'#2aa39a',alto:.98,ancho:1.08,extra:c=>{c.cab.add(une([E('#d9477f',0,.72,-.06,.46,.42,.44),E('#e2608f',0,1.06,-.06,.34,.3,.33),E('#d9477f',.05,1.32,-.06,.19,.17,.19),E('#d9477f',-.5,-.02,-.1,.17,.34,.2),E('#d9477f',.5,-.02,-.1,.17,.34,.2),To('#ffd166',0,.52,.02,.47,1,PI/2),E('#ffd166',-.53,-.24,.06,.07),E('#ffd166',.53,-.24,.06,.07)]));c.cu.add(une([B('#fff0f5',0,.72,.47,.7,.9,.1),B('#e2608f',0,.55,.53,.42,.26,.05),Ci('#b9c6cf',-.08,.72,.56,.025,.3,0,0,.2),Ci('#b9c6cf',.06,.72,.56,.025,.3,0,0,-.2),B('#8a5a30',.14,.68,.56,.05,.26,.03)]))}},
 severo:{piel:'#f1d3c0',pelo:'#1f1b2e',ropa:'#2b2740',alto:1.18,ancho:.9,bigotin:1,extra:c=>{c.cab.add(une([Co('#1f1b2e',0,.5,-.05,.36,.62,-.35),E('#1f1b2e',0,.36,-.12,.5,.34,.46)]));c.cu.add(une([B('#c62f4a',0,1.02,.4,.16,.62,.08),Co('#fffaf0',-.12,1.36,.36,.14,.26,0,0,.6),Co('#fffaf0',.12,1.36,.36,.14,.26,0,0,-.6),[tronco,'#3a3358',0,.72,-.12,0,0,0,.72,1.42,.5]]))}},
 jueza:{piel:'#c98a5e',pelo:'#f4f0e6',ropa:'#3a2236',alto:1.05,ancho:1.1,gafas:1,extra:c=>{const r=[E('#f4f0e6',0,.4,-.08,.54,.36,.5)];for(const s of[-1,1])for(let i=0;i<4;i++)r.push(Ci('#f4f0e6',s*.5,.3-i*.2,-.04,.14,.24,0,0,PI/2),Ci('#d8d0bf',s*.63,.3-i*.2,-.04,.05,.02,0,0,PI/2));c.cab.add(une(r));c.cu.add(une([B('#fffaf0',0,1.22,.42,.3,.4,.08)]))}},
 clara:{piel:'#f6d6bd',pelo:'#d9b45a',ropa:'#d9603b',alto:1,ancho:.95,extra:c=>{c.cab.add(une([E('#d9b45a',0,.5,-.3,.32),To('#7a4a2a',0,.34,0,.5,1.2,PI/2,0,0),Ci('#b9c6cf',-.17,.44,.44,.13,.1,PI/2),Ci('#b9c6cf',.17,.44,.44,.13,.1,PI/2),Ci('#9fdcff',-.17,.44,.5,.09,.02,PI/2),Ci('#9fdcff',.17,.44,.5,.09,.02,PI/2)]));c.cu.add(une([B('#7a4a2a',0,.62,.5,.7,.5,.08),B('#b9c6cf',-.15,.72,.56,.05,.3,.04),B('#e9a23b',.12,.72,.56,.07,.26,.04)]));const r=reloj();r.scale.setScalar(.5);r.position.set(0,.72,.86);c.cu.add(r)}}};
const reloj=()=>{const l=[Ci('#c98a28',0,0,-.06,1.12,.2,PI/2),Ci('#fffaf0',0,0,.03,.98,.12,PI/2)];for(let i=0;i<12;i++){const a=i*PI/6;l.push(B('#2b2740',Math.sin(a)*.8,Math.cos(a)*.8,.1,i%3?.05:.09,i%3?.12:.2,.02,0,0,-a))}l.push(B('#2b2740',.13,.2,.12,.09,.55,.02,0,0,-.6),B('#2b2740',-.26,.2,.13,.06,.75,.02,0,0,.9),E('#c62f4a',0,0,.13,.08));return une(l)};
const JURADO=[{piel:'#f1c7a5',pelo:'#d9b45a',ropa:'#4d9e57'},{piel:'#8a5a3c',pelo:'#1f1b16',ropa:'#e2708a'},{piel:'#e8b48a',pelo:'#8f959e',ropa:'#3d6fb0',bigote:'#8f959e',calvo:1},{piel:'#c98a5e',pelo:'#3b2a22',ropa:'#e9a23b',gafas:1},{piel:'#f6d6bd',pelo:'#c0392b',ropa:'#6a5acd'},{piel:'#d9a578',pelo:'#2b2130',ropa:'#2f7f86'}];
const persona=id=>{const p=typeof id==='number'?JURADO[id]:ROPA[id],g=new T.Group(),c={g,cu:new T.Group()};g.add(c.cu);g.scale.setScalar(1);c.cu.scale.set(p.ancho||1,p.alto||1,p.ancho||1);
 c.cu.add(une([[tronco,p.ropa,0,.78,0,0,0,0,.6,1.36,.52],E(p.ropa,0,1.4,0,.4,.2,.34),Ci(p.piel,0,1.52,0,.15,.2)]));
 c.cab=grupo(c.cu,0,2.02,0);const l=[E(p.piel,0,0,0,.52,.54,.5),E(p.piel,-.52,-.02,0,.1,.14,.08),E(p.piel,.52,-.02,0,.1,.14,.08),E(p.piel,0,-.08,.5,.09,.08,.1),E('#f08a7c',-.3,-.16,.4,.1,.06,.05),E('#f08a7c',.3,-.16,.4,.1,.06,.05)];
 if(!p.calvo)l.push(E(p.pelo,0,.16,-.09,.55,.48,.5),E(p.pelo,-.24,.4,.2,.26,.17,.24),E(p.pelo,.2,.42,.2,.3,.16,.24));if(p.ojeras)l.push(E('#5a3528',-.19,-.06,.44,.12,.04,.04),E('#5a3528',.19,-.06,.44,.12,.04,.04));c.cab.add(une(l));
 c.ojos=[-1,1].map(s=>{const o=grupo(c.cab,s*.19,.06,.42,une([E('#ffffff',0,0,0,.125,.145,.08)]));o.pu=une([E('#1f1b16',0,0,.05,.065,.078,.045),E('#ffffff',.022,.03,.09,.02)]);o.add(o.pu);o.pa=une([[media,p.piel,0,0,0,0,0,0,.14,.16,.105]]);o.add(o.pa);return o});
 c.ce=[-1,1].map(s=>grupo(c.cab,s*.2,.28,.45,une([B(p.calvo?'#8f959e':p.pelo==='#f4f0e6'?'#cfc6b4':p.pelo,0,0,0,.24,.06,.07)])));
 // Boca: una curva que se dibuja de nuevo al cambiar de gesto, y otra abierta para hablar.
 const mb=new T.MeshBasicMaterial({color:'#7a2a22'});c.bo=grupo(c.cab,0,-.24,.46);c.linea=new T.Mesh(new T.BufferGeometry(),mb);c.bo.add(c.linea);c.abierta=une([E('#7a2a22',0,0,0,.12,.1,.05)]);c.dentro=une([E('#ffffff',0,-.045,.025,.075,.04,.035)],new T.MeshLambertMaterial({color:'#f08a9c'}));c.abierta.add(c.dentro);c.bo.add(c.abierta);c.abierta.visible=false;c.fuera=une([E('#ffffff',0,-.13,.07,.105,.19,.045,-.25)],c.dentro.material);c.fuera.add(une([B('#000000',0,-.13,.117,.014,.2,.01,-.25)],new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.18})));c.fuera.visible=false;c.bo.add(c.fuera);let sac=0,quiere=0;c.lengua=x=>c.dentro.material.color.set(x==='azul'?'#2f62e6':'#f08a9c');c.saca=x=>{quiere=x?1:0};
 if(p.bigote)c.cab.add(une([E(p.bigote,-.14,-.17,.5,.17,.07,.08,0,0,.25),E(p.bigote,.14,-.17,.5,.17,.07,.08,0,0,-.25)]));if(p.bigotin)c.cab.add(une([Co(p.pelo,-.14,-.16,.52,.035,.26,0,0,1.35),Co(p.pelo,.14,-.16,.52,.035,.26,0,0,-1.35)]));
 if(p.gafas)c.cab.add(une([To('#3b3b46',-.19,.06,.5,.16,1),To('#3b3b46',.19,.06,.5,.16,1),B('#3b3b46',0,.07,.53,.1,.03,.03)]));
 if(p.sudor){c.gota=une([E('#8fd8ff',0,0,0,.05,.07,.04),Co('#8fd8ff',0,.07,0,.035,.1)]);c.gota.position.set(.36,.2,.42);c.cab.add(c.gota)}
 const brazo=s=>{const b=grupo(c.cu,s*.46,1.36,.02,une([[cil,p.ropa,0,-.27,0,0,0,0,.125,.56,.125],E(p.ropa,0,0,0,.15),E(p.piel,0,-.6,0,.135)]));return b};c.bi=brazo(-1);c.bd=brazo(1);if(p.extra)p.extra(c);
 let G='normal',a=GESTOS.normal.slice(),ha=false,n=Math.random()*9,pa=2+Math.random()*3;const curva=k=>{const q=new T.QuadraticBezierCurve3(V(-.13,.05*k,0),V(0,-.09*k,.03),V(.13,.05*k,0));c.linea.geometry.dispose();c.linea.geometry=new T.TubeGeometry(q,8,.022,5)};curva(.35);
 c.cara=x=>{G=GESTOS[x]?x:'normal'};c.habla=x=>{ha=x};c.mira=null;
 c.mueve=(t,dt)=>{const o=GESTOS[G],k=Math.min(1,dt*9);let m=false;for(let i=0;i<6;i++){const d=(o[i]-a[i])*k;if(i===3&&Math.abs(d)>.002)m=true;a[i]+=d}if(m)curva(a[3]);t+=n;
  c.ce.forEach((q,i)=>{q.rotation.z=(i?1:-1)*a[0];q.position.y=.28+a[1]});pa-=dt;const cierra=pa<.12;if(pa<0)pa=2+Math.random()*4;c.ojos.forEach(q=>{q.pa.rotation.x=cierra?1.35:-.75+a[2]*1.6;q.pa.visible=true;q.pu.position.x=Math.sin(t*.4)*.018});
  const v=ha?Math.abs(Math.sin(t*13))*.75+Math.abs(Math.sin(t*7.3))*.4:0;sac+=(quiere-sac)*k;const sl=sac>.04;c.fuera.visible=sl;c.fuera.scale.set(1.25,Math.max(.05,sac)*1.25,1.2);c.dentro.visible=!sl;
  c.abierta.visible=ha||sl||G==='sorpresa';c.linea.visible=!c.abierta.visible;c.abierta.scale.set(sl?1.25:1,sl?1.2:G==='sorpresa'&&!ha?1.3:.35+v,1);
  c.cab.rotation.z=Math.sin(t*1.1)*.03+(ha?Math.sin(t*5)*.04:0);c.cab.rotation.x=a[5]+(ha?Math.sin(t*6.1)*.05:0);c.cab.position.y=2.02+Math.sin(t*2)*.012;
  c.bi.rotation.z=-.22-a[4]*.9-(ha?Math.abs(Math.sin(t*3.1))*.35:0);c.bd.rotation.z=.22+a[4]*.9+(ha?Math.abs(Math.sin(t*2.6+1))*.4:0);c.bi.rotation.x=c.bd.rotation.x=-a[4]*.5-(ha?.35:0);c.cu.position.y=Math.abs(Math.sin(t*(ha?5:1.6)))*(ha?.03:.008);if(c.gota){const y=(t*.5)%1;c.gota.position.y=.25-y*.45;c.gota.scale.setScalar(y<.9?1:.01)}};
 return c};

// ---------- Brasa ----------
const dragon=()=>{const v='#4fae6a',o='#8fd68f',b='#ffe6b0',n='#ff8a3c',g=new T.Group(),c={g,cu:new T.Group()};g.add(c.cu);
 c.cu.add(une([E(v,0,1.05,0,1.02,1.12,.9),E(b,0,.98,.36,.74,.92,.66),E(v,-.62,.28,.45,.42,.3,.56),E(v,.62,.28,.45,.42,.3,.56),...[-1,1].flatMap(s=>[-1,0,1].map(i=>Co('#fffaf0',s*.62+i*.17,.2,1,.07,.2,PI/2))),Co(n,0,2.02,-.62,.18,.46,-.5),Co(n,0,1.5,-.95,.2,.5,-1),Co(n,0,.9,-1.05,.2,.5,-1.4)]));
 const co=[];for(let i=0;i<7;i++)co.push(E(v,.5+i*.32,.32+Math.sin(i*.5)*.1,-.75-Math.sin(i*.42)*.35,.4-i*.045));co.push(Co(n,2.75,.42,-.7,.26,.5,0,0,-1.3));c.cola=grupo(c.cu,0,0,0,une(co));
 c.cab=grupo(c.cu,0,2.5,.12);c.cab.add(une([E(v,0,0,0,.86,.72,.74),E(o,0,-.2,.52,.62,.42,.5),E('#2f7a48',-.2,-.04,.98,.07,.05,.04),E('#2f7a48',.2,-.04,.98,.07,.05,.04),E('#ffa08a',-.6,-.2,.5,.14,.09,.08),E('#ffa08a',.6,-.2,.5,.14,.09,.08),Co('#fff3d0',-.42,.72,-.12,.14,.5,-.15,0,.3),Co('#fff3d0',.42,.72,-.12,.14,.5,-.15,0,-.3),Co(n,0,.78,-.2,.16,.4,-.3),E(v,-.86,.16,-.1,.26,.14,.1,0,0,-.4),E(v,.86,.16,-.1,.26,.14,.1,0,0,.4)]));
 c.ojos=[-1,1].map(s=>{const q=grupo(c.cab,s*.33,.26,.56,une([E('#ffffff',0,0,0,.23,.27,.16)]));q.pu=une([E('#1f1b16',0,0,.1,.125,.155,.075),E('#ffffff',.045,.07,.165,.042),E('#ffffff',-.04,-.05,.165,.02)]);q.add(q.pu);q.pa=une([[media,v,0,0,0,0,0,0,.25,.29,.2]]);q.add(q.pa);return q});
 c.ce=[-1,1].map(s=>grupo(c.cab,s*.33,.6,.58,une([B('#2f7a48',0,0,0,.32,.075,.08)])));
 c.bo=grupo(c.cab,0,-.36,.93);c.linea=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:'#2f5a3a'}));c.bo.add(c.linea);c.abierta=une([E('#7a2a22',0,0,-.02,.22,.16,.1),E('#f08a9c',0,-.07,.04,.13,.07,.06)]);c.bo.add(c.abierta);
 c.cu.add(une([Co('#c62f4a',-.2,1.86,.72,.17,.36,0,0,-PI/2),Co('#c62f4a',.2,1.86,.72,.17,.36,0,0,PI/2),E('#8f1f38',0,1.86,.78,.1)]));
 const ala=s=>{const h=new T.Shape();h.moveTo(0,0);h.quadraticCurveTo(.5,1.1,1.5,1);h.quadraticCurveTo(1.2,.6,1.25,.15);h.quadraticCurveTo(.9,.3,.8,-.2);h.quadraticCurveTo(.5,.05,0,-.35);const m=new T.Mesh(new T.ShapeGeometry(h),new T.MeshLambertMaterial({color:n,side:T.DoubleSide}));m.scale.x=s;m.castShadow=true;return grupo(c.cu,s*.7,1.45,-.4,m)};c.ai=ala(-1);c.ad=ala(1);
 const br=s=>grupo(c.cu,s*.82,1.35,.35,une([E(v,0,-.22,.04,.19,.38,.19),E(v,0,-.55,.12,.18)]));c.bi=br(-1);c.bd=br(1);
 let G='apuro',a=GESTOS.apuro.slice(),ha=false,pa=2;const curva=k=>{const q=new T.QuadraticBezierCurve3(V(-.24,.09*k,-.05),V(0,-.15*k,.05),V(.24,.09*k,-.05));c.linea.geometry.dispose();c.linea.geometry=new T.TubeGeometry(q,10,.03,6)};curva(-.4);
 c.cara=x=>{G=GESTOS[x]?x:'normal'};c.habla=x=>{ha=x};
 c.mueve=(t,dt)=>{const o2=GESTOS[G],k=Math.min(1,dt*8);let m=false;for(let i=0;i<6;i++){const d=(o2[i]-a[i])*k;if(i===3&&Math.abs(d)>.002)m=true;a[i]+=d}if(m)curva(a[3]);
  c.ce.forEach((q,i)=>{q.rotation.z=(i?1:-1)*a[0];q.position.y=.6+a[1]*1.4});pa-=dt;const cierra=pa<.13;if(pa<0)pa=2+Math.random()*3;c.ojos.forEach(q=>{q.pa.rotation.x=cierra?1.35:-.85+a[2]*1.5});
  const v2=ha?Math.abs(Math.sin(t*12))*.7+.2:0;c.abierta.visible=ha||G==='sorpresa';c.linea.visible=!c.abierta.visible;c.abierta.scale.set(1,G==='sorpresa'&&!ha?1.1:.3+v2,1);
  const fe=G==='contento'?1:0;c.cab.rotation.z=Math.sin(t*1.2)*.05+(fe?Math.sin(t*6)*.06:0);c.cab.rotation.x=a[5]*.8;c.cola.rotation.y=Math.sin(t*(fe?6:1.6))*(fe?.25:.12);c.ai.rotation.y=.5+Math.sin(t*(fe?14:1.8))*(fe?.5:.08);c.ad.rotation.y=-.5-Math.sin(t*(fe?14:1.8))*(fe?.5:.08);
  c.bi.rotation.z=-.3-a[4]*.9;c.bd.rotation.z=.3+a[4]*.9;c.bi.rotation.x=c.bd.rotation.x=G==='apuro'?-.9:-.2;c.cu.position.y=fe?Math.abs(Math.sin(t*6))*.28:Math.sin(t*1.8)*.015};
 return c};

// ---------- Sala ----------
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t};
const sala=()=>{const g=new T.Group(),M='#8a4f2d',M2='#6f3c22',M3='#a8683c',O='#e3b04b';
 const tm=lienzo(512,512,(q,w)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){q.fillStyle=(x+y)%2?'#d9b48a':'#c39566';q.fillRect(x*64,y*64,64,64);q.fillStyle='#ffffff10';q.fillRect(x*64+4,y*64+4,56,14)}});tm.wrapS=tm.wrapT=T.RepeatWrapping;tm.repeat.set(3,3);
 const s=new T.Mesh(new T.PlaneGeometry(34,30),new T.MeshLambertMaterial({map:tm}));s.rotation.x=-PI/2;s.position.set(0,0,1);s.receiveShadow=true;g.add(s);
 const al=new T.Mesh(new T.PlaneGeometry(4.4,15),new T.MeshLambertMaterial({color:'#a83246'}));al.rotation.x=-PI/2;al.position.set(0,.015,3.4);al.receiveShadow=true;g.add(al);g.add(une([B(O,-2.12,.02,3.4,.1,.02,15),B(O,2.12,.02,3.4,.1,.02,15)]));
 // Pared del fondo con zócalo, ventanas y la torre sin reloj al otro lado.
 const p=[B('#d98f6a',0,6,-9.6,34,12,.4),B(M2,0,1.7,-9.3,34,3.4,.3),B(M3,0,3.5,-9.2,34,.24,.5),B(M3,0,.2,-9.15,34,.4,.4),B(M2,0,11.6,-9.2,34,.8,.7)];for(let i=-7;i<8;i++)if(Math.abs(i)>1)p.push(B(M,i*2.2,1.75,-9.12,1.7,2.5,.1),B(M3,i*2.2,1.75,-9.08,1.3,2.1,.06));
 for(const x of[-12,-3.6,3.6,12])p.push(B('#f3e2c8',x,7,-9.1,.9,7.4,.6),B(O,x,10.6,-9,1.3,.4,.8),B(O,x,3.8,-9,1.3,.4,.8));g.add(une(p));
 const ven=(x,torre)=>{const pinta=con=>lienzo(256,384,(q,w,h)=>{const r=q.createLinearGradient(0,0,0,h);r.addColorStop(0,'#5fb4ec');r.addColorStop(1,'#e4f6ff');q.fillStyle=r;q.fillRect(0,0,w,h);q.fillStyle='#ffffffcc';[[60,90,34],[96,80,44],[136,94,30],[190,170,26],[216,164,34]].forEach(k=>{q.beginPath();q.arc(k[0],k[1],k[2],0,7);q.fill()});q.fillStyle='#7cba6e';q.beginPath();q.ellipse(128,h+40,220,110,0,0,7);q.fill();
   if(torre){q.fillStyle='#e9cfa2';q.fillRect(78,130,100,254);q.fillStyle='#c9602f';q.beginPath();q.moveTo(62,132);q.lineTo(128,42);q.lineTo(194,132);q.fill();q.fillStyle='#d4b27e';q.fillRect(70,126,116,14);q.fillStyle=con?'#fffaf0':'#3a2a3a';q.beginPath();q.arc(128,190,34,0,7);q.fill();q.strokeStyle=con?'#c98a28':'#b8925a';q.lineWidth=7;q.stroke();if(con){q.strokeStyle='#2b2740';q.lineWidth=5;q.lineCap='round';q.beginPath();q.moveTo(128,168);q.lineTo(128,190);q.lineTo(144,199);q.stroke()}q.fillStyle='#8a6a48';[[104,300],[142,300]].forEach(k=>{q.fillRect(k[0],k[1],18,34)})}
   else{q.fillStyle='#d98a6a';q.fillRect(30,270,80,120);q.fillStyle='#a8432a';q.beginPath();q.moveTo(18,272);q.lineTo(70,220);q.lineTo(122,272);q.fill()}});
  const m=new T.Mesh(new T.PlaneGeometry(3.4,5),new T.MeshBasicMaterial({map:pinta(false)}));if(torre){const sin=m.material.map,con=pinta(true);g.reloj=x=>{m.material.map=x?con:sin}}m.position.set(x,7.1,-9.34);g.add(m);g.add(une([B(M2,x-1.8,7.1,-9.2,.26,5.4,.4),B(M2,x+1.8,7.1,-9.2,.26,5.4,.4),B(M2,x,9.7,-9.2,3.8,.26,.4),B(M2,x,4.5,-9.2,4.2,.3,.7),B(M2,x,7.1,-9.25,.1,5,.12),B(M2,x,7.6,-9.25,3.4,.1,.12)]));
  const rayo=new T.Mesh(new T.PlaneGeometry(3.2,13),new T.MeshBasicMaterial({color:'#fff2c0',transparent:true,opacity:.1,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));rayo.position.set(x+.8,4,-4.4);rayo.rotation.set(-.95,.1,0);g.add(rayo)};ven(-7.4,true);ven(7.4,false);ven(-15.6,false);ven(15.6,false);
 // Estrado de la jueza, con la balanza.
 g.add(une([B(M,0,1.25,-6.6,5.6,2.5,1.7),B(M3,0,2.6,-6.5,6.1,.2,2.1),B(M2,0,.2,-6.5,6,.4,2),B(M2,-1.9,1.35,-5.7,1.2,1.6,.08),B(M2,1.9,1.35,-5.7,1.2,1.6,.08),B(M2,0,1.35,-5.7,1.7,1.6,.08),B(M2,0,3.9,-8.6,3,5,.4),B('#a83246',0,4.2,-8.36,2.3,4,.1),Co(O,0,6.8,-8.6,.6,.8),E(O,-1.4,6.5,-8.6,.22),E(O,1.4,6.5,-8.6,.22),
  Ci(O,0,1.35,-5.6,.06,1),B(O,0,1.8,-5.58,1.1,.07,.06),[media,O,-.5,1.42,-5.55,PI,0,0,.24,.12,.16],[media,O,.5,1.42,-5.55,PI,0,0,.24,.12,.16],B(O,0,.86,-5.58,.5,.08,.1)]));
 // Sitio del testigo
 g.add(une([Ci(M2,1.6,.12,-1.4,1.5,.24),Ci(M3,1.6,.26,-1.4,1.35,.06),B(M,1.6,.72,-.35,1.9,1,.16),B(M3,1.6,1.26,-.33,2.1,.12,.32),B(O,1.6,.72,-.26,.5,.5,.03)]));
 // Banquillo de Brasa y mesa del fiscal
 g.add(une([B(M2,-5.6,.12,-2,4.4,.24,3.4),B(M3,-5.6,.86,-.3,4.6,.12,.2),B(M3,-7.8,.86,-2,.16,.12,3.4),...[-7.7,-6.9,-6.1,-5.2,-4.3,-3.5].map(x=>Ci(M,x,.5,-.3,.07,.75)),B(M,6.1,.62,2.1,2.9,1.24,1.2,0,-.45),B(M3,6.1,1.28,2.1,3.2,.12,1.5,0,-.45),B('#fffaf0',5.8,1.4,2.2,.6,.12,.44,0,-.2),B('#c62f4a',6.5,1.42,2,.5,.16,.36,0,.3)]));
 // Gradas del jurado
 g.add(une([B(M2,10.1,.3,-3.6,3.4,.6,7.4),B(M,8.5,.85,-3.6,.18,1.3,7.4),B(M3,8.5,1.55,-3.6,.36,.14,7.6),B(M2,11,.8,-3.6,1.7,.7,7.4),B(O,8.4,.9,-3.6,.03,.08,6.8)]));
 // Barandilla y lámparas
 const ba=[];for(const s of[-1,1]){ba.push(B(M3,s*6.6,1,7.4,8.6,.14,.24));for(let i=0;i<9;i++)ba.push(Ci(M,s*(2.6+i),.5,7.4,.08,.9))}g.add(une(ba));
 for(const x of[-5.5,5.5])g.add(une([Ci('#5b4632',x,10.6,-3,.04,3),To(O,x,9.1,-3,.9,1,PI/2),...[0,1,2,3,4,5].map(i=>E('#fff3c4',x+Math.cos(i*PI/3)*.9,9.32,-3+Math.sin(i*PI/3)*.9,.15))],luz));
 // Mesa con lo que había en la fiesta (segundo caso): sopa, pan, limonada y caramelos.
 g.mesa=grupo(g,-1.75,0,-2.4,une([B(M,0,.86,0,3.1,.14,1.3),B('#fffaf0',0,.94,0,3.16,.03,1),...[-1.35,1.35].flatMap(x=>[-.5,.5].map(z=>B(M2,x,.4,z,.14,.8,.14))),
  Ci('#5b6470',-1.05,1.16,0,.36,.42),To('#7d8894',-1.05,1.37,0,.36,.6,PI/2),Ci('#f08a2c',-1.05,1.35,0,.32,.05),E('#5b6470',-1.45,1.25,0,.1),E('#5b6470',-.65,1.25,0,.1),
  E('#c98a4a',-.28,1.07,0,.3,.16,.18),...[-.12,0,.12].map(d=>B('#f0cf9a',-.28+d,1.21,0,.035,.03,.2,0,.4)),
  Ci('#ffe45c',.42,1.17,0,.17,.4),Ci('#e8f6ff',.42,1.41,0,.18,.08),To('#cfe6f2',.63,1.2,0,.11,.8),
  [media,'#8f2f5c',1.08,1.17,0,PI,0,0,.33,.22,.33],...[[-.14,0,.1],[.1,0,.14],[.02,.05,-.08],[-.12,.02,-.16],[.17,.01,-.06],[0,.12,.03]].flatMap(([a,b,c],i)=>[E(i%2?'#ffd166':'#ff8fb0',1.08+a,1.2+b,c,.085),Co(i%2?'#ffd166':'#ff8fb0',1.19+a,1.2+b,c,.05,.08,0,0,PI/2),Co(i%2?'#ffd166':'#ff8fb0',.97+a,1.2+b,c,.05,.08,0,0,-PI/2)])]));g.mesa.visible=false;
 return g};
const mazo=()=>{const g=new T.Group();g.add(une([Ci('#7a4a2a',0,.42,0,.05,.8),Ci('#8a4f2d',0,.86,0,.17,.5,0,0,PI/2),Ci('#e3b04b',-.18,.86,0,.18,.05,0,0,PI/2),Ci('#e3b04b',.18,.86,0,.18,.05,0,0,PI/2)]));return g};
window.JU={une,persona,dragon,sala,mazo,reloj,B,E,Ci,Co};
})();
