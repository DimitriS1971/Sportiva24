'use client';

import Link from 'next/link';

export default function HeroNew() {
  return (
    <section className="w-full bg-black relative overflow-hidden px-8 md:px-12 pt-24 pb-0 md:pt-24 md:pb-5 lg:px-4 lg:pt-[120px] lg:pb-24 lg:[zoom:0.85]">
      <div className="absolute inset-0 opacity-75">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_26%,rgba(30,58,138,0.24),transparent_38%),radial-gradient(circle_at_80%_55%,rgba(37,99,235,0.2),transparent_42%),linear-gradient(to_bottom,rgba(2,6,23,0.9),rgba(2,6,23,1))]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(30,58,138,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,138,0.1)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20" />
      </div>

      <div className="max-w-7xl lg:max-w-[1500px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_1.38fr] gap-6 lg:gap-7 items-center lg:items-stretch">
          <div
            className="stat-image-card -mx-8 min-w-0 space-y-6 px-8 md:space-y-6 sm:mx-0 sm:px-0 lg:flex lg:h-full lg:flex-col lg:justify-center lg:rounded-[24px] lg:border lg:border-blue-300/25 lg:bg-slate-950/45 lg:p-7 lg:backdrop-blur-sm lg:origin-top lg:scale-y-[1.08]"
            style={{ backgroundImage: 'linear-gradient(110deg, rgba(2, 8, 23, 0.82), rgba(8, 30, 58, 0.72)), url("/hero/hero-analitica-estadio.png")' }}
          >
            <h1 className="text-[2.3rem] sm:text-[3.7rem] md:text-[4.3rem] font-bold text-white leading-[0.98] md:leading-[0.98] tracking-tight max-w-[640px]">
              <span className="block md:hidden">
                <span className="block whitespace-nowrap">La plataforma líder</span>
                <span className="block whitespace-nowrap">en</span>
                <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Inteligencia</span>
                <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Futbolística</span>
              </span>
              <span className="hidden md:inline">
                La plataforma líder en
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Inteligencia Futbolística</span>
              </span>
            </h1>

            <div className="relative -mx-4 h-[280px] flex items-center justify-center lg:hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute h-[95%] w-full rounded-[24px] border border-blue-300/20 bg-gradient-to-br from-blue-500/10 via-transparent to-blue-700/20" />
                <div className="absolute w-72 h-72 bg-blue-500/24 rounded-full blur-3xl" />
              </div>
              <Link href="/centro-inteligencia-s24" aria-label="Ir al Centro de Inteligencia S24" className="relative z-10 block h-[95%] w-full">
                <img
                  src="/hero/hero-portada.png"
                  alt="Balón y camisetas de fútbol en un entorno de estadio"
                  className="h-full w-full rounded-[24px] object-cover"
                  style={{
                    maskImage: 'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
                  }}
                />
              </Link>
            </div>

            <p className="text-lg md:text-lg text-gray-300 leading-relaxed max-w-lg">
              Analizamos datos, estadísticas y contexto para ayudarte a comprender mejor cada partido de fútbol.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 md:flex-row">
              <Link href="/analisis" className="min-w-0 flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold h-12 md:h-12 px-5 md:px-7 rounded-xl text-base transition-all shadow-[0_10px_28px_rgba(37,99,235,0.38)] flex items-center justify-center gap-2 whitespace-nowrap">
                Ver análisis de hoy
                <span>→</span>
              </Link>
              <Link href="/match" className="min-w-0 flex-1 border border-blue-500/65 bg-blue-500/5 text-blue-300 hover:bg-blue-500/15 font-semibold h-12 md:h-12 px-5 md:px-7 rounded-xl text-base transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                Explorar partidos
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-2 max-w-2xl pt-1">
              <div className="flex items-center gap-2.5 px-1 py-1">
                <span className="w-7 h-7 rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-300 flex items-center justify-center text-xs">✦</span>
                <div>
                  <p className="text-sm text-gray-200 font-semibold leading-none">IA Avanzada</p>
                  <p className="text-xs text-gray-500 mt-1">Modelos predictivos</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-1 py-1">
                <span className="w-7 h-7 rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-300 flex items-center justify-center text-xs">◴</span>
                <div>
                  <p className="text-sm text-gray-200 font-semibold leading-none">Estadísticas</p>
                  <p className="text-xs text-gray-500 mt-1">En tiempo real</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-1 py-1">
                <span className="w-7 h-7 rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-300 flex items-center justify-center text-xs">◎</span>
                <div>
                  <p className="text-sm text-gray-200 font-semibold leading-none">Cobertura global de fútbol</p>
                  <p className="text-xs text-gray-500 mt-1">Competiciones y partidos destacados</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden h-[430px] items-center justify-center lg:flex lg:h-auto lg:min-h-[530px] lg:self-stretch">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-[99%] h-[95%] rounded-[24px] border border-blue-300/20 bg-gradient-to-br from-blue-500/10 via-transparent to-blue-700/20 lg:h-full lg:origin-top lg:scale-y-[1.08]" />
              <div className="absolute w-96 h-96 bg-blue-500/24 rounded-full blur-3xl" />
            </div>
            <Link href="/centro-inteligencia-s24" aria-label="Ir al Centro de Inteligencia S24" className="relative z-10 block h-[95%] w-[99%] lg:h-full lg:origin-top lg:scale-y-[1.08]">
              <img
                src="/hero/hero-portada.png"
                alt="Balón y camisetas de fútbol en un entorno de estadio"
                className="h-full w-full rounded-[24px] object-cover"
                style={{
                  maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
                  maskComposite: 'intersect',
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
                  WebkitMaskComposite: 'source-in',
                }}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
