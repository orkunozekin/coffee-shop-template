import { MapPinIcon, ClockIcon, PhoneIcon } from "./Icons";

export function Contact() {
  return (
    <section id="contact" style={{ background: "#EDE8E0", padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span
            style={{
              color: "#A67C52",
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
              color: "#2d1f14",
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
            background: "rgba(255,255,255,0.6)",
            borderRadius: 16,
            padding: 32,
            border: "1px solid rgba(45,31,20,0.08)",
            }}
          >
            <div style={{ color: "#A67C52", marginBottom: 16 }}>
              <MapPinIcon />
            </div>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                color: "#2d1f14",
                fontSize: 20,
                margin: "0 0 12px",
              }}
            >
              Location
            </h3>
            <p style={{ color: "#5c4f42", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              742 Evergreen Terrace
              <br />
              Portland, OR 97205
            </p>
          </div>

          <div
            style={{
            background: "rgba(255,255,255,0.6)",
            borderRadius: 16,
            padding: 32,
            border: "1px solid rgba(45,31,20,0.08)",
            }}
          >
            <div style={{ color: "#A67C52", marginBottom: 16 }}>
              <ClockIcon />
            </div>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                color: "#2d1f14",
                fontSize: 20,
                margin: "0 0 12px",
              }}
            >
              Hours
            </h3>
            <p style={{ color: "#5c4f42", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              Mon – Fri: 6:30am – 6pm
              <br />
              Sat – Sun: 7:30am – 5pm
            </p>
          </div>

          <div
            style={{
            background: "rgba(255,255,255,0.6)",
            borderRadius: 16,
            padding: 32,
            border: "1px solid rgba(45,31,20,0.08)",
            }}
          >
            <div style={{ color: "#A67C52", marginBottom: 16 }}>
              <PhoneIcon />
            </div>
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                color: "#2d1f14",
                fontSize: 20,
                margin: "0 0 12px",
              }}
            >
              Contact
            </h3>
            <p style={{ color: "#5c4f42", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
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
            background: "linear-gradient(135deg, #E0D9CF, #D5CFC4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(45,31,20,0.1)",
          }}
        >
          <span style={{ color: "#6b5b4a", fontSize: 14, letterSpacing: 1 }}>
            GOOGLE MAPS EMBED HERE
          </span>
        </div>
      </div>
    </section>
  );
}
