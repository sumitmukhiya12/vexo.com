import "../css/pages/Dashboard.css";
import { useState, useEffect } from "react";

const Dashboard = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(true);          // for sidebar (not used here, but kept for consistency)
  const [mobileProjectOpen, setMobileProjectOpen] = useState(true); // for mobile menu

  // Sample projects (shared between sidebar and mobile menu)
  const [projects] = useState([
    { id: 1, name: "Summer Campaign", icon: "ri-video-line" },
    { id: 2, name: "Product Launch", icon: "ri-rocket-line" },
    { id: 3, name: "Social Media Clips", icon: "ri-instagram-line" },
    { id: 4, name: "YouTube Shorts", icon: "ri-youtube-line" },
    { id: 5, name: "TikTok Trends", icon: "ri-tiktok-line" },
    { id: 6, name: "Facebook Ads", icon: "ri-facebook-line" },
    { id: 7, name: "Twitter Promos", icon: "ri-twitter-line" },
    { id: 8, name: "LinkedIn Stories", icon: "ri-linkedin-line" },
    { id: 9, name: "Instagram Reels", icon: "ri-instagram-line" },
    { id: 10, name: "Podcast Clips", icon: "ri-mic-line" },
    { id: 11, name: "Webinar Snippets", icon: "ri-presentation-line" },
    { id: 12, name: "Event Highlights", icon: "ri-calendar-event-line" },
  ]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("video/")) {
      const videoUrl = URL.createObjectURL(file);
      setSelectedVideo(videoUrl);
    }
  };

  const removeVideo = () => {
    if (selectedVideo) {
      URL.revokeObjectURL(selectedVideo);
      setSelectedVideo(null);
    }
  };

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="dashboard-main">
      {/* Mobile Header */}
      <div className="dashboard-header">
        <div className="logo">
          <h1>V<span>E</span>XO</h1>
        </div>
        <div className="menu-icon" onClick={toggleMobileMenu}>
          <i className="ri-menu-5-line"></i>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={closeMobileMenu}
      ></div>

      {/* Mobile Menu Panel */}
      <div className={`mobile-menu-panel ${mobileMenuOpen ? "open" : ""}`}>
        <button className="close-menu" onClick={closeMobileMenu}>
          <i className="ri-close-line"></i>
        </button>

        <div className="mobile-menu-content">
          {/* New Project */}
          <div className="mobile-new-project">
            <button className="new-project-btn">
              <i className="ri-add-circle-line"></i>
              New Project
            </button>
          </div>

          {/* Your Projects (expandable) */}
          <div className="mobile-user-projects">
            <p
              className="projects-label"
              onClick={() => setMobileProjectOpen(!mobileProjectOpen)}
              aria-expanded={mobileProjectOpen}
            >
              Your Projects
              <i className={mobileProjectOpen ? "ri-arrow-down-s-line" : "ri-arrow-right-s-line"}></i>
            </p>

            {mobileProjectOpen && (
              <div className="mobile-projects-list">
                {projects.map((project) => (
                  <div key={project.id} className="mobile-project-item">
                    <i className={project.icon}></i>
                    <span>{project.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="mobile-setting">
            <p>
              <i className="ri-settings-line"></i>
              Settings
            </p>
          </div>
        </div>
      </div>

      {/* Intro - Landing Page Style */}
      <div className="dashboard-intro">
        <h1>
          Upload Your Videos And AI Creates <span>Viral Shorts</span> Fast! and easily.
        </h1>
      </div>

      {/* Prompt Area */}
      <div className="prompt-area">
        <textarea 
          placeholder="Example: Find best moments from this video and create viral short clip under 30 seconds with strong hook..."
        ></textarea>

        <div className="prompt-actions">
          <label className="prompt-add-btn">
            <i className="ri-add-line"></i>
            <input type="file" accept="video/*" onChange={handleVideoUpload} />
          </label>

          <button className="prompt-submit-btn">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>

        {selectedVideo && (
          <div className="video-preview">
            <video src={selectedVideo}></video>
            <button className="remove-video-btn" onClick={removeVideo}>
              ×
            </button>
          </div>
        )}
      </div>

      {/* Best Videos */}
      <div className="dashboard-best-videos">
        <h1>Best Videos</h1>
        <div className="videos-grid">
          <video></video>
          <video></video>
          <video></video>
          <video></video>
          <video></video>
          <video></video>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;