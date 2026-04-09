import "../css/pages/Editor.css";
import { useState } from "react";
import SlideMenu from "../components/navigation/SlideMenu.jsx";
import { editorGeneratedVideos } from "../utils/videoSamples.js";

const Editor = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [prompt, setPrompt] = useState("");
  const generationProgress = 10;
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
      setSelectedVideo(URL.createObjectURL(file));
    }
  };

  const removeVideo = () => {
    if (selectedVideo) {
      URL.revokeObjectURL(selectedVideo);
    }
    setSelectedVideo(null);
  };

  const handleGenerate = () => {
    console.log("Generate with prompt:", prompt);
  };

  const toggleMobileMenu = () => setMobileMenuOpen((value) => !value);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="editor-main">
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

      <div className="editor-main-video-wrap">
        <div className="editor-main-video">
          <div className="editor-video-bg"></div>
          <div className="editor-video-content">
            <div className="editor-progress-ring">
              <svg className="editor-progress-circle" viewBox="0 0 100 100">
                <circle className="editor-progress-bg" cx="50" cy="50" r="45"></circle>
                <circle
                  className="editor-progress-fill"
                  cx="50"
                  cy="50"
                  r="45"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - generationProgress / 100)}`}
                ></circle>
              </svg>
              <span className="editor-progress-text">{generationProgress}%</span>
            </div>
            <p className="editor-vid-label">
              Generating your <span className="editor-highlight">viral short</span>...
              <br />
              Takes about 20 minutes
            </p>
          </div>
        </div>
      </div>

      <div className="editor-prompt-box">
        <label className="editor-prompt-upload">
          <i className="ri-add-line" />
          <input type="file" accept="video/*" onChange={handleVideoUpload} />
        </label>

        {selectedVideo && (
          <div className="editor-prompt-thumb">
            <video src={selectedVideo}></video>
            <button
              type="button"
              className="editor-prompt-thumb-remove"
              onClick={removeVideo}
            >
              x
            </button>
          </div>
        )}

        <input
          className="editor-prompt-input"
          placeholder="Describe your edit - extract best 30s, add captions, make it viral..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button type="button" className="editor-prompt-send" onClick={handleGenerate}>
          <i className="ri-arrow-right-line" />
        </button>
      </div>

      <div className="editor-section">
        <h2 className="editor-section-title">Previously Generated</h2>
        <div className="editor-videos-grid">
          {editorGeneratedVideos.map((vid) => (
            <div className="editor-video-card" key={vid.id}>
              <div className="editor-video-thumb">
                <video src={vid.src} muted loop playsInline preload="auto" />
                <div className="editor-play-overlay">
                  <div className="editor-play-btn">
                    <i className="ri-play-fill" />
                  </div>
                </div>
                <div className="editor-thumb-meta">
                  <span className="editor-meta-item">
                    <i className="ri-time-line" />
                    {vid.duration}
                  </span>
                  <span className="editor-meta-item">
                    <i className="ri-calendar-line" />
                    {vid.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Editor;
