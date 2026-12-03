import { ArrowLeft } from 'lucide-react';
import { Badge, Button, Card, Container, SectionHeading } from '../components/ui';
import { PageTransition } from '../components/motion';

/**
 * Lightweight route placeholder for verifying Navbar navigation & active states
 * before Issue #4 (Public Marketing Pages) and Issue #5 (Portfolio Frontend) are built.
 */
export default function PlaceholderRoute({ title, routePath }) {
  return (
    <PageTransition>
      <Container className="py-16 sm:py-24">
        <Card className="flex flex-col items-start gap-6 p-6 sm:p-10">
          <Badge variant="status">Route Shell • {routePath}</Badge>
          <SectionHeading
            as="h1"
            eyebrow="Navigation Verification"
            title={title}
            description="This route shell verifies React Router navigation, active Navbar styling, and PageTransition. Full page content will be implemented in Issues #4 and #5."
          />
          <Button to="/" variant="outline" icon={ArrowLeft}>
            Back to Design System Preview
          </Button>
        </Card>
      </Container>
    </PageTransition>
  );
}
