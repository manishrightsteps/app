"use client";

import React, { useState } from "react";
import VideoSection from "./VideoSection";
import { Minus, Plus } from "lucide-react";
import { pricingConfig } from "@/constants/Pricing/pricing.config";
import PricingPlanCard from "./PricingPlanCard";
import PricingComparisonTable from "./PricingComparisonTable";
import { AnimateOnScroll } from "@/components/shared/AnimateOnScroll/AnimateOnScroll";

const PricingToggle = ({ isAnnual, onToggle }) => {
  return (
    <div className="flex items-center justify-center mb-12">
      <div className="bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
        <div className="flex">
          <button
            onClick={() => onToggle(false)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
              !isAnnual
                ? "bg-green-600 text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => onToggle(true)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors relative ${
              isAnnual
                ? "bg-green-600 text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Annual
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              Save {pricingConfig.moneySaved}%
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

const ChildQuantitySelector = ({ childCount, onChildCountChange }) => {
  const incrementChild = () => {
    if (childCount < 10) {
      onChildCountChange(childCount + 1);
    }
  };

  const decrementChild = () => {
    if (childCount > 1) {
      onChildCountChange(childCount - 1);
    }
  };

  return (
    <div className="flex items-center justify-center mb-8">
      <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
        <div className="flex items-center space-x-4">
          <span className="text-gray-700 font-medium">Number of children:</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={decrementChild}
              disabled={childCount <= 1}
              className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-lg font-semibold min-w-[2rem] text-center">
              {childCount}
            </span>
            <button
              onClick={incrementChild}
              disabled={childCount >= 10}
              className="h-8 w-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [childCount, setChildCount] = useState(1);
  return (
    <div className="container mx-auto px-4 pt-28">
      <AnimateOnScroll delay={100} animationType="slideUp">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Find the Perfect Plan for Your Learning Goals
          </h2>
          <p className="text-gray-600 text-lg">
            Choose from our flexible pricing options designed to fit your needs
            and budget. All plans include access to our core features.
          </p>
        </div>
      </AnimateOnScroll>
      <VideoSection />
      <PricingToggle isAnnual={isAnnual} onToggle={setIsAnnual} />
      <ChildQuantitySelector
        childCount={childCount}
        onChildCountChange={setChildCount}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {pricingConfig.pricingPlans.map((plan, index) => (
          <PricingPlanCard
            key={index}
            name={plan.name}
            monthlyPrice={plan.monthlyPrice}
            annualPrice={plan.annualPrice}
            description={plan.description}
            features={plan.features}
            popular={plan.popular}
            icon={plan.icon}
            isAnnual={isAnnual}
            childCount={childCount}
          />
        ))}
      </div>
      <PricingComparisonTable isAnnual={isAnnual} childCount={childCount} />
    </div>
  );
};

export default Pricing;
