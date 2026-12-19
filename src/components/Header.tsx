import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logoImage from '../../logo/1.jpeg';

const navigation = [
  { label: 'Our story', href: '#about' },
  { label: 'Experiences', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a
          href="#home"
          className="brand"
          aria-label="GowriGanesha home"
          onClick={() => setMenuOpen(false)}
        >
          <img src={logoImage} alt="" className="brand-mark" />
          <span className="brand-copy">
            <span className="brand-name">Gowri<span>Ganesha</span></span>
            <span className="brand-tagline">Clay &amp; mud art · Bengaluru</span>
          </span>
        </a>

        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="https://wa.me/919916607655">
          Plan an event <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="mobile-nav-cta" href="https://wa.me/919916607655" onClick={() => setMenuOpen(false)}>
          Plan an event <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
