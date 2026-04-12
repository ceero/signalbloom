import { useState, useEffect } from 'react';
import SmartBasketFAB from './SmartBasketFAB';
import SmartBasketModal from './SmartBasketModal';

const SmartBasketOptimizer = ({ basket, setBasket, isOpen, setIsOpen }) => {
  const [isCalculating, setIsCalculating] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setIsCalculating(true);
    const timer = setTimeout(() => setIsCalculating(false), 2000);
    return () => clearTimeout(timer);
  }, [isOpen, basket]);

  const removeFromBasket = (id) => {
    setBasket(prev => prev.filter(p => p.id !== id));
    if (basket.length === 1) setIsOpen(false);
  };

  return (
    <>
      <SmartBasketFAB
        count={basket.length}
        visible={basket.length > 0 && !isOpen}
        onClick={() => setIsOpen(true)}
      />
      <SmartBasketModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        basket={basket}
        onRemove={removeFromBasket}
        isCalculating={isCalculating}
      />
    </>
  );
};

export default SmartBasketOptimizer;
