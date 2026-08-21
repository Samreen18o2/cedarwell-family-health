"use client";

import { Ear, Heart, Sparkles, Users } from "lucide-react";
import { copy } from "@/content/copy";
import { SectionReveal, StaggerChildren, StaggerItem } from "./ui/SectionReveal";
import { Container } from "./ui/Container";

const icons = [Ear, Heart, Users];

export function WhyCedarwell() {
  return (
    <section id="about" className="cw-section relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(234,245,240,0.9),transparent)]"
        aria-hidden
      />

      <Container className="relative">
        <SectionReveal className="cw-section-header mb-12 sm:mb-14">
          <p className="section-eyebrow mb-3">{copy.why.eyebrow}</p>
          <h2>{copy.why.title}</h2>
        </SectionReveal>

        <StaggerChildren className="grid gap-6 md:grid-cols-3 md:gap-8">
          {copy.why.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={item.title}>
                <article className="cw-card-glass group h-full text-center md:text-left">
                  <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cedar-primary text-white shadow-soft transition duration-300 group-hover:scale-105 group-hover:bg-cedar-primary-dark">
                    <Icon size={24} strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-cedar-charcoal">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cedar-slate sm:text-base">{item.description}</p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>

        <SectionReveal delay={0.2} className="mt-10 flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-cedar-border bg-white/80 px-4 py-2 text-sm text-cedar-slate shadow-soft backdrop-blur-sm">
            <Sparkles size={15} className="text-cedar-secondary" aria-hidden />
            Trusted by families across Denver
          </p>
        </SectionReveal>
      </Container>
    </section>
  );
}
