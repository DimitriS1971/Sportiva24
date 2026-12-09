import type { ReactNode } from 'react';

interface PageHeadingProps {
  title: string;
  children?: ReactNode;
}

export default function PageHeading({ title, children }: PageHeadingProps) {
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pt-20">
      <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">{title}</h1>
      {children ? <div className="mt-3 space-y-3">{children}</div> : null}
    </header>
  );
}
