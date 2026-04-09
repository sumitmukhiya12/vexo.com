import "../css/pages/Dashboard.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SlideMenu from "../components/navigation/SlideMenu.jsx";
import { dashboardVideos } from "../utils/videoSamples.js";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProjectOpen, setMobileProjectOpen] = useState(true);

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

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("video/")) {
      if (selectedVideo) {
        URL.revokeObjectURL(selectedVideo);
      }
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

  const toggleMobileMenu = () => setMobileMenuOpen((value) => !value);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="dashboard-main">
      <div className="dashboard-header">
        <div className="logo">
          <h1>
            V<span>E</span>XO
          </h1>
        </div>
        <button
          type="button"
          className="menu-icon"
          onClick={toggleMobileMenu}
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
        >
          <i className="ri-menu-5-line"></i>
        </button>
      </div>

      <SlideMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu}>
        <div className="mobile-new-project">
          <button type="button" className="new-project-btn">
            <i className="ri-quill-pen-ai-fill"></i>
            New Project
          </button>
        </div>

        <div className="mobile-user-projects">
          <p
            className="projects-label"
            onClick={() => setMobileProjectOpen((value) => !value)}
            aria-expanded={mobileProjectOpen}
          >
            Your Projects
            <i
              className={
                mobileProjectOpen ? "ri-arrow-down-s-line" : "ri-arrow-right-s-line"
              }
            ></i>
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

        <div className="mobile-setting">
          <p>
            <i className="ri-settings-line"></i>
            Settings
          </p>
        </div>
      </SlideMenu>

      <div className="dashboard-intro">
        <h1>
          Upload Your Videos And AI Creates <span>Viral Shorts</span> Fast! and easily.
        </h1>
      </div>

      <div className="prompt-area">
        <textarea placeholder="Example: Find best moments from this video and create viral short clip under 30 seconds with strong hook..."></textarea>

        <div className="prompt-actions">
          <label className="prompt-add-btn">
            <i className="ri-add-line"></i>
            <input type="file" accept="video/*" onChange={handleVideoUpload} />
          </label>

          <button
            type="button"
            className="prompt-submit-btn"
            onClick={() => navigate("/dashboard/editor")}
          >
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>

        {selectedVideo && (
          <div className="video-preview">
            <video src={selectedVideo}></video>
            <button type="button" className="remove-video-btn" onClick={removeVideo}>
              x
            </button>
          </div>
        )}
      </div>

      <div className="dashboard-best-videos">
        <h1>Best Videos</h1>
        <div className="videos-grid">
          {dashboardVideos.map((src) => (
            <video key={src} src={src} muted loop playsInline autoPlay preload="auto" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
