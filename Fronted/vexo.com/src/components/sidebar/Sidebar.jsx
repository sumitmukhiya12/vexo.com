import "../../css/sidebar/Sidebar.css";
import { useState } from "react";

const Sidebar = () => {
  const [projectOpen, setProjectOpen] = useState(true);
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

  return (
    <div className="dashboard-sidebar">
      {/* Fixed top section */}
      <div className="sidebar-fixed-top">
        {/* Logo */}
        <div className="brand">
          <h1>
            V<span>E</span>XO
          </h1>
        </div>

        {/* New Project */}
        <div className="new-project">
          <button className="new-project-btn">
            <i className="ri-add-circle-line"></i>
            New Project
          </button>
        </div>
      </div>

      {/* Scrollable projects section */}
      <div className="user-projects">
        <p
          className="projects-label"
          onClick={() => setProjectOpen(!projectOpen)}
          aria-expanded={projectOpen}
        >
          Your Projects
          <i className={projectOpen ? "ri-arrow-down-s-line" : "ri-arrow-right-s-line"}></i>
        </p>
        
        {projectOpen && (
          <div className="projects-list">
            <div className="projects">
              {projects.map((project) => (
                <div key={project.id} className="project-item">
                  <i className={project.icon}></i>
                  <span>{project.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Settings (fixed at bottom) */}
      <div className="setting">
        <p>
          <i className="ri-settings-line"></i>
          Settings
        </p>
      </div>
    </div>
  );
};

export default Sidebar;