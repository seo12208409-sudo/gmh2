import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/branding" },
  { label: "About Us", href: "/about-us" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="gmh-footer">
      <div className="gmh-footer__top">
        <div className="gmh-footer__top-inner">
          <div className="gmh-footer__brand">
            <img src="/images/logo-white.png" alt="Gradient Media House" loading="lazy" />
            <p className="gmh-footer__tagline">
              Ahmedabad&apos;s creative and growth studio crafting identity systems, campaigns, and films with a spectrum of bold ideas.
            </p>
          </div>

          <div className="gmh-footer__right">
            <h2 className="gmh-footer__heading">Reach Out Us</h2>

            <ul className="gmh-footer__inline-list">
              <li className="gmh-footer__item">
                <a href="tel:918530319495">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 85303 19495</span>
                </a>
              </li>
              <li className="gmh-footer__item">
                <a href="mailto:connect@gradientmediahouse.in">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>connect@gradientmediahouse.in</span>
                </a>
              </li>
            </ul>

            <ul className="gmh-footer__address-list">
              <li className="gmh-footer__item">
                <a
                  href="https://maps.app.goo.gl/YvH1wic1cbw32b1r7"
                  target="_blank"
                  rel="noopener noreferrer"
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

            <div className="gmh-footer__socials">
              <a
                href="https://www.instagram.com/gradientmediahouse/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gradient Media House on Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/gradient-media-house/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gradient Media House on LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="gmh-footer__bottom">
        <div className="gmh-footer__bottom-inner">
          <ul className="gmh-footer__links">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <h4 className="gmh-footer__copy">
            Copyrights @ 2026, All rights reserved. gradient media house.
          </h4>
        </div>
      </div>
    </footer>
  );
}
