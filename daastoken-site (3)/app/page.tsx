'use client';
import {useEffect,useRef,useState,CSSProperties as C} from 'react';
import gsap from 'gsap';
import Scene from '../components/Scene';
import Pages from '../components/Pages';
import {view} from '../components/view';
const NAV=['Home','About','Services','Products','Industries','Contact'],NX=[319,389,459,544,631,723];
const at=(x:number,y:number,w?:number,h?:number)=>({left:`calc(${x}*var(--u))`,top:`calc(${y}*var(--u))`,width:w&&`calc(${w}*var(--u))`,height:h&&`calc(${h}*var(--u))`}) as C;
/* text, x, centre y, size, exact width in reference pixels */
const T=(t:string,x:number,y:number,s:number,w:number,c='')=><span key={t} className={'t rv '+c} data-w={w} style={{...at(x,y),fontSize:`calc(${s}*var(--u))`}}>{t}</span>;
// id, pill, pillBox, title, titleY, titleW, x, lines[y,w,text], button, btnBox, numX, numY, section top, colour
const SEC:any[]=[
['About','ABOUT US',[552,466,80,20],'About Daastoken',511,264,554,[[543,263,'A technology partner building intelligent,'],[560,249,'secure and scalable digital solutions for'],[577,126,'modern enterprises.']],'Know More',[557,597,112,28],925,548,437,'#a855f7'],
['Services','SERVICES',[206,680,79,19],'Our Services',721,178,207,[[752,225,'End-to-end technology services to'],[770,242,'build, secure and scale your business.']],'Explore Services',[208,790,141,28],34,744,652,'#2aa8ff'],
['Products','PRODUCTS',[552,862,91,20],'Our Products',904,190,555,[[934,238,'Purpose-built digital products that'],[952,216,'solve real-world challenges.']],'Explore Products',[559,975,152,27],922,929,841,'#ff8a2a'],
['Industries','INDUSTRIES',[195,1043,97,19],'Industries We Serve',1083,264,195,[[1112,240,'Delivering domain-focused solutions'],[1127,134,'across key industries.']],'View Industries',[196,1146,141,27],32,1101,1020,'#22e58b'],
['Contact','CONTACT',[549,1210,85,19],'Get in Touch',1252,175,553,[[1282,170,"Let's turn your ideas into"],[1300,214,'impactful, real-world solutions.']],'Contact Us',[555,1321,128,28],920,1274,1188,'#ff3fb4']];
export default function Page(){
 const [on,setOn]=useState('Home'),[menu,setMenu]=useState(false);const dlg=useRef<HTMLDialogElement>(null);
 const [idx,setIdx]=useState(0);
 const go=(n:string)=>{setMenu(false);if(n==='Home'&&view.pos===0)scrollTo({top:0,behavior:'smooth'});location.hash=n.toLowerCase()};
 useEffect(()=>{
  const main=document.querySelector('main')!,sheets=Array.from(document.querySelectorAll<HTMLElement>('.sheet'));
  const apply=()=>{main.style.translate=`${-view.pos*100}vw 0`;main.style.visibility=view.pos>=1?'hidden':'';sheets.forEach((e,i)=>{const o=i+1-view.pos;e.style.translate=`${o*100}vw 0`;e.style.visibility=Math.abs(o)<1?'visible':'hidden'})};
  const route=()=>{const i=Math.max(0,NAV.findIndex(n=>'#'+n.toLowerCase()===location.hash));setIdx(i);document.body.style.overflow=i?'hidden':'';if(i)sheets[i-1].scrollTop=0;view.top=0;
   const dist=Math.abs(i-view.pos);gsap.killTweensOf(view);gsap.to(view,{pos:i,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:.5+.4*dist,ease:'power2.inOut',onUpdate:apply,onComplete:apply})};
  route();addEventListener('hashchange',route);return()=>removeEventListener('hashchange',route)},[]);
 useEffect(()=>{
  const fit=()=>document.querySelectorAll<HTMLElement>('[data-w]').forEach(e=>{e.style.transform='translateY(-50%)';const u=Math.min(innerWidth,document.documentElement.clientWidth)/1024;e.style.transformOrigin='left';e.style.transform='translateY(-50%) scaleX('+(+e.dataset.w!*u/e.offsetWidth)+')'});
  const scroll=()=>{let c='Home';NAV.forEach(n=>{if(document.getElementById(n)!.getBoundingClientRect().top<innerHeight*.6)c=n});if(scrollY+innerHeight>document.body.scrollHeight-4)c='Contact';if(scrollY<20)c='Home';setOn(c)};
  Promise.all([300,400,500,600].map(w=>document.fonts.load(w+' 16px Figtree'))).then(fit);addEventListener('resize',fit);addEventListener('scroll',scroll);
  const io=new IntersectionObserver(es=>es.forEach(e=>gsap.to(e.target,{opacity:e.isIntersecting?1:0,duration:.6})),{rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('.rv').forEach(e=>io.observe(e));
  return()=>{io.disconnect();removeEventListener('resize',fit);removeEventListener('scroll',scroll)}},[]);
 return <>
  <header><img src="/logo.png" alt="Daastoken" style={at(58,6,157,36)}/>
   <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu">☰</button>
   <nav className={menu?'open':''}>{NAV.map((n,i)=><button key={n} className={(idx?NAV[idx]:on)===n?'on':''} style={at(NX[i],16)} onClick={()=>go(n)}>{n}</button>)}</nav>
   <button className="btn fill" style={{...at(862,11,108,26),fontSize:'calc(10*var(--u))'}} onClick={()=>go('Contact')}>Get in Touch ↗</button></header>
  <main>
   <div id="Home" style={at(0,0,1024,437)}/>
   {T('WELCOME TO DAASTOKEN',63,102,8.5,193,'b')}{T('Engineering Intelligence',62,140,31,379,'b')}{T('for a Secure, Scalable',62,175,31,340,'b')}{T('Digital World',62,211,31,227,'b grad')}
   {T('Technology services and products that turn',63,253,13,298)}{T('data, cloud, security and AI into real business impact.',63,270,13,339)}
   <button className="btn fill rv" style={at(62,299,181,33)} onClick={()=>go('Services')}>Explore Our Solutions →</button>
   <button className="btn round rv" aria-label="Watch Overview" style={at(264,301,29,29)} onClick={()=>dlg.current?.showModal()}>▶</button>{T('Watch Overview',303,316,11,89,'b')}
   {[70,120,168].map((x,i)=><i key={x} className="dash" style={{...at(x,373,39,2),opacity:1-i*.25}}/>)}
   {SEC.map(([id,tag,p,h,hy,hw,x,ls,b,bb,nx,ny,top,c],i)=><div key={id}>
    <div id={id} style={at(0,top,1024,i===4?188:180)}/>
    <span className="btn rv tag" style={{...at(p[0],p[1],p[2],p[3]),borderColor:c}}>{tag}</span>
    {T(h,x,hy,28,hw,'b')}{ls.map((l:any)=>T(l[2],x+1,l[0],12,l[1]))}
    <button className="btn rv" style={at(bb[0],bb[1],bb[2],bb[3])} onClick={()=>go(id)}>{b}&nbsp; →</button>
    <span className="t rv num" style={at(nx,ny)}>0{i+1}</span></div>)}
   {NAV.map((n,i)=><button key={n} className="t link" style={at([320,383,447,524,605,692][i],1423)} onClick={()=>go(n)}>{n}</button>)}
   {['LinkedIn','GitHub','YouTube','X'].map((n,i)=><a key={n} aria-label={n} href="#" style={{position:'absolute',...at([824,863,903,943][i],1406,29,29)}}/>)}
   {T('© 2026 Daastoken. All rights reserved.',60,1476,9.5,183)}
   {['Privacy Policy','Terms of Use','Sitemap'].map((n,i)=><a key={n} href="#" className="t link small" style={at([768,855,938][i],1478)}>{n}</a>)}
  </main>
  <Pages/><Scene/><output id="toast"/>
  <dialog ref={dlg} onClose={e=>e.currentTarget.querySelector('video')?.pause()}><form method="dialog"><button>Close ✕</button></form><video src="/overview.mp4" controls preload="none"/></dialog>
 </>}
