import { useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import './CEO.css';

const CEO = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* CEO HERO */}
      <section className="ceo-hero">
        <div className="container">
          <p className="eyebrow">Leadership</p>
          <h1 className="display-heading">MEET THE<br />GAME CHANGER</h1>
        </div>
      </section>

      {/* CEO FEATURE IMAGE */}
      <div className="ceo-feature-image">
        <img src="/images/ceo-portrait.webp" alt="CEO of Vase Sports" />
      </div>

      {/* BIO SECTION */}
      <section className="bio-section section">
        <div className="container">
          <div className="bio__main">
            <ScrollReveal>
              <p className="eyebrow" style={{ marginBottom: '14px' }}>The Story</p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <h2 className="section-heading" style={{ marginBottom: '36px' }}>
                DRIVEN BY PASSION,<br />DEFINED BY EXCELLENCE.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <p className="bio__text">
                Born and raised in Takoradi, my passion for sports took root at an early age, shaped by my father's dedication to nurturing young talent. He founded the Talent Development program in the Apremdo community, providing children with structured opportunities to grow in the sport of their choice.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={160}>
              <p className="bio__text">
                This initiative was about more than just playing. It combined education with sports, instilled discipline, and opened doors for young athletes to thrive both on and off the field. Witnessing their transformation fueled my own drive to make a lasting impact in the world of sports.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bio__blockquote">
                <p>"Since then I've carried that mission in my heart—the belief that sports can be a powerful tool for change. I've always known that I wanted to do more than just be a part of the game. I want to help shape futures."</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={220}>
              <p className="bio__text">
                That's why I founded Vase Sports. It is my way of giving back and building something meaningful for the next generation. Through Vase Sports, my goal is to support young athletes, especially those with limited resources, by connecting them to the right opportunities, mentorship, and platforms to showcase their talent.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={240}>
              <p className="bio__text">
                This isn't just a career path for me. It's a calling. I'm committed to creating a system where talent is nurtured, dreams are supported, and potential is never wasted.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={260}>
              <img
                src="/images/fifa-agent-license.jpg"
                alt="FIFA Agent License"
                loading="lazy"
                style={{ width: '100%', maxWidth: '400px', display: 'block', marginTop: '8px' }}
              />
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="bio__sidebar">
            <ScrollReveal>
              <img
                className="bio__photo"
                src="/images/ceo-portrait.webp"
                alt="CEO of Vase Sports"
                loading="lazy"
              />
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="bio__card">
                <p className="bio__card-title">Education & Certification</p>
                <p className="bio__card-text">
                  A proud graduate of the University of Ghana, with additional academic experience from the Université de Caen in France. Licensed FIFA agent with expertise in sports management and athlete representation.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={160}>
              <div className="bio__card">
                <p className="bio__card-title">Mission</p>
                <p className="bio__card-text">
                  At Vase Sports, we go beyond the game. Our mission is to develop not just elite athletes, but well-rounded individuals prepared for success on and off the field. We don't just sign athletes—we shape legacies.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default CEO;
