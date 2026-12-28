import { useEffect, useState } from "react";
import { NAV } from "../app/data";

export const Logo = () => <a className="logo" href="#home"><b>D</b>Daastoken</a>;

export default function Header() {
  const [open, setOpen] = useState(false), [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50%" });
    document.querySelectorAll("main > section").forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <header>
      <Logo />
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? "open" : ""}>{NAV.map(n => <a key={n} href={"#" + n.toLowerCase()} className={active === n.toLowerCase() ? "on" : ""} onClick={() => setOpen(false)}>{n}</a>)}</nav>
      <a className="btn top" href="#contact">Let’s Discuss Your Project ↗</a>
    </header>
  );
}
