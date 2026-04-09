import { useEffect } from "react";
import "../../css/shared/SlideMenu.css";

const SlideMenu = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isOpen ? "hidden" : previousOverflow || "";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`slide-menu-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`slide-menu-panel ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <button
          type="button"
          className="slide-menu-close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <i className="ri-close-line" />
        </button>
        <div className="slide-menu-content">{children}</div>
      </aside>
    </>
  );
};

export default SlideMenu;
