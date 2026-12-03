import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SiteLayout } from '@/components/layout';
import { FoundationPreview } from '@/pages/FoundationPreview';
import { RoutePlaceholder } from '@/pages/RoutePlaceholder';
import { NotFound } from '@/pages/NotFound';
import { ROUTES } from '@/lib/routes';

/**
 * Centralized React Router configuration using the shared SiteLayout and PageTransition.
 */
export function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<SiteLayout />}>
          <Route path={ROUTES.HOME} element={<FoundationPreview />} />
          <Route
            path={ROUTES.ABOUT}
            element={
              <RoutePlaceholder
                eyebrow="Studio Identity"
                title="About"
                highlight="The Angaar Labs"
                description="Studio identity, mission, values, capabilities, and culture route shell."
                issueLabel="Ready for Issue #3"
              />
            }
          />
          <Route
            path={ROUTES.STORY}
            element={
              <RoutePlaceholder
                eyebrow="Milestones"
                title="Our"
                highlight="Story"
                description="Timeline, studio evolution, and engineering philosophy route shell."
                issueLabel="Ready for Issue #3"
              />
            }
          />
          <Route
            path={ROUTES.SERVICES}
            element={
              <RoutePlaceholder
                eyebrow="Capabilities"
                title="Services &"
                highlight="Craft"
                description="Web design, e-commerce, CRM portals, branding, and maintenance route shell."
                issueLabel="Ready for Issue #3"
              />
            }
          />
          <Route
            path={ROUTES.WORK}
            element={
              <RoutePlaceholder
                eyebrow="Portfolio"
                title="Selected"
                highlight="Work"
                description="Industry-filtered published portfolio grid route shell."
                issueLabel="Ready for Issue #5"
              />
            }
          />
          <Route
            path={ROUTES.PROJECT}
            element={
              <RoutePlaceholder
                eyebrow="Case Study"
                title="Project"
                highlight="Deep Dive"
                description="Dynamic case study detail view for published projects."
                issueLabel="Ready for Issue #5"
              />
            }
          />
          <Route
            path={ROUTES.CONTACT}
            element={
              <RoutePlaceholder
                eyebrow="Start a Conversation"
                title="Contact"
                highlight="Angaar Labs"
                description="Enquiry workflow and verified studio contact details route shell."
                issueLabel="Ready for Issue #3 / #6"
              />
            }
          />
          <Route
            path={ROUTES.ADMIN_LOGIN}
            element={
              <RoutePlaceholder
                eyebrow="Studio Access"
                title="Admin"
                highlight="Sign In"
                description="Protected studio CMS login entry route shell."
                issueLabel="P1 Admin"
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default AppRouter;
