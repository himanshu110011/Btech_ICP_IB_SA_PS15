import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SiteLayout } from '@/components/layout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { StoryPage } from '@/pages/StoryPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { WorkPage } from '@/pages/WorkPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFound } from '@/pages/NotFound';
import { ROUTES } from '@/lib/routes';
import { AdminLoginPage } from '@/pages/AdminLoginPage';
import { AdminDashboardPage } from '@/pages/AdminDashboardPage';
import { ProtectedAdminLayout } from '@/components/admin/ProtectedAdminLayout';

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
          <Route path={ROUTES.WORK} element={<WorkPage />} />
          <Route path={ROUTES.PROJECT} element={<ProjectDetailPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        </Route>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<ProtectedAdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Route>
        <Route element={<SiteLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default AppRouter;
