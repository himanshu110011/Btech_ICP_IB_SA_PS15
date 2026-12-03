import { useState } from 'react';
import { ArrowRight, Code2, Flame, Layers, Sparkles, Zap } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Container,
  FormField,
  Loader,
  SectionHeading,
} from '../components/ui';
import { PageTransition, Reveal } from '../components/motion';

/**
 * Verification & showcase route for Issue #3: Design System & Reusable UI Components.
 * Demonstrates tokens, typography, buttons, cards, badges, form fields, loaders, and motion.
 */
export default function DesignSystemPreview() {
  const [name, setName] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [showError, setShowError] = useState(false);

  return (
    <PageTransition>
      <div className="bg-ember-radial py-12 sm:py-16 lg:py-24">
        <Container className="flex flex-col gap-16">
          {/* Header */}
          <Reveal direction="up">
            <SectionHeading
              as="h1"
              eyebrow="Design System v1.0"
              title="The Angaar Labs UI Foundation"
              description="Centralized dark-first ember tokens, reusable UI primitives, accessible navigation, and reduced-motion-aware Framer Motion components."
            />
          </Reveal>

          {/* Color Tokens */}
          <Reveal direction="up" delay={0.05}>
            <section aria-labelledby="tokens-heading" className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="01 / Tokens"
                title="Brand & Surface Palette"
                description="Defined once in tokens.css and mapped into Tailwind CSS."
              />
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
                {[
                  { name: 'Charcoal', hex: '#0C0A09', swatchClass: 'bg-charcoal border border-border' },
                  { name: 'Surface', hex: '#1A1614', swatchClass: 'bg-surface border border-border' },
                  { name: 'Elevated', hex: '#241E1B', swatchClass: 'bg-surface-elevated border border-border' },
                  { name: 'Ember', hex: '#F2660A', swatchClass: 'bg-ember' },
                  { name: 'Flame', hex: '#FF8A1E', swatchClass: 'bg-flame' },
                  { name: 'Gold Spark', hex: '#FACC15', swatchClass: 'bg-gold' },
                  { name: 'Ash', hex: '#A8A29E', swatchClass: 'bg-ash' },
                  { name: 'Smoke', hex: '#F5F5F4', swatchClass: 'bg-smoke' },
                ].map((token) => (
                  <Card key={token.name} padding="sm" className="flex flex-col gap-3">
                    <div className={`h-14 w-full rounded-sm ${token.swatchClass}`} />
                    <div>
                      <p className="font-display text-sm font-semibold text-smoke">{token.name}</p>
                      <p className="text-xs text-ash">{token.hex}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Buttons */}
          <Reveal direction="up" delay={0.05}>
            <section aria-labelledby="buttons-heading" className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="02 / Actions"
                title="Button Variants & States"
                description="Primary, secondary, outline, and link variants with loading, disabled, and icon support."
              />
              <Card className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" icon={Flame}>
                    Primary Action
                  </Button>
                  <Button variant="secondary" icon={Layers}>
                    Secondary Action
                  </Button>
                  <Button variant="outline" icon={ArrowRight} iconPosition="right">
                    Outline Action
                  </Button>
                  <Button variant="link" to="/work">
                    Link Button
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-border-subtle pt-6">
                  <Button variant="primary" loading>
                    Loading State
                  </Button>
                  <Button variant="primary" disabled>
                    Disabled Primary
                  </Button>
                  <Button variant="outline" disabled>
                    Disabled Outline
                  </Button>
                  <Loader size="md" showLabel label="Syncing tokens..." />
                </div>
              </Card>
            </section>
          </Reveal>

          {/* Badges */}
          <Reveal direction="up" delay={0.05}>
            <section className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="03 / Labels"
                title="Badge Variants"
                description="Used for industries, service categories, project tech stacks, and statuses."
              />
              <Card className="flex flex-wrap items-center gap-3">
                <Badge variant="industry" icon={Flame}>
                  E-commerce
                </Badge>
                <Badge variant="category">Web Development</Badge>
                <Badge variant="tech">React + Vite</Badge>
                <Badge variant="status">Sample Concept</Badge>
                <Badge variant="success">Published</Badge>
                <Badge variant="warning">Draft</Badge>
                <Badge variant="error">Validation Error</Badge>
              </Card>
            </section>
          </Reveal>

          {/* Cards */}
          <Reveal direction="up" delay={0.05}>
            <section className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="04 / Surfaces"
                title="Card Variants"
                description="Consistent containers for services, industries, projects, and statistics."
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card variant="service" interactive className="flex flex-col gap-3">
                  <Badge variant="category">Service</Badge>
                  <h3 className="font-display text-xl font-bold text-smoke">Web Engineering</h3>
                  <p className="text-sm text-ash">
                    Scalable frontend &amp; full-stack applications built with modern tooling.
                  </p>
                </Card>

                <Card variant="industry" interactive className="flex flex-col gap-3">
                  <Badge variant="industry" icon={Sparkles}>
                    Industry
                  </Badge>
                  <h3 className="font-display text-xl font-bold text-smoke">Real Estate</h3>
                  <p className="text-sm text-ash">
                    High-converting property showcases and interactive listing experiences.
                  </p>
                </Card>

                <Card variant="project" interactive className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="tech" icon={Code2}>
                      MERN
                    </Badge>
                    <Badge variant="status">Sample</Badge>
                  </div>
                  <h3 className="font-display text-xl font-bold text-smoke">Project Card</h3>
                  <p className="text-sm text-ash">
                    Reusable surface ready for portfolio grid &amp; case study links.
                  </p>
                </Card>

                <Card variant="stat" className="flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ember">
                      Metric Slot
                    </span>
                    <Zap className="h-4 w-4 text-gold" aria-hidden="true" />
                  </div>
                  <p className="font-display text-3xl font-bold text-smoke">100%</p>
                  <p className="text-xs text-ash">Token-driven responsive UI coverage</p>
                </Card>
              </div>
            </section>
          </Reveal>

          {/* FormField */}
          <Reveal direction="up" delay={0.05}>
            <section className="flex flex-col gap-6">
              <SectionHeading
                eyebrow="05 / Inputs"
                title="Accessible FormField"
                description="Supports input, select, and textarea with label association, helper text, and error states."
              />
              <Card className="max-w-2xl">
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    setShowError((prev) => !prev);
                  }}
                  className="flex flex-col gap-5"
                >
                  <FormField
                    label="Full Name"
                    name="preview-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    helperText="Used only to demonstrate label & helper association."
                    error={showError ? 'Sample validation error: please enter your full name.' : ''}
                    required
                  />

                  <FormField
                    as="select"
                    label="Service Needed"
                    name="preview-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    placeholder="Select a service"
                    options={[
                      { value: 'web-design', label: 'Web Design' },
                      { value: 'web-dev', label: 'Web Development' },
                      { value: 'ecommerce', label: 'E-commerce' },
                    ]}
                    required
                  />

                  <FormField
                    as="textarea"
                    label="Project Brief"
                    name="preview-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project..."
                    rows={3}
                  />

                  <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit" variant="secondary" size="sm">
                      Toggle Sample Error State
                    </Button>
                  </div>
                </form>
              </Card>
            </section>
          </Reveal>
        </Container>
      </div>
    </PageTransition>
  );
}
