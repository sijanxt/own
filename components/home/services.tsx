import Image from "next/image";

import Respo from "@/components/container/respo";

const serviceItems = [
  "Web Design and Development",
  "Motion Design",
  "Brand and Identity",
  "Social Media Marketing",
];

export default function Services() {
  return (
    <section id="services" className="bg-[var(--paper)] pb-[clamp(6rem,11vw,11rem)] pt-8 lg:pt-10">
      <Respo>
        <div className="mb-24 flex items-baseline justify-end gap-[clamp(.8rem,2vw,2rem)]">
          <span className="text-[clamp(2rem,4vw,4.5rem)] font-black leading-none tracking-[-.25em] text-[var(--ink)]" aria-hidden="true">--</span>
          <h2 className="m-0 text-[clamp(4rem,10vw,11rem)] font-medium leading-[.72] tracking-[-.1em] text-[var(--ink)]">Services.</h2>
          <span className="text-[clamp(1.8rem,4vw,4rem)] leading-none text-[#b2b2b2]">[4]</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(18rem,.7fr)_minmax(32rem,1.3fr)] lg:gap-[clamp(3rem,9vw,10rem)]">
          <div className="relative min-h-0 pt-10 lg:min-h-[34rem]">
            <p className="mb-10 max-w-[20rem] text-[clamp(1rem,1.45vw,1.45rem)] leading-[1.2] tracking-[-.04em] text-[var(--ink)]">We create engaging animations and visuals that bring your brand stories to life.</p>
            <div className="relative ml-[clamp(2rem,6vw,5rem)] h-[17rem] w-[min(100%,20rem)] overflow-hidden bg-[#c7c7c7] sm:w-[min(78vw,24rem)]">
              <Image src="/hero/image.png" alt="UFOLD WORKS digital design workspace" fill sizes="(max-width: 900px) 90vw, 25vw" className="object-cover blur-[2px] saturate-[.65] contrast-[.9]" />
            </div>
            <div className="absolute bottom-4 left-0 h-20 w-20 overflow-hidden bg-[var(--accent)]" aria-hidden="true">
              <Image src="/hero/image.png" alt="" fill sizes="5rem" className="object-cover object-[70%_60%] saturate-[.8] contrast-[1.25]" />
            </div>
          </div>

          <div className="grid" aria-label="Services offered by UFOLD WORKS">
            {serviceItems.map((service, index) => (
              <a
                key={service}
                href="mailto:hello@ufold.work"
                className="group grid min-h-[6rem] grid-cols-[3.8rem_1fr_3.2rem] items-center gap-4 bg-transparent px-4 text-left text-[#3a3a3a] transition-[color] duration-200 hover:bg-black hover:text-white lg:min-h-[9rem] lg:grid-cols-[5.5rem_1fr_4rem] lg:px-8"
              >
                <span className="whitespace-nowrap text-[.84rem] text-[#858585] transition-colors duration-300 group-hover:text-white">no-{String(index + 1).padStart(2, "0")}.</span>
                <span className="text-[clamp(1.3rem,3vw,3.1rem)] leading-[.95] tracking-[-.08em] transition-colors duration-300 group-hover:text-white">{service}</span>
                <span className="grid h-12 w-12 place-items-center justify-self-end rounded-full bg-transparent text-[1.65rem] text-[var(--ink)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white lg:h-[3.8rem] lg:w-[3.8rem]" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </Respo>
    </section>
  );
}
