import { useState } from "react";
import { menuData } from "../data/menuData";

export function Menu() {
  const [activeTab, setActiveTab] = useState("Coffee");
  const categories = Object.keys(menuData);

  return (
    <section id="menu" style={{ background: "#F5E6D3", padding: "100px 24px" }}>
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
            Our Menu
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
            Crafted With Care
          </h2>
          <p style={{ color: "#6b5b4a", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            Every item on our menu is made with love, from locally sourced ingredients
            wherever possible.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginBottom: 48,
            flexWrap: "wrap",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                padding: "12px 28px",
                borderRadius: 50,
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: 0.5,
                background: activeTab === cat ? "#2d1f14" : "rgba(45,31,20,0.08)",
                color: activeTab === cat ? "#F5E6D3" : "#6b5b4a",
                transition: "all 0.25s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {menuData[activeTab].map((item, i) => (
            <div
              key={item.name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 24px",
                background: i % 2 === 0 ? "rgba(255,255,255,0.6)" : "transparent",
                borderRadius: 10,
                transition: "background 0.2s",
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                  <span
                    style={{
                      fontFamily: "'Georgia', serif",
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#2d1f14",
                    }}
                  >
                    {item.name}
                  </span>
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#C19A6B",
                        background: "rgba(193,154,107,0.15)",
                        padding: "3px 10px",
                        borderRadius: 50,
                        letterSpacing: 0.5,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span style={{ color: "#8a7560", fontSize: 14 }}>{item.desc}</span>
              </div>
              <span
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#2d1f14",
                  marginLeft: 24,
                }}
              >
                ${item.price}
              </span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <p style={{ color: "#8a7560", fontSize: 13, fontStyle: "italic" }}>
            Oat, almond, and coconut milk available · Ask about our seasonal specials
          </p>
        </div>
      </div>
    </section>
  );
}
