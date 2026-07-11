import { Navigation } from './components/layout/Navigation';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Quote } from './components/sections/Quote';
import { Projects } from './components/sections/Projects';
import { Certificates } from './components/sections/Certificates';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { useSite } from './lib/SiteContext';

function PortfolioApp() {
  const { data, loading } = useSite();

  if (loading || !data) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Quote />
      <Certificates />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default PortfolioApp;
