'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Partidos', href: '/match' },
    { label: 'Análisis', href: '/analisis' },
    { label: 'Centro de Inteligencia S24', href: '/centro-inteligencia-s24' },
    { label: 'Noticias', href: '/noticias' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-[4fr_auto_1fr] items-center h-16 md:h-20">
          {/* Logo */}
          <div className="col-start-1 flex items-center">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="text-3xl md:text-4xl font-bold text-white">
                SPORTIVA<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">24</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="col-start-2 hidden items-center space-x-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:text-blue-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="col-start-3 flex h-8 w-8 flex-col items-center justify-center justify-self-end space-y-1.5 lg:hidden"
          >
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 space-y-2 border-t border-gray-800/50">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:text-blue-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
