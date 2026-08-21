"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { copy } from "@/content/copy";
import { SectionReveal } from "./ui/SectionReveal";
import { Container } from "./ui/Container";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="cw-section cw-section-alt" aria-labelledby="faq-heading">
      <Container>
        <SectionReveal className="cw-section-header mb-10 sm:mb-12">
          <p className="section-eyebrow mb-3">{copy.faq.eyebrow}</p>
          <h2 id="faq-heading">{copy.faq.title}</h2>
          <p className="text-lead mt-4">{copy.faq.lead}</p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <ul className="mx-auto max-w-3xl space-y-3">
            {copy.faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-soft transition duration-300 ${isOpen ? "border-cedar-secondary/40 shadow-card" : "border-cedar-border"}`}
                >
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="font-sans text-base font-semibold text-cedar-charcoal">{item.q}</span>
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? "bg-cedar-primary text-white" : "bg-cedar-mint text-cedar-primary"}`}
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-cedar-slate sm:px-6 sm:pb-5">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </SectionReveal>
      </Container>
    </section>
  );
}
