import Link from "next/link";
import mediaItems from "@/data/redBalloonMedia.json";

export default function RedBalloonPage() {
  return (
    <div style={{ maxWidth: 1220, margin: "0 auto", padding: "48px 24px 100px" }}>
      <div style={{ marginBottom: 32 }}>
        <Link href="/branding" className="gmh-pill-btn" style={{ padding: "10px 18px", fontSize: 11 }}>
          ← Back to Branding
        </Link>
        <div style={{ marginTop: 22 }}>
          <span className="gmh-eyebrow">
            <i className="gmh-eyebrow__dot" aria-hidden="true" />
            Case Study · Campaign &amp; Video Production
          </span>
          <h1
            style={{
              marginTop: 10,
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px, 3.6vw, 46px)",
              textTransform: "uppercase",
            }}
          >
            The Red Balloon Mystery Campaign
          </h1>
        </div>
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
              style={{
                width: "100%",
                borderRadius: 16,
                background: "#0c0c10",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
          ) : (
            <img
              key={idx}
              src={item.url}
              alt={`The Red Balloon Mystery Campaign slide ${idx + 1}`}
              loading={idx < 2 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={idx === 0 ? "high" : "auto"}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            />
          )
        )}
      </div>
    </div>
  );
}
