"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Heart,
  Monitor,
  ShieldCheck,
  Users,
  Venus,
} from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

const gridIcons = {
  users: Users,
  shield: ShieldCheck,
  calendar: CalendarDays,
  monitor: Monitor,
} as const;

const ribbonIcons = {
  shield: ShieldCheck,
  heart: Heart,
  baby: Users,
  flower: Venus,
} as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <>
      <section aria-labelledby="hero-heading" className="cw-hero">
        <div className="cw-hero-stage">
          <div className="cw-hero-media" aria-hidden>
            <Image
              src={site.images.heroBg}
              alt=""
              fill
              priority
              quality={92}
              className="cw-hero-bg"
              sizes="(max-width: 1024px) 100vw, 1280px"
            />
            <div className="cw-hero-overlay" />
          </div>

          <div className="cw-hero-shell">
            <div className="cw-hero-grid">
            <div className="cw-hero-copy">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut }}
                className="cw-hero-eyebrow"
              >
                {copy.hero.eyebrow}
              </motion.p>

              <motion.h1
                id="hero-heading"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04, ease: easeOut }}
                className="cw-hero-headline"
              >
                Healthcare for every{" "}
                <span className="block">
                  stage of <span className="cw-hero-headline-accent">{copy.hero.headlineAccent}</span>
                </span>
              </motion.h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: easeOut }}
                className="cw-hero-subhead"
              >
                {copy.hero.subheadline}
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: easeOut }}
                className="cw-hero-ctas"
              >
                <a href={site.routes.contact} className="cw-hero-cta-primary">
                  <CalendarDays size={16} aria-hidden />
                  {copy.hero.primaryCta}
                </a>
                <a href={site.routes.providers} className="cw-hero-cta-secondary">
                  {copy.hero.secondaryCta}
                  <ArrowRight size={16} aria-hidden />
                </a>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: easeOut }}
                className="cw-hero-hours"
              >
                <Clock size={15} className="shrink-0 text-cedar-secondary" aria-hidden />
                <div>
                  <p>{copy.hero.hoursLine}</p>
                  <p>{copy.hero.hoursDetail}</p>
                </div>
              </motion.div>
            </div>

            <div className="cw-hero-aside">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: easeOut }}
                className="cw-hero-feature-grid"
              >
                {copy.hero.featureGrid.map((item) => {
                  const Icon = gridIcons[item.icon];
                  return (
                    <div key={item.title} className="cw-hero-feature-item">
                      <span className="cw-hero-feature-icon">
                        <Icon size={16} strokeWidth={2} aria-hidden />
                      </span>
                      <div>
                        <p className="cw-hero-feature-title">{item.title}</p>
                        <p className="cw-hero-feature-desc">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
          </div>
        </div>
      </section>

      <div className="cw-hero-ribbon" aria-label="Care highlights">
        <ul className="cw-hero-ribbon-list">
          {copy.hero.ribbon.map((item) => {
            const Icon = ribbonIcons[item.icon];
            return (
              <li key={item.title} className="cw-hero-ribbon-item">
                <span className="cw-hero-ribbon-icon">
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <p className="cw-hero-ribbon-title">{item.title}</p>
                  <p className="cw-hero-ribbon-desc">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
