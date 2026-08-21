"use client";

import {
  Activity,
  Baby,
  HeartPulse,
  Shield,
  Stethoscope,
  Video,
} from "lucide-react";
import { copy } from "@/content/copy";
import { SectionReveal, StaggerChildren, StaggerItem } from "./ui/SectionReveal";
import { Container } from "./ui/Container";

const icons = [Shield, Stethoscope, Activity, HeartPulse, Baby, Video];

export function Services() {
  return (
    <section id="services" className="cw-section cw-section-glow relative">
      <div className="pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-cedar-secondary/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cedar-mint blur-3xl" aria-hidden />

      <Container className="relative">
        <SectionReveal className="cw-section-header mb-12 sm:mb-14">
          <p className="section-eyebrow mb-3">{copy.services.eyebrow}</p>
          <h2>{copy.services.title}</h2>
          <p className="text-lead mt-4">{copy.services.lead}</p>
        </SectionReveal>

        <StaggerChildren className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {copy.services.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={item.title}>
                <article className="cw-card-interactive group h-full">
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cedar-mint to-cedar-secondary/30 text-cedar-primary transition duration-300 group-hover:scale-110 group-hover:shadow-soft">
                    <Icon size={22} strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="font-sans text-lg font-semibold text-cedar-charcoal">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cedar-slate">{item.description}</p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </Container>
    </section>
  );
}
