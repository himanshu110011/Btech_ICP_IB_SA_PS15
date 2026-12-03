import { ArrowUpRight, Brush, Code2, LifeBuoy, ShoppingBag, Workflow } from 'lucide-react';
import { Button, Card, Container, PageHero } from '@/components/ui';
import { CTASection } from '@/components/ui/CTASection';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '@/components/motion';

const SERVICES = [
  {
    icon: Code2,
    title: 'Web design & development',
    description: 'Responsive, accessible websites and digital products designed around your audience and goals.',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    description: 'Commerce experiences that bring your products, brand, and customer journey together.',
  },
  {
    icon: Workflow,
    title: 'CRM solutions',
    description: 'Custom CRM tools and portals shaped to the way your team works.',
  },
  {
    icon: Brush,
    title: 'Branding',
    description: 'A considered visual identity that gives your business a clear and consistent voice.',
  },
  {
    icon: LifeBuoy,
    title: 'Maintenance',
    description: 'Ongoing improvements and support to help your website stay useful and up to date.',
  },
];

export function ServicesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Services"
        title="The right craft for"
        highlight="what’s next."
        description="From a first impression to the systems behind it, we bring design and development together around your needs."
      >
        <Button to="/contact" size="lg" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
          Talk through your project
        </Button>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">What we can help with</p>
              <h2 className="font-display text-3xl font-bold text-smoke sm:text-4xl">Made to meet the moment.</h2>
              <p className="text-sm leading-relaxed text-ash sm:text-base">
                Choose a focused service or bring us a broader challenge. We will help work out a sensible place to start.
              </p>
            </div>
          </Reveal>
          <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <Card variant="interactive" className="flex h-full flex-col items-start gap-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-ember/35 bg-ember/10 text-flame">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex-1 space-y-2">
                    <h3 className="font-display text-xl font-semibold text-smoke">{title}</h3>
                    <p className="text-sm leading-relaxed text-ash">{description}</p>
                  </div>
                  <Button
                    to="/contact"
                    size="sm"
                    variant="outline"
                    rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                  >
                    Discuss this service
                  </Button>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <CTASection
        eyebrow="Not sure where to start?"
        title="Bring us the"
        highlight="challenge."
        description="We can help you find a practical first step and the right people to make it happen."
      />
    </PageTransition>
  );
}

export default ServicesPage;
