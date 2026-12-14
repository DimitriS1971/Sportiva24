import Image from 'next/image';

type EditorialImageVariant = 'homeFeature' | 'listingFeature' | 'card' | 'article';

const visuals = {
  football: {
    homeFeature: '/editorial/stadium-home.svg',
    listingFeature: '/editorial/stadium-news.svg',
    card: '/editorial/stadium-card.svg',
    article: '/editorial/stadium-detail.svg',
  },
  analysis: {
    homeFeature: '/editorial/performance-data.svg',
    listingFeature: '/editorial/tactical-pitch.svg',
    card: '/editorial/performance-data.svg',
    article: '/editorial/tactical-pitch.svg',
  },
} satisfies Record<'football' | 'analysis', Record<EditorialImageVariant, string>>;

interface EditorialImageProps {
  category: string;
  variant: EditorialImageVariant;
  src?: string | null;
  alt?: string;
  sizes?: string;
  className?: string;
}

export default function EditorialImage({
  category,
  variant,
  src,
  alt = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className = '',
}: EditorialImageProps) {
  const imageClassName = `absolute inset-0 h-full w-full object-cover ${className}`;

  if (src) {
    return <img src={src} alt={alt} className={imageClassName} />;
  }

  const isAnalysis = /an[aá]lisis|modelo|rendimiento|metodolog/i.test(category);
  const image = visuals[isAnalysis ? 'analysis' : 'football'][variant];

  return (
    <Image
      src={image}
      alt=""
      aria-hidden="true"
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}
