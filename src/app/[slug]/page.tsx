import Link from "next/link";
import { notFound } from "next/navigation";
import brandingProjects from "@/data/brandingProjects.json";

export function generateStaticParams() {
  return brandingProjects
    .filter(
      (p) =>
        p.slug !== "the-red-balloons-mystery-campaign" && p.slug !== "dear-body"
    )
    .map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = brandingProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div style={{ maxWidth: 1220, margin: "0 auto", padding: "48px 24px 100px" }}>
      <div style={{ marginBottom: 32 }}>
        <Link href="/branding" className="gmh-pill-btn" style={{ padding: "10px 18px", fontSize: 11 }}>
          ← Back to Branding
        </Link>
        <div style={{ marginTop: 22 }}>
          <span className="gmh-eyebrow">
            <i className="gmh-eyebrow__dot" aria-hidden="true" />
            {project.categories.join(" · ")}
          </span>
          <h1
            style={{
              marginTop: 10,
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px, 3.6vw, 46px)",
              textTransform: "uppercase",
            }}
          >
            {project.title}
          </h1>
        </div>
      </div>

      <img
        src={project.img}
        alt={project.title}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      />
    </div>
  );
}
