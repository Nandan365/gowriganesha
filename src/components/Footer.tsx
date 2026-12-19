import { Instagram, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container footer-inner">
        <a href="#home" className="footer-brand">Gowri<span>Ganesha</span></a>
        <p>Clay, creativity and good company.</p>
        <div className="footer-links">
          <a href="https://wa.me/919916607655" aria-label="Chat with GowriGanesha on WhatsApp">
            <MessageCircle size={18} />
          </a>
          <a
            href="https://www.instagram.com/gowriganesha_clay_pot_art"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow GowriGanesha on Instagram"
          >
            <Instagram size={18} />
          </a>
        </div>
        <small>© {new Date().getFullYear()} GowriGanesha · Bengaluru</small>
      </div>
    </footer>
  );
}
