import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import './About.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero__bg"></div>
        <div className="about-hero__overlay"></div>
        <div className="about-hero__content">
          <p className="eyebrow" style={{ marginBottom: '14px' }}>About Us</p>
          <h1 className="display-heading">
            AT VASE SPORTS,<br />WE ARE MORE<br />THAN AN AGENCY—<br />
            <span style={{ color: 'var(--accent)' }}>WE ARE FAMILY.</span>
          </h1>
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

      {/* WHO WE ARE */}
      <div className="who-we-are">
        <div className="who-we-are__image">
          <img src="/images/team-photo.webp" alt="Vase Sports team" loading="lazy" />
        </div>
        <div className="who-we-are__content">
          <ScrollReveal><p className="eyebrow">Who We Are</p></ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 className="section-heading">MORE THAN ATHLETES—<br />WE'RE FAMILY</h2>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="body-text">
              At VASE Sports, we go beyond the game. We believe that every athlete deserves more than just representation—they deserve a team that truly cares about their journey, success, and legacy. We are here to support, empower, and elevate athletes at every level.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* SERVICES DEEP DIVE */}
      <div style={{ background: 'var(--bg)' }}>
        <div className="services-deep__header">
          <ScrollReveal><p className="eyebrow">Our Services</p></ScrollReveal>
          <ScrollReveal delay={80}><h2 className="section-heading">WHAT WE DO</h2></ScrollReveal>
        </div>

        <div className="service-block">
          <div className="service-block__image">
            <img src="/images/team-photo.webp" alt="Player Representation" loading="lazy" />
          </div>
          <div className="service-block__content">
            <ScrollReveal><p className="eyebrow">01 — Representation</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h3 className="section-heading">REPRESENTATION THAT<br />DRIVES SUCCESS.</h3>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="body-text">We negotiate contracts, secure sponsorships, and provide strategic career management to ensure our athletes get the best opportunities in and out of their sport.</p>
            </ScrollReveal>
          </div>
        </div>

        <div className="service-block">
          <div className="service-block__image">
            <img src="/images/ceo-portrait.webp" alt="Brand & Legacy" loading="lazy" />
          </div>
          <div className="service-block__content">
            <ScrollReveal><p className="eyebrow">02 — Brand</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h3 className="section-heading">YOUR BRAND,<br />YOUR LEGACY.</h3>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="body-text">Through media, sponsorships, and digital platforms, we shape the personal brands of our athletes, ensuring they make a lasting impact both in sports and in the world.</p>
            </ScrollReveal>
          </div>
        </div>

        <div className="service-block">
          <div className="service-block__image">
            <img src="/images/fifa-agent-license.jpg" alt="Legal Representation" loading="lazy" />
          </div>
          <div className="service-block__content">
            <ScrollReveal><p className="eyebrow">03 — Legal</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h3 className="section-heading">PROTECTING YOUR CAREER,<br />SECURING YOUR FUTURE.</h3>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="body-text">At VASE Sports, we ensure that every contract you sign is in your best interest. Our legal team carefully reviews every detail, negotiating better terms and protecting your rights.</p>
            </ScrollReveal>
          </div>
        </div>

        <div className="service-block">
          <div className="service-block__image">
            <img src="/images/u19-team.jpg" alt="Career Management" loading="lazy" />
          </div>
          <div className="service-block__content">
            <ScrollReveal><p className="eyebrow">04 — Career</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h3 className="section-heading">YOUR CAREER,<br />OUR STRATEGY.</h3>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="body-text">Success in sports goes beyond performance on the field. We provide long-term career planning, helping athletes build a lasting legacy through strategic moves, financial guidance, and post-career planning.</p>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* THINK MARQUEE */}
      <div className="think-marquee">
        <div className="think-marquee__track">
          <span>THINK SPORTS <strong>·</strong> THINK VASE <strong>·</strong></span>
          <span>THINK SPORTS <strong>·</strong> THINK VASE <strong>·</strong></span>
          <span>THINK SPORTS <strong>·</strong> THINK VASE <strong>·</strong></span>
          <span>THINK SPORTS <strong>·</strong> THINK VASE <strong>·</strong></span>
          <span>THINK SPORTS <strong>·</strong> THINK VASE <strong>·</strong></span>
        </div>
      </div>

      {/* JOIN CTA */}
      <section className="join-cta">
        <ScrollReveal>
          <p className="eyebrow" style={{ textAlign: 'center', marginBottom: '14px' }}>Ready?</p>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <h2 className="section-heading" style={{ textAlign: 'center', fontSize: 'clamp(2.2rem,5vw,4.5rem)', marginBottom: '28px' }}>
            JOIN THE VASE FAMILY
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={160}>
          <Link to="/contact" className="btn btn-primary">Get Represented</Link>
        </ScrollReveal>
      </section>
    </>
  );
};

export default About;
