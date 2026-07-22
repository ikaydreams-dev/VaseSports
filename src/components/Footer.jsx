import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer__grid">
        <div className="footer__brand">
          <img src="/images/vase-sports-logo.png" alt="Vase Sports" />
          <p>A dynamic agency committed to sports management, branding, and partnerships. Connecting athletes, brands, and organizations through world-class representation.</p>
        </div>
        <div className="footer__col">
          <p className="footer__col-title">Menu</p>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/ceo">CEO</Link></li>
            <li><Link to="/contact">Get Represented</Link></li>
          </ul>
        </div>
        <div className="footer__col">
          <p className="footer__col-title">Contact</p>
          <div className="footer__contact-item">
            <span>Location</span>
            <span>Accra, Ghana</span>
          </div>
          <div className="footer__contact-item">
            <span>Phone</span>
            <a href="tel:+233275987137">+233 27 598 7137</a>
          </div>
          <div className="footer__contact-item">
            <span>Email</span>
            <a href="mailto:thevasesports@gmail.com">thevasesports@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <p>© 2026 Vase Sports. All rights reserved.</p>
        <div className="footer__socials">
          <a href="https://www.instagram.com/thevasesports" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://web.facebook.com/people/VASE-Sports/100079468856750/" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.linkedin.com/company/vase-sports/about/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/thevasesports" target="_blank" rel="noopener noreferrer">X</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
