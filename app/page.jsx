"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import initScene from "./scene";
import Header, { Logo } from "../components/Header";
import { NAV, STATS, SERVICES, PROJECTS, INDUSTRIES, SOCIAL, EMAIL } from "./data";

function Dash({ className }) {
  return (
    <div className={"dash " + className} aria-hidden="true">
      <aside>{[...Array(6)].map((_, i) => <i key={i} />)}</aside>
      <div>
        <p>{["Users","Revenue","Uptime"].map(x => <span key={x}>{x}<b /></span>)}</p>
        <svg viewBox="0 0 200 60" preserveAspectRatio="none"><polyline points="0,50 25,38 50,44 75,22 100,30 125,14 150,26 175,8 200,16" /></svg>
        <div className="bars">{[40,65,50,80,60,95,70,85].map((h, i) => <i key={i} style={{ height: h + "%" }} />)}</div>
      </div>
    </div>
  );
}

export default function Page() {
  const ref = useRef(null), track = useRef(null), dialog = useRef(null);
  const [info, setInfo] = useState(null);
  useEffect(() => initScene(THREE, ref.current), []);
  const show = (title, text) => { setInfo([title, text]); dialog.current.showModal(); };
  const slide = d => track.current.scrollBy({ left: d * track.current.firstChild.offsetWidth, behavior: "smooth" });
  const send = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry from " + f.get("name"))}&body=${encodeURIComponent(f.get("message"))}`;
  };
  return (
    <>
      <canvas ref={ref} aria-hidden="true" />
      <Header />
      <main>
        <section id="home" className="hero mountains">
          <div className="copy">
            <small>Engineering intelligence</small>
            <h1>Engineering Intelligence for a Secure, Scalable <em>Digital World</em></h1>
            <p>We transform complex business challenges into intelligent, secure and scalable digital solutions through AI, software engineering, cloud and cybersecurity.</p>
            <div className="row">
              <a className="btn" href="#services">Explore Our Capabilities ↗</a>
              <button className="ghost" onClick={() => show("Overview", "An overview video has not been added yet. Daastoken brings AI, software, cloud and cybersecurity together to build, secure and scale digital products.")}>▶ Watch Overview</button>
            </div>
            <ul className="row"><li>▣ Build</li><li>⛨ Secure</li><li>↗ Scale</li></ul>
          </div>
          <div className="slot" data-slot="hero" />
        </section>
        <section id="about" className="about mountains">
          <div className="slot" data-slot="about" />
          <div className="copy">
            <small>About Daastoken</small>
            <h2>A Technology Partner for the Next Generation</h2>
            <p>We build intelligent, secure and scalable digital solutions that create real business impact.</p>
            <button className="ghost" onClick={() => show("About Daastoken", "We combine engineering, security and data expertise to turn business problems into dependable software.")}>Know More →</button>
          </div>
          <dl>{STATS.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>
        </section>
        <section id="services" className="center" data-slot="services">
          <small>Our services</small><h2>End-to-End Technology Services</h2>
          <div className="cards">{SERVICES.map(([n, icon, c, text]) => <button key={n} style={{ "--c": c }} onClick={() => show(n, text)}><i>{icon}</i>{n}</button>)}</div>
        </section>
        <section id="products" className="products mountains">
          <div className="copy">
            <small>Our products</small><h2>Digital Products Built for Impact</h2>
            <p>Purpose-built solutions that solve real-world business challenges.</p>
            <a className="ghost" href="#work">Explore Products →</a>
          </div>
          <div className="stack" data-slot="products"><Dash className="l" /><Dash className="r" /><Dash className="m" /></div>
        </section>
        <section id="work" className="center" data-slot="work">
          <small>Selected work</small><h2>Our Recent Projects</h2>
          <div className="carousel">
            <button aria-label="Previous project" onClick={() => slide(-1)}>‹</button>
            <div ref={track}>{PROJECTS.map(([n, d, c]) => (
              <button key={n} style={{ "--c": c }} onClick={() => show(n, d + " Illustrative concept, not a verified client delivery.")}>
                <Dash className="mini" /><strong>{n}</strong><span>{d}</span>
              </button>))}
            </div>
            <button aria-label="Next project" onClick={() => slide(1)}>›</button>
          </div>
        </section>
        <section id="industries" className="industries mountains">
          <div className="copy"><small>Industries we serve</small><h2>Solutions Across Key Industries</h2>
            <a className="ghost" href="#contact">Explore Industries →</a></div>
          <div className="world">
            <ul>{INDUSTRIES.map(([n, icon], i) => <li key={n} style={{ "--i": i, "--y": Math.abs(i - 2.5) }}><i>{icon}</i>{n}</li>)}</ul>
            <div className="slot" data-slot="industries" />
          </div>
        </section>
        <section id="contact" className="contact" data-slot="contact">
          <div><h2>Let’s Discuss Your Project</h2><p>Have an idea, a challenge or a vision? Let’s turn it into a scalable and impactful solution together.</p></div>
          <button className="btn" onClick={() => show("Get in Touch", "")}>Get in Touch ↗</button>
        </section>
      </main>
      <footer>
        <Logo />
        <nav>{NAV.map(n => <a key={n} href={"#" + n.toLowerCase()}>{n}</a>)}</nav>
        <div className="social">{Object.entries(SOCIAL).map(([n, url]) => <a key={n} href={url || undefined} aria-label={n} title={n}>{{ LinkedIn: "in", GitHub: "gh", YouTube: "▶", X: "𝕏" }[n]}</a>)}</div>
        <p>© 2026 Daastoken. All rights reserved.</p>
      </footer>
      <dialog ref={dialog}>
        <h3>{info?.[0]}</h3>
        {info?.[1] ? <p>{info[1]}</p> : (
          <form onSubmit={send}>
            <input name="name" placeholder="Your name" aria-label="Your name" required />
            <textarea name="message" placeholder="Your project" aria-label="Your project" rows="4" required />
            <button className="btn">Open email draft</button>
          </form>)}
        <button className="ghost" onClick={() => dialog.current.close()}>Close</button>
      </dialog>
    </>
  );
}
