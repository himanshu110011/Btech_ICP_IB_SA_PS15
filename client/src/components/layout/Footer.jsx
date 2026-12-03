import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { FOOTER_NAV, SITE_META } from '@/lib/constants';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { BrandLogo } from './BrandLogo';

function FooterColumn({ title, links }) {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-muted">
        {title}
      </h2>
      <ul className="space-y-2.5">
        {links.map((item) => (
          <li key={`${title}-${item.label}`}>
            <Link
              to={item.to}
              className="text-sm text-ash hover:text-flame transition-colors duration-fast inline-flex items-center gap-1 rounded-sm focus-visible:outline-none focus-visible:shadow-focus"
            >
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Global studio footer with structured navigation, availability status, and contact CTA.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-smoke/10 bg-surface-subtle">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/45 to-transparent"
      />

      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo showTagline />
            <p className="max-w-sm text-sm sm:text-base text-ash leading-relaxed">
              {SITE_META.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="ember" dot>
                {SITE_META.availability}
              </Badge>
            </div>
            <div className="flex flex-col gap-2 pt-1 text-sm text-stone-light">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 text-ash hover:text-smoke transition-colors duration-fast w-fit rounded-sm focus-visible:outline-none focus-visible:shadow-focus"
              >
                <Mail className="h-4 w-4 text-ember" aria-hidden="true" />
                <span>{SITE_META.email}</span>
              </a>
              <span className="inline-flex items-center gap-2 text-ash">
                <MapPin className="h-4 w-4 text-ember" aria-hidden="true" />
                <span>{SITE_META.location}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <FooterColumn title="Studio" links={FOOTER_NAV.studio} />
            <FooterColumn title="Capabilities" links={FOOTER_NAV.capabilities} />
            <FooterColumn title="Industries" links={FOOTER_NAV.industries} />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-smoke/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-stone-muted">
          <p>
            © {currentYear} {SITE_META.name}. Crafted with precision &amp; ember.
          </p>

          <div className="flex items-center gap-5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-ash hover:text-flame transition-colors duration-fast rounded-sm focus-visible:outline-none focus-visible:shadow-focus"
            >
              <span>Let's build together</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/admin/login"
              className="text-stone-muted hover:text-ash transition-colors duration-fast rounded-sm focus-visible:outline-none focus-visible:shadow-focus"
            >
              Studio Admin
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
