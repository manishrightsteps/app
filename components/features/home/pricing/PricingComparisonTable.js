import { pricingConfig } from "@/constants/Pricing/pricing.config";
import { Check } from "lucide-react";
import React from "react";

const PricingComparisonTable = ({ isAnnual = false, childCount = 1 }) => {
  const calculatePrice = (basePrice) => {
    const price = parseFloat(basePrice.replace("£", ""));
    const total = price * childCount;
    return `£${total.toFixed(2)}`;
  };

  return (
    <div className="max-w-6xl mx-auto mt-20">
      <div className="text-center mb-12">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Compare Our Plans
        </h3>
        <p className="text-gray-600">
          Detailed feature comparison across all plans
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Header */}
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-6 font-medium text-gray-900 w-1/3"></th>
                {pricingConfig.plans.map((plan, index) => (
                  <th
                    key={index}
                    className={`text-center p-6 ${plan.bgColor} ${plan.color} font-bold text-lg`}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {pricingConfig.features.map((feature, featureIndex) => (
                <tr key={featureIndex} className="border-b border-gray-100">
                  <td className="p-6 font-medium text-gray-900">
                    {feature.new && (
                      <span className="inline-block bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded mr-2">
                        [NEW]
                      </span>
                    )}
                    {feature.name}
                  </td>

                  {feature.type === "price"
                    ? pricingConfig.plans.map((plan, planIndex) => (
                        <td key={planIndex} className="p-6 text-center">
                          <div className="font-bold text-lg">
                            {calculatePrice(
                              isAnnual ? plan.annualPrice : plan.monthlyPrice
                            )}
                            <span className="text-sm text-gray-500 font-normal">
                              /{isAnnual ? "year" : "month"}
                            </span>
                          </div>
                          {childCount > 1 && (
                            <div className="text-xs text-gray-500 mt-1">
                              {isAnnual ? plan.annualPrice : plan.monthlyPrice}{" "}
                              per child × {childCount}
                            </div>
                          )}
                        </td>
                      ))
                    : feature.values?.map((value, planIndex) => (
                        <td key={planIndex} className="p-6 text-center">
                          {typeof value === "boolean" ? (
                            value ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <span className="text-gray-400">—</span>
                            )
                          ) : (
                            <span
                              className={`${
                                feature.special?.[planIndex]
                                  ? "font-medium text-green-600"
                                  : "text-gray-700"
                              }`}
                            >
                              {feature.new?.[planIndex] && (
                                <span className="inline-block bg-orange-100 text-orange-600 text-xs px-1.5 py-0.5 rounded mr-1">
                                  [NEW]
                                </span>
                              )}
                              {value}
                            </span>
                          )}
                        </td>
                      ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PricingComparisonTable;