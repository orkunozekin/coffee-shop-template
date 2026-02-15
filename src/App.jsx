import { useState, useEffect } from "react";
import {
  Navbar,
  Hero,
  Menu,
  About,
  Reviews,
  Contact,
  OrderBanner,
  Footer,
} from "./components";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    ["home", "menu", "about", "reviews", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        margin: 0,
        padding: 0,
        background: "#FAF7F2",
        color: "#2d1f14",
        overflowX: "hidden",
      }}
    >
      <Navbar activeSection={activeSection} />
      <Hero />
      <Menu />
      <About />
      <Reviews />
      <OrderBanner />
      <Contact />
      <Footer />
    </div>
  );
}
