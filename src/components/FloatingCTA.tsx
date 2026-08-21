"use client";

import { CalendarDays, Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

export function FloatingCTA() {
  return (
    <div className="cw-floating-cta">
      <a href={site.routes.contact} className="cw-floating-cta-book">
        <CalendarDays size={16} aria-hidden />
        {copy.hero.primaryCta}
      </a>
      <span className="cw-floating-cta-divider" aria-hidden />
      <a href={site.phoneHref} className="cw-floating-cta-call" aria-label={`Call ${site.phone}`}>
        <Phone size={16} aria-hidden />
      </a>
    </div>
  );
}
