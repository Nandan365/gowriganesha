import { ArrowUpRight } from 'lucide-react';
import ganeshaImage from '../../about us photo/1.jpeg';

export function AboutSection() {
  return (
    <section id="about" className="about-section section-space">
      <div className="section-container about-grid">
        <div className="about-visual">
          <img
            src={ganeshaImage}
            alt="Artist guiding participants through a clay workshop"
            loading="lazy"
            decoding="async"
          />
          <div className="about-photo-note">
            <span className="note-mark">✳</span>
            <span>Earth in our hands,<br />imagination everywhere.</span>
          </div>
        </div>

        <div className="about-copy">
          <p className="eyebrow">A little about us</p>
          <h2 className="section-title">
            Clay is the material.
            <br />
            <em>Connection is the magic.</em>
          </h2>
          <p>
            GowriGanesha brings the joy of clay and mud art to the moments people gather for.
            We create welcoming, guided workshops where curious hands can slow down, get a little
            messy and shape something personal.
          </p>
          <p>
            From birthdays and school events to team days and cultural celebrations, we make it
            easy to share a creative experience—right where your event is happening.
          </p>
          <a className="text-link text-link-clay" href="https://wa.me/919916607655">
            Tell us what you’re planning <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <div className="about-highlights" aria-label="Workshop details">
            <span>Based in Bengaluru</span>
            <span>All ages welcome</span>
            <span>We bring the clay to you</span>
          </div>
        </div>
      </div>
    </section>
  );
}
