import { useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import './Projects.css';

const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="projects-hero">
        <p className="eyebrow" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }}>Our Work</p>
        <h1 className="display-heading">GIVING BACK<br />THROUGH SPORTS</h1>
        <p>Every project we take on is a commitment to the next generation of athletes. Here's what we've been building.</p>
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

      {/* PROJECTS GRID */}
      <section className="projects-section">
        <div className="container">
          <div>
            <ScrollReveal><p className="eyebrow">All Projects</p></ScrollReveal>
            <ScrollReveal delay={80}>
              <h2 className="section-heading">WHAT WE'VE<br />BEEN BUILDING</h2>
            </ScrollReveal>
          </div>

          <div className="projects-grid">
            <ScrollReveal>
              <article className="project-card">
                <div className="project-card__image">
                  <img src="/images/team-photo.webp" alt="Prestige Football League" loading="lazy" />
                  <span className="project-card__category">Football</span>
                </div>
                <div className="project-card__body">
                  <p className="project-card__date">September 13, 2025 · Accra, Ghana</p>
                  <h3 className="project-card__title">PRESTIGE FOOTBALL LEAGUE</h3>
                  <p className="project-card__desc">Ghana's premier youth football showcase — scouting, branding, and pathway support for the next generation of football stars.</p>
                  <span className="project-card__cta">
                    Read More{' '}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <article className="project-card">
                <div className="project-card__image">
                  <img src="/images/ceo-portrait.webp" alt="HoopRave 2025" loading="lazy" />
                  <span className="project-card__category">Basketball</span>
                </div>
                <div className="project-card__body">
                  <p className="project-card__date">April 10–12, 2025 · Bukom Boxing Arena</p>
                  <h3 className="project-card__title">HOOPRAVE 2025</h3>
                  <p className="project-card__desc">A high school basketball festival fusing basketball, entertainment, and culture at the Bukom Boxing Arena. 42 teams. 2 champions. One historic moment.</p>
                  <span className="project-card__cta">
                    Read More{' '}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <article className="project-card">
                <div className="project-card__image">
                  <img src="/images/u19-team.jpg" alt="U19 European Scouting Tournament" loading="lazy" style={{ objectPosition: 'center 30%' }} />
                  <span className="project-card__category">Scouting</span>
                </div>
                <div className="project-card__body">
                  <p className="project-card__date">Takoradi, Ghana</p>
                  <h3 className="project-card__title">U19 EUROPEAN SCOUTING TOURNAMENT</h3>
                  <p className="project-card__desc">Raw talent, fierce competition, and moments that will shape futures. Vase Sports and Nsoromma Football Development brought European scouts to Takoradi.</p>
                  <span className="project-card__cta">
                    Read More{' '}
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
