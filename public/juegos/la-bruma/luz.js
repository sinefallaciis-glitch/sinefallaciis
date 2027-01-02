// Luz y suelo mojado de «La Bruma» (2-1-2027). Solo cambia cómo se ve: no toca reglas, textos ni controles.
// - Mapa del suelo: se calcula una vez al empezar y guarda las sombras de contacto, la luz de las farolas y las sombras de hojas.
// - Charcos: un espejo de verdad (se dibuja la ciudad del revés en una imagen pequeña y el suelo la consulta).
// - Calidad alta, media o baja: baja sola si el dispositivo va justo. Para probar: juego.html?calidad=alta|media|baja
// - Cada efecto se puede quitar por separado, para compararlo: ?sin=reflejos,charcos,hojas,farolas,contacto,sombras,tono
// - Para ver cuántas imágenes por segundo hace y en qué calidad: ?medir=1
// Todo se genera aquí: sin imágenes, sin librerías nuevas y sin guardar nada en el dispositivo.
window.Luz=function({R,scene,cam,sol,cielo,relleno,linterna,quieto}){
 const q=new URLSearchParams(location.search),sin=new Set((q.get('sin')||'').split(',')),hay=n=>!sin.has(n);
 const TAM=128,N=1024;// el mapa cubre 128 × 128 m, a 12,5 cm por punto
 const lin=c=>new THREE.Color(c).convertSRGBToLinear();
 R.outputEncoding=THREE.sRGBEncoding;
 if(hay('tono')){R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02}

 // ---------- texturas
 let s=20270102;const az=()=>{s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0;return((s^s>>>14)>>>0)/4294967296};
 // Ruido que se repite sin costura, de 0 a 1.
 function ruido(n,base,octavas){
  const o=new Float32Array(n*n);let amp=1;
  for(let k=0,c=base;k<octavas;k++,c*=2,amp*=.5){const g=new Float32Array(c*c).map(az);
   for(let y=0;y<n;y++){const v=y/n*c,j=Math.floor(v),a=v-j,b=a*a*(3-2*a),j1=(j+1)%c;
    for(let x=0;x<n;x++){const u=x/n*c,i=Math.floor(u),d=u-i,e=d*d*(3-2*d),i1=(i+1)%c;
     o[y*n+x]+=amp*((g[j*c+i]*(1-e)+g[j*c+i1]*e)*(1-b)+(g[j1*c+i]*(1-e)+g[j1*c+i1]*e)*b)}}}
  let m=1e9,M=-1e9;for(const v of o){if(v<m)m=v;if(v>M)M=v}return o.map(v=>(v-m)/(M-m));
 }
 function textura(d,n,mapas){const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=mapas?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=mapas;t.needsUpdate=true;return t}
 const n=256,A=ruido(n,5,5),B=ruido(n,48,2),C=ruido(n,8,4),d=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,dx=C[y*n+(x+1)%n]-C[y*n+(x+n-1)%n],dy=C[((y+1)%n)*n+x]-C[((y+n-1)%n)*n+x];
  d[i*4]=A[i]*255;d[i*4+1]=B[i]*255;d[i*4+2]=Math.max(0,Math.min(255,127.5+dx*900));d[i*4+3]=Math.max(0,Math.min(255,127.5+dy*900))}
 const tRuido=textura(d,n,true);
 const tHojas=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);
  for(let k=0;k<330;k++){const a=az()*256,b=az()*256,r=5+az()*7,g=az()*6.3;x.fillStyle='rgba(0,0,0,'+(.45+az()*.4)+')';for(const u of[-256,0,256])for(const v of[-256,0,256]){x.beginPath();x.ellipse(a+u,b+v,r,r*.5,g,0,7);x.fill()}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t})();// sin reducciones: se consulta dentro de un «if»
 // rojo: cuánto cielo ve cada punto; verde: luz de farolas y escaparates; azul: sombra de hojas
 const M=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++)M[i*4]=255;
 const tMapa=textura(M,N,false);tMapa.wrapS=tMapa.wrapT=THREE.ClampToEdgeWrapping;
 function zona(x0,x1,z0,z1,f){const p=v=>Math.max(0,Math.min(N-1,Math.round((v/TAM+.5)*N)));for(let j=p(z0);j<=p(z1);j++)for(let i=p(x0);i<=p(x1);i++)f(((i+.5)/N-.5)*TAM,((j+.5)/N-.5)*TAM,(j*N+i)*4)}
 const suma=(k,v)=>{M[k]=Math.min(255,M[k]+v*255)};

 const DIR=new THREE.Vector3(-30,29,-21).normalize();// de dónde viene el sol: bajo y al fondo, para que el suelo brille hacia la cámara
 const U={uMapa:{value:tMapa},uRuido:{value:tRuido},uHojas:{value:tHojas},uEspejo:{value:null},uTM:{value:new THREE.Matrix4()},uT:{value:0},
  uZen:{value:new THREE.Color()},uHor:{value:new THREE.Color()},uSolC:{value:new THREE.Color()},uSolD:{value:DIR},uFar:{value:new THREE.Color()},uHay:{value:new THREE.Vector4(hay('charcos')?1:0,hay('hojas')?1:0,hay('contacto')?1:0,0)}};

 // ---------- materiales
 const PARS='uniform sampler2D uMapa,uRuido,uHojas,uEspejo;uniform float uT;uniform vec3 uZen,uHor,uSolC,uSolD,uFar;uniform vec4 uHay;varying vec3 vW;varying vec3 vNo;\n';
 const VERT=(sh,extra,cuerpo)=>{sh.vertexShader=('varying vec3 vW;varying vec3 vNo;'+extra+'\n'+sh.vertexShader).replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vNo=mat3(modelMatrix)*objectNormal;'+cuerpo)};
 // Casas, coches, gente: más oscuros cerca del suelo y con la luz cálida de la farola que tengan al lado.
 function cosa(sh){Object.assign(sh.uniforms,U);VERT(sh,'','');
  sh.fragmentShader=(PARS+sh.fragmentShader).replace('#include <aomap_fragment>',`
   float pie=mix(1.,mix(.5,1.,smoothstep(-.2,2.6,vW.y)),uHay.z);
   reflectedLight.indirectDiffuse*=pie;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*uFar*texture2D(uMapa,(vW.xz+vNo.xz*.35)/${TAM}.+.5).g*.75*exp(-max(vW.y-1.5,0.)*.45);`)}
 function suelo(sh){Object.assign(sh.uniforms,U);VERT(sh,'attribute float tipo;varying float vTi;uniform mat4 uTM;varying vec4 vR;','vTi=tipo;vR=uTM*vec4(vW,1.);');
  sh.fragmentShader=(PARS+'varying float vTi;varying vec4 vR;\n'+sh.fragmentShader)
  .replace('#include <color_fragment>',`#include <color_fragment>
   vec2 w=vW.xz;float acera=step(.5,vTi)*step(vTi,1.5),hierba=step(1.5,vTi)*step(vTi,2.5),agua=step(2.5,vTi)*step(vTi,3.5),pinta=step(3.5,vTi),arriba=step(.5,vNo.y);
   vec4 mapa=texture2D(uMapa,w/${TAM}.+.5),r1=texture2D(uRuido,w/41.),r2=texture2D(uRuido,w/9.3+.37),r3=texture2D(uRuido,w/1.9);
   float seco=1.-agua,calle=seco*(1.-step(.5,vTi)*(1.-pinta));
   diffuseColor.rgb*=mix(vec3(1.),vec3(.5,.56,.58),calle*(1.-pinta));
   // asfalto con grano y remiendos; pintura gastada; losas con tonos y juntas; hierba a manchas
   diffuseColor.rgb*=mix(1.,mix(.72,1.2,r2.r)*mix(.8,1.16,r3.g),seco);
   diffuseColor.rgb=mix(diffuseColor.rgb*.8,vec3(.075,.07,.1),pinta*smoothstep(.6,.85,r3.g*.55+r2.g*.5)*.85);
   vec2 lo=w/1.38;lo.x+=.5*mod(floor(lo.y),2.);vec2 lf=abs(fract(lo)-.5);float azar=fract(sin(dot(floor(lo),vec2(12.9898,78.233)))*43758.5453);
   float junta=smoothstep(.462,.488,max(lf.x,lf.y))*acera*arriba;
   diffuseColor.rgb*=mix(1.,mix(.78,1.14,azar),acera*arriba)*(1.-.55*junta);
   diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.62,.78,.6),vec3(1.2,1.1,.8),r2.r),hierba);
   // charcos: manchas irregulares que cruzan las juntas; en la acera, menos; en la hierba, ninguno
   float hondo=r1.r*.7+r2.r*.3-acera*.03;
   float charco=uHay.x*(1.-hierba)*seco*arriba*smoothstep(.668,.684,hondo);
   float humedo=uHay.x*(1.-hierba)*seco*arriba*(.45+.55*smoothstep(.45,.67,hondo));
   diffuseColor.rgb*=mix(1.,.6,humedo)*mix(1.,.35,charco);
   float luzhoja=1.;
   #ifdef MOJADO
   if(mapa.b>.004)luzhoja=mix(1.,smoothstep(.15,.85,texture2D(uHojas,w*.19+vec2(sin(uT*.8+w.y*.25),cos(uT*.63+w.x*.3))*.018).r*.6+texture2D(uHojas,w*.13+.4+vec2(cos(uT*.5+w.y*.2),sin(uT*.9+w.x*.2))*.022).r*.4),mapa.b*uHay.y);
   #endif`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec2 onda=texture2D(uRuido,w*.045+uT*vec2(.006,.004),2.5).ba+texture2D(uRuido,w*.08-uT*vec2(.005,.007),2.5).ba-1.;
   vec2 in2=mix((r3.ba-.5)*.14*(1.-hierba),onda*.02,charco)+onda*.14*agua;
   vec3 nw=normalize(vec3(in2.x,1.,in2.y));
   if(arriba>.5)normal=normalize((viewMatrix*vec4(nw,0.)).xyz);`)
  .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
   reflectedLight.directDiffuse*=luzhoja;reflectedLight.directSpecular*=luzhoja;`)
  .replace('#include <aomap_fragment>',`
   float hueco=mix(1.,mapa.r,uHay.z);
   reflectedLight.indirectDiffuse*=hueco;reflectedLight.directDiffuse*=mix(.6,1.,hueco);
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*uFar*mapa.g*mapa.g;`)
  .replace('#include <tonemapping_fragment>',`
   #ifdef MOJADO
   if(arriba>.5&&hierba<.5){
    vec3 rd=reflect(normalize(vW-cameraPosition),nw);rd.y=abs(rd.y);
    float nube=texture2D(uRuido,rd.xz/max(rd.y,.25)*.13+w*.0035+uT*.0015).r,sl=max(dot(rd,uSolD),0.);
    float liso=max(charco,agua*.16);
    vec3 refle=mix(uHor,uZen,smoothstep(.25,.95,rd.y))*mix(.7,1.35,nube)+uSolC*(pow(sl,8.)*mix(.35,.9,liso)+pow(sl,90.)*1.5*liso);
    #ifdef ESPEJO
     // En el charco el reflejo sale nítido; en el asfalto mojado, estirado y borroso.
     vec2 uv=vR.xy/vR.w+in2*mix(.05,.35,charco);vec4 e=vec4(0.);
     for(int k=0;k<ESPEJO;k++){float f=(float(k)+.5)/float(ESPEJO)-.5;e+=texture2D(uEspejo,uv+vec2(0.,f*mix(.075,.004,liso)),mix(3.,0.,liso));}
     e/=float(ESPEJO);vec3 ec=e.rgb/max(e.a,.02);ec*=ec;refle=mix(refle,ec/(1.3-min(ec,vec3(1.)))*1.1,e.a);
    #endif
    float fr=(1.-agua*.8)*pow(1.-clamp(dot(nw,normalize(cameraPosition-vW)),0.,1.),3.);
    float peso=mix(.1*humedo,.74,liso)*(.72+.28*fr)+fr*.35*humedo;
    gl_FragColor.rgb=mix(gl_FragColor.rgb,refle*mix(.55,1.,hueco),clamp(peso,0.,.9));
   }
   #else
    gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(uHor,uZen,.65),charco*.6);
   #endif
   #include <tonemapping_fragment>`)}

 // ---------- calidad
 const NIV={alta:{px:2,espejo:.5,muestras:5,sombra:2048},media:{px:1.5,espejo:.4,muestras:2,sombra:1024},baja:{px:1,espejo:0,muestras:0,sombra:0}};
 const w2=R.capabilities.isWebGL2;let calidad='',malla=null,rt=null;const fija=NIV[q.get('calidad')]?q.get('calidad'):'';
 const matBajo=new THREE.MeshLambertMaterial({vertexColors:true});matBajo.onBeforeCompile=suelo;
 function pon(c){
  calidad=c;const k=NIV[c];R.setPixelRatio(Math.min(devicePixelRatio,k.px));R.setSize(innerWidth,innerHeight,false);
  sol.castShadow=!!k.sombra&&hay('sombras');if(k.sombra&&sol.shadow.mapSize.x!==k.sombra){sol.shadow.mapSize.set(k.sombra,k.sombra);if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}}
  if(rt){rt.dispose();rt=null}
  if(k.espejo&&hay('reflejos')){rt=new THREE.WebGLRenderTarget(4,4,{minFilter:w2?THREE.LinearMipmapLinearFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:w2,format:THREE.RGBAFormat});rt.texture.encoding=THREE.sRGBEncoding;U.uEspejo.value=rt.texture;medidas()}
  if(malla){const v=malla.material;if(!k.espejo)malla.material=matBajo;else{const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x1a1512,shininess:14});m.defines={MOJADO:1};if(rt)m.defines.ESPEJO=k.muestras;m.onBeforeCompile=suelo;malla.material=m}if(v!==matBajo&&v!==malla.material)v.dispose()}
 }
 function medidas(){if(rt){const k=NIV[calidad].espejo*R.getPixelRatio();rt.setSize(Math.max(64,Math.round(innerWidth*k)),Math.max(64,Math.round(innerHeight*k)))}}
 // Mide tandas de 45 imágenes (o de 2 segundos) y mira la del medio, para que un tirón suelto no cuente. Por debajo de ~45 por segundo en alta, o de ~30 en media, baja un escalón;
 // si va muy mal, baja directamente a la más ligera. No vuelve a subir, para que no parpadee.
 let tanda=[],suma_ms=0,espera=800;
 const marca=q.has('medir')?document.body.appendChild(Object.assign(document.createElement('div'),{style:'position:fixed;right:10px;top:50%;z-index:30;background:#000c;color:#fff;font:700 15px/1.3 system-ui;padding:6px 10px;border-radius:8px;pointer-events:none'})):null;let mn=0,mt0=0;
 function mide(ms){
  if(marca&&ms<400){mt0+=ms;if(++mn===30){marca.textContent=Math.round(30000/mt0)+' img/s · calidad '+calidad;mn=mt0=0}}
  if(fija||calidad==='baja'||document.hidden||ms>1500)return;
  if(espera>0){espera-=ms;return}
  tanda.push(ms);suma_ms+=ms;if(tanda.length<45&&suma_ms<2000)return;
  const m=tanda.sort((a,b)=>a-b)[tanda.length>>1];tanda=[];suma_ms=0;
  if(m>70||(calidad==='media'&&m>34.5))pon('baja');else if(calidad==='alta'&&m>22.5){pon('media');espera=600}
 }

 // ---------- sombras de contacto de la gente
 const MAXP=24,disco=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.8)');g.addColorStop(.45,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
  const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(2.3,2.3).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,color:0x080410}),MAXP);m.frustumCulled=false;m.count=0;m.renderOrder=1;m.visible=hay('contacto');scene.add(m);return m})();
 const mt=new THREE.Matrix4();

 // ---------- resplandor de las bombillas
 const brillo=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({size:4.6,color:lin(0xffa23e),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,255,255,.6)');g.addColorStop(.4,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})()}));
 brillo.visible=hay('farolas');scene.add(brillo);
 const mano=new THREE.Sprite(new THREE.SpriteMaterial({map:brillo.material.map,color:lin(0xffb648),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));mano.scale.setScalar(3.2);

 // ---------- espejo
 const vc=new THREE.PerspectiveCamera(),Y0=.06,sesgo=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),mira=new THREE.Vector3(),negro=new THREE.Color(0);
 function refleja(ocultos,puntos){
  cam.updateMatrixWorld();cam.getWorldDirection(mira);
  vc.position.set(cam.position.x,2*Y0-cam.position.y,cam.position.z);mira.y*=-1;vc.up.set(0,1,0);vc.lookAt(mira.add(vc.position));vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  U.uTM.value.copy(sesgo).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
  const f=scene.background,v=ocultos.map(o=>o.visible),nf=scene.fog;ocultos.forEach(o=>o.visible=false);scene.background=null;R.shadowMap.autoUpdate=false;
  R.setRenderTarget(rt);R.setClearColor(negro,0);R.clear();const li=linterna.intensity;const pr=NIV[calidad].espejo;linterna.intensity=li*.2;puntos.forEach(p=>p.size*=pr);R.render(scene,vc);puntos.forEach(p=>p.size/=pr);linterna.intensity=li;R.setRenderTarget(null);
  R.shadowMap.autoUpdate=true;scene.background=f;scene.fog=nf;ocultos.forEach((o,i)=>o.visible=v[i]);
 }

 // ---------- cada imagen: k va de 0 (ciudad lúcida) a 1 (todo bruma)
 const OK={f:new THREE.Color(0xf2a27c),z:lin(0x7f9ad6),h:lin(0xffb48a),s:lin(0xffb45e)},MAL={f:new THREE.Color(0x2b1f45),z:lin(0x1c1638),h:lin(0x4b3277),s:lin(0x8a5aa8)};
 const ex=new THREE.Vector3(),ey=new THREE.Vector3(),c1=new THREE.Color();ex.crossVectors(new THREE.Vector3(0,1,0),DIR).normalize();ey.crossVectors(DIR,ex);
 let par=0;
 return{
  cosa,lin,mano,arranca(mSuelo,mapa){
   // sombras de contacto de casas, coches y puestos
   for(const [a,b,c0,d0] of mapa.cajas)zona(a-1.9,b+1.9,c0-1.9,d0+1.9,(x,z,i)=>{const dx=Math.max(a-x,x-b,0),dz=Math.max(c0-z,z-d0,0),t=Math.min(1,Math.hypot(dx,dz)/1.8);M[i]=Math.min(M[i],255*(.22+.78*Math.pow(t,.6)))});
   const punto=(x,z,r,m)=>zona(x-r,x+r,z-r,z+r,(u,v,i)=>{const t=Math.min(1,Math.hypot(u-x,v-z)/r);M[i]=Math.min(M[i],255*(m+(1-m)*t))});
   if(hay('farolas')){for(const [x,z] of mapa.farolas){punto(x,z,.55,.35);zona(x-7.5,x+7.5,z-7.5,z+7.5,(u,v,i)=>{const t=Math.hypot(u-x,v-z)/7.5;if(t<1)suma(i+1,.92*Math.pow(1-t*t,1.6))})}
    for(const [x,z,a] of mapa.escaparates)zona(x-a/2-2,x+a/2+2,z,z+4.5,(u,v,i)=>{const l=Math.max(0,Math.abs(u-x)-a/2)/2,t=(v-z)/4.5;if(l<1)suma(i+1,.8*(1-l)*(1-t)*(1-t*.4))})}
   // sombra de la copa de cada árbol, donde la deja el sol, y algunas de árboles que no se ven
   for(const [x,z,e] of mapa.arboles){punto(x,z,1.5*e,.5);const h=2.4*e,cx=x-DIR.x/DIR.y*h,cz=z-DIR.z/DIR.y*h,r=2.5*e;zona(cx-r,cx+r,cz-r,cz+r,(u,v,i)=>{const t=Math.hypot(u-cx,v-cz)/r;if(t<1)M[i+2]=Math.max(M[i+2],255*Math.min(1,(1-t)*2.6))})}
   brillo.geometry.setAttribute('position',new THREE.Float32BufferAttribute([].concat(...mapa.farolas.map(([x,z])=>[x,4.75,z])),3));
   tMapa.needsUpdate=true;malla=mSuelo;
   sol.shadow.bias=-.0012;sol.shadow.normalBias=.08;sol.shadow.radius=2.2;Object.assign(sol.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:130});
   pon(fija||(matchMedia('(pointer:coarse)').matches?'media':'alta'));
  },
  calidad:()=>calidad,medidas(){medidas()},
  imagen({t,ms,k,foco,gente,altura,ocultos,nubes}){
   mide(ms);if(!quieto)U.uT.value=t%2000;
   scene.background.copy(OK.f).lerp(MAL.f,k);scene.fog.color.copy(scene.background);scene.fog.near=34-k*20;scene.fog.far=120-k*62;
   sol.color.setHex(0xff9c4f).lerp(c1.setHex(0x8a63c9),k*.8);sol.intensity=3.3*(1-k*.85);cielo.color.setHex(0x7f86cf).lerp(c1.setHex(0x6a55b0),k);cielo.groundColor.setHex(0x6b3d4a);cielo.intensity=.56-k*.24;relleno.intensity=.3-k*.14;
   linterna.intensity=3+k*2.2;mano.material.opacity=.7+k*.3;
   U.uZen.value.copy(OK.z).lerp(MAL.z,k);U.uHor.value.copy(OK.h).lerp(MAL.h,k);U.uSolC.value.copy(OK.s).lerp(MAL.s,k).multiplyScalar(1.5*(1-k*.75));
   U.uFar.value.copy(c1.setHex(0xffa040).convertSRGBToLinear()).multiplyScalar(hay('farolas')?3.1+k*2:0);
   brillo.material.opacity=.55+k*.45;
   // El cuadro de sombras sigue al jugador a saltos de un punto, para que los bordes no tiemblen.
   const p=68/sol.shadow.mapSize.x,a=Math.round(ex.dot(foco)/p)*p-ex.dot(foco),b=Math.round(ey.dot(foco)/p)*p-ey.dot(foco);
   sol.target.position.copy(foco).addScaledVector(ex,a).addScaledVector(ey,b);sol.position.copy(sol.target.position).addScaledVector(DIR,62);
   if(disco.visible){disco.count=Math.min(MAXP,gente.length);for(let i=0;i<disco.count;i++){const g=gente[i].position;mt.makeTranslation(g.x,altura(g.x,g.z)+.03,g.z);disco.setMatrixAt(i,mt)}disco.instanceMatrix.needsUpdate=true}
   // En calidad media, el espejo se renueva una imagen de cada dos.
   if(rt&&par++>0&&(calidad==='alta'||par%2))refleja([malla,disco,brillo,...ocultos],nubes);
  }
 };
};
