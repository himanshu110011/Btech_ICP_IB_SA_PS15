import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { MainLayout } from './components/layout';
import DesignSystemPreview from './pages/DesignSystemPreview';
import PlaceholderRoute from './pages/PlaceholderRoute';
import LoginPage from './pages/admin/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DesignSystemPreview />} />
          <Route path="/about" element={<PlaceholderRoute title="About Angaar Labs" routePath="/about" />} />
          <Route path="/story" element={<PlaceholderRoute title="Our Story" routePath="/story" />} />
          <Route path="/work" element={<PlaceholderRoute title="Our Work" routePath="/work" />} />
          <Route path="/services" element={<PlaceholderRoute title="Services" routePath="/services" />} />
          <Route path="/contact" element={<PlaceholderRoute title="Contact Us" routePath="/contact" />} />
          <Route path="*" element={<PlaceholderRoute title="404 — Page Not Found" routePath={location.pathname} />} />
        </Route>

        <Route path="/admin/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <AnimatedRoutes />
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
