
import Header from '../home/components/Header';
import Footer from '../home/components/Footer';
import PortfolioHero from './components/PortfolioHero';
import PortfolioGrid from './components/PortfolioGrid';

export default function Portfolio() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <PortfolioHero />
      <PortfolioGrid />
      <Footer />
    </div>
  );
}
