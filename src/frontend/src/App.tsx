import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ValuesSection from './components/ValuesSection';
import ServiceAreasSection from './components/ServiceAreasSection';
import PropertyListingsSection from './components/PropertyListingsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <ServiceAreasSection />
        <PropertyListingsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
