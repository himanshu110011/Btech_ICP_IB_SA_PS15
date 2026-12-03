import { ArrowUpRight } from 'lucide-react';
import { ROUTES } from '@/lib/routes';
import { Button } from './Button';
import { Container } from './Container';

export function CTASection({
  eyebrow = 'Have a project in mind?',
  title = 'Let’s build something',
  highlight = 'remarkable.',
  description = 'Tell us what you are working on and we will help shape the next step.',
  actionLabel = 'Start a Project',
  actionTo = ROUTES.CONTACT,
}) {
  return (
    <section className="border-y border-smoke/10 bg-surface-subtle py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-md border border-ember/25 bg-ember/5 p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">{eyebrow}</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-smoke sm:text-4xl">
              {title} <span className="text-gradient-ember">{highlight}</span>
            </h2>
            <p className="text-sm leading-relaxed text-ash sm:text-base">{description}</p>
          </div>
          <Button
            to={actionTo}
            size="lg"
            rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          >
            {actionLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default CTASection;
