import HeroSection from './components/sections/HeroSection';
import PainSection from './components/sections/PainSection';
import SolutionSection from './components/sections/SolutionSection';
import BenefitsSection from './components/sections/BenefitsSection';
import OfferSection from './components/sections/OfferSection';
import AuthorSection from './components/sections/AuthorSection';
import FaqSection from './components/sections/FaqSection';
import Footer from './components/sections/Footer';

function App() {
  return (
    <main className="w-full">
      <HeroSection />
      <PainSection />
      <SolutionSection />
      <BenefitsSection />
      <OfferSection />
      <AuthorSection />
      <FaqSection />
      <Footer />
    </main>
  );
}

export default App;
