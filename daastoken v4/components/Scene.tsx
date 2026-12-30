'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {view} from './view';
// home stops: x, y, edge, yaw, pitch, height ratio (1024px design)
const STOP=[[727,230,202,-.73,.47,1.17],[304,548,66,-.785,.55,1.1],[729,746,124,-.6,.355,1],[297,933,124,-.86,.345,.95],[732,1107,123,-.64,.33,.92],[296,1279,126,-.85,.34,.92]];
const HUE=['#8b7cff','#a855f7','#22a7ff','#ff8a2a','#22e58b','#ff3fb4'];
const TOAST=['','','','Upside down','Hide and seek','11 formula'];
const IC:any={Services:'M12 2L2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',Products:'M12 2L3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',About:'M13 7a4 4 0 11-8 0 4 4 0 018 0M2 21v-2a5 5 0 015-5h4a5 5 0 015 5v2M16 3a4 4 0 010 8M22 21v-2a5 5 0 00-4-5',Industries:'M3 21V9l6 4V9l6 4V4h4l2 17zM7 17h1M12 17h1M17 17h1',Contact:'M21 11a9 8 0 01-13 7l-5 2 2-4a8 8 0 1116-5M8 11h.1M12 11h.1M16 11h.1'};

// Rubik's cube face moves: [axis('x'|'y'|'z'), layer(-1|0|1), quarterTurns(-2|-1|1|2)]
type Move = ['x'|'y'|'z', number, number];
const MV: Record<string, Move> = {
  R: ['x', 1, -1], "R'": ['x', 1, 1], R2: ['x', 1, 2],
  L: ['x', -1, 1], "L'": ['x', -1, -1],
  U: ['y', 1, -1], "U'": ['y', 1, 1], U2: ['y', 1, 2],
  D: ['y', -1, 1], "D'": ['y', -1, -1],
  F: ['z', 1, -1], "F'": ['z', 1, 1],
};
const buildSeq = (tokens: string[]): Move[] => {
  const fwd = tokens.map((k) => MV[k]);
  const inv = [...fwd].reverse().map(([ax, lay, q]) => [ax, lay, -q] as Move);
  return [...fwd, ...inv];
};
const FORMULAS: { name: string; moves: Move[] }[] = [
  { name: 'J Formula', moves: buildSeq(['R', 'U', "R'", "F'", 'R', 'U', "R'", "U'", "R'", 'F', 'R2', "U'", "R'"]) },
  { name: '11 Formula', moves: buildSeq(['R', 'U', "R'", "U'", "R'", 'F', 'R2', "U'", "R'", "U'", 'R']) },
  { name: 'Hide and Seek', moves: buildSeq(['R', "U'", "R'", 'D', 'R', 'U', "R'", "D'", 'U', 'R', "U'", "L'"]) },
];
const S=1024;
function tex(_c:string,draw:(g:CanvasRenderingContext2D)=>void){const e=document.createElement('canvas');e.width=e.height=S;const g=e.getContext('2d')!;
 const b=g.createLinearGradient(0,0,S,S);b.addColorStop(0,'#1b1d3c');b.addColorStop(.45,'#070818');b.addColorStop(1,'#12102a');g.fillStyle=b;g.fillRect(0,0,S,S);
 g.lineCap=g.lineJoin='round';draw(g);const t=new THREE.CanvasTexture(e);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return t}
function panel(g:CanvasRenderingContext2D,c:string,q:number[][]){const p=q.map(([x,y])=>[x*S,y*S]),n=p.length;g.beginPath();g.moveTo((p[0][0]+p[n-1][0])/2,(p[0][1]+p[n-1][1])/2);
 p.forEach((a,i)=>g.arcTo(a[0],a[1],p[(i+1)%n][0],p[(i+1)%n][1],50));g.closePath();
 const f=g.createRadialGradient(S/2,S/2,60,S/2,S/2,S*.8);f.addColorStop(0,'#090a20');f.addColorStop(1,c+'aa');g.fillStyle=f;g.fill();
 g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=50;g.lineWidth=16;g.stroke();g.stroke();g.shadowBlur=8;g.strokeStyle='#ffffffaa';g.lineWidth=4;g.stroke()}
