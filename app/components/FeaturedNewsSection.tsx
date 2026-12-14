import Link from 'next/link';
import type { NewsArticle } from '@/app/data/news';
import EditorialImage from './EditorialImage';

export default function FeaturedNewsSection({ article }: { article: NewsArticle }) {
  return (
    <section className="bg-black px-4 pt-4 pb-8 md:px-12 md:pt-5 md:pb-12" aria-labelledby="featured-news-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured-news-heading" className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Noticias
            </h2>
          </div>
          <Link href="/noticias" className="stadium-control inline-flex items-center gap-2 rounded-lg border border-blue-500/50 px-4 py-2 text-sm font-semibold text-sky-300 transition-colors hover:text-sky-100">
            Ver todas las noticias <span aria-hidden="true">→</span>
          </Link>
        </div>

        <Link
          href={`/noticias/${article.slug}`}
          className="group grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 to-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/30 hover:shadow-[0_20px_56px_rgba(27,91,174,0.16)] md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="relative min-h-[230px] overflow-hidden bg-gradient-to-br from-blue-950 to-purple-950 md:min-h-[340px]">
            <EditorialImage src={article.image} alt={article.title} category={article.category} variant="homeFeature" className="transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#07101d]/90 px-3 py-1 text-xs font-semibold text-white">
              {article.category}
            </span>
          </div>

          <div className="flex flex-col justify-center p-6 md:p-9">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{article.date}</p>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-white transition-colors group-hover:text-sky-200 md:text-3xl">
              {article.title}
            </h3>
            <p className="mt-4 line-clamp-4 text-sm leading-6 text-slate-300 md:text-base">
              {article.excerpt}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300">
              Leer noticia <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
