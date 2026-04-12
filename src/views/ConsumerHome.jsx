import AIBudtenderModal from '../components/budtender/AIBudtenderModal';
import HeroSection from '../components/consumer/home/HeroSection';
import StatGrid from '../components/consumer/home/StatGrid';
import LiveDealRadar from '../components/consumer/home/LiveDealRadar';
import CuratedDealsList from '../components/consumer/home/CuratedDealsList';
import VerifiedPartners from '../components/consumer/home/VerifiedPartners';
import { useState } from 'react';
import { MOCK_PRODUCTS } from '../data/products';

const ConsumerHome = ({
  searchQuery, setSearchQuery, selectedCategory, setSelectedCategory,
  location, setLocation, setViewMode,
  onProductClick, onDispensaryClick, onBrandClick,
  basket, toggleBasket,
}) => {
  const [isBudtenderOpen, setIsBudtenderOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-24">
      <AIBudtenderModal
        isOpen={isBudtenderOpen}
        setIsOpen={setIsBudtenderOpen}
        catalog={MOCK_PRODUCTS}
        onProductClick={onProductClick}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-fuchsia-600/10 blur-[150px] rounded-full pointer-events-none -z-10 animate-float" />

      <HeroSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        location={location}
        setLocation={setLocation}
        onSearch={() => setViewMode('results')}
        onCategoryClick={(catId) => { setSelectedCategory(catId); setViewMode('results'); }}
        onOpenBudtender={() => setIsBudtenderOpen(true)}
      />

      <StatGrid location={location} />

      <LiveDealRadar onProductClick={onProductClick} />

      <CuratedDealsList
        basket={basket}
        toggleBasket={toggleBasket}
        onProductClick={onProductClick}
        onBrandClick={onBrandClick}
        onDispensaryClick={onDispensaryClick}
        onViewAll={() => setViewMode('results')}
      />

      <VerifiedPartners onDispensaryClick={onDispensaryClick} />
    </div>
  );
};

export default ConsumerHome;
