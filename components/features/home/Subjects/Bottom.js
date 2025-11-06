"use client";

import Link from "next/link";
import React from "react";
import { ArrowDown } from "lucide-react";

const Bottom = ({ title, description, buttonText, colors, learnMore }) => {
  return (
    <section className={`py-20 bg-gradient-to-r ${colors?.ctaGradient} text-white`}>
      <div className="mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto animate-on-scroll">
          <h2 className={`${buttonText ? 'text-xl' : 'text-3xl'} md:text-4xl font-bold mb-6`}>
            {buttonText || learnMore ? title : `Ready to Master ${title}?`}
          </h2>
          <p className="text-xl mb-8 opacity-90">{description}</p>
          <div className="flex justify-center">
            <Link href="/register">
              <button className={`bg-white text-sm text-green-600 hover:bg-green-100  font-medium  rounded-full px-8 py-3  transition-colors`}>
                Get Started
              </button>
            </Link>
          </div>
          {
            learnMore &&
            <>
              <div className="mt-6 flex justify-center">
                <a href="#features" className="flex flex-col items-center text-white/70 hover:text-white transition-colors">
                  <span className="text-sm mb-2">Learn More</span>
                  <ArrowDown className="h-5 w-5 animate-bounce" />
                </a>
              </div>
            </>
          }
        </div>
      </div>
    </section>
  );
};

export default Bottom;