import Navbar from '../components/Navbar';
import AnalysisMatchList from '../components/AnalysisMatchList';
import Footer from '../components/Footer';
import AdSlot from '../components/AdSlot';
import DemoDataNotice from '../components/DemoDataNotice';
import PageHeading from '../components/PageHeading';
import { getAnalysisFootballMatches } from '@/app/lib/realSportsData';

export const revalidate = 120;
export const dynamic = 'force-dynamic';

export default async function AnalysisPage() {
  const analysisData = await getAnalysisFootballMatches(50);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <section className="bg-gradient-to-b from-gray-900/40 to-black pb-16 md:pb-20">
        <PageHeading title="Explorar análisis">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Muestra histórica simulada</p>
          <p className="max-w-5xl text-lg text-gray-400">Explora fichas de análisis y resultados históricos para ver cómo se presenta la experiencia completa.</p>
        </PageHeading>
        <div className="mx-auto mt-8 max-w-7xl px-4 md:px-12">
          {analysisData.some((analysis) => analysis.sourceTier === 'mock') ? (
            <div className="mb-6">
              <DemoDataNotice />
            </div>
          ) : null}
          {analysisData.length > 0 ? <AnalysisMatchList matches={analysisData} /> : (
            <section className="rounded-2xl border border-gray-800 bg-gray-950/70 p-8 text-center">
              <h2 className="text-2xl font-semibold text-white">No hay partidos disponibles</h2>
              <p className="mt-2 text-gray-400">Aún no hay partidos finalizados disponibles para analizar.</p>
            </section>
          )}
        </div>
      </section>
      <section className="bg-black px-4 py-5 md:px-12 md:py-7"><AdSlot /></section>
      <Footer />
    </main>
  );
}
