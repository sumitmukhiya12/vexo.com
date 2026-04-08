// LandingPageHeader.jsx
import "../../css/headers/LandingPageHeader.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const LandingPageHeader = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-page-header">
      <div className="brand-name">
        <h1>V<span>E</span>XO</h1>
      </div>
      <div className="right-header-content">
        <div className="pages">
          <p className="hover-underline">How to use</p>
          <p className="hover-underline">Features</p>
          <p className="hover-underline">Pricing</p>
        </div>
        <div className="getstarted">
          <button className="get-started" onClick={() => navigate("/signup")}>
            Get Started
          </button>
          <i
            className="ri-menu-5-line"
            onClick={() => setMenuOpen(!menuOpen)}
          ></i>
        </div>
      </div>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <i
          className="ri-close-line menu-close"
          onClick={() => setMenuOpen(false)}
        ></i>
        <div className="menu-pages">
          <p onClick={() => setMenuOpen(false)}>How to use</p>
          <p onClick={() => setMenuOpen(false)}>Features</p>
          <p onClick={() => setMenuOpen(false)}>Pricing</p>
        </div>
        <button
          className="get-started"
          onClick={() => navigate("/signup")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingPageHeader;