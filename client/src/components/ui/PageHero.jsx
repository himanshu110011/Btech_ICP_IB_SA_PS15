import { cn } from '@/lib/cn';
import { Badge } from './Badge';
import { Container } from './Container';

export function PageHero({ eyebrow, title, highlight, description, children, className = '' }) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-smoke/10 bg-ember-radial py-16 sm:py-20 lg:py-24',
        className
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30" />
      <Container className="relative z-10">
        <div className="max-w-4xl space-y-5">
          {eyebrow && (
            <Badge variant="ember" dot size="md">
              {eyebrow}
            </Badge>
          )}
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-smoke sm:text-6xl lg:text-7xl">
            {title}{' '}
            {highlight && <span className="text-gradient-ember">{highlight}</span>}
          </h1>
          {description && (
            <p className="max-w-2xl text-base leading-relaxed text-ash sm:text-xl">{description}</p>
          )}
          {children && <div className="flex flex-wrap items-center gap-3 pt-2">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export default PageHero;
