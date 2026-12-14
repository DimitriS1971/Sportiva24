import React from 'react';

interface AnalysisCardProps {
  title: string;
  sport: string;
  teams: string;
  date: string;
  readTime: string;
}

export default function AnalysisCard({ title, sport, teams, date, readTime }: AnalysisCardProps) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900 via-gray-950 to-black p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-300/30 hover:shadow-[0_16px_44px_rgba(27,91,174,0.14)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(43,132,255,0.08),transparent_58%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative z-10 space-y-4">
        {/* Sport Badge */}
        <div className="inline-block">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            {sport}
          </span>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white leading-tight hover:text-blue-400 transition-colors duration-200 cursor-pointer line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-gray-400 font-light">{teams}</p>
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 font-light pt-2 border-t border-gray-700/50">
          <span>{date}</span>
          <span>{readTime}</span>
        </div>
      </div>

    </div>
  );
}
