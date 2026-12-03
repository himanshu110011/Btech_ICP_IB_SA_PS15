import { ArrowLeft, Flame } from 'lucide-react';
import { Badge, Button, Container } from '@/components/ui';
import { PageTransition, Reveal } from '@/components/motion';

/**
 * Branded 404 Not Found experience for unknown routes or missing project slugs.
 */
export function NotFound() {
  return (
    <PageTransition className="flex-1 flex items-center justify-center py-24 sm:py-32">
      <Container className="text-center">
        <Reveal className="max-w-xl mx-auto space-y-6">
          <Badge variant="ember" dot>
            404 • Route Not Found
          </Badge>

          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-smoke">
            Cold trail, <span className="text-gradient-ember">no spark here.</span>
          </h1>

          <p className="text-base sm:text-lg text-ash leading-relaxed">
            The page or case study you requested does not exist or hasn't been published yet.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              to="/"
              leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            >
              Return Home
            </Button>
            <Button
              to="/work"
              variant="secondary"
              rightIcon={<Flame className="h-4 w-4" aria-hidden="true" />}
            >
              View Published Work
            </Button>
          </div>
        </Reveal>
      </Container>
    </PageTransition>
  );
}

export default NotFound;
