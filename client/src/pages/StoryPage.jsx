import { ArrowDown, Compass, Lightbulb, Sprout } from 'lucide-react';
import { Card, Container, PageHero } from '@/components/ui';
import { CTASection } from '@/components/ui/CTASection';
import { PageTransition, Reveal } from '@/components/motion';

const STORY_BEATS = [
  {
    icon: Lightbulb,
    label: 'The spark',
    title: 'Start with a useful question.',
    description: 'Every good project begins by understanding what needs to change and who it should help.',
  },
  {
    icon: Compass,
    label: 'The direction',
    title: 'Give the idea room to take shape.',
    description: 'We explore the possibilities, agree on a clear direction, and bring the right people into the process.',
  },
  {
    icon: Sprout,
    label: 'What comes next',
    title: 'Build for the next chapter.',
    description: 'We want to make digital work that can grow with the people and businesses behind it.',
  },
];

export function StoryPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="A living story"
        title="Built around"
        highlight="what could be."
        description="Angaar Labs is shaped by a simple belief: technology and design can make meaningful ideas easier to bring into the world."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">The point of view</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-smoke sm:text-4xl">
              Stay curious. Make it <span className="text-gradient-ember">matter.</span>
            </h2>
          </Reveal>
          <Reveal direction="right" className="space-y-5 text-base leading-relaxed text-ash sm:text-lg">
            <p>
              We do not believe in technology for its own sake. The best digital work makes something
              clearer, more accessible, or easier to do.
            </p>
            <p>
              That means staying curious about the problem, being deliberate about the details, and
              treating collaboration as part of the craft. Our story is still being written with
              every team and idea we work alongside.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-smoke/10 bg-surface-subtle py-16 sm:py-24">
        <Container className="space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">How we move forward</p>
              <h2 className="font-display text-3xl font-bold text-smoke sm:text-4xl">A direction, not a dated timeline.</h2>
              <p className="text-sm leading-relaxed text-ash sm:text-base">
                These are the ideas that guide our work today and the studio we hope to keep building.
              </p>
            </div>
          </Reveal>
          <div className="relative grid gap-5 md:grid-cols-3">
            {STORY_BEATS.map(({ icon: Icon, label, title, description }, index) => (
              <Reveal key={label} delay={index * 0.08}>
                <Card className="h-full space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-flame">0{index + 1}</span>
                    <Icon className="h-5 w-5 text-flame" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-muted">{label}</p>
                  <h3 className="font-display text-xl font-semibold text-smoke">{title}</h3>
                  <p className="text-sm leading-relaxed text-ash">{description}</p>
                  {index < STORY_BEATS.length - 1 && (
                    <ArrowDown className="h-4 w-4 text-ember/60 md:hidden" aria-hidden="true" />
                  )}
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Write the next chapter"
        title="Have an idea worth"
        highlight="exploring?"
        description="Tell us what you are thinking about. We would love to hear what you are building."
      />
    </PageTransition>
  );
}

export default StoryPage;
