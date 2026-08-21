"use client";

import { motion, useReducedMotion } from "framer-motion";
import { copy } from "@/content/copy";
import { SectionReveal } from "./ui/SectionReveal";
import { Container } from "./ui/Container";

const ease = [0.22, 1, 0.36, 1] as const;

export function PatientJourney() {
  const reduce = useReducedMotion();

  return (
    <section id="visit" className="cw-section cw-section-alt relative overflow-hidden">
      <Container>
        <SectionReveal className="cw-section-header mb-12 sm:mb-16">
          <p className="section-eyebrow mb-3">{copy.journey.eyebrow}</p>
          <h2>{copy.journey.title}</h2>
          <p className="text-lead mt-4">{copy.journey.lead}</p>
        </SectionReveal>

        <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="pointer-events-none absolute left-[12%] right-[12%] top-8 hidden h-0.5 origin-left rounded-full bg-gradient-to-r from-cedar-secondary via-cedar-primary to-cedar-secondary lg:block"
            aria-hidden
          />

          {copy.journey.steps.map((step, i) => (
            <motion.li
              key={step.number}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease }}
              className="group relative"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-cedar-secondary/50 bg-white font-display text-2xl font-bold text-cedar-primary shadow-soft transition duration-300 group-hover:scale-110 group-hover:border-cedar-primary group-hover:shadow-card">
                  <span className="absolute inset-0 bg-cedar-mint opacity-0 transition group-hover:opacity-100" aria-hidden />
                  <span className="relative">{step.number}</span>
                </span>
              </div>
              <h3 className="font-sans text-lg font-semibold text-cedar-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cedar-slate">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
