import Image from 'next/image';
import type { SiteContent } from './content';

export function SeaHero({ hero, location, services }: { hero: SiteContent['hero']; location: string; services: string }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-image" aria-hidden="true">
        <Image src="/assets/seas/laccadive.webp" alt="" fill unoptimized preload sizes="100vw" />
      </div>
      <div className="hero-wash" aria-hidden="true" />
      <div className="shell hero-layout">
        <h1 id="hero-title"><span>{hero.title[0]}</span>{' '}<span>{hero.title[1]}</span></h1>
        <div className="hero-bottom">
          <div className="hero-copy">
            <p>{hero.description}</p>
            <a className="button button-primary hero-cta" href="#contact">{hero.cta} <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-coordinate">
            <p className="kicker hero-location">{location}</p>
            <a className="hero-scroll" href="#capabilities" aria-label={services}><span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
