import BusinessHero from '../components/business/landing/BusinessHero';
import PersonaCards from '../components/business/landing/PersonaCards';
import ClarityFlow from '../components/business/landing/ClarityFlow';

const BusinessLanding = ({ onGoToDashboard }) => (
  <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 md:pt-24 relative">
    <div className="absolute top-0 right-0 w-full max-w-3xl h-[600px] bg-fuchsia-600/10 blur-[150px] rounded-full pointer-events-none -z-10 animate-float" />
    <BusinessHero onGoToDashboard={onGoToDashboard} />
    <PersonaCards />
    <ClarityFlow />
  </div>
);

export default BusinessLanding;
