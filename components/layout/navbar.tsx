"use client";

import { useState } from "react";

import Respo from "@/components/container/respo";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Works", "#work"],
  ["Services", "#services"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Respo className="site-header-content px-0">
        <a className="brand" href="#home" aria-label="UFOLD WORKS home">UFOLD WORKS</a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} className="nav-link" href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact"><span>Let&apos;s talk</span><span className="header-cta-arrow" aria-hidden="true">↗</span></a>
        <button className={`menu-button ${menuOpen ? "is-open" : ""}`} type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </Respo>
      {menuOpen && <div id="mobile-navigation" className="mobile-menu"><nav aria-label="Mobile navigation">{[...links, ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav></div>}
    </header>
  );
}
