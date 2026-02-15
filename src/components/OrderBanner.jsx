export function OrderBanner() {
  return (
    <section
      id="order"
      style={{
        background: "#A67C52",
        padding: "64px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: 36,
            color: "#2d1f14",
            margin: "0 0 16px",
            fontWeight: 700,
          }}
        >
          Skip the Line
        </h2>
        <p style={{ color: "#3d2b1a", fontSize: 17, marginBottom: 32 }}>
          Order ahead for pickup and have your coffee ready when you walk in.
        </p>
        <a
          href="#"
          style={{
            display: "inline-block",
            background: "#2d1f14",
            color: "#FAF7F2",
            padding: "16px 40px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: 0.5,
          }}
        >
          Order Now
        </a>
      </div>
    </section>
  );
}
