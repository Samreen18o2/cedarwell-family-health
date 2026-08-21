"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";

export function CallToAction() {
  const reduce = useReducedMotion();

  return (
    <section id="contact" className="cw-section !pb-20">
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[1.75rem] bg-cedar-primary px-6 py-14 text-center shadow-lift sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(143,185,168,0.25),transparent_50%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/5 blur-2xl"
            aria-hidden
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="!bg-none !text-white">{copy.cta.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">{copy.cta.lead}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href={site.routes.survey}
                className="!bg-white !text-cedar-primary hover:!bg-cedar-cream"
              >
                <CalendarDays size={16} aria-hidden />
                {copy.cta.primaryCta}
                <ArrowRight size={16} aria-hidden />
              </Button>
              <Button
                href={site.phoneHref}
                variant="secondary"
                className="!border-white/40 !bg-white/10 !text-white hover:!border-white/70 hover:!bg-white/20 hover:!text-white"
              >
                <Phone size={16} aria-hidden />
                {copy.cta.secondaryCta}
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
