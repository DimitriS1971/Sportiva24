import Navbar from './components/Navbar';
import HeroNew from './components/HeroNew';
import HeroCropIcon from './components/HeroCropIcon';
import StatCardNew from './components/StatCardNew';
import FeaturedMatches from './components/FeaturedMatches';
import FeaturedNewsSection from './components/FeaturedNewsSection';
import AdSlot from './components/AdSlot';
import Footer from './components/Footer';
import { getPublishedAnalysisCount, getTodayFootballMatches } from './lib/realSportsData';
import { getPublishedArticles } from './lib/publishedNews';

export const revalidate = 30;

export default async function Home() {
  const [todayMatches, publishedAnalysisCount, publishedArticles] = await Promise.all([
    getTodayFootballMatches(200),
    getPublishedAnalysisCount(),
    getPublishedArticles(),
  ]);
  const footballTodayCount = todayMatches.length;
  const activeStatuses = new Set(['EN VIVO', 'ENTRETIEMPO', 'PRÓRROGA', 'DESCANSO', 'PENALES']);
  const activeMatches = todayMatches.filter((match) => activeStatuses.has(match.status));
  const featuredMatches = todayMatches.filter((match) => match.status === 'PROXIMO');
  const featuredArticle = publishedArticles.find((article) => article.featured) ?? publishedArticles[0];

  return (
    <main className="min-h-screen overflow-x-hidden bg-black text-white">
      <Navbar />

      <HeroNew />

      <section className="bg-black px-4 md:px-12 py-4 md:py-5">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          <StatCardNew icon={<HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-11 w-11" />} value={String(footballTodayCount)} title="Partidos hoy" detail="" accent="blue" href="/match" />
          <StatCardNew icon={<HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-11 w-11" />} value={String(publishedAnalysisCount)} title="Análisis disponibles" detail="" accent="violet" href="/analisis" />
          <StatCardNew icon={<HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-11 w-11" />} value="Modelo Online" title="Última actualización: Ahora" detail="" accent="green" href="/modelo-online" />
        </div>
      </section>

      {featuredArticle ? <FeaturedNewsSection article={featuredArticle} /> : null}

      <section className="bg-black px-4 py-5 md:px-12 md:py-7">
        <AdSlot />
      </section>

      <section className="bg-black px-4 pt-10 pb-5 md:px-12 md:pt-14 md:pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex flex-col items-center gap-4 text-center md:mb-10">
            <div className="football-image-card rounded-2xl border border-blue-400/25 bg-[#0d2f5c] px-6 py-5 shadow-[0_12px_35px_rgba(2,6,23,0.65)] backdrop-blur-sm md:px-10 md:py-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">Partidos destacados</h2>
              <p className="text-blue-100/90 text-base md:text-lg">Los encuentros de mayor relevancia del día</p>
            </div>
          </div>

          <FeaturedMatches featuredMatches={featuredMatches} activeMatches={activeMatches} />

          <div className="relative isolate mt-12 flex min-h-[220px] flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border border-blue-500/25 bg-[linear-gradient(110deg,rgba(10,31,82,0.9),rgba(24,20,74,0.92),rgba(3,12,35,0.96))] p-6 shadow-[0_18px_45px_rgba(2,6,23,0.35)] md:min-h-[250px] md:flex-row md:p-8">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_78%_25%,rgba(59,130,246,0.22),transparent_28%),linear-gradient(90deg,transparent,rgba(37,99,235,0.08),transparent)]" />
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.16em] text-blue-300/80">Espacio Publicitario Premium</p>
              <p className="text-sm md:text-base text-gray-300 mt-1">Zona reservada para sponsor oficial de jornada y promociones exclusivas.</p>
            </div>
            <div className="relative z-10 flex min-h-20 w-full items-center justify-center rounded-lg border border-dashed border-blue-500/50 bg-blue-500/5 px-4 py-3 text-center text-sm font-medium text-blue-300 md:min-h-36 md:w-[320px]">
              970 x 250 Future Ad Slot
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-4 md:px-12 pb-9">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 rounded-3xl border border-white/10 bg-gradient-to-br from-gray-900 via-gray-950 to-black p-3 shadow-[0_24px_70px_rgba(0,0,0,0.28)] md:grid-cols-2 md:gap-4 md:p-4 lg:grid-cols-4">
          <div className="stat-image-card rounded-2xl border border-blue-400/35 bg-[#0d2f5c] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 md:p-4">
            <p className="flex items-center gap-2 text-blue-100 text-base font-bold drop-shadow-sm"><HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-7 w-7 shrink-0" />Inteligencia artificial</p>
            <p className="text-white/95 text-xs font-semibold leading-relaxed mt-1 drop-shadow-sm">Modelos que encuentran señales en el rendimiento de los equipos.</p>
          </div>
          <div className="stat-image-card rounded-2xl border border-blue-400/35 bg-[#0d2f5c] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 md:p-4">
            <p className="flex items-center gap-2 text-blue-100 text-base font-bold drop-shadow-sm"><HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-7 w-7 shrink-0" />Datos en tiempo real</p>
            <p className="text-white/95 text-xs font-semibold leading-relaxed mt-1 drop-shadow-sm">Agenda y estadísticas actualizadas para seguir cada jornada.</p>
          </div>
          <div className="stat-image-card rounded-2xl border border-blue-400/35 bg-[#0d2f5c] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 md:p-4">
            <p className="flex items-center gap-2 text-blue-100 text-base font-bold drop-shadow-sm"><HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-7 w-7 shrink-0" />Análisis contextual</p>
            <p className="text-white/95 text-xs font-semibold leading-relaxed mt-1 drop-shadow-sm">Lecturas transparentes de partidos respaldadas por datos.</p>
          </div>
          <div className="stat-image-card rounded-2xl border border-blue-400/35 bg-[#0d2f5c] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 md:p-4">
            <p className="flex items-center gap-2 text-blue-100 text-base font-bold drop-shadow-sm"><HeroCropIcon source="/hero/hero-portada.png" alt="Pelota de fútbol" className="h-7 w-7 shrink-0" />Cobertura global de fútbol</p>
            <p className="text-white/95 text-xs font-semibold leading-relaxed mt-1 drop-shadow-sm">Los principales partidos y competiciones de fútbol en un solo lugar.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
