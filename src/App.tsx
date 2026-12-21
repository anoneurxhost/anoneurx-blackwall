import React, { Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';

const BlackwallServer = React.lazy(() => import('./pages/blackwall/BlackwallServer'));
const BlackwallKinet = React.lazy(() => import('./pages/blackwall/BlackwallKinet'));
const Blackwall = React.lazy(() => import('./pages/blackwall/Blackwall'));
const BlackwallDownload = React.lazy(() => import('./pages/blackwall/BlackwallDownload'));
const BlackwallFeatures = React.lazy(() => import('./pages/blackwall/BlackwallFeatures'));
const BlackwallScreenshots = React.lazy(() => import('./pages/blackwall/BlackwallScreenshots'));
const BlackwallShowcase = React.lazy(() => import('./pages/blackwall/BlackwallShowcase'));
const BlackwallAbout = React.lazy(() => import('./pages/blackwall/BlackwallAbout'));
const BlackwallFAQ = React.lazy(() => import('./pages/blackwall/BlackwallFAQ'));
const BlackwallDocs = React.lazy(() => import('./pages/blackwall/BlackwallDocs'));
const BlackwallArchitecture = React.lazy(() => import('./pages/blackwall/BlackwallArchitecture'));
const BlackwallSecurity = React.lazy(() => import('./pages/blackwall/BlackwallSecurity'));
const BlackwallPerformance = React.lazy(() => import('./pages/blackwall/BlackwallPerformance'));
const BlackwallSupport = React.lazy(() => import('./pages/blackwall/BlackwallSupport'));
const BlackwallInstall = React.lazy(() => import('./pages/blackwall/BlackwallInstall'));
const ModuleSupportPage = React.lazy(() => import('./pages/common/ModuleSupportPage'));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<PublicLayout />}>
                    <Route path="blackwall" element={<Blackwall />} />
                    <Route path="blackwall/download" element={<BlackwallDownload />} />
                    <Route path="blackwall/features" element={<BlackwallFeatures />} />
                    <Route path="blackwall/screenshots" element={<BlackwallScreenshots />} />
                    <Route path="blackwall/showcase" element={<BlackwallShowcase />} />
                    <Route path="blackwall/about" element={<BlackwallAbout />} />
                    <Route path="blackwall/faq" element={<BlackwallFAQ />} />
                    <Route path="blackwall/architecture" element={<BlackwallArchitecture />} />
                    <Route path="blackwall/security" element={<BlackwallSecurity />} />
                    <Route path="blackwall/performance" element={<BlackwallPerformance />} />
                    <Route path="blackwall/server" element={<BlackwallServer />} />
                    <Route path="blackwall/kinet" element={<BlackwallKinet />} />
                    <Route path="blackwall/support" element={<BlackwallSupport />} />
                    <Route path="blackwall/install" element={<BlackwallInstall />} />
                    <Route path="docs/blackwall" element={<BlackwallDocs />} />
                    <Route path="blackwall/contact" element={<ModuleSupportPage configKey="blackwall-contact" />} />
                    <Route path="auth" element={<ToAuth />} />
                    <Route path="login" element={<ToAuth mode="login" />} />
                    <Route path="signup" element={<ToAuth mode="signup" />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
