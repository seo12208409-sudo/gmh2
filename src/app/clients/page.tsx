import "@/styles/clients.css";

const FEATURED_LOGOS = [
  { src: "https://elevenofor.com/wp-content/uploads/2025/08/logos-png-01.png", alt: "True Value", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2024/06/logos-03.svg", alt: "Swati", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2024/06/logos-08.svg", alt: "CEPT University", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2026/10/HBK.png", alt: "The H. B. Kapadia New High School", large: false },
  { src: "https://elevenofor.com/wp-content/uploads/2024/06/logos-04.svg", alt: "Discoveryland", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2025/08/logos-png-06.png", alt: "D&C", large: false },
  { src: "https://elevenofor.com/wp-content/uploads/2025/08/logos-png-07.png", alt: "Alpha International School", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2025/08/logos-png-02.png", alt: "CCIS Green Campus", large: false },
  { src: "https://gradientmediahouse.in/wp-content/uploads/2026/10/Akash.png", alt: "Akash International School", large: false },
  { src: "https://gradientmediahouse.in/wp-content/uploads/2026/10/Vedant-SLIS.png", alt: "Vedant SLIS", large: false },
  { src: "https://gradientmediahouse.in/wp-content/uploads/2026/10/Vedant-International.png", alt: "Vedant International", large: false },
  { src: "https://gradientmediahouse.in/wp-content/uploads/2026/10/HBK-Kids.png", alt: "HBK Kids", large: false },
  { src: "https://gradientmediahouse.in/wp-content/uploads/2026/10/Nine-Kids.png", alt: "Nine Kids", large: false },
  { src: "https://elevenofor.com/wp-content/uploads/2024/06/logos-01.svg", alt: "IDCS", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2024/06/logos-05.svg", alt: "Client Logo", large: true },
  { src: "https://elevenofor.com/wp-content/uploads/2025/10/A-11-removebg-preview.png", alt: "Client Logo", large: true },
];

const GALLERY_LOGOS = [
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-06-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-01-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-03.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-05-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-08.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-04.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-07-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-02-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-05.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-01.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-19.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-04-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-17.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-18.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2025/08/logos-png-03-300x300.png",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-02.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-10.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-11.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-12.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-13.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-14.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-20.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-21.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-22.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-23.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-24.svg",
  "https://gradientmediahouse.in/wp-content/uploads/2024/06/logos-25.svg",
];

export default function ClientsPage() {
  return (
    <section className="gmh-clients">
      <div className="gmh-clients__head">
        <span className="gmh-eyebrow">
          <i className="gmh-eyebrow__dot" aria-hidden="true" />
          Partners In Growth
        </span>
        <h1 className="gmh-clients__title">
          Brands That <span className="gmh-gradient-text">Trust Us</span>
        </h1>
      </div>

      <div className="client-logos-section">
        <div className="client-logos">
          {FEATURED_LOGOS.map((logo, idx) => (
            <div key={idx} className={`logo-item${logo.large ? " is-large" : ""}`}>
              <img src={logo.src} alt={logo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="gmh-clients__gallery">
        {GALLERY_LOGOS.map((src, idx) => (
          <div key={idx} className="gmh-clients__gallery-item">
            <img src={src} alt={`Client ${idx + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
