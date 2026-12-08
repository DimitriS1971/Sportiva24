import Link from 'next/link';
import type { NewsArticle } from '@/app/data/news';

export default function FeaturedNewsSection({ article }: { article: NewsArticle }) {
  return (
    <section className="bg-black px-4 pt-4 pb-8 md:px-12 md:pt-5 md:pb-12" aria-labelledby="featured-news-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Actualidad</p>
            <h2 id="featured-news-heading" className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
              Noticia principal
            </h2>
          </div>
          <Link href="/noticias" className="text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200">
            Ver todas las noticias <span aria-hidden="true">→</span>
          </Link>
        </div>

        <Link
          href={`/noticias/${article.slug}`}
          className="group grid overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900/80 transition-colors hover:border-sky-500/40 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="relative min-h-[230px] overflow-hidden bg-gradient-to-br from-blue-950 to-purple-950 md:min-h-[340px]">
            <img
              src={article.image || '/hero/hero-portada.png'}
              alt={article.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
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
