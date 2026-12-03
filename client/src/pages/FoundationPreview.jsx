import { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  Field,
  Input,
  SectionHeading,
  Select,
  SkeletonCard,
  Textarea,
} from '@/components/ui';
import { PageTransition, Reveal, StaggerGroup, StaggerItem, StatCounter } from '@/components/motion';

const COLOR_TOKENS = [
  { name: 'Charcoal', hex: '#0C0A09', swatchClass: 'bg-charcoal border border-smoke/20' },
  { name: 'Surface', hex: '#1A1614', swatchClass: 'bg-surface border border-smoke/20' },
  { name: 'Ember', hex: '#F2660A', swatchClass: 'bg-ember' },
  { name: 'Flame', hex: '#FF8A1E', swatchClass: 'bg-flame' },
  { name: 'Gold', hex: '#FACC15', swatchClass: 'bg-gold' },
  { name: 'Ember Glow', hex: '#7C2D12', swatchClass: 'bg-ember-glow' },
  { name: 'Ash', hex: '#A8A29E', swatchClass: 'bg-ash' },
  { name: 'Smoke White', hex: '#F5F5F4', swatchClass: 'bg-smoke' },
];

const CAPABILITIES = [
  {
    icon: Flame,
    tag: 'Design System',
    title: 'Centralized Brand Tokens',
    description:
      'CSS custom properties paired with Tailwind theme tokens enforce consistent color, 8-pt spacing, radii, and ember shadows.',
  },
  {
    icon: Layers,
    tag: 'UI Primitives',
    title: 'Accessible Shared Components',
    description:
      'Buttons, cards, badges, section headings, containers, and form controls share unified hover, focus, active, and disabled states.',
  },
  {
    icon: Zap,
    tag: 'Motion System',
    title: 'Reduced-Motion Aware',
    description:
      'GPU-friendly transform and opacity reveals with centralized easing presets and automatic prefers-reduced-motion fallbacks.',
  },
];

/**
 * Shared visual foundation showcase & default Home shell ready for Issue #3 & #5 sections.
 */
