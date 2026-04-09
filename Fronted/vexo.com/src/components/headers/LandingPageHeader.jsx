import "../../css/headers/LandingPageHeader.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import SlideMenu from "../navigation/SlideMenu.jsx";

const LandingPageHeader = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-page-header">
      <div className="brand-name">
        <h1>
          V<span>E</span>XO
        </h1>
      </div>

      <div className="right-header-content">
        <div className="pages">
          <p className="hover-underline">How to use</p>
          <p className="hover-underline">Features</p>
          <p className="hover-underline">Pricing</p>
        </div>

        <div className="getstarted">
          <button type="button" className="get-started" onClick={() => navigate("/signup")}>
            Get Started
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <i className="ri-menu-5-line"></i>
          </button>
        </div>
      </div>

      <SlideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)}>
        <div className="menu-pages">
          <p onClick={() => setMenuOpen(false)}>How to use</p>
          <p onClick={() => setMenuOpen(false)}>Features</p>
          <p onClick={() => setMenuOpen(false)}>Pricing</p>
        </div>
        <button type="button" className="get-started" onClick={() => navigate("/signup")}>
          Get Started
        </button>
      </SlideMenu>
    </div>
  );
};

export default LandingPageHeader;
