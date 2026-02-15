import { reviews } from "../data/reviews";
import { StarIcon } from "./Icons";

export function Reviews() {
  return (
    <section id="reviews" style={{ background: "#F5E6D3", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span
            style={{
              color: "#C19A6B",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Reviews
          </span>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: 42,
              color: "#2d1f14",
              margin: "12px 0 16px",
              fontWeight: 700,
            }}
          >
            What People Are Saying
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {reviews.map((r) => (
            <div
              key={r.name}
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: 32,
                boxShadow: "0 2px 20px rgba(45,31,20,0.06)",
              }}
            >
              <div style={{ display: "flex", gap: 2, marginBottom: 16, color: "#C19A6B" }}>
                {[...Array(r.rating)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p
                style={{
                  color: "#4a3a2a",
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: "0 0 20px",
                  fontStyle: "italic",
                }}
              >
                "{r.text}"
              </p>
              <div style={{ color: "#2d1f14", fontWeight: 700, fontSize: 14 }}>
                {r.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
