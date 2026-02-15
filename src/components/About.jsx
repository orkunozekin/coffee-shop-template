export function About() {
  return (
    <section id="about" style={{ background: "#EDE8E0", padding: "100px 24px" }}>
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          display: "flex",
          gap: 60,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1 1 320px", minWidth: 280 }}>
          <div
            style={{
              background: "linear-gradient(135deg, #E0D9CF, #D5CFC4)",
              borderRadius: 16,
              height: 420,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(45,31,20,0.1)",
            }}
          >
            <div style={{ fontSize: 64, marginBottom: 16, opacity: 0.6 }}>☕</div>
            <span style={{ color: "#6b5b4a", fontSize: 14, letterSpacing: 1 }}>
              YOUR PHOTO HERE
            </span>
          </div>
        </div>

        <div style={{ flex: "1 1 360px" }}>
          <span
            style={{
              color: "#A67C52",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Our Story
          </span>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: 38,
              color: "#2d1f14",
              margin: "12px 0 24px",
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Born From a Love of
            <br />
            Good Coffee
          </h2>
          <p
            style={{
              color: "#5c4f42",
              fontSize: 16,
              lineHeight: 1.8,
              marginBottom: 20,
            }}
          >
            The Daily Grind started in 2018 with a simple idea: serve exceptional
            coffee in a space that feels like home. We source our beans directly from
            farms in Colombia, Ethiopia, and Guatemala, and roast them right here in
            our shop.
          </p>
          <p
            style={{
              color: "#5c4f42",
              fontSize: 16,
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            Our pastries are baked fresh every morning by our head baker, using
            organic flour and real butter. No shortcuts, no compromises — just honest
            food made with care.
          </p>

          <div style={{ display: "flex", gap: 32 }}>
            {[
              { icon: "🌱", label: "Ethically Sourced" },
              { icon: "🏠", label: "Roasted In-House" },
              { icon: "🌾", label: "Baked Daily" },
            ].map((v) => (
              <div key={v.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{v.icon}</div>
                <div
                  style={{
                    color: "#A67C52",
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {v.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
