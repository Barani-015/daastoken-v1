'use client';
import {useMemo,useRef} from 'react';
import {Canvas,useFrame,useLoader,useThree} from '@react-three/fiber';
import * as THREE from 'three';
type P=[number,number];
/* cube corners in reference pixels: L,T,R,C,LL,B,RL. Order: hero, about, services, products, industries, contact */
const K=[
'584,127 730,60 869,126 735,188 586,312 729,400 868,312','262,510 303,483 346,508 304,540 262,588 304,614 346,590',
'642,689 724,658 815,685 745,718 643,800 744,833 813,797','209,878 300,849 384,874 290,908 210,982 291,1016 383,980',
'646,1055 728,1027 818,1053 745,1083 647,1152 745,1187 817,1150','207,1224 300,1196 385,1221 290,1255 208,1328 291,1362 384,1325'
].map(s=>s.split(' ').map(p=>p.split(',').map(Number) as P));
const MID=[0,545,746,930,1104,1282],TOAST=['','','','Upside down','Hide and seek','11 formula'];
const SHARDS=['188,505 215,468 229,479 196,517','158,515 167,506 178,517 167,527','258,465 264,459 273,476 264,474','334,454 392,461 396,489 340,478','397,504 419,491 436,501 413,517','424,527 468,505 472,517 426,547','384,585 406,563 418,573 391,606','176,546 188,546 222,590 180,570','253,590 268,573 307,605 294,632','314,640 330,628 336,648 320,650','203,607 214,606 218,620 207,617']
.map(s=>s.split(' ').map(p=>p.split(',').map(Number) as P));
/* point of the unit cube -> reference pixel position */
function rest(k:P[],x:number,y:number,z:number):P{
 const [L,T,R,C,LL,B,RL]=k,H=[LL[0]+RL[0]-B[0],LL[1]+RL[1]-B[1]];
 const c=[H,RL,T,R,LL,B,L,C];const o:P=[0,0];
 c.forEach((p,i)=>{const w=(i&1?x:1-x)*(i&2?y:1-y)*(i&4?z:1-z);o[0]+=w*p[0];o[1]+=w*p[1]});return o}
const rnd=(n:number)=>{const x=Math.sin(n*91.7)*43758.5;return (x-Math.floor(x))*2-1};
const N=3; // face subdivisions
function build(){
 const verts:{p:THREE.Vector3,c:number[],tex:number[],out:boolean,n:number}[]=[],index:number[]=[],edges:number[]=[];
 for(let n=0;n<27;n++){const c=[n%3,Math.floor(n/3)%3,Math.floor(n/9)];
  for(let ax=0;ax<3;ax++)for(const side of[0,1]){
   const base=verts.length,u=(ax+1)%3,v=(ax+2)%3,out=c[ax]===side*2;
   for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
    const q=[0,0,0];q[ax]=(c[ax]+(side?.98:.02))/3;q[u]=(c[u]+.02+.96*i/N)/3;q[v]=(c[v]+.02+.96*j/N)/3;
    // hidden faces reuse the art of the opposite visible face
    const t=[...q];if(!side)t[ax]=1-t[ax];
    verts.push({p:new THREE.Vector3(q[0],q[1],q[2]),c,tex:t,out,n})}
   const id=(i:number,j:number)=>base+j*(N+1)+i;
   for(let j=0;j<N;j++)for(let i=0;i<N;i++)index.push(id(i,j),id(i+1,j),id(i+1,j+1),id(i,j),id(i+1,j+1),id(i,j+1));
   if(out)edges.push(id(0,0),id(N,0),id(N,0),id(N,N),id(N,N),id(0,N),id(0,N),id(0,0));
  }}
 return {verts,index,edges}}
