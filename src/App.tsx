import React from 'react';
import { SiteProvider } from './lib/SiteContext';
import PortfolioApp from './PortfolioApp';
import AdminApp from './components/admin/AdminApp';
import { NotFound } from './components/sections/NotFound';

const KNOWN_PATHS = ['/', '/admin'];

function App() {
  const path = window.location.pathname;

  if (path === '/admin') {
    return (
      <SiteProvider>
        <AdminApp />
      </SiteProvider>
    );
  }

  if (!KNOWN_PATHS.includes(path)) {
    return <NotFound />;
  }

  return (
    <SiteProvider>
      <PortfolioApp />
    </SiteProvider>
  );
}

export default App;
