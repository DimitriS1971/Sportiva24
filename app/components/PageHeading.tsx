import type { ReactNode } from 'react';

interface PageHeadingProps {
  title: string;
  children?: ReactNode;
}

export default function PageHeading({ title, children }: PageHeadingProps) {
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pt-24">
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-sky-300/90">SPORTIVA24 <span className="px-1 text-slate-500">/</span> INTELIGENCIA FUTBOLÍSTICA</p>
      <h1 className="text-5xl font-extrabold leading-[0.94] tracking-tight text-white md:text-6xl">{title}</h1>
      <div aria-hidden="true" className="mt-4 h-px w-24 bg-gradient-to-r from-sky-300/90 to-transparent" />
      {children ? <div className="mt-4 space-y-3">{children}</div> : null}
    </header>
  );
}
