"use client";

import { motion, useReducedMotion } from "framer-motion";

const projects = [
  { number: "01", title: "Feral / Built for the brave", type: "Brand world · Digital experience", color: "project-coral", mark: "FERAL", detail: "A wild identity system for a new generation of outdoor makers." },
  { number: "02", title: "Nami / Stay in motion", type: "Strategy · Campaign · Motion", color: "project-blue", mark: "NAMI", detail: "A kinetic launch campaign that made quiet confidence feel loud." },
  { number: "03", title: "Form / Less, but better", type: "Identity · E-commerce · Direction", color: "project-lime", mark: "FORM", detail: "A precise digital home for objects designed to last." },
];

export default function ContentSections() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section id="about" className="about-section section-pad reveal-block">
        <div className="section-kicker"><span>01</span><span>About the studio</span></div>
        <div className="about-layout">
          <p className="display-copy">The good stuff is usually hiding in plain sight. We find it, make it sharper, and give it room to move.</p>
          <div className="about-aside"><p>UFOLD WORKS is a small, independent studio for brands that want to be remembered for the right reasons.</p><a className="text-link" href="#contact">Start a conversation <span>↗</span></a></div>
        </div>
      </section>

      <section id="work" className="work-section section-pad">
        <div className="section-heading reveal-block"><div className="section-kicker"><span>02</span><span>Selected work</span></div><p className="section-note">A few recent worlds we helped bring to life.</p></div>
        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article key={project.number} className={`project-card ${project.color} reveal-block`} initial={reduceMotion ? false : { opacity: 0, y: 60 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: index * 0.06 }}>
              <div className="project-topline"><span>[{project.number}]</span><span>{project.type}</span></div>
              <div className="project-art" aria-hidden="true"><span className="project-mark">{project.mark}</span><span className="project-spark">✳</span></div>
              <div className="project-footer"><div><h3>{project.title}</h3><p>{project.detail}</p></div><button className="project-open" type="button" aria-label={`View ${project.title}`}><span>View</span><span>↗</span></button></div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