function World(){
 const map=useLoader(THREE.TextureLoader,'/ref.jpg');map.colorSpace=THREE.SRGBColorSpace;
 const {size}=useThree();
 const M=useMemo(()=>{const b=build(),g=new THREE.BufferGeometry(),n=b.verts.length;
  const pos=new THREE.BufferAttribute(new Float32Array(n*3),3),uv=new THREE.BufferAttribute(new Float32Array(n*2),2),col=new THREE.BufferAttribute(new Float32Array(n*3),3);
  g.setAttribute('position',pos);g.setAttribute('uv',uv);g.setAttribute('color',col);g.setIndex(b.index);
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',pos);lg.setIndex(b.edges);
  const shards=SHARDS.map(q=>{const s=new THREE.BufferGeometry(),cx=q.reduce((a,p)=>a+p[0]/4,0),cy=q.reduce((a,p)=>a+p[1]/4,0);
   s.setAttribute('position',new THREE.Float32BufferAttribute(q.flatMap(p=>[p[0]-cx,cy-p[1],0]),3));
   s.setAttribute('uv',new THREE.Float32BufferAttribute(q.flatMap(p=>[p[0]/1024,1-p[1]/1536]),2));s.setIndex([0,2,1,0,3,2]);return{s,cx,cy}});
  return{...b,g,lg,pos,uv,col,shards}},[]);
 const line=useRef<THREE.LineSegments>(null),sh=useRef<THREE.Group>(null),st=useRef({p:0,t:0});
 useFrame((_,dt)=>{
  const u=size.width/1024,max=document.documentElement.scrollHeight-innerHeight,s=st.current;s.t+=Math.min(dt,.05);
  let prev=0;const stops=MID.map((y,i)=>prev=i?Math.max(prev,Math.min(max,y*u-innerHeight/2)):0);
  let i=0;while(i<4&&scrollY>stops[i+1])i++;
  s.p=THREE.MathUtils.damp(s.p,i+THREE.MathUtils.clamp((scrollY-stops[i])/Math.max(1,stops[i+1]-stops[i]),0,1),6,dt);
  const a=Math.min(Math.floor(s.p),4),f=THREE.MathUtils.smoothstep(s.p-a,.1,.9),travel=Math.sin(f*Math.PI);
  const k=K[f<.5?a:a+1];
  const intro=Math.max(0,1-s.t/1.8)**2;
  // idle hero demo: whole-cube turn with quarter-turn layer twists
  const c=(s.t+4)%9,demo=s.p<.05&&s.t>4&&c<3.5?c/3.5:0;
  const m=Math.min(1,Math.max(travel*3,intro*3,Math.sin(demo*Math.PI)*3));
  const e=new THREE.Euler(.6+travel*Math.PI*2*(a===2?1:0),-Math.PI/4+(travel?f*Math.PI*2:0)+THREE.MathUtils.smoothstep(demo,0,1)*Math.PI*2,travel*.4);
  const centre=(q:P[]):P=>rest(q,.5,.5,.5),A=centre(K[a]),B=centre(K[a+1]),mid=centre(k);
  const cx=A[0]+(B[0]-A[0])*f,cy=A[1]+(B[1]-A[1])*f;
  const edge=(q:P[])=>(q[2][0]-q[0][0])/Math.SQRT2,len=edge(K[a])+(edge(K[a+1])-edge(K[a]))*f;
  const twistT=travel?f:demo,w=new THREE.Vector3(),up=THREE.Object3D.DEFAULT_UP,X=new THREE.Vector3(1,0,0);
  M.verts.forEach((v,j)=>{
   w.copy(v.p).subScalar(.5);
   const scatter=intro*2.5+travel*.25;
   w.x+=(v.c[0]-1)*scatter/3+rnd(v.n)*intro*1.5;w.y+=(v.c[1]-1)*scatter/3+rnd(v.n+40)*intro*1.5;w.z+=(v.c[2]-1)*scatter/3;
   if(v.c[1]===2)w.applyAxisAngle(up,THREE.MathUtils.smoothstep(twistT,.1,.5)*Math.PI*2);
   if(v.c[0]===0)w.applyAxisAngle(X,THREE.MathUtils.smoothstep(twistT,.5,.9)*Math.PI*2);
   w.applyEuler(e);
   const r=rest(k,v.p.x,v.p.y,v.p.z);
   const x=(r[0]-mid[0]+cx)*(1-m)+(cx+w.x*len)*m, y=(r[1]-mid[1]+cy)*(1-m)+(cy-w.y*len)*m;
   M.pos.setXYZ(j,x*u-size.width/2,size.height/2-(y*u-scrollY),w.z*len*u);
   const t=rest(k,v.tex[0],v.tex[1],v.tex[2]);M.uv.setXY(j,t[0]/1024,1-t[1]/1536);
   const d=v.out?1:.12;M.col.setXYZ(j,d,d,d)});
  M.pos.needsUpdate=M.uv.needsUpdate=M.col.needsUpdate=true;
  const lm=line.current!.material as THREE.LineBasicMaterial;lm.opacity=m*.8;lm.color.set(['#9d6bff','#b45cff','#3ab4ff','#ff9a3a','#3cf0a0','#ff55c0'][f<.5?a:a+1]);
  const open=Math.max(0,1-Math.abs(s.p-1)*1.6);
  sh.current!.children.forEach((o,n)=>{const d=M.shards[n],far=1+(1-open)*.6;
   o.position.set((304+(d.cx-304)*far)*u-size.width/2,size.height/2-((548+(d.cy-548)*far)*u-scrollY),300);
   o.scale.setScalar(u*Math.min(1,open*1.5));o.rotation.z=(1-open)*rnd(n)*3});
  const toast=document.getElementById('toast');if(toast){const v=travel>.3?TOAST[a+1]:'';toast.textContent=v;toast.style.opacity=v?'1':'0'}
 });
 return <><mesh geometry={M.g} frustumCulled={false}><meshBasicMaterial map={map} vertexColors side={THREE.DoubleSide} toneMapped={false}/></mesh>
  <lineSegments ref={line} geometry={M.lg} frustumCulled={false}><lineBasicMaterial transparent/></lineSegments>
  <group ref={sh}>{M.shards.map((d,n)=><mesh key={n} geometry={d.s}><meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide}/></mesh>)}</group></>}
export default function Scene(){return <div className="stage"><Canvas flat orthographic dpr={[1,2]} camera={{position:[0,0,2000],far:5000}}><World/></Canvas></div>}
