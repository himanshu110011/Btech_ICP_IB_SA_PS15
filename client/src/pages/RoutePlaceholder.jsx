import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Badge, Button, Card, Container, SectionHeading } from '@/components/ui';
import { PageTransition, Reveal } from '@/components/motion';

/**
 * Shared placeholder route view for downstream Issues (#3 Marketing Pages, #5 Portfolio, Admin).
 */
export function RoutePlaceholder({ eyebrow, title, highlight, description, issueLabel }) {
  return (
    <PageTransition className="flex-1 flex items-center py-20 sm:py-28">
      <Container>
        <Reveal>
          <Card variant="elevated" padding="lg" className="max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge variant="ember" dot>
                {eyebrow}
              </Badge>
              {issueLabel && <Badge variant="outline">{issueLabel}</Badge>}
            </div>

            <SectionHeading
              titleAs="h1"
              title={title}
              highlight={highlight}
              description={description}
            />

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                to="/"
                variant="secondary"
                leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              >
                Back to Foundation
              </Button>
              <Button
                to="/contact"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Start a Project
              </Button>
            </div>
          </Card>
        </Reveal>
      </Container>
    </PageTransition>
  );
}

export default RoutePlaceholder;
