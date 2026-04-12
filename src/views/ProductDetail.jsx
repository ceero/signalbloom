import { ChevronRight } from 'lucide-react';
import { CheckCircle } from 'lucide-react';
import SafeIcon from '../components/shared/SafeIcon';
import PriceBlock from '../components/consumer/detail/PriceBlock';
import PriceCompareTable from '../components/consumer/detail/PriceCompareTable';
import PriceAlertSignup from '../components/consumer/detail/PriceAlertSignup';
import { MOCK_BRANDS } from '../data/brands';

const ProductDetail = ({ product, location, onBack, onDispensaryClick, onBrandClick, toggleBasket, basket }) => {
  const inBasket = basket.some(b => b.id === product.id);
  const brandData = MOCK_BRANDS.find(b => b.name === product.brand);

  return (
    <div className="max-w-5xl mx-auto py-8 md:py-12 px-4 md:px-6 animate-in fade-in duration-700 relative">
      <button onClick={onBack} className="text-zinc-500 hover:text-fuchsia-400 mb-12 flex items-center font-medium uppercase tracking-[0.2em] text-[10px] group transition-colors">
        <SafeIcon icon={ChevronRight} className="w-4 h-4 rotate-180 mr-3 group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      <div className="grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8">
          <div className="flex items-center space-x-3 text-fuchsia-500 text-[9px] font-mono uppercase tracking-[0.2em] mb-6">
            <SafeIcon icon={CheckCircle} className="w-4 h-4" />
            <span>Verified Price Index · {location}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-medium text-white mb-4 tracking-tighter leading-[0.9]">{product.name}</h1>
          <div className="flex items-center space-x-3 mb-12">
            {brandData && (
              <span onClick={() => onBrandClick(brandData)} className="text-lg font-medium text-fuchsia-400 hover:text-fuchsia-300 transition-colors cursor-pointer border-r border-white/10 pr-3">
                {product.brand}
              </span>
            )}
            <span className="text-lg text-zinc-400 font-serif italic">{product.type} • {product.thc} THC • {product.size}</span>
          </div>

          <PriceBlock
            product={product}
            inBasket={inBasket}
            onToggleBasket={(e) => { e?.stopPropagation(); toggleBasket(product); }}
          />

          <PriceCompareTable basePrice={product.price} onDispensaryClick={onDispensaryClick} />
        </div>

        <div className="lg:col-span-4 space-y-8">
          <PriceAlertSignup productName={product.name} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
