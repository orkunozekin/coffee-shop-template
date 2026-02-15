import { CoffeeIcon, InstagramIcon } from "./Icons";

export function Footer() {
  return (
    <footer
      style={{
        background: "#1a1210",
        padding: "48px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            marginBottom: 24,
          }}
        >
          <a href="#" style={{ color: "#8a7560", transition: "color 0.2s" }}>
            <InstagramIcon />
          </a>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 16,
          }}
        >
          <CoffeeIcon />
          <span
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: 18,
              color: "#F5E6D3",
              letterSpacing: 1,
            }}
          >
            THE DAILY GRIND
          </span>
        </div>
        <p style={{ color: "#5a4a3a", fontSize: 13, margin: 0 }}>
          © 2026 The Daily Grind. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
