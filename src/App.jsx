import { useState } from 'react';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { SignatureExperience } from './components/SignatureExperience';
import { FeaturedMenu } from './components/FeaturedMenu';
import { DigitalMenu } from './components/DigitalMenu';
import { Gallery } from './components/Gallery';
import { AtmosphereSection } from './components/AtmosphereSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export function App() {
  const [activeMenuCategory, setActiveMenuCategory] = useState('all');

  return (
    <SmoothScrollProvider>
      <div className="industrial-grain">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <BrandIntro />
          <SignatureExperience />
          <FeaturedMenu onSelectMenuCategory={setActiveMenuCategory} />
          <DigitalMenu
            activeCategory={activeMenuCategory}
            onCategoryChange={setActiveMenuCategory}
          />
          <Gallery />
          <AtmosphereSection />
          <LocationSection />
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
