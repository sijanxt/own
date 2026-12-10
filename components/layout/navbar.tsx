"use client";

import { useEffect, useState } from "react";

import Respo from "@/components/container/respo";

const KATHMANDU_TIME_ZONE = "Asia/Kathmandu";
const links = [["01", "Home", "#home"], ["02", "About", "#about"], ["03", "Works", "#work"], ["04", "Services", "#services"], ["05", "Blogs", "#work"]];
const pageLinks = [["01", "Home", "#home"], ["02", "About", "#about"], ["03", "Works", "#work"], ["04", "Services", "#services"], ["05", "Blogs", "#work"], ["06", "Contact", "#contact"]];

function getKathmanduTime() {
  return new Intl.DateTimeFormat("en-US", { timeZone: KATHMANDU_TIME_ZONE, hour: "numeric", minute: "2-digit", second: "2-digit" }).format(new Date());
}

export default function Navbar() {
  const [currentTime, setCurrentTime] = useState("--:-- --");
  const [menuOpen, setMenuOpen] = useState(false);
  const [allPagesOpen, setAllPagesOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => setCurrentTime(getKathmanduTime());
    updateTime();
    const intervalId = window.setInterval(updateTime, 1_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <header className="site-header">
      <Respo className="site-header-content px-0">
        <div className="brand-lockup">
        <a className="brand" href="#home" aria-label="UFOLD WORKS home">UFOLD WORKS</a>
        <div className="location"><span className="location-globe" aria-hidden="true">◎</span> Based in Nepal <span className="location-dash">-</span> <time aria-label="Current time in Nepal">{currentTime}</time></div>
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-column">{links.slice(0, 2).map(([number, label, href]) => <a key={number} className="nav-link" href={href}><span>[{number}]</span>{label}</a>)}</div>
        <div className="nav-column">{links.slice(2, 4).map(([number, label, href]) => <a key={number} className="nav-link" href={href}><span>[{number}]</span>{label}</a>)}</div>
        <div className="nav-column">
          <a className="nav-link" href="#work"><span>[05]</span>Blogs</a>
          <div className="all-pages-wrap" onMouseEnter={() => setAllPagesOpen(true)} onMouseLeave={() => setAllPagesOpen(false)}>
            <button className="nav-link all-pages-trigger" type="button" aria-expanded={allPagesOpen} aria-controls="all-pages-menu" onClick={() => setAllPagesOpen(!allPagesOpen)}><span>[06]</span>All pages <b aria-hidden="true">⌄</b></button>
            {allPagesOpen && <div id="all-pages-menu" className="all-pages-menu"><p>View all pages</p>{pageLinks.map(([number, label, href]) => <a key={number} href={href} onClick={() => setAllPagesOpen(false)}><span>{number}</span>{label}<b aria-hidden="true">↗</b></a>)}</div>}
          </div>
        </div>
        </nav>
        <a className="header-cta" href="#contact"><span className="header-cta-arrow">→</span><span>Contact us</span></a>
        <button className={`menu-button ${menuOpen ? "is-open" : ""}`} type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </Respo>
      {menuOpen && <div id="mobile-navigation" className="mobile-menu"><nav aria-label="Mobile navigation">{pageLinks.map(([number, label, href]) => <a key={number} href={href} onClick={() => setMenuOpen(false)}><span>[{number}]</span>{label}</a>)}</nav></div>}
    </header>
  );
}
