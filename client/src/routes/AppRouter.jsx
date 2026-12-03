import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SiteLayout } from '@/components/layout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { StoryPage } from '@/pages/StoryPage';
import { ServicesPage } from '@/pages/ServicesPage';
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
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.STORY} element={<StoryPage />} />
          <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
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
