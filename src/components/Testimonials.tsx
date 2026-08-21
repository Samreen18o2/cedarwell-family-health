"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { copy } from "@/content/copy";
import { SectionReveal, StaggerChildren, StaggerItem } from "./ui/SectionReveal";
import { Container } from "./ui/Container";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-cedar-secondary text-cedar-secondary" aria-hidden />
      ))}
    </div>
  );
}

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section id="reviews" className="cw-section relative overflow-hidden">
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-cedar-mint/80 blur-3xl" aria-hidden />

      <Container className="relative">
        <SectionReveal className="cw-section-header mb-12 sm:mb-14">
          <p className="section-eyebrow mb-3">{copy.testimonials.eyebrow}</p>
          <h2>{copy.testimonials.title}</h2>
        </SectionReveal>

        <div className="cw-hscroll-wrap">
          <StaggerChildren className="cw-hscroll-track gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
            {copy.testimonials.items.map((item, i) => (
              <StaggerItem key={item.name} className="cw-hscroll-item">
                <motion.article
                  whileHover={reduce ? undefined : { y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={`cw-card-interactive relative flex h-full min-h-[17rem] flex-col ${i === 1 ? "lg:-translate-y-2 lg:shadow-card" : ""}`}
                >
                <Quote size={28} className="text-cedar-secondary/35" aria-hidden />
                <Stars count={item.rating} />
                <blockquote className="mt-4">
                  <p className="font-display text-lg leading-snug text-cedar-charcoal sm:text-xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </blockquote>
                <footer className="mt-auto flex items-center gap-3 border-t border-cedar-border pt-4">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cedar-mint to-cedar-secondary/40 font-sans text-sm font-bold text-cedar-primary"
                    aria-hidden
                  >
                    {item.name.charAt(0)}
                  </span>
                  <div>
                    <cite className="not-italic text-sm font-semibold text-cedar-charcoal">{item.name}</cite>
                    {"role" in item && item.role ? (
                      <p className="text-xs text-cedar-muted">{item.role}</p>
                    ) : null}
                  </div>
                </footer>
              </motion.article>
            </StaggerItem>
          ))}
          </StaggerChildren>
        </div>
      </Container>
    </section>
  );
}
