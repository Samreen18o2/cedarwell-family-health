"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { SectionReveal, StaggerChildren, StaggerItem } from "./ui/SectionReveal";
import { Container } from "./ui/Container";

const ease = [0.22, 1, 0.36, 1] as const;

export function CareTeam() {
  const reduce = useReducedMotion();

  return (
    <section id="providers" className="cw-section cw-section-glow relative">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,48rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-cedar-secondary/40 to-transparent" aria-hidden />

      <Container className="relative">
        <SectionReveal className="cw-section-header mb-12 sm:mb-14">
          <p className="section-eyebrow mb-3">{copy.providers.eyebrow}</p>
          <h2>{copy.providers.title}</h2>
          <p className="text-lead mt-4">{copy.providers.lead}</p>
        </SectionReveal>

        <div className="cw-hscroll-wrap">
          <StaggerChildren className="cw-hscroll-track gap-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10">
            {copy.providers.items.map((provider, i) => (
              <StaggerItem key={provider.name} className="cw-hscroll-item cw-hscroll-item--wide">
                <motion.article
                  whileHover={reduce ? undefined : { y: -8 }}
                  transition={{ duration: 0.3, ease }}
                  className="group h-full text-center"
                >
                  <div className="relative mx-auto mb-5 aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-image bg-cedar-mint shadow-soft ring-1 ring-cedar-border transition duration-500 group-hover:shadow-card group-hover:ring-cedar-secondary/40">
                  <Image
                    src={site.images.providers[i]}
                    alt={provider.name}
                    fill
                    unoptimized
                    quality={90}
                    className="object-cover object-[center_15%] transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 280px, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cedar-primary/25 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold text-cedar-charcoal sm:text-2xl">
                  {provider.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-cedar-primary">{provider.specialty}</p>
                <p className="mt-0.5 text-sm text-cedar-muted">{provider.experience}</p>
              </motion.article>
            </StaggerItem>
          ))}
          </StaggerChildren>
        </div>
      </Container>
    </section>
  );
}
