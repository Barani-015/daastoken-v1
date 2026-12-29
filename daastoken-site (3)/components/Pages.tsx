'use client';
import {view} from './view';
// Placeholder copy: edit freely. TO is the address the contact page writes to.
const TO='';
const P=[
['about','About Daastoken','#a855f7','A technology partner building intelligent, secure and scalable digital solutions for modern enterprises.',[['What we do','Technology services and products across data, cloud, security and AI.'],['How we work','We start from your business goal, build in small steps and show progress often.'],['What we value','Security by design, clear communication and systems that last.']]],
['services','Our Services','#22a7ff','End-to-end technology services to build, secure and scale your business.',[['Data','Pipelines, warehousing and analytics that make data usable.'],['Cloud','Migration, architecture and operations for reliable platforms.'],['Security','Assessment, hardening and monitoring of your systems.'],['AI','Practical models and automation tied to real workflows.']]],
['products','Our Products','#ff8a2a','Purpose-built digital products that solve real-world challenges.',[['Data platform','Bring scattered sources into one trusted view.'],['Security toolkit','Track risks and fixes in one place.'],['AI assistant','Answer routine questions from your own knowledge.']]],
['industries','Industries We Serve','#22e58b','Delivering domain-focused solutions across key industries.',[['Finance','Secure, auditable systems for money and risk.'],['Healthcare','Careful handling of sensitive records.'],['Manufacturing','Connected operations and predictive insight.'],['Retail','Demand, inventory and customer analytics.']]],
['contact','Get in Touch','#ff3fb4',"Let's turn your ideas into impactful, real-world solutions.",[]]] as const;
const send=()=>{const v=(i:string)=>(document.getElementById(i) as HTMLInputElement).value;location.href=`mailto:${TO}?subject=${encodeURIComponent('Enquiry from '+v('cn'))}&body=${encodeURIComponent(v('cm')+'\n\n'+v('ce'))}`};
export default function Pages(){return <>{P.map(([id,title,c,lead,cards],i)=><section key={id} className="sheet" style={{'--c':c} as React.CSSProperties} onScroll={e=>view.top=e.currentTarget.scrollTop}>
 <div className="intro"><span className="num2">0{i+1}</span><h1>{title}</h1><p>{lead}</p>{id!=='contact'&&<a className="cta" href="#contact">Talk to us</a>}</div>
 {id==='contact'?<div className="card form"><input id="cn" placeholder="Your name" aria-label="Your name"/><input id="ce" placeholder="Your email" aria-label="Your email"/><textarea id="cm" rows={5} placeholder="Your message" aria-label="Your message"/><button className="cta" onClick={send}>Send message</button></div>
 :<div className="cards">{cards.map(([h,x])=><article className="card" key={h}><h3>{h}</h3><p>{x}</p></article>)}</div>}
 <a className="back" href={i<4?'#'+P[i+1][0]:'#home'}>{i<4?'Next: '+P[i+1][1]:'Back to home'}</a></section>)}</>}
