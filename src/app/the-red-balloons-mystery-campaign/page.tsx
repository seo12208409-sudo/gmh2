import Link from "next/link";
import mediaItems from "@/data/redBalloonMedia.json";

export default function RedBalloonPage() {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 20px 100px" }}>
      <div style={{ marginBottom: 24 }}>
        <Link href="/branding" style={{ color: "#adadad", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.14em" }}>
          ← Back to Branding
        </Link>
        <h1 style={{ marginTop: 14, fontSize: "clamp(24px, 3vw, 40px)", textTransform: "uppercase" }}>
          The Red Balloon Mystery Campaign
        </h1>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {mediaItems.map((item, idx) =>
          item.type === "video" ? (
            <video
              key={idx}
              src={item.url}
              controls
              playsInline
              preload="none"
              style={{ width: "100%", borderRadius: 8, background: "#0d0d10" }}
            />
          ) : (
            <img
              key={idx}
              src={item.url}
              alt={`The Red Balloon Mystery Campaign slide ${idx + 1}`}
              loading={idx < 2 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={idx === 0 ? "high" : "auto"}
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 8 }}
            />
          )
        )}
      </div>
    </div>
  );
}
