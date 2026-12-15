import { useState } from 'react';
import { PLACEHOLDER_IMG } from '../data/menuData';

/** Image with a shimmer while loading and a branded placeholder if it fails. */
export default function SmartImage({ src, alt, className = '', imgClassName = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,#f4ead9_8%,#fbe9ec_18%,#f4ead9_33%)] bg-[length:200%_100%]" />
      )}
      <img
        src={failed || !src ? PLACEHOLDER_IMG : src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </div>
  );
}
