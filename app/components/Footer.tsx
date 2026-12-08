'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Producto: [
      { label: 'Análisis', href: '/analisis' },
      { label: 'Noticias', href: '/noticias' },
      { label: 'Rendimiento del modelo', href: '/rendimiento-modelo' },
    ],
    Empresa: [
      { label: 'Sobre nosotros', href: '/sobre-nosotros' },
      { label: 'Blog', href: '/blog' },
    ],
    Legal: [
      { label: 'Privacidad', href: '/privacidad' },
      { label: 'Términos', href: '/terminos' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
  };

  return (
    <footer className="bg-black border-t border-blue-950/45">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="mb-14 grid grid-cols-3 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-12">
          <div className="col-span-3 space-y-4 md:col-span-1">
            <h3 className="text-2xl font-bold text-white">
              SPORTIVA<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">24</span>
            </h3>
            <p className="text-sm text-gray-400 font-normal leading-relaxed max-w-xs">
              Inteligencia futbolística basada en datos y análisis contextual.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-[0.12em]">Producto</h4>
            <ul className="space-y-2">
              {footerLinks.Producto.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-[0.12em]">Empresa</h4>
            <ul className="space-y-2">
              {footerLinks.Empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-[0.12em]">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.Legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/70 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-sm text-gray-400 font-medium">
            © {currentYear} Sportiva24. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start">
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('sportiva24-open-cookie-settings'))} className="text-sm text-gray-400 transition-colors hover:text-white">
              Preferencias de cookies
            </button>
            <a href="mailto:contacto@sportiva24.com" className="text-gray-400 hover:text-white transition-colors duration-200">
              <span className="text-sm">contacto@sportiva24.com</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              <span className="text-sm">Twitter</span>
            </a>
            <a
              href="https://www.instagram.com/sportiva24oficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <span className="text-sm">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