export function FoundationPreview() {
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  const triggerLoadingDemo = () => {
    setIsLoadingDemo(true);
    window.setTimeout(() => setIsLoadingDemo(false), 1200);
  };

  return (
    <PageTransition>
      {/* Hero Band */}
      <section className="relative overflow-hidden border-b border-smoke/10 bg-ember-radial py-20 sm:py-28 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />

        <Container className="relative z-10">
          <Reveal direction="up" className="max-w-4xl space-y-6">
            <Badge variant="ember" dot size="md">
              Angaar Labs • Design System &amp; Shared UI Foundation
            </Badge>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] text-smoke">
              Digital craft forged with{' '}
              <span className="text-gradient-ember">precision &amp; ember.</span>
            </h1>

            <p className="max-w-2xl text-base sm:text-xl text-ash leading-relaxed">
              Every public marketing route and portfolio case study on The Angaar Labs platform is
              built on this shared token architecture, responsive layout shell, and accessible
              motion language.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                to="/work"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Portfolio
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Start a Project
              </Button>
              <Button to="/services" variant="ghost" size="lg">
                View Services
              </Button>
            </div>
          </Reveal>

          {/* Animated Stat Strip */}
          <StaggerGroup className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {[
              { label: 'Grid System', value: 12, suffix: '-Col', detail: '1240px max container' },
              { label: 'Spacing Rhythm', value: 8, suffix: 'pt', detail: 'Tokenized scale' },
              { label: 'Target Contrast', value: 4.5, suffix: ':1+', isStatic: true, detail: 'WCAG AA compliant' },
              { label: 'Breakpoint Matrix', value: 5, suffix: ' Widths', detail: '360px to 1440px+' },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <Card variant="glass" padding="sm" className="h-full">
                  <p className="text-xs uppercase tracking-widest text-stone-muted">{stat.label}</p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-smoke">
                    {stat.isStatic ? (
                      `${stat.value}${stat.suffix}`
                    ) : (
                      <StatCounter value={stat.value} suffix={stat.suffix} />
                    )}
                  </p>
                  <p className="mt-1 text-xs text-ash">{stat.detail}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Core Foundation Pillars */}
      <section className="py-16 sm:py-24 border-b border-smoke/10">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Architecture"
              title="Shared visual"
              highlight="building blocks"
              description="Reusable primitives ensure consistent visual hierarchy across Home, About, Story, Services, Work, Case Studies, and Contact."
              actions={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={triggerLoadingDemo}
                  isLoading={isLoadingDemo}
                >
                  Test Loading State
                </Button>
              }
            />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <Card variant="interactive" className="h-full flex flex-col justify-between">
                    <div>
                      <CardHeader>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ember/35 bg-ember/15 text-flame">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <Badge variant="outline">{item.tag}</Badge>
                        </div>
                        <CardTitle className="mt-4">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{item.description}</CardDescription>
                      </CardContent>
                    </div>
                    <CardFooter>
                      <span className="text-xs font-medium text-flame inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Token-driven &amp; responsive
                      </span>
                    </CardFooter>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      {/* Design Tokens & Interactive States */}
      <section className="py-16 sm:py-24">
        <Container className="space-y-14">
          <Reveal>
            <SectionHeading
              eyebrow="Tokens & States"
              title="Approved"
              highlight="Angaar palette & controls"
              description="All colors, surfaces, borders, form states, and skeleton placeholders derive from centralized CSS variables."
            />
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {COLOR_TOKENS.map((token) => (
              <Card key={token.name} padding="sm" className="space-y-3">
                <div className={`h-14 w-full rounded-sm ${token.swatchClass}`} />
                <div>
                  <p className="font-display text-sm font-semibold text-smoke">{token.name}</p>
                  <p className="font-mono text-xs text-ash">{token.hex}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Button & Badge Matrix */}
            <Card className="lg:col-span-6 space-y-6">
              <CardHeader>
                <CardTitle>Interactive States &amp; Badges</CardTitle>
                <CardDescription>
                  Consistent hover, focus-visible ring, active compression, and disabled styling.
                </CardDescription>
              </CardHeader>

              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary Ember</Button>
                <Button variant="secondary">Secondary Surface</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-smoke/10">
                <Badge variant="default">Default</Badge>
                <Badge variant="ember" dot>
                  Ember Active
                </Badge>
                <Badge variant="gold">Featured</Badge>
                <Badge variant="success" dot>
                  Published
                </Badge>
                <Badge variant="danger">Error</Badge>
              </div>
            </Card>

            {/* Accessible Form Fields Preview */}
            <Card className="lg:col-span-6 space-y-4">
              <CardHeader>
                <CardTitle>Form Controls Preview</CardTitle>
                <CardDescription>
                  Shared Field, Input, Select, and Textarea primitives with error &amp; focus states.
                </CardDescription>
              </CardHeader>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Studio Name" required>
                  {(fieldProps) => <Input {...fieldProps} placeholder="Northstar Foods" />}
                </Field>

                <Field label="Service" required>
                  {(fieldProps) => (
                    <Select {...fieldProps} defaultValue="WEB">
                      <option value="WEB">Website + Ordering</option>
                      <option value="CRM">Custom CRM</option>
                      <option value="ECOM">E-Commerce</option>
                    </Select>
                  )}
                </Field>
              </div>

              <Field label="Project Brief" hint="Share goals, timeline, and target industry.">
                {(fieldProps) => (
                  <Textarea {...fieldProps} rows={3} placeholder="Tell us about what you are building..." />
                )}
              </Field>
            </Card>
          </div>

          {/* Skeleton Loading Preview */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-ash">
              <Sparkles className="h-4 w-4 text-ember" aria-hidden="true" />
              <span>Shared Skeleton primitives for portfolio &amp; enquiry loading states</span>
              <ShieldCheck className="h-4 w-4 text-status-success ml-2" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

export default FoundationPreview;
