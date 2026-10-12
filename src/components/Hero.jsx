import { useEffect, useRef, useState } from 'react';
import GlassCard from './GlassCard';
import TopplingText from './TopplingText';
import { HERO_LINES } from '../lib/site';

/**
 * Massive typographic manifesto over the ambient background, behind a full-hero glass
 * panel. The scroll through the pin bursts the headline's letters apart and drops them
 * onto the floor of the glass; scrolling back flies them home (TopplingText, scroll mode).
 *
 * Background: the studio's looping ambient video — landscape cut on wide screens, portrait
 * cut on tall ones (picked once on mount, so only one file is ever downloaded). The glass
 * panel above it blurs it slightly; the slot's black stays as the colour behind it.
 */
const VIDEOS = {
  landscape: { src: '/video/hero-desktop.mp4', poster: '/video/hero-desktop.jpg' },
  portrait: { src: '/video/hero-mobile.mp4', poster: '/video/hero-mobile.jpg' },
};

function HeroVideo() {
  const [cut, setCut] = useState(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setCut(window.matchMedia('(orientation: portrait)').matches ? 'portrait' : 'landscape');
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  if (!cut) return null;
  const v = VIDEOS[cut];
  // Reduced motion: the poster frame only, no playback.
  if (still) return <img src={v.poster} alt="" className="hero__video" decoding="async" />;
  return <video className="hero__video" src={v.src} poster={v.poster} autoPlay muted loop playsInline preload="auto" disablePictureInPicture />;
}

export default function Hero() {
  const pinRef = useRef(null);
  // iOS 26 Safari keeps the LAST fixed/sticky element it sampled as the source of its bar
  // colour for as long as that element has a visible renderer (WebKit
  // Page::updateFixedContainerEdges), so once the sticky black hero has been sampled both
  // bars stay black for the rest of the page. Hiding it the moment it has left the top edge
  // (its last 8px) ends the carry-over at once, so the bars are glass over the first Paper
  // sections, not only further down. Visually inert: all that is left of the hero on screen
  // is that 8px sliver, and what shows through is Home's own black ground (html/body).
  useEffect(() => {
    const pin = pinRef.current;
    const hero = pin && pin.firstElementChild;
    if (!hero || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => { hero.style.visibility = e.isIntersecting ? '' : 'hidden'; },
      { rootMargin: '-8px 0px 0px 0px' },
    );
    io.observe(pin);
    return () => { io.disconnect(); hero.style.visibility = ''; };
  }, []);
  return (
    // The spacer is the pin: on desktop it is `--hero-pin` taller than the hero, and the
    // hero sticks inside it while the scroll through that extra height drives the burst.
    <div ref={pinRef} className="hero-pin" data-topple-pin>
    <section className="hero" data-topple-scope data-nav-invert aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true"><HeroVideo /></div>

      {/* `clear` is the lightest wash: over the black slot it reads as neutral near-black (`frost`
          turned it warm grey, `tint` navy). */}
      <GlassCard variant="clear" refraction="veil" radius="small" className="hero__glass" contentClassName="hero__content">
        <h1 id="hero-title" className="hero__title">
          <TopplingText lines={HERO_LINES} mode="scroll" />
        </h1>
      </GlassCard>
    </section>
    </div>
  );
}
