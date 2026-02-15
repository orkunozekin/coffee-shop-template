import { MapPinIcon, ClockIcon, PhoneIcon } from "./Icons";

export function Contact() {
  return (
    <section id="contact" style={{ background: "#2d1f14", padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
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
            Visit Us
          </span>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: 42,
              color: "#F5E6D3",
              margin: "12px 0 16px",
              fontWeight: 700,
            }}
          >
            Come Say Hello
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 32,
          }}
        >
          <div
            style={{
              background: "rgba(193,154,107,0.08)",
              borderRadius: 16,
              padding: 32,
              border: "1px solid rgba(193,154,107,0.12)",
            }}
          >
            <div style={{ color: "#C19A6B", marginBottom: 16 }}>
              <MapPinIcon />
            </div>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                color: "#F5E6D3",
                fontSize: 20,
                margin: "0 0 12px",
              }}
            >
              Location
            </h3>
            <p style={{ color: "#a89279", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              742 Evergreen Terrace
              <br />
              Portland, OR 97205
            </p>
          </div>

          <div
            style={{
              background: "rgba(193,154,107,0.08)",
              borderRadius: 16,
              padding: 32,
              border: "1px solid rgba(193,154,107,0.12)",
            }}
          >
            <div style={{ color: "#C19A6B", marginBottom: 16 }}>
              <ClockIcon />
            </div>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                color: "#F5E6D3",
                fontSize: 20,
                margin: "0 0 12px",
              }}
            >
              Hours
            </h3>
            <p style={{ color: "#a89279", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              Mon – Fri: 6:30am – 6pm
              <br />
              Sat – Sun: 7:30am – 5pm
            </p>
          </div>

          <div
            style={{
              background: "rgba(193,154,107,0.08)",
              borderRadius: 16,
              padding: 32,
              border: "1px solid rgba(193,154,107,0.12)",
            }}
          >
            <div style={{ color: "#C19A6B", marginBottom: 16 }}>
              <PhoneIcon />
            </div>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                color: "#F5E6D3",
                fontSize: 20,
                margin: "0 0 12px",
              }}
            >
              Contact
            </h3>
            <p style={{ color: "#a89279", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              (503) 555-0142
              <br />
              hello@thedailygrind.com
            </p>
          </div>
        </div>

        <div
          style={{
            marginTop: 48,
            borderRadius: 16,
            height: 240,
            background: "linear-gradient(135deg, #3d2b1a, #4a3525)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(193,154,107,0.12)",
          }}
        >
          <span style={{ color: "#8a7560", fontSize: 14, letterSpacing: 1 }}>
            GOOGLE MAPS EMBED HERE
          </span>
        </div>
      </div>
    </section>
  );
}
