import Link from "next/link";
import { NewsArticle } from "@/app/data/news";
import EditorialImage from "./EditorialImage";

interface NewsCardPremiumProps {
  article: NewsArticle;
}

export default function NewsCardPremium({ article }: NewsCardPremiumProps) {
  return (
    <Link href={`/noticias/${article.slug}`}>
      <div className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-gray-900 via-gray-950 to-black transition duration-300 hover:-translate-y-1 hover:border-blue-300/30 hover:shadow-[0_18px_48px_rgba(27,91,174,0.16)]">
        {/* Image Container */}
        <div className="relative overflow-hidden h-48 bg-gradient-to-br from-blue-900 to-purple-900">
          <EditorialImage src={article.image} alt={article.title} category={article.category} variant="card" className="transition-transform duration-300 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          
          {/* Category badge */}
          <div className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#07101d]/90 px-3 py-1 text-xs font-semibold text-white">
            {article.category}
          </div>
        </div>

        {/* Content Container */}
        <div className="p-8">
          {/* Date */}
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-4">
            {article.date}
          </p>

          {/* Title */}
          <h3 className="text-lg font-bold text-white mb-4 line-clamp-2 group-hover:text-blue-400 transition-colors duration-200">
            {article.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-gray-300 line-clamp-2 mb-6">
            {article.excerpt}
          </p>

          {/* Read more link */}
          <div className="flex items-center text-blue-400 text-sm font-semibold group-hover:text-blue-300 transition-colors duration-200">
            Leer artículo
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
