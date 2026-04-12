import { useState, useEffect } from 'react';
import Navbar from './components/nav/Navbar';
import SmartBasketOptimizer from './components/basket/SmartBasketOptimizer';
import ConsumerHome from './views/ConsumerHome';
import ConsumerResults from './views/ConsumerResults';
import ProductDetail from './views/ProductDetail';
import DispensaryDetail from './views/DispensaryDetail';
import BrandProfile from './views/BrandProfile';
import BusinessLanding from './views/BusinessLanding';
import BusinessDashboard from './views/BusinessDashboard';
import { DISPENSARIES } from './data/dispensaries';

export default function App() {
  const [mode, setMode] = useState('consumer');
  const [view, setView] = useState('home');
  const [viewMode, setViewMode] = useState('home');
  const [businessView, setBusinessView] = useState('landing');

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedDispensary, setSelectedDispensary] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [location, setLocation] = useState('Denver, CO');

  const [isScrolled, setIsScrolled] = useState(false);
  const [basket, setBasket] = useState([]);
  const [isOptimizerOpen, setIsOptimizerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setView('detail');
    window.scrollTo(0, 0);
  };

  const handleDispensaryClick = (dispInput) => {
    const full = dispInput.logo
      ? dispInput
      : DISPENSARIES.find(d => d.name === dispInput.name) || { ...dispInput, logo: '??', rating: 4.5, distance: '1.0mi', deals: 0, address: 'Location pending', mapX: 50, mapY: 50 };
    setSelectedDispensary(full);
    setView('dispensary');
    window.scrollTo(0, 0);
  };

  const handleBrandClick = (brand) => {
    setSelectedBrand(brand);
    setView('brand');
    window.scrollTo(0, 0);
  };

  const toggleBasket = (product) => {
    setBasket(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setView('home');
    setViewMode('home');
    if (newMode === 'business') setBusinessView('landing');
  };

  const handleLogoClick = () => {
    setView('home');
    setViewMode('home');
    setMode('consumer');
  };

  const isDashboard = mode === 'business' && businessView === 'dashboard';

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-fuchsia-500 selection:text-black antialiased overflow-x-hidden">
      <Navbar
        isScrolled={isScrolled}
        mode={mode}
        onLogoClick={handleLogoClick}
        onModeChange={handleModeChange}
      />

      {mode === 'consumer' && (
        <SmartBasketOptimizer
          basket={basket}
          setBasket={setBasket}
          isOpen={isOptimizerOpen}
          setIsOpen={setIsOptimizerOpen}
        />
      )}

      <main className={`${isDashboard ? 'pt-0' : 'pt-24 md:pt-32'} min-h-[80vh]`}>
        {mode === 'consumer' ? (
          view === 'detail' && selectedProduct ? (
            <ProductDetail
              product={selectedProduct}
              location={location}
              onBack={() => setView('home')}
              onDispensaryClick={handleDispensaryClick}
              onBrandClick={handleBrandClick}
              toggleBasket={toggleBasket}
              basket={basket}
            />
          ) : view === 'dispensary' && selectedDispensary ? (
            <DispensaryDetail
              dispensary={selectedDispensary}
              onBack={() => setView('home')}
              onProductClick={handleProductClick}
              onBrandClick={handleBrandClick}
              toggleBasket={toggleBasket}
              basket={basket}
            />
          ) : view === 'brand' && selectedBrand ? (
            <BrandProfile
              brand={selectedBrand}
              location={location}
              onBack={() => setView('home')}
              onProductClick={handleProductClick}
              onDispensaryClick={handleDispensaryClick}
              toggleBasket={toggleBasket}
              basket={basket}
            />
          ) : viewMode === 'results' ? (
            <ConsumerResults
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              location={location}
              onBack={() => setViewMode('home')}
              onProductClick={handleProductClick}
              onDispensaryClick={handleDispensaryClick}
              onBrandClick={handleBrandClick}
              basket={basket}
              toggleBasket={toggleBasket}
            />
          ) : (
            <ConsumerHome
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              location={location}
              setLocation={setLocation}
              setViewMode={setViewMode}
              onProductClick={handleProductClick}
              onDispensaryClick={handleDispensaryClick}
              onBrandClick={handleBrandClick}
              basket={basket}
              toggleBasket={toggleBasket}
            />
          )
        ) : businessView === 'dashboard' ? (
          <BusinessDashboard />
        ) : (
          <BusinessLanding onGoToDashboard={() => setBusinessView('dashboard')} />
        )}
      </main>

      {!isDashboard && (
        <footer className="bg-[#020202] border-t border-white/5 pt-24 pb-12 mt-20">
          <div className="max-w-7xl mx-auto px-6 text-center md:text-left text-zinc-600 text-[9px] font-mono uppercase tracking-[0.3em]">
            <span>© 2026 Verdant Intelligence. Cultivating Clarity.</span>
          </div>
        </footer>
      )}
    </div>
  );
}
