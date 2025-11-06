import { Check } from "lucide-react";
import React from "react";

const PricingPlanCard = ({
  name,
  monthlyPrice,
  annualPrice,
  description,
  features,
  popular = false,
  icon,
  isAnnual,
  childCount
}) => {
  const baseMonthlyPrice = parseFloat(monthlyPrice.replace('£', ''));
  const baseAnnualPrice = parseFloat(annualPrice.replace('£', ''));
  
  const totalMonthlyPrice = (baseMonthlyPrice * childCount).toFixed(2);
  const totalAnnualPrice = (baseAnnualPrice * childCount).toFixed(2);
  
  const currentPrice = isAnnual ? `£${totalAnnualPrice}` : `£${totalMonthlyPrice}`;
  const perChildPrice = isAnnual ? annualPrice : monthlyPrice;
  const period = isAnnual ? '/year' : '/month';
  
  return (
    <div 
      className={`relative rounded-xl overflow-hidden border ${
        popular ? 'border-green-200' : 'border-gray-200'
      } bg-white transition-all hover:shadow-lg`}
    >
      {popular && (
        <div className="absolute top-0 left-0 right-0 bg-primary text-white text-center py-1 text-sm font-medium">
          Most Popular
        </div>
      )}
      <div className={`p-6 ${popular ? 'pt-10' : ''}`}>
        <div className="flex items-center mb-4">
          <div className={`h-12 w-12 rounded-lg ${popular ? 'bg-green-200' : 'bg-gray-100'} flex items-center justify-center mr-4`}>
            {icon}
          </div>
          <h3 className="text-xl font-bold text-gray-900">{name}</h3>
        </div>
        
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{currentPrice}</span>
            {currentPrice !== 'Free' && <span className="text-gray-500">{period}</span>}
          </div>
          {childCount > 1 && (
            <div className="text-sm text-gray-600 mt-1">
              {perChildPrice} per child × {childCount} children
            </div>
          )}
          {isAnnual && (
            <div className="text-sm text-green-600 font-medium mt-1">
              Save 20% with annual billing
            </div>
          )}
          <p className="text-gray-600 mt-2">{description}</p>
        </div>
        
        <div className="mb-8">
          <h4 className="font-medium text-gray-900 mb-4">What&apos;s included:</h4>
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <Check 
                  className={`h-5 w-5 mr-2 mt-0.5 ${
                    feature.included ? 'text-green-600' : 'text-gray-400'
                  }`} 
                />
                <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        
        <button 
          className="bg-primary w-full text-center hover:bg-green-700 text-white text-sm rounded-full px-4 py-2"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default PricingPlanCard;