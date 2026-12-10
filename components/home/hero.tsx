import Image from "next/image";
import Respo from "@/components/container/respo";

export default function Hero() {
  return (
    <section id="home" className="hero-section" aria-label="UFOLD WORKS hero">
      <div className="hero-reference-grid" aria-hidden="true" />
      <Respo className="hero-reference-container">
        <h1 className="hero-reference-wordmark reference-hero-line">UFOLD WORKS</h1>
        <div className="hero-reference-copy">
          <p className="hero-studio-mark reference-hero-line">[Studio]<sup>®</sup></p>
          <ul className="hero-service-list reference-hero-line">
            <li>Web Design and Development</li>
            <li>Motion Design</li>
            <li>Branding and Identity</li>
            <li>Social Media Marketing</li>
          </ul>
          <p className="hero-reference-description reference-hero-line">A creative studio blending web, branding, and motion for bold brands.</p>
        </div>
        <div className="hero-media-panel reference-hero-line">
          <Image src="/hero/image.png" alt="Laptop showing a UFOLD WORKS digital art direction project" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
        </div>
        <div className="hero-reference-footer reference-hero-line"><span>/</span><a href="#services">[ scroll ↓ ]</a><span>©2026 UFOLD WORKS</span></div>
      </Respo>
    </section>
  );
}
