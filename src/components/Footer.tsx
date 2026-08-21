import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Container } from "./ui/Container";
import { Logo } from "./ui/Logo";

const footerLinks = [
  { href: site.routes.services, label: "Services" },
  { href: site.routes.about, label: "About" },
  { href: site.routes.providers, label: "Providers" },
  { href: site.routes.contact, label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cedar-border bg-cedar-cream pb-10 pt-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cedar-slate">{copy.footer.blurb}</p>
            <p className="mt-3 text-sm text-cedar-muted">
              {site.address}, {site.city}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cedar-muted">Quick links</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cedar-slate transition hover:text-cedar-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <a href={site.phoneHref} className="font-semibold text-cedar-primary hover:underline">
                {site.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-cedar-border pt-6 text-xs text-cedar-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. {copy.footer.rights}
          </p>
          <p className="italic">Fictional portfolio project — not a real medical practice.</p>
        </div>
      </Container>
    </footer>
  );
}
