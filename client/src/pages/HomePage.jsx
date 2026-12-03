import { ArrowDownRight, ArrowRight, ArrowUpRight, Layers3, PenTool, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, Container, SectionHeading, SkeletonCard } from '@/components/ui';
import { CTASection } from '@/components/ui/CTASection';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '@/components/motion';
import { INDUSTRIES } from '@/lib/constants';
import { projectPath } from '@/lib/routes';
import { useApiResource } from '@/hooks/useApiResource';

const SERVICES = [
  {
    icon: PenTool,
    title: 'Digital experiences',
    description: 'Strategy, design, and development for clear, useful websites and platforms.',
  },
  {
    icon: Layers3,
    title: 'Commerce & brands',
    description: 'Distinctive identity systems and commerce experiences built around your business.',
  },
  {
    icon: Terminal,
    title: 'Tools that fit',
    description: 'Custom CRM and internal tools that make everyday workflows easier to manage.',
  },
];

const PROCESS = [
  { number: '01', title: 'Understand', description: 'We listen, ask better questions, and define the real problem.' },
  { number: '02', title: 'Shape', description: 'We turn the brief into a considered direction, design, and plan.' },
  { number: '03', title: 'Build', description: 'We develop, refine, and prepare the work for its next chapter.' },
];

function FeaturedProjects() {
  const { data, error, isLoading, retry } = useApiResource('/projects?featured=true&limit=3');
  const projects = data?.projects || [];

  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="A closer look at"
            highlight="what we make"
            description="A selection of ideas brought to life through design, thoughtful engineering, and collaboration."
            actions={
              <Button to="/work" variant="outline" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                Explore all work
              </Button>
            }
          />
        </Reveal>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => <SkeletonCard key={item} />)}
          </div>
        ) : error ? (
          <div className="rounded-md border border-status-danger/30 bg-status-danger/5 p-6 text-center">
            <p className="text-sm text-stone-light">Featured work could not be loaded right now.</p>
            <Button className="mt-4" variant="outline" onClick={retry}>Try again</Button>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-md border border-smoke/10 bg-surface p-8 text-center">
            <p className="text-stone-light">Project stories are being prepared. Check back soon.</p>
          </div>
        ) : (
          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <StaggerItem key={project._id || project.slug}>
                <Link
                  to={projectPath(project.slug)}
                  className="group block h-full overflow-hidden rounded-md border border-smoke/10 bg-surface transition-all duration-base hover:-translate-y-1 hover:border-ember/40 hover:shadow-elevated focus-visible:outline-none focus-visible:shadow-focus"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-elevated">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-slow group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-3 p-5">
                    <Badge variant="outline">{INDUSTRIES.find((item) => item.value === project.industry)?.label || project.industry}</Badge>
                    <h3 className="font-display text-xl font-semibold text-smoke">{project.title}</h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-ash">{project.summary}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-flame">
                      View case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </Container>
    </section>
  );
}

export function HomePage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden border-b border-smoke/10 bg-ember-radial py-16 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30" />
        <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="space-y-7">
            <Badge variant="ember" dot size="md">Independent digital studio</Badge>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-tight text-smoke sm:text-6xl lg:text-7xl">
              Good ideas deserve to be <span className="text-gradient-ember">built boldly.</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ash sm:text-xl">
              Angaar Labs brings strategy, design, and engineering together to create useful digital
              experiences for ambitious teams.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/work" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>Explore our work</Button>
              <Button to="/contact" size="lg" variant="secondary">Start a conversation</Button>
            </div>
            <p className="text-sm text-stone-muted">Based in India · Working across borders</p>
          </Reveal>

          <Reveal direction="right" className="relative mx-auto w-full max-w-xl">
            <div className="relative aspect-square overflow-hidden rounded-md border border-smoke/10 bg-charcoal/60 p-5 shadow-elevated sm:p-8">
              <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-60" />
              <div className="absolute inset-5 rounded-full border border-ember/25 sm:inset-8" />
              <div className="absolute inset-[18%] rounded-full border border-smoke/10" />
              <div className="absolute inset-[31%] rounded-full border border-ember/30" />
              <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-flame/40 bg-ember/15 shadow-ember-lg sm:h-36 sm:w-36">
                <span className="font-display text-4xl font-bold text-gradient-ember sm:text-5xl">A.</span>
              </div>
              <div className="absolute left-[13%] top-[24%] h-3 w-3 rounded-full bg-flame shadow-ember-md" />
              <div className="absolute right-[17%] top-[33%] h-2.5 w-2.5 rounded-full bg-gold" />
              <div className="absolute bottom-[18%] left-[28%] h-2 w-2 rounded-full bg-ember" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-smoke/10 pt-4 text-xs uppercase tracking-[0.16em] text-stone-muted sm:bottom-8 sm:left-8 sm:right-8">
                <span>Ideas into impact</span><ArrowDownRight className="h-4 w-4 text-flame" />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="One studio,"
              highlight="many ways forward"
              description="We bring the right mix of creative thinking and technical craft to every brief."
            />
          </Reveal>
          <StaggerGroup className="grid gap-5 md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <Card variant="interactive" className="h-full space-y-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-ember/35 bg-ember/10 text-flame">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-semibold text-smoke">{title}</h3>
                    <p className="text-sm leading-relaxed text-ash">{description}</p>
                  </div>
                  <Link to="/services" className="inline-flex items-center gap-1 text-sm font-medium text-flame">
                    Discover services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <FeaturedProjects />

      <section className="border-y border-smoke/10 bg-surface-subtle py-16 sm:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Who we work with"
              title="Ideas move every"
              highlight="industry forward"
              description="Explore the kinds of teams and challenges reflected in our portfolio."
            />
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {INDUSTRIES.filter((industry) => industry.value !== 'ALL').map((industry) => (
              <Link
                key={industry.value}
                to={`/work?industry=${industry.value}`}
                className="rounded-full border border-smoke/15 bg-surface px-4 py-2.5 text-sm text-stone-light transition-colors hover:border-ember/45 hover:text-smoke focus-visible:outline-none focus-visible:shadow-focus"
              >
                {industry.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="A thoughtful process,"
              highlight="from the start"
              description="The details change with every project. Clear communication and considered craft stay constant."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {PROCESS.map((step) => (
              <Card key={step.number} padding="md" className="space-y-5">
                <span className="font-mono text-sm text-flame">{step.number}</span>
                <h3 className="font-display text-2xl font-semibold text-smoke">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ash">{step.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </PageTransition>
  );
}

export default HomePage;
