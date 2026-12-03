import { ArrowUpRight, Compass, Handshake, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Card, Container, PageHero } from '@/components/ui';
import { CTASection } from '@/components/ui/CTASection';
import { PageTransition, Reveal } from '@/components/motion';

const VALUES = [
  {
    icon: Compass,
    title: 'Clarity before complexity',
    description: 'We look for the actual need, then choose the simplest path that serves it well.',
  },
  {
    icon: Sparkles,
    title: 'Care in the details',
    description: 'Good craft is visible in the small decisions as much as the big ideas.',
  },
  {
    icon: Handshake,
    title: 'Better together',
    description: 'Open collaboration keeps the work connected to the people it is meant to help.',
  },
];

export function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="The studio"
        title="A small studio for"
        highlight="big next steps."
        description="Angaar Labs is an independent digital studio bringing strategy, design, and engineering together to make useful, considered work."
      >
        <Badge variant="outline">India · Working globally</Badge>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">Our mission</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-smoke sm:text-4xl">
              Make the digital feel more <span className="text-gradient-ember">human.</span>
            </h2>
          </Reveal>
          <Reveal direction="right">
            <p className="text-base leading-relaxed text-ash sm:text-lg">
              We partner with teams to shape and build digital experiences that are clear to use,
              thoughtful in their details, and grounded in the goals of the people behind them.
              From a first idea to a growing platform, we bring the right craft to the problem.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-smoke/10 bg-surface-subtle py-16 sm:py-24">
        <Container className="space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">What guides us</p>
              <h2 className="font-display text-3xl font-bold text-smoke sm:text-4xl">Principles in the work.</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <Card key={title} variant="interactive" className="space-y-5">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-ember/35 bg-ember/10 text-flame">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-smoke">{title}</h3>
                  <p className="text-sm leading-relaxed text-ash">{description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-8 rounded-md border border-smoke/10 bg-surface p-6 sm:p-10 md:grid-cols-[1fr_auto]">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">Our capabilities</p>
            <h2 className="font-display text-2xl font-bold text-smoke sm:text-3xl">Design, technology, and the space between.</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
              Web design and development, e-commerce, custom CRM solutions, brand systems, and ongoing maintenance.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-flame hover:text-smoke"
          >
            View services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      <CTASection />
    </PageTransition>
  );
}

export default AboutPage;