function icon(g:CanvasRenderingContext2D,name:string,x:number,y:number,s:number,c:string){g.save();g.translate(x*S-12*s,y*S-12*s);g.scale(s,s);g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=30;g.lineWidth=1.7;const p=new Path2D(IC[name]);g.stroke(p);g.stroke(p);g.lineWidth=.55;g.strokeStyle='#ffffffcc';g.stroke(p);g.restore()}
function text(g:CanvasRenderingContext2D,t:string,x:number,y:number,s:number){g.shadowColor='#000';g.shadowBlur=10;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${s}px Figtree,sans-serif`;g.fillText(t,x*S,y*S)}
function logo(g:CanvasRenderingContext2D,x:number,y:number,k:number){const cx=x*S,cy=y*S,d=g.createLinearGradient(cx-100*k,cy-100*k,cx+100*k,cy+100*k);d.addColorStop(0,'#ff3fb4');d.addColorStop(.5,'#8b5cf6');d.addColorStop(1,'#14d5f0');g.strokeStyle=d;g.shadowColor='#8b5cf6';g.shadowBlur=30;g.lineWidth=62*k;g.stroke(new Path2D(`M${cx-95*k} ${cy-105*k}h${80*k}a${105*k} ${105*k} 0 010 ${210*k}h${-125*k}l${55*k} ${-125*k}`))}
const item=(g:CanvasRenderingContext2D,n:string,c:string,q:number[][],x:number)=>{panel(g,c,q);icon(g,n,x,.23,10,c);text(g,n,x,.42,90)};
const small=(g:CanvasRenderingContext2D,n:string,c:string,q:number[][],x:number)=>{panel(g,c,q);icon(g,n,x,.65,7,c);text(g,n,x,.79,76)};
const contact=(g:CanvasRenderingContext2D,x:number)=>{const c='#ff3d6e';panel(g,c,[[x,.54],[x+.56,.79],[x,1.06],[x-.56,.79]]);icon(g,'Contact',x,.73,7,c);text(g,'Contact',x,.89,84)};
function themes(){
 const L=tex('',g=>{item(g,'Services','#1f9bff',[[.035,.035],[.93,.035],[.93,.5],[.035,.53]],.46);small(g,'About','#b04cff',[[.035,.575],[.68,.525],[.68,.8],[.035,.955]],.3);contact(g,1)});
 const R=tex('',g=>{item(g,'Products','#ff8a1f',[[.07,.035],[.965,.035],[.965,.53],[.07,.5]],.54);small(g,'Industries','#1fe06a',[[.32,.525],[.965,.575],[.965,.955],[.32,.8]],.7);contact(g,0)});
 const T=tex('',g=>{panel(g,'#6f68c8',[[.035,.035],[.965,.035],[.965,.965],[.035,.965]]);logo(g,.5,.35,1.25);text(g,'Daastoken®',.5,.74,126)});
 const all=[[R,R,T,T,L,L]];
 ['D','Services','Products','Industries','Contact'].forEach((n,j)=>{const c=HUE[j+1];
  const make=(mark:boolean)=>tex(c,g=>{const f=g.createLinearGradient(0,0,0,S);f.addColorStop(0,c+'18');f.addColorStop(1,c+'99');g.fillStyle=f;g.fillRect(0,0,S,S);
   g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=18;g.lineWidth=7;[0,1,2,3].forEach(i=>{const v=Math.min(S-6,Math.max(6,i*S/3));g.beginPath();g.moveTo(v,0);g.lineTo(v,S);g.moveTo(0,v);g.lineTo(S,v);g.stroke()});
   if(mark){if(n==='D')logo(g,.5,.5,1.5);else icon(g,n,.5,.5,22,'#fff')}});
  const a=make(true),b=make(false),right=j===2||j===4;all.push(right?[a,a,b,b,b,b]:[b,b,b,b,a,a])});
 return all}
function mount(el:HTMLDivElement){
 const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(R.domElement);
 const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,-6000,6000);
 scene.add(new THREE.AmbientLight('#ffffff',.25));
 ([['#ffffff',.9,[-.3,1,.6]],['#9d6bff',1.2,[-1,.1,.2]],['#ffb070',.9,[1,.2,.2]]] as any[]).forEach(([c,i,p])=>{const l=new THREE.DirectionalLight(c,i);l.position.set(p[0],p[1],p[2]);scene.add(l)});
 const rimL={value:new THREE.Color()},rimR={value:new THREE.Color()};
 const shine=(m:THREE.MeshPhysicalMaterial)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{rimL,rimR});s.fragmentShader='uniform vec3 rimL,rimR;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=mix(rimL,rimR,smoothstep(-.5,.5,normal.x))*pow(1.-abs(normal.z),5.)*1.3;\n#include <opaque_fragment>')};return m};
 let T=themes(),shown=0;
 const mats=T[0].map(map=>shine(new THREE.MeshPhysicalMaterial({color:'#05050a',emissive:'#ffffff',emissiveMap:map,roughness:.22,metalness:.15,clearcoat:.4,clearcoatRoughness:.2})));
 const body=shine(new THREE.MeshPhysicalMaterial({color:'#04050e',metalness:.85,roughness:.28,clearcoat:1}));
 const cube=new THREE.Group();scene.add(cube);const V=(a:number,b:number,c:number)=>new THREE.Vector3(a,b,c);
 const F=[[V(1,0,0),V(0,0,-1),V(0,1,0)],[V(-1,0,0),V(0,0,1),V(0,1,0)],[V(0,1,0),V(1,0,0),V(0,0,-1)],[V(0,-1,0),V(1,0,0),V(0,0,1)],[V(0,0,1),V(1,0,0),V(0,1,0)],[V(0,0,-1),V(-1,0,0),V(0,1,0)]];
 const bits=Array.from({length:27},(_,n)=>{const p=V(n%3-1,(n/3|0)%3-1,(n/9|0)-1),geo=new RoundedBoxGeometry(.995,.995,.995,4,.07),pos=geo.attributes.position,uv=geo.attributes.uv,w=V(0,0,0);
  const list=geo.groups.map((gr,k)=>{const [N,r,u]=F[k];if(p.dot(N)!==1)return body;for(let i=gr.start;i<gr.start+gr.count;i++){w.fromBufferAttribute(pos as THREE.BufferAttribute,i).add(p);uv.setXY(i,w.dot(r)/3+.5,w.dot(u)/3+.5)}return mats[k]});
  const m=new THREE.Mesh(geo,list);cube.add(m);return{m,p,g:p.clone()}});

 // Crisp ambient starfield in deep space (no blur)
 const starCount=140;
 const starPos=new Float32Array(starCount*3);
 for(let s=0;s<starCount;s++){
  starPos[s*3]=(Math.sin(s*78.233)*0.5)*1800;
  starPos[s*3+1]=(Math.cos(s*45.164)*0.5)*1200;
  starPos[s*3+2]=-600-Math.abs(Math.sin(s*12.9898))*400;
 }
 const starGeo=new THREE.BufferGeometry();
 starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:'#c7ccff',size:2.2,transparent:true,opacity:.45,sizeAttenuation:false}));
 scene.add(stars);

 // About-section blast shards matching overview.mp4 (crisp neon-edged glass plates)
 const shardPalette=['#a855f7','#22a7ff','#ff8a2a','#c084fc'];
 const shards=Array.from({length:16},(_,i)=>{
  const col=shardPalette[i%shardPalette.length];
  const geo=i%2?new THREE.OctahedronGeometry(1):new RoundedBoxGeometry(1.6,1.1,.22,2,.08);
  const mat=new THREE.MeshPhysicalMaterial({color:'#12102a',emissive:col,emissiveIntensity:.75,metalness:.45,roughness:.12,clearcoat:1,transparent:true,opacity:.85});
  const m=new THREE.Mesh(geo,mat);
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.7})));
  scene.add(m);
  return m;
 });
 document.fonts.load('600 40px Figtree').then(()=>{T=themes();mats.forEach((m,k)=>m.emissiveMap=T[shown][k])});
 let W=0,H=0,p=0,t=0,last=performance.now(),raf=0;const d={on:false,x:0,y:0,rx:0,ry:0,mx:0,my:0,cx:0,cy:0,r:0};
 const down=(e:PointerEvent)=>{if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<d.r){d.on=true;d.x=e.clientX;d.y=e.clientY;e.preventDefault()}};
 const move=(e:PointerEvent)=>{d.mx=e.clientX/innerWidth-.5;d.my=e.clientY/innerHeight-.5;if(d.on){d.ry+=(e.clientX-d.x)*.01;d.rx+=(e.clientY-d.y)*.01;d.x=e.clientX;d.y=e.clientY}};
 const up=()=>{d.on=false};addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 const sm=THREE.MathUtils.smoothstep,lerp=THREE.MathUtils.lerp,X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),q=new THREE.Quaternion();
 const AXIS={x:X,y:Y,z:Z};
 let fIdx=0,fTime=0,wasHome=true,fRunning=true;
 function frame(now:number){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
  const w=el.clientWidth,h=el.clientHeight;if(w!==W||h!==H){W=w;H=h;R.setSize(w,h);cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.updateProjectionMatrix()}
  const pos=view.pos;
  R.domElement.style.opacity=String(Math.max(0,1-pos*1.4));
  if(pos>=.85){wasHome=false;return}
  const u=Math.min(w,document.documentElement.clientWidth)/1024,max=document.documentElement.scrollHeight-innerHeight;
  let prev=0;const at=STOP.map((s,i)=>prev=i?Math.max(prev+1,Math.min(max,s[1]*u-innerHeight/2)):0);
  let i=0;while(i<4&&scrollY>at[i+1])i++;
  p=THREE.MathUtils.damp(p,i+THREE.MathUtils.clamp((scrollY-at[i])/(at[i+1]-at[i]),0,1),5,dt);
  const a=Math.min(Math.floor(p),4),f=sm(p-a,.08,.92),arc=Math.sin(f*Math.PI),mix=(j:number)=>lerp(STOP[a][j],STOP[a+1][j],f);
  const out=Math.min(1,pos),sweep=Math.abs(Math.sin(pos*Math.PI)),page=Math.round(pos),narrow=w<700;
  const theme=page?Math.min(page,T.length-1):f<.5?a:a+1;if(theme!==shown){shown=theme;mats.forEach((m,k)=>m.emissiveMap=T[theme][k])}
  rimL.value.set(theme?HUE[theme]:'#4a7dff');rimR.value.set(theme?HUE[theme]:'#ff8a2a');
  const px=lerp(mix(0)*u,w*(narrow?.5:.77),out),py=lerp(mix(1)*u-scrollY,(narrow?170:47*u+w*.17)-view.top,out)+Math.sin(t*1.3)*4*u;
  const e=lerp(mix(2)*u*(a===2?1-arc*.4:1),narrow?100:w*.15,out),intro=Math.max(0,1-t/2)**2,open=Math.max(0,1-Math.abs(p-1)*1.6)*(1-out);
  d.cx=px;d.cy=py;d.r=e*.8;if(!d.on){d.rx*=.95;d.ry*=.95}
  cube.position.set(px-w/2,h/2-py,0);cube.scale.set(e/3,e*lerp(mix(5),1,out)/3,e/3);
  const atHome=pos<.05&&p<.08;
  if(atHome&&!wasHome){fIdx=(fIdx+1)%FORMULAS.length;fTime=0;fRunning=true}
  wasHome=atHome;
  cube.rotation.set(lerp(mix(4),.4,out)+Math.sin(t*.6)*.04+d.my*.15+d.rx+(a===2?arc*Math.PI*2*(1-out):0),lerp(mix(3),-.65,out)+Math.sin(t*.8)*.14+d.mx*.25+d.ry+f*Math.PI*2+pos*Math.PI*2,arc*.3*(1-out));
  const activeF=FORMULAS[fIdx];
  const stepDur=2.6/activeF.moves.length;
  if(atHome&&fRunning){fTime+=dt;if(fTime>=2.6){fRunning=false;fTime=0}}
  const gap=arc*.35*(1-out)+sweep*.4+open*.55+intro*2;
  if(atHome&&fRunning){
   const step=Math.min(activeF.moves.length-1,Math.floor(fTime/stepDur));
   const frac=sm((fTime%stepDur)/stepDur,0,1);
   bits.forEach(({m,p:o,g})=>{
    g.copy(o);m.quaternion.identity();
    for(let s=0;s<=step;s++){
     const [ax,lay,qt]=activeF.moves[s];
     if(Math.round(g[ax])===lay){
      const ang=(s===step?frac:1)*qt*Math.PI/2;
      q.setFromAxisAngle(AXIS[ax],ang);
      g.applyQuaternion(q);
      m.quaternion.premultiply(q);
      if(s<step){g.set(Math.round(g.x),Math.round(g.y),Math.round(g.z))}
     }
    }
    m.position.copy(g).multiplyScalar(1+gap);
   });
  }else{
   const tw=((f>0&&f<1&&!page?f:0)||(pos%1))*Math.PI*2;
   bits.forEach(({m,p:o},n)=>{const v=m.position.copy(o).multiplyScalar(1+gap);v.x+=Math.sin(n*12.9)*intro*3;v.y+=Math.cos(n*7.3)*intro*3;m.quaternion.identity();
    if(o.y===1){q.setFromAxisAngle(Y,tw);v.applyQuaternion(q);m.quaternion.premultiply(q)}else if(o.x===-1){q.setFromAxisAngle(X,tw);v.applyQuaternion(q);m.quaternion.premultiply(q)}});
  }

  stars.rotation.y=t*.02;
  stars.position.y=Math.sin(t*.15)*14;

  // About section shattered/blasted shards matching overview.mp4
  const bx=304*u-w/2,by=h/2-(548*u-scrollY);
  shards.forEach((m,n)=>{const g=n*2.4,r=(90+n%4*22)*u*(1.55-open*.55);m.visible=open>0.02;
   m.position.set(bx+Math.cos(g+t*.14)*r*1.25,by+Math.sin(g+t*.14)*r*.6,Math.sin(g*1.7)*90*u);
   m.scale.setScalar((7+n%3*5)*u*open);m.rotation.set(t*.4+n,t*.3+n*2,n)});
  const toast=document.getElementById('toast');if(toast){const v=atHome&&fRunning?activeF.name:!page&&arc>.35?TOAST[a+1]:'';toast.textContent=v;toast.style.opacity=v?'1':'0'}
  R.render(scene,cam)}
 raf=requestAnimationFrame(frame);
 return()=>{cancelAnimationFrame(raf);removeEventListener('pointerdown',down);removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);R.dispose();R.domElement.remove()}}
export default function Scene(){const r=useRef<HTMLDivElement>(null);useEffect(()=>mount(r.current!),[]);return <div className="stage" ref={r}/>}
