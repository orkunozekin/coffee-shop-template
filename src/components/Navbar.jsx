import { useState, useEffect } from "react";
import { CoffeeIcon, MenuIcon, CloseIcon } from "./Icons";

const MOBILE_BREAKPOINT = 768;

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onEscape = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  const links = ["Home", "Menu", "About", "Reviews", "Contact"];

  const linkStyle = (l) => ({
    color: activeSection === l.toLowerCase() ? "#C19A6B" : "#F5E6D3",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    transition: "color 0.2s",
    borderBottom:
      activeSection === l.toLowerCase()
        ? "2px solid #C19A6B"
        : "2px solid transparent",
    paddingBottom: 4,
  });

  const orderButtonStyle = {
    background: "#C19A6B",
    color: "#1a1a1a",
    padding: "10px 24px",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: "uppercase",
    transition: "all 0.2s",
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled || mobileOpen ? "rgba(36,28,21,0.97)" : "transparent",
        backdropFilter: scrolled || mobileOpen ? "blur(10px)" : "none",
        transition: "background 0.3s ease, backdrop-filter 0.3s ease",
        borderBottom: scrolled || mobileOpen ? "1px solid rgba(193,154,107,0.2)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <CoffeeIcon />
          <span
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#F5E6D3",
              letterSpacing: 1,
            }}
          >
            THE DAILY GRIND
          </span>
        </div>

        {/* Desktop nav */}
        <div
          style={{
            display: isMobile ? "none" : "flex",
            gap: 32,
            alignItems: "center",
          }}
        >
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={linkStyle(l)}>
              {l}
            </a>
          ))}
          <a href="#order" style={orderButtonStyle}>
            Order Online
          </a>
        </div>

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              padding: 0,
              border: "none",
              background: "transparent",
              color: "#F5E6D3",
              cursor: "pointer",
              borderRadius: 8,
              transition: "color 0.2s, background 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(193,154,107,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        )}
      </div>

      {/* Mobile collapsible menu */}
      <div
        style={{
          overflow: "hidden",
          maxHeight: mobileOpen ? 360 : 0,
          opacity: mobileOpen ? 1 : 0,
          transition: "max-height 0.35s ease, opacity 0.25s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            borderTop: "1px solid rgba(193,154,107,0.15)",
            paddingTop: 16,
          }}
        >
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={closeMenu}
              style={{
                ...linkStyle(l),
                display: "block",
                padding: "12px 0",
                borderBottom: "none",
                borderLeft:
                  activeSection === l.toLowerCase()
                    ? "3px solid #C19A6B"
                    : "3px solid transparent",
                paddingLeft: 12,
              }}
            >
              {l}
            </a>
          ))}
          <a
            href="#order"
            onClick={closeMenu}
            style={{
              ...orderButtonStyle,
              display: "block",
              textAlign: "center",
              padding: "14px 24px",
              marginTop: 8,
            }}
          >
            Order Online
          </a>
        </div>
      </div>
    </nav>
  );
}
