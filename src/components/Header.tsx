"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CalendarDays, Menu, Phone, X } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Button } from "./ui/Button";
import { Logo } from "./ui/Logo";

const navLinks = [
  { href: site.routes.services, label: copy.header.nav.services },
  { href: site.routes.about, label: copy.header.nav.about },
  { href: site.routes.providers, label: copy.header.nav.providers },
  { href: site.routes.patientInfo, label: copy.header.nav.patientInfo },
  { href: site.routes.locations, label: copy.header.nav.locations },
  { href: site.routes.faq, label: copy.header.nav.faq },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`cw-nav-shell${scrolled ? " cw-nav-shell--scrolled" : ""}`}>
        <nav className="cw-nav-pill" aria-label="Main">
          <a href="/" className="relative z-10 shrink-0" aria-label={`${site.name} home`}>
            <Logo />
          </a>

          <div className="cw-nav-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="cw-nav-link group">
                <span className="cw-nav-link-text">{link.label}</span>
                <span className="cw-nav-link-underline" aria-hidden />
              </a>
            ))}
          </div>

          <div className="cw-nav-actions">
            <Button href={site.routes.contact} className="cw-nav-cta !h-9 !px-4 !text-[0.8125rem]">
              <CalendarDays size={15} aria-hidden />
              {copy.header.cta}
            </Button>
            <a href={site.phoneHref} className="cw-nav-phone-btn" aria-label={`Call ${site.phone}`}>
              <Phone size={16} aria-hidden />
            </a>
          </div>

          <button
            type="button"
            className="cw-nav-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="cw-nav-mobile-backdrop lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <button type="button" className="absolute inset-0" aria-label="Close menu" onClick={close} />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.3, ease }}
              className="cw-nav-mobile-panel"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.35, ease }}
                    className="cw-nav-mobile-link"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-5 flex flex-col gap-3 border-t border-cedar-border pt-5">
                <Button href={site.routes.contact} onClick={close} className="w-full">
                  <CalendarDays size={16} aria-hidden />
                  {copy.header.cta}
                </Button>
                <Button href={site.phoneHref} variant="secondary" onClick={close} className="w-full">
                  <Phone size={16} aria-hidden />
                  {site.phone}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
