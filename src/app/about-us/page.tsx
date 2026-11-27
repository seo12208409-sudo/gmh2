import Link from "next/link";
import "@/styles/about.css";

const SERVICES_LEFT = [
  { title: "Branding", desc: "Brand strategy, positioning, identity, colours and typography — the foundation every other piece of your marketing is built on." },
  { title: "Campaign", desc: "Launch and promotional campaigns: the big idea, the creatives and Meta & Google ads, planned around leads and sales." },
  { title: "Event Design", desc: "Stage backdrops, standees, invites, signage and social creatives for launches, expos and brand events." },
  { title: "Logo", desc: "Original logo design with concepts, refinements and every file you need for print, signage and digital." },
  { title: "Packaging", desc: "Labels, boxes and pouches that stand out on the shelf and are ready for print and production." },
  { title: "Presentation", desc: "Pitch decks, company profiles and sales presentations that explain clearly and look premium." },
];

const SERVICES_RIGHT = [
  { title: "Publication", desc: "Brochures, catalogues, magazines and annual reports with clean, readable editorial layouts." },
  { title: "Social Media Growth", desc: "Content calendars, reels, carousels and page management on Instagram and Facebook, with monthly reports." },
  { title: "UI/UX", desc: "App and website interfaces designed around your users — research, wireframes, flows and polished screens." },
  { title: "Video Production", desc: "Reels, ad films, brand films and walkthroughs — shot, edited and colour graded for every platform." },
  { title: "SEO", desc: "Technical SEO, local SEO and Google Business Profile so customers in Ahmedabad find you first." },
  { title: "Website", desc: "Fast, mobile-first websites and landing pages built to turn visitors into enquiries." },
];

const TEAM = [
  {
    name: "Yash Jain",
    role: "Creative Head",
    color: "#f48344",
    img: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00055.webp",
    hover: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00061.webp",
  },
  {
    name: "Dhruv Ravariya",
    role: "Strategist",
    color: "#ae4e9d",
    img: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00103.webp",
    hover: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00111.webp",
  },
  {
    name: "Ravi Sankaliya",
    role: "Video Editor",
    color: "#e31e26",
    img: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00051.webp",
    hover: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00042.jpg",
  },
  {
    name: "Akshar Patel",
    role: "Social Media Manager",
    color: "#f9d84b",
    img: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00027.jpg",
    hover: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00038-scaled.webp",
  },
  {
    name: "Jimit Dodiya",
    role: "Business Development Executive",
    color: "#6e2576",
    img: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00132.webp",
    hover: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00133.jpg",
  },
  {
    name: "Jeet Dave",
    role: "Cinematographer",
    color: "#f2673d",
    img: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00077.webp",
    hover: "https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00070.jpg",
  },
];

export default function AboutUsPage() {
  return (
    <div className="gmh-ab">
      <h1 className="gmh-ab__sr">
        About Gradient Media House — creative and marketing agency in Ahmedabad
      </h1>

      <div className="gmh-ab__hero">
        <img
          src="https://gradientmediahouse.in/wp-content/uploads/2025/08/EL-Post-1.webp"
          alt="The Gradient Media House team"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <section className="gmh-ab__founder" aria-label="Our founder">
        <div className="gmh-ab__narrow">
          <p className="gmh-ab__intro">
            Founder &amp; Creative Director, Ghanshyam Panchal, built Gradient Media House around one simple mantra — Attention, Benefit, Creativity, Desire — to help Indian brands look sharper, speak clearer and grow faster.
          </p>
          <img
            className="gmh-ab__fphoto"
            src="https://gradientmediahouse.in/wp-content/uploads/2026/11/KGP00025.webp"
            alt="Ghanshyam Panchal, Founder & Creative Director"
            loading="lazy"
          />
          <p className="gmh-ab__quote">
            “Every brand has a colour of its own. My job is to find it, make it impossible to ignore, and turn that attention into real growth for the people who built it.”
          </p>
          <p className="gmh-ab__fname">
            <b>Ghanshyam Panchal</b> · Founder &amp; Creative Director
          </p>
          <Link className="gmh-ab__btn" href="/contact">
            About Ghanshyam Panchal
          </Link>
        </div>
      </section>

      <section className="gmh-ab__services" id="our-services" aria-labelledby="gmh-ab-services">
        <div className="gmh-ab__wrap">
          <h2 id="gmh-ab-services">Our Services</h2>
          <div className="gmh-ab__acc">
            <div>
              {SERVICES_LEFT.map((s) => (
                <details key={s.title}>
                  <summary>{s.title}</summary>
                  <p>{s.desc}</p>
                </details>
              ))}
            </div>
            <div>
              {SERVICES_RIGHT.map((s) => (
                <details key={s.title}>
                  <summary>{s.title}</summary>
                  <p>{s.desc}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gmh-ab__logos" aria-label="Our clients">
        <h2 className="gmh-ab__sr">Our clients</h2>
        <img
          src="/images/client-logos-grid.jpg"
          className="gmh-ab__logosimg"
          alt="Clients of Gradient Media House"
          loading="lazy"
        />
      </section>

      <div className="gmh-ab__wrap">
        <section className="gmh-ab__box" aria-labelledby="gmh-ab-work">
          <h2 id="gmh-ab-work">
            Work
            <br />
            With Us
          </h2>
          <div>
            <p>
              Have a brand, launch or campaign in mind? Share a few details and your brief — our team will get back to you within one working day.
            </p>
            <Link className="gmh-ab__btn" href="/contact">
              Share your brief <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>

      <section className="gmh-ab__team" aria-labelledby="gmh-ab-team">
        <div className="gmh-ab__wrap">
          <div className="gmh-ab__thead">
            <h2 id="gmh-ab-team">Our Team</h2>
            <p>
              Designers, filmmakers, writers and marketers — different skills, one gradient. Everything we make starts with a clear idea and ends with work you can measure: brands that look sharper, speak clearer and grow faster.
            </p>
          </div>

          <div className="gmh-ab__grid">
            {TEAM.map((m) => (
              <figure key={m.name} className="gmh-ab__m">
                <div className="gmh-ab__ph" style={{ ["--cat" as string]: m.color }}>
                  <img src={m.img} alt={`${m.name}, ${m.role}`} loading="lazy" />
                  <img className="is-hover" src={m.hover} alt="" aria-hidden="true" loading="lazy" />
                  <div className="gmh-ab__glow" aria-hidden="true" />
                </div>
                <figcaption>
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className="gmh-ab__wrap" style={{ paddingTop: 70 }}>
        <section className="gmh-ab__box" style={{ marginBottom: 0 }} aria-labelledby="gmh-ab-join">
          <h2 id="gmh-ab-join">Join Us</h2>
          <div>
            <p>
              Curious, creative and ready to make brands move? We are always happy to meet good designers, editors, writers and marketers — take a look at our open positions.
            </p>
            <Link className="gmh-ab__btn" href="/contact">
              See open positions <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
