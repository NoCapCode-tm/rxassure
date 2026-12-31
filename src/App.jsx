import React from 'react';
import { Route, Routes } from 'react-router-dom';
import PortalHome from './pages/PortalHome';
import DesignsExplorerPage from './pages/DesignsExplorerPage';
import FaqsPage from './pages/FaqsPage';
import HelpCentrePage from './pages/HelpCentrePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import StorefrontPage from './pages/StorefrontPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortalHome />} />
      <Route path="/designs" element={<DesignsExplorerPage />} />
      <Route path="/directory" element={<DesignsExplorerPage />} />
      <Route path="/faqs" element={<FaqsPage />} />
      <Route path="/help-centre" element={<HelpCentrePage />} />
      <Route path="/help" element={<HelpCentrePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-and-conditions" element={<TermsPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/:city/:storeSlug" element={<StorefrontPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
