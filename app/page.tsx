'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {S,contact} from '@/lib/sections';
const Scene=dynamic(()=>import('@/components/Scene'),{ssr:false});
const go=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});

export default function Page(){
  const p=useRef(0),[on,setOn]=useState(0),[pick,setPick]=useState('');
  const tour=useRef<number[]>([]);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const ctx=gsap.context(()=>{
      ScrollTrigger.create({trigger:'main',start:'top top',end:'bottom bottom',onUpdate:()=>{p.current=Math.min(5,scrollY/innerHeight);setOn(Math.round(p.current));}});
      gsap.utils.toArray<HTMLElement>('.copy').forEach(el=>gsap.from(el.children,{opacity:0,y:30,stagger:.08,scrollTrigger:{trigger:el,start:'top 75%'}}));
    });
    const stop=()=>tour.current.forEach(clearTimeout);
    addEventListener('wheel',stop);addEventListener('touchstart',stop);
    return()=>{stop();ctx.revert();removeEventListener('wheel',stop);removeEventListener('touchstart',stop);};
  },[]);
  // "Watch Overview": guided scroll through every section
  const play=()=>{tour.current=S.slice(1).map((s,i)=>window.setTimeout(()=>go(s.id),i*2500));};
  return(<>
    <Scene p={p}/>
    <header><a href="#home" className="logo"><b>D</b> Daastoken®</a>
      <nav>{S.map((s,i)=><a key={s.id} href={'#'+s.id} className={on===i?'on':''}>{s.nav}</a>)}</nav>
      <a href="#contact" className="btn ghost">Get In Touch ↗</a></header>
    <aside>{S.map((s,i)=><a key={s.id} href={'#'+s.id} aria-label={s.nav} className={on===i?'on':''}>0{i+1}<i/></a>)}</aside>
    <main>{S.map((s,i)=><section key={s.id} id={s.id} style={{'--c':s.c} as React.CSSProperties} className={s.side<0?'flip':''}>
      <div className="copy">
        {i===0?<><small>WELCOME TO DAASTOKEN</small><h1>Engineering Intelligence<br/>for a Secure, Scalable<br/><em>Digital World</em></h1></>:<h2><span>0{i}</span> {s.title}</h2>}
        <p>{s.text}</p>
        {i===0&&<div><button className="btn" onClick={()=>go('services')}>Explore Our Solutions →</button><button className="btn ghost" onClick={play}>▶ Watch Overview</button></div>}
        {i===1&&<><ul>{[['6+','Service Domains'],['50+','Solutions Delivered'],['100%','Client Focused']].map(([a,b])=><li key={b}><b>{a}</b>{b}</li>)}</ul><div><button className="btn ghost" onClick={()=>go('services')}>Know More →</button></div></>}
        {s.cards.length>0&&<div className={'cards n'+s.cards.length}>{s.cards.map(c=><button key={c} aria-pressed={pick===c} onClick={()=>setPick(c)}>{c}</button>)}</div>}
        {(s.cards as string[]).includes(pick)&&<a className="btn" href={`mailto:${contact.email}?subject=${encodeURIComponent('Enquiry: '+pick)}`}>Ask about {pick}</a>}
        {i===5&&<><p><a href={'mailto:'+contact.email}>{contact.email}</a><br/><a href={'tel:'+contact.phone.replace(/ /g,'')}>{contact.phone}</a><br/>{contact.place}</p><div><a className="btn" href={'mailto:'+contact.email}>Contact Us ↗</a></div></>}
      </div></section>)}</main>
  </>);
}
