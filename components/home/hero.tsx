import Image from "next/image";
import Respo from "@/components/container/respo";

export default function Hero() {
  return (
    <section id="home" className="hero-section" aria-label="Portfolio introduction">
      <Respo className="hero-reference-container">
        <h1 className="hero-reference-wordmark reference-hero-line">FOLIO</h1>
        <div className="hero-portrait-panel reference-hero-line">
          <Image src="/ceo/sijan.png" alt="Black-and-white portrait" fill priority sizes="(max-width: 850px) 76vw, 31vw" />
        </div>
      </Respo>
    </section>
  );
}
