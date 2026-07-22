import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const closeMobileNav = () => {
    setMobileOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="navbar__logo">
          <img src="/images/vase-sports-logo.png" alt="Vase Sports" />
        </Link>
        <ul className="navbar__links">
          <li><Link to="/" className={isActive('/')}>Home</Link></li>
          <li><Link to="/about" className={isActive('/about')}>About</Link></li>
          <li><Link to="/projects" className={isActive('/projects')}>Projects</Link></li>
          <li><Link to="/ceo" className={isActive('/ceo')}>CEO</Link></li>
          <li><Link to="/contact" className="btn-nav">Get Represented</Link></li>
        </ul>
        <button
          className="navbar__hamburger"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button
          className="mobile-nav__close"
          aria-label="Close menu"
          onClick={closeMobileNav}
        >
          &#x2715;
        </button>
        <Link to="/" onClick={closeMobileNav}>Home</Link>
        <Link to="/about" onClick={closeMobileNav}>About</Link>
        <Link to="/projects" onClick={closeMobileNav}>Projects</Link>
        <Link to="/ceo" onClick={closeMobileNav}>CEO</Link>
        <Link to="/contact" onClick={closeMobileNav}>Get Represented</Link>
      </div>
    </>
  );
};

export default Navbar;
