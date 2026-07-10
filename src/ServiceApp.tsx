import { Navigation } from './components/layout/Navigation';
import { ServiceHero } from './components/sections/ServiceHero';
import { ServiceAbout } from './components/sections/ServiceAbout';
import { ServiceFeatures } from './components/sections/ServiceFeatures';
import { ServiceProcess } from './components/sections/ServiceProcess';
import { ServiceWhy } from './components/sections/ServiceWhy';
import { ServiceContact } from './components/sections/ServiceContact';
import { Footer } from './components/layout/Footer';

function ServiceApp() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <ServiceHero />
      <ServiceAbout />
      <ServiceFeatures />
      <ServiceProcess />
      <ServiceWhy />
      <ServiceContact />
      <Footer />
    </div>
  );
}

export default ServiceApp;
