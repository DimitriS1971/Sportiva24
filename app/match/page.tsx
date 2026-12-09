import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getTodayFootballMatches } from '../lib/realSportsData';
import AdSlot from '../components/AdSlot';
import MatchExplorer from '../components/MatchExplorer';
import PageHeading from '../components/PageHeading';

export const revalidate = 30;

export default async function MatchesPage() {
  const matches = await getTodayFootballMatches(200);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="pb-6 md:pb-8">
        <PageHeading title="Explorar partidos">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">Partidos</p>
          <p className="max-w-3xl text-sm text-gray-400 md:text-base">
            Selecciona un encuentro para ver su análisis detallado en la ruta oficial de cada partido.
          </p>
        </PageHeading>
      </section>

      <section className="px-4 pb-8 md:px-12 md:pb-10">
        <MatchExplorer matches={matches} />
      </section>

      <section className="px-4 pb-12 md:px-12 md:pb-16">
        <AdSlot variant="compact" />
      </section>

      <Footer />
    </main>
  );
}
