'use client';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {useMemo,useRef,MutableRefObject} from 'react';
import * as T from 'three';
import {S} from '@/lib/sections';

const ICON:Record<string,string>={Daastoken:'M6 3h5a9 9 0 010 18H6z',About:'M12 3a9 9 0 100 18 9 9 0 000-18M12 11v6M12 7v1',Services:'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',Products:'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',Industries:'M3 21V9l6 4V9l6 4V4h5v17z',Contact:'M4 4h16v12H10l-5 4v-4H4zM8 10h8'};
const COL:Record<string,string>={Daastoken:S[0].c,About:S[1].c,Services:S[2].c,Products:S[3].c,Industries:S[4].c,Contact:S[5].c};
function tex(name:string){
  const c=document.createElement('canvas');c.width=c.height=768;const g=c.getContext('2d')!,k=COL[name];
  g.fillStyle='#0b0824';g.fillRect(0,0,768,768);
  for(let i=0;i<9;i++){const x=i%3*256,y=(i/3|0)*256;g.fillStyle=k+'40';g.fillRect(x+10,y+10,236,236);g.strokeStyle=k;g.lineWidth=12;g.strokeRect(x+12,y+12,232,232);}
  g.shadowColor=k;g.shadowBlur=30;g.save();g.translate(240,130);g.scale(12,12);g.strokeStyle=k;g.lineWidth=1.3;g.lineJoin='round';g.stroke(new Path2D(ICON[name]));g.restore();
  g.fillStyle='#fff';g.textAlign='center';g.font='700 100px Inter,sans-serif';g.fillText(name,384,600,680);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
// face order: +x, -x, +y, -y, +z (right of view), -z
const FACES=S.map((s,i)=>i===0?['Industries','Services','Daastoken','About','Products','Contact']:Array(6).fill(i===1?'About':s.nav).map((n,f)=>f===2&&i===1?'Daastoken':n));
const DIR=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]].map(d=>d.map(v=>new T.Vector3(...v as [number,number,number])));

