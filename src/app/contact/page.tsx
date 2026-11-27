"use client";

import { FormEvent, useState } from "react";
import "@/styles/contact.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div>
      <section className="gmh-contact">
        <div className="gmh-contact__top">
          <div className="gmh-contact__left">
            <span className="gmh-eyebrow">
              <i className="gmh-eyebrow__dot" aria-hidden="true" />
              Start A Conversation
            </span>
            <h1 className="gmh-contact__title">
              We Love <span className="gmh-gradient-text">Challenges!</span>
            </h1>
            <p className="gmh-contact__subtitle">
              Got a brand challenge? An idea? Or just curious? We’re all ears and ready to help.
            </p>

            <form className="gmh-contact__form" onSubmit={handleSubmit}>
              <div className="gmh-contact__field">
                <input
                  type="text"
                  name="name"
                  className="gmh-contact__input"
                  placeholder="Your Full Name"
                  required
                />
              </div>
              <div className="gmh-contact__field gmh-contact__field--half">
                <input
                  type="email"
                  name="email"
                  className="gmh-contact__input"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div className="gmh-contact__field gmh-contact__field--half">
                <input
                  type="text"
                  name="phone"
                  className="gmh-contact__input"
                  placeholder="Your Phone Number"
                  required
                />
              </div>
              <div className="gmh-contact__field">
                <input
                  type="text"
                  name="subject"
                  className="gmh-contact__input"
                  placeholder="Write Subject"
                />
              </div>
              <div className="gmh-contact__field">
                <textarea
                  name="message"
                  rows={4}
                  className="gmh-contact__textarea"
                  placeholder="Your Message"
                />
              </div>
              <div className="gmh-contact__field">
                <button type="submit" className="gmh-pill-btn gmh-contact__submit">
                  Send Request <span aria-hidden="true">→</span>
                </button>
              </div>
              {submitted && (
                <p className="gmh-contact__status">
                  Thank you! Your message has been received. Our team will get back to you within one working day.
                </p>
              )}
            </form>
          </div>

          <div className="gmh-contact__right">
            <span className="gmh-eyebrow">
              <i className="gmh-eyebrow__dot" aria-hidden="true" />
              Studio Desk
            </span>
            <h2 className="gmh-contact__title">Contact Our Creative Team</h2>
            <ul className="gmh-contact__info-list">
              <li>
                <a href="tel:+918530319495">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 85303 19495</span>
                </a>
              </li>
              <li>
                <a href="mailto:connect@gradientmediahouse.in">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>connect@gradientmediahouse.in</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/YvH1wic1cbw32b1r7"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    912, The Capital 2, Science City Rd, Sola, Ahmedabad, Gujarat 380060
                  </span>
                </a>
              </li>
            </ul>

            <div className="gmh-contact__socials">
              <a
                href="https://www.instagram.com/gradientmediahouse/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/gradient-media-house/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="gmh-contact__map-wrap">
          <iframe
            loading="lazy"
            className="gmh-contact__map"
            src="https://maps.google.com/maps?q=Gradient%20media%20house&t=m&z=12&output=embed&iwloc=near"
            title="Gradient media house"
            aria-label="Gradient media house"
          />
        </div>
      </section>

      <div className="gmh-contact__join-outer">
        <div className="gmh-contact__join">
          <div className="gmh-contact__join-left">
            <h2>Join Us</h2>
          </div>
          <div className="gmh-contact__join-right">
            <p>
              Our team is a wonderful mosaic of insightful leaders, imaginative creators, and meticulous planners, all spiced up with a few wonderfully eccentric minds. Each member brings their own unique talents and perspectives, helping us turn imaginative ideas into stunning achievements. Join us as we take everyday concepts and turn them into something truly spectacular.
            </p>
            <a
              className="gmh-pill-btn"
              href="https://forms.gle/HGDCjjrt3JBfHAS66"
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              Apply Now <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
