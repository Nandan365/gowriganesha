import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="contact-section section-space">
      <div className="section-container contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">Let’s make something together</p>
          <h2 className="section-title">Your next gathering<br /><em>could use a little clay.</em></h2>
          <p>
            Tell us what you’re celebrating and we’ll help shape a workshop that feels right
            for your people.
          </p>
          <a
            className="button button-primary contact-button"
            href="https://wa.me/919916607655?text=Hi%20GowriGanesha%2C%20I%27d%20like%20to%20plan%20a%20clay%20art%20workshop."
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat with us on WhatsApp
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-details">
          <p className="eyebrow">Come say hello</p>
          <a href="tel:+919916607655" className="contact-detail">
            <span className="contact-icon"><Phone size={18} /></span>
            <span><small>Call us</small>+91 99166 07655</span>
          </a>
          <a href="mailto:gowriganesha@email.com" className="contact-detail">
            <span className="contact-icon"><Mail size={18} /></span>
            <span><small>Email</small>gowriganesha@email.com</span>
          </a>
          <div className="contact-detail">
            <span className="contact-icon"><MapPin size={18} /></span>
            <span><small>Based in</small>Bengaluru, India</span>
          </div>
          <p className="contact-note">Workshops are arranged for your event and location.</p>
        </div>
      </div>
    </section>
  );
}
