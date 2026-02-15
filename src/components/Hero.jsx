import { CoffeeIcon } from "./Icons";

export function Hero() {
  return (
    <section
      id="home"
      className="hero-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FAF7F2 0%, #F0EBE3 50%, #EDE8E0 100%)",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(166,124,82,0.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(166,124,82,0.06)",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 700, padding: "0 24px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(166,124,82,0.12)",
            padding: "8px 20px",
            borderRadius: 50,
            marginBottom: 32,
          }}
        >
          <CoffeeIcon />
          <span
            style={{
              color: "#A67C52",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Craft Coffee & Fresh Pastries
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: "clamp(40px, 7vw, 72px)",
            color: "#2d1f14",
            fontWeight: 700,
            lineHeight: 1.1,
            margin: "0 0 24px",
          }}
        >
          Where Every Cup
          <br />
          <span style={{ color: "#A67C52" }}>Tells a Story</span>
        </h1>

        <p
          style={{
            color: "#5c4f42",
            fontSize: 18,
            lineHeight: 1.7,
            margin: "0 0 40px",
            maxWidth: 520,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Specialty coffee roasted in-house, pastries baked fresh at dawn, and a
          space designed for lingering.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#menu"
            style={{
            background: "#A67C52",
            color: "#FAF7F2",
              padding: "16px 36px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: 0.5,
            }}
          >
            View Our Menu
          </a>
          <a
            href="#contact"
            style={{
              border: "2px solid rgba(166,124,82,0.5)",
              color: "#A67C52",
              padding: "16px 36px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 15,
              letterSpacing: 0.5,
            }}
          >
            Find Us
          </a>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            justifyContent: "center",
            marginTop: 64,
            flexWrap: "wrap",
          }}
        >
          {[
            { n: "4.9", l: "Google Rating" },
            { n: "2018", l: "Est." },
            { n: "100%", l: "Specialty Grade" },
          ].map((s) => (
            <div key={s.l}>
              <div
                style={{
                  color: "#2d1f14",
                  fontSize: 28,
                  fontWeight: 700,
                  fontFamily: "'Georgia', serif",
                }}
              >
                {s.n}
              </div>
              <div
                style={{
                  color: "#6b5b4a",
                  fontSize: 12,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
