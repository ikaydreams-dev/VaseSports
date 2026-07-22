import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import './Home.css';

const Home = () => {
  const [heroBgLoaded, setHeroBgLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => setHeroBgLoaded(true), 100);
  }, []);

  const toggleService = (e) => {
    const trigger = e.currentTarget;
    const item = trigger.closest('.service-item');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.service-item').forEach(i => i.classList.remove('open'));

    // Open clicked if it wasn't already open
    if (!isOpen) item.classList.add('open');
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className={`hero__bg ${heroBgLoaded ? 'loaded' : ''}`}></div>
        <div className="hero__overlay"></div>
        <div className="hero__content">
          <img className="hero__logo" src="/images/vase-sports-logo.png" alt="Vase Sports" />
        </div>
        <div className="hero__scroll">
          <span>Scroll</span>
          <div className="hero__scroll-line"></div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-section">
        <div className="marquee-track">
          <span>THINK SPORTS <em>·</em> THINK VASE <em>·</em></span>
          <span>THINK SPORTS <em>·</em> THINK VASE <em>·</em></span>
          <span>THINK SPORTS <em>·</em> THINK VASE <em>·</em></span>
          <span>THINK SPORTS <em>·</em> THINK VASE <em>·</em></span>
          <span>THINK SPORTS <em>·</em> THINK VASE <em>·</em></span>
          <span>THINK SPORTS <em>·</em> THINK VASE <em>·</em></span>
        </div>
      </div>

      {/* THINK VASE SECTION */}
      <div className="think-vase">
        <div className="think-vase__image">
          <img src="/images/team-photo.webp" alt="Athletes" loading="lazy" />
        </div>
        <div className="think-vase__content">
          <ScrollReveal><p className="eyebrow">Our Mission</p></ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 className="display-heading">THINK SPORTS<br />THINK VASE</h2>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="body-text">
              At Vase Sports, we are dedicated to empowering athletes at every stage of their careers. Through expert representation, strategic career planning, and a deep passion for sports, we help talent reach their full potential—both on and off the field.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={220}>
            <Link to="/contact" className="btn btn-outline">Get Represented</Link>
          </ScrollReveal>
        </div>
      </div>

      {/* OUR SERVICES */}
      <section className="services section">
        <div className="container">
          <div className="services__header">
            <ScrollReveal><p className="eyebrow">What We Do</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h2 className="section-heading">OUR SERVICES</h2>
            </ScrollReveal>
          </div>
          <ul className="services__list">
            <ScrollReveal>
              <li className="service-item">
                <div className="service-item__trigger" onClick={toggleService}>
                  <div className="service-item__left">
                    <span className="service-item__num">01</span>
                    <span className="service-item__name">Player Representation</span>
                  </div>
                  <span className="service-item__icon">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
                <div className="service-item__body">
                  <div className="service-item__inner">
                    <img className="service-item__img" src="/images/team-photo.webp" alt="Player Representation" loading="lazy" />
                    <div className="service-item__text">
                      <p className="service-item__tagline">Elite Representation. Maximum Impact.</p>
                      <p className="service-item__desc">We negotiate top-tier contracts, secure endorsement deals, and provide 24/7 career support. Our priority is ensuring you get the best opportunities—on and off the field—so you can focus on winning.</p>
                    </div>
                  </div>
                </div>
              </li>
            </ScrollReveal>

            <ScrollReveal delay={60}>
              <li className="service-item">
                <div className="service-item__trigger" onClick={toggleService}>
                  <div className="service-item__left">
                    <span className="service-item__num">02</span>
                    <span className="service-item__name">Legal Representation</span>
                  </div>
                  <span className="service-item__icon">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
                <div className="service-item__body">
                  <div className="service-item__inner">
                    <img className="service-item__img" src="/images/ceo-portrait.webp" alt="Legal Representation" loading="lazy" />
                    <div className="service-item__text">
                      <p className="service-item__tagline">Protecting Your Career, On and Off the Field.</p>
                      <p className="service-item__desc">Our legal team specializes in contract negotiations, dispute resolution, and intellectual property rights. We safeguard your interests, ensuring every deal and decision aligns with your long-term success.</p>
                    </div>
                  </div>
                </div>
              </li>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <li className="service-item">
                <div className="service-item__trigger" onClick={toggleService}>
                  <div className="service-item__left">
                    <span className="service-item__num">03</span>
                    <span className="service-item__name">Career Management</span>
                  </div>
                  <span className="service-item__icon">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
                <div className="service-item__body">
                  <div className="service-item__inner">
                    <img className="service-item__img" src="/images/u19-team.jpg" alt="Career Management" loading="lazy" />
                    <div className="service-item__text">
                      <p className="service-item__tagline">Strategic Guidance for a Lasting Legacy.</p>
                      <p className="service-item__desc">Your career is more than just stats and contracts. We provide personalized career planning, brand development, and transition strategies to ensure long-term success—both during and after your playing days.</p>
                    </div>
                  </div>
                </div>
              </li>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <li className="service-item">
                <div className="service-item__trigger" onClick={toggleService}>
                  <div className="service-item__left">
                    <span className="service-item__num">04</span>
                    <span className="service-item__name">Marketing & PR</span>
                  </div>
                  <span className="service-item__icon">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
                <div className="service-item__body">
                  <div className="service-item__inner">
                    <img className="service-item__img" src="/images/team-photo.webp" alt="Marketing & PR" loading="lazy" />
                    <div className="service-item__text">
                      <p className="service-item__tagline">Build Your Brand. Own Your Story.</p>
                      <p className="service-item__desc">We craft powerful personal brands through strategic marketing, media training, and PR management. From social media growth to crisis communication, we ensure you stay in control of your narrative.</p>
                    </div>
                  </div>
                </div>
              </li>
            </ScrollReveal>
          </ul>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <div className="about-snippet">
        <div className="about-snippet__content">
          <ScrollReveal><p className="eyebrow">About Vase Sports</p></ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 className="section-heading">WE ARE A<br />DYNAMIC AGENCY</h2>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="body-text">
              Committed to sports management, branding, and partnerships. Our mission is to connect athletes, brands, and organizations through innovative strategies and world-class representation.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={220}>
            <Link to="/about" className="btn btn-outline">Learn More</Link>
          </ScrollReveal>
        </div>
        <div className="about-snippet__image about-snippet__image--logo">
          <img src="/images/vase-sports-logo.png" alt="Vase Sports" loading="lazy" />
        </div>
      </div>
    </>
  );
};

export default Home;
