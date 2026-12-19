import { ArrowDown, ArrowUpRight } from 'lucide-react';
import heroImage from '../../photos/IMG_0586.jpg';

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Clay art experiences · Bengaluru</p>
          <h1>
            Make a little
            <br />
            <em>room for wonder.</em>
          </h1>
          <p className="hero-description">
            We bring clay, creativity and a hands-on artist to your celebration, school or workplace.
            The best part? Everyone gets to make something of their own.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/919916607655">
              Plan your workshop <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="text-link" href="#gallery">
              See what we make <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-footnote">For birthdays, school days, team gatherings and everything worth celebrating.</p>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-frame">
            <img
              src={heroImage}
              alt="Hand-shaped clay Ganesha resting among stones and greenery"
              fetchpriority="high"
            />
            <div className="hero-photo-caption">
              <span className="caption-kicker">Made together</span>
              <span>One small piece. A lovely big memory.</span>
            </div>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span>Made by hand</span>
            <span className="stamp-star">✳</span>
            <span>Made with joy</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom-line">
        <span>Live clay &amp; mud art</span>
        <span aria-hidden="true">✳</span>
        <span>Thoughtful gatherings</span>
        <span aria-hidden="true">✳</span>
        <span>Little handmade keepsakes</span>
      </div>
    </section>
  );
}
