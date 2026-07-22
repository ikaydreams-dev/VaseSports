import { useEffect, useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import './Contact.css';

const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        setFormSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        btn.textContent = 'Submit Application';
        btn.disabled = false;
        alert('Something went wrong. Please try again or email us directly at thevasesports@gmail.com');
      }
    } catch (err) {
      btn.textContent = 'Submit Application';
      btn.disabled = false;
      alert('Network error. Please try again.');
    }
  };

  return (
    <>
      {/* CONTACT HERO */}
      <section className="contact-hero">
        <div className="container">
          <div>
            <p className="eyebrow" style={{ marginBottom: '16px' }}>Get Represented</p>
            <h1 className="display-heading">YOUR JOURNEY,<br />OUR COMMITMENT.</h1>
          </div>
          <p className="contact-hero__sub">
            Are you ready to take your career to the next level? Whether you're an aspiring athlete, a rising star, or a seasoned pro, VASE Sports is here to guide, support, and push you to new heights. Let's build your legacy together.
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="form-section">
        <div className="container">
          {!formSubmitted ? (
            <div id="formWrapper">
              <form
                id="representationForm"
                action={`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID || 'YOUR_FORM_ID'}`}
                method="POST"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="_replyto" value="thevasesports@gmail.com" />
                <input type="hidden" name="_subject" value="New Athlete Application — Vase Sports" />
                <input type="text" name="_gotcha" style={{ display: 'none' }} />

                <div className="form-grid">
                  <p className="form-section-label">Personal Information</p>

                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input type="text" id="firstName" name="firstName" placeholder="e.g. Kwame" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input type="text" id="lastName" name="lastName" placeholder="e.g. Mensah" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="otherNames">Other Name(s)</label>
                    <input type="text" id="otherNames" name="otherNames" placeholder="Middle or other names" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="age">Age *</label>
                    <input type="number" id="age" name="age" placeholder="e.g. 22" min="14" max="50" required />
                  </div>

                  <div className="form-group form-grid--full">
                    <label>Phone Number *</label>
                    <div className="phone-row">
                      <input type="text" name="countryCode" placeholder="+233" />
                      <input type="tel" name="phone" placeholder="27 598 7137" required />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" placeholder="you@example.com" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="country">Country of Residence *</label>
                    <input type="text" id="country" name="country" placeholder="e.g. Ghana" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="city">City of Residence *</label>
                    <input type="text" id="city" name="city" placeholder="e.g. Accra" required />
                  </div>

                  <hr className="form-divider" />
                  <p className="form-section-label">Athletic Profile</p>

                  <div className="form-group">
                    <label htmlFor="sport">Sport *</label>
                    <select id="sport" name="sport" required>
                      <option value="" disabled defaultValue>Select your sport</option>
                      <option value="Football">Football</option>
                      <option value="Basketball">Basketball</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="height">Height (ft)</label>
                    <input type="text" id="height" name="height" placeholder="e.g. 5'11&quot;" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="preferredFoot">Preferred Foot (Football Only)</label>
                    <select id="preferredFoot" name="preferredFoot">
                      <option value="" disabled defaultValue>Select preferred foot</option>
                      <option value="Right">Right</option>
                      <option value="Left">Left</option>
                      <option value="Both">Both</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="position">Position *</label>
                    <input type="text" id="position" name="position" placeholder="e.g. Midfielder, Point Guard" required />
                  </div>

                  <div className="form-group form-grid--full">
                    <label htmlFor="team">Current Team</label>
                    <input type="text" id="team" name="team" placeholder="e.g. Accra Lions FC" />
                  </div>

                  <hr className="form-divider" />
                  <p className="form-section-label">Media</p>

                  <div className="form-group form-grid--full">
                    <label htmlFor="highlightLink">Highlight Video Link</label>
                    <input type="url" id="highlightLink" name="highlightLink" placeholder="https://youtube.com/..." />
                  </div>

                  <div className="form-group form-grid--full">
                    <label htmlFor="photoLink">Full Body Picture (Google Drive Link)</label>
                    <input type="url" id="photoLink" name="photoLink" placeholder="https://drive.google.com/..." />
                  </div>

                  <div className="form-submit">
                    <button type="submit" className="btn btn-primary">
                      Submit Application{' '}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="form-success">
              <div className="form-success__icon">&#10003;</div>
              <h3>APPLICATION RECEIVED</h3>
              <p>Thank you for reaching out. The Vase Sports team will review your application and be in touch shortly. Let's build something great together.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Contact;