function Cube({p}:{p:MutableRefObject<number>}){
  const root=useRef<T.Group>(null!),layers=useRef<T.Group[]>([]),cubies=useRef<T.Group[]>([]),mark=useRef<T.Sprite>(null!),light=useRef<T.PointLight>(null!),ring=useRef<T.Group>(null!);
  const width=useThree(s=>s.size.width),still=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const {items,mats,maps,logo,body,edges}=useMemo(()=>{
    const maps:Record<string,T.Texture>={};Object.keys(COL).forEach(n=>maps[n]=tex(n));
    const mats=DIR.map(()=>new T.MeshStandardMaterial({emissive:'#fff',emissiveIntensity:.75,roughness:.3,metalness:.4}));
    const items=[] as {pos:T.Vector3,seed:number,faces:{f:number,g:T.PlaneGeometry,q:T.Quaternion,at:T.Vector3}[]}[];
    for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){if(!x&&!y&&!z)continue;const pos=new T.Vector3(x,y,z);
      items.push({pos,seed:Math.sin(items.length*91.7),faces:DIR.flatMap(([n,r,u],f)=>{if(pos.dot(n)!==1)return[];const g=new T.PlaneGeometry(.98,.98),uv=g.attributes.uv;
        for(let i=0;i<4;i++)uv.setXY(i,(pos.dot(r)+1+uv.getX(i))/3,(pos.dot(u)+1+uv.getY(i))/3);
        return[{f,g,q:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(r,u,n)),at:n.clone().multiplyScalar(.496)}];})});}
    const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d')!,gr=g.createLinearGradient(40,0,220,256);gr.addColorStop(0,'#e545d6');gr.addColorStop(1,'#22d3ee');g.fillStyle=gr;g.font='900 220px Inter,sans-serif';g.textAlign='center';g.shadowColor='#a855f7';g.shadowBlur=25;g.fillText('D',128,205);
    const body=new T.BoxGeometry(.98,.98,.98);
    return{items,mats,maps,logo:new T.CanvasTexture(c),body,edges:new T.EdgesGeometry(body)};
  },[]);
  const dots=useMemo(()=>new Float32Array(900).map((_,i)=>(Math.random()-.5)*(i%3===2?6:16)),[]);
  const floor=useMemo(()=>new T.PlaneGeometry(40,14,70,24),[]);
  const shown=useRef(-1),sm=useRef(0),col=useMemo(()=>new T.Color(),[]);
  useFrame(({clock,pointer},dt)=>{
    sm.current=T.MathUtils.damp(sm.current,p.current,5,dt);
    const v=sm.current,i=Math.min(4,Math.floor(v)),f=T.MathUtils.smoothstep(v-i,.1,.9),t=still?0:clock.elapsedTime,near=Math.round(v);
    if(near!==shown.current){shown.current=near;FACES[near].forEach((n,k)=>{mats[k].map=mats[k].emissiveMap=maps[n];mats[k].needsUpdate=true;});}
    col.set(S[i].c).lerp(new T.Color(S[i+1].c),f);light.current.color.copy(col);
    ring.current.children.forEach(m=>((m as T.Mesh).material as T.MeshBasicMaterial).color.copy(col));
    const mobile=width<800,x=mobile?0:T.MathUtils.lerp(S[i].side,S[i+1].side,f)*3.2;
    root.current.position.set(x,(mobile?1.7:0)+Math.sin(t)*.12,0);ring.current.position.set(x,mobile?.4:-2.7,0);
    const sc=mobile?.55:.92;root.current.scale.setScalar(sc);ring.current.scale.setScalar(sc);
    root.current.rotation.set(.45+(still?0:pointer.y*-.15),Math.PI/4+Math.sin(t*.4)*.2+(still?0:pointer.x*.25),0);
    const burst=Math.max(0,1-Math.abs(v-1)*1.4);
    layers.current.forEach((l,k)=>l.rotation.y=still?0:T.MathUtils.smoothstep(f,k*.15,.7+k*.15)*Math.PI*2*(k===1?-1:1));
    cubies.current.forEach((c,k)=>{const {pos,seed}=items[k];c.position.set(pos.x,0,pos.z).multiplyScalar(1+burst*(.7+seed*.4));c.position.y=burst*(pos.y*(.8+seed*.4)+seed*.5);c.rotation.set(burst*seed*2,burst*(seed*3+t*.2),burst*seed);});
    mark.current.scale.setScalar(burst*3);
  });
  return(<>
    <ambientLight intensity={.5}/><directionalLight position={[3,6,5]} intensity={1.2}/><pointLight ref={light} position={[0,-2,4]} intensity={30}/>
    <group ref={root}>
      {[-1,0,1].map((y,k)=><group key={y} position-y={y}><group ref={e=>{layers.current[k]=e!}}>
        {items.map((c,n)=>c.pos.y===y&&<group key={n} ref={e=>{cubies.current[n]=e!}}>
          <mesh geometry={body}><meshStandardMaterial color="#130c30" metalness={.6} roughness={.3}/></mesh>
          <lineSegments geometry={edges}><lineBasicMaterial color="#8b5cf6" transparent opacity={.4}/></lineSegments>
          {c.faces.map(s=><mesh key={s.f} geometry={s.g} material={mats[s.f]} position={s.at} quaternion={s.q}/>)}
        </group>)}
      </group></group>)}
      <sprite ref={mark}><spriteMaterial map={logo} depthTest={false}/></sprite>
    </group>
    <group ref={ring}>{[2.6,2.1,3].map((r,k)=><mesh key={r} rotation-x={-Math.PI/2}><torusGeometry args={[r,k?.008:.025,8,96]}/><meshBasicMaterial transparent opacity={k?.45:1}/></mesh>)}</group>
    <mesh geometry={floor} position={[0,-3.6,-4]} rotation-x={-1.45}><meshBasicMaterial color="#4c3a9e" wireframe transparent opacity={.14}/></mesh>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[dots,3]}/></bufferGeometry><pointsMaterial size={.035} color="#a5b4fc" transparent opacity={.6}/></points>
  </>);
}
export default function Scene({p}:{p:MutableRefObject<number>}){
  return <Canvas className="gl" style={{position:'fixed',inset:0}} dpr={[1,1.75]} camera={{fov:35,position:[0,0,12]}} eventSource={typeof document!=='undefined'?document.body:undefined} eventPrefix="client"><Cube p={p}/></Canvas>;
}
