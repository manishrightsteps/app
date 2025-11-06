'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { navItems, authConfig } from '@/constants/NavbarConfig';
import Logo from './Logo';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);


  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/80 backdrop-blur-md border-gray-200/20 py-2'
          : 'bg-transparent border-transparent py-4'
      )}
    >
      <div className="mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center">
          <Logo className="h-16 w-auto md:h-20" />
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          {navItems.filter(item => item.name !== 'Home').map((item) => {
            const IconComponent = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-brightpath-600 hover:bg-brightpath-50 font-medium text-sm transition-colors flex items-center gap-2 px-3 py-2 rounded-md"
              >
                <IconComponent className="h-4 w-4" />
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center space-x-2">
          <Button
            href={authConfig.loginPath}
            className="brightpath-button-primary rounded-full hover:shadow-sm transition-shadow"
          >
            Log in
          </Button>
          <Button
            href={authConfig.registerPath}
            className="brightpath-button-primary rounded-full hover:shadow-md transition-shadow"
          >
            Get Started
          </Button>
        </div>

        <button
          className="md:hidden flex items-center"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-gray-700" />
          ) : (
            <Menu className="h-6 w-6 text-gray-700" />
          )}
        </button>
      </div>

      <div
        className={`fixed inset-0 bg-white/98 backdrop-blur-md z-40 pt-20 px-4 md:hidden transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-6 w-6 text-gray-700" />
          </button>
        </div>
        <nav className="flex flex-col space-y-6 py-4">
          {navItems.filter(item => item.name !== 'Home').map((item) => {
            const IconComponent = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-brightpath-600 hover:bg-brightpath-50 font-medium text-lg transition-colors flex items-center gap-2 px-3 py-2 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <IconComponent className="h-5 w-5" />
                {item.name}
              </a>
            );
          })}
          <div className="pt-6 flex flex-col space-y-4">
            <Button
              onClick={() => setIsMobileMenuOpen(false)}
              className="brightpath-button-primary w-full"
            >
              Log in
            </Button>
            <Button
              onClick={() => setIsMobileMenuOpen(false)}
              className="brightpath-button-primary w-full"
            >
              Get Started
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;