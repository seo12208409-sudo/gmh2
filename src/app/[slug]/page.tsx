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
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 20px 100px" }}>
      <div style={{ marginBottom: 24 }}>
        <Link
          href="/branding"
          style={{
            color: "#adadad",
            fontSize: 12,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          ← Back to Branding
        </Link>
        <h1
          style={{
            marginTop: 14,
            fontSize: "clamp(24px, 3vw, 40px)",
            textTransform: "uppercase",
          }}
        >
          {project.title}
        </h1>
        <p style={{ color: "#a9a9a9", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 8 }}>
          {project.categories.join(" · ")}
        </p>
      </div>

      <img
        src={project.img}
        alt={project.title}
        style={{ width: "100%", height: "auto", display: "block", borderRadius: 8 }}
      />
    </div>
  );
}
