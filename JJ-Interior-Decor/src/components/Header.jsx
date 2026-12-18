import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import { DISPLAY_PHONE } from "../lib/site";
const links = [["Home","home"],["About","about"],["Expertise","expertise"],["Projects","projects"],["Reviews","reviews"],["Contact","contact"]];
export default function Header() {
 const [scrolled,setScrolled]=useState(false), [open,setOpen]=useState(false);
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>32); window.addEventListener("scroll",fn,{passive:true}); fn(); return()=>window.removeEventListener("scroll",fn)},[]);
 return <header className={`site-header ${scrolled?"scrolled":""}`}>
  <div className="header-inner">
   <a href="#home" className="brand"><span>JJ INTERIOR DECOR</span><small>TIRUCHIRAPPALLI</small></a>
   <nav className="desktop-nav">{links.map(([n,id])=><a key={id} href={`#${id}`}>{n}</a>)}</nav>
   <div className="header-actions"><a className="phone-link" href="tel:+919865785360"><Phone size={14}/>{DISPLAY_PHONE}</a><WhatsAppButton/></div>
   <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="mobile-nav">{links.map(([n,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{n}</a>)}<a href="tel:+919865785360" className="mobile-phone"><Phone size={16}/> Call +91 98657 85360</a><a href="https://wa.me/919865785360" target="_blank" rel="noreferrer">WhatsApp Us</a></nav>}
 </header>;
}
