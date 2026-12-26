import React from 'react';
import { Route, Routes } from 'react-router-dom';
import PortalHome from './pages/PortalHome';
import StorefrontPage from './pages/StorefrontPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortalHome />} />
      <Route path="/:city/:storeSlug" element={<StorefrontPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
