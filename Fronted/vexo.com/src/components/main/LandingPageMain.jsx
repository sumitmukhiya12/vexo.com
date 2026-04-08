// LandingPageMain.jsx
import "../../css/main/LandingPageMain.css";
import { useNavigate } from "react-router-dom";

const LandingPageMain = () => {
  const navigate = useNavigate();

  return (
    <main className="landing-main-container">
      {/* Intro Section */}
      <section className="landing-intro-section">
        <div className="landing-heading">
          <h1 className="landing-masked-text">
            Turn Any Videos Into <span>Viral Shorts</span> Instantly
          </h1>
          <p className="landing-subheading">
            Upload your video, and VEXO creates ready-to-upload clips in minutes.
          </p>
        </div>
        <div className="landing-intro-buttons">
          <button
            className="landing-upload-btn"
            onClick={() => {
              navigate("/dashboard");
            }}
          >
            Upload Video
          </button>
          <button className="landing-demo-btn">Watch Demo</button>
        </div>
      </section>

      {/* Demo Videos */}
      <section className="landing-demo-videos">
        <div className="landing-videos-grid">
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
          <video src="https://www.w3schools.com/html/mov_bbb.mp4" muted loop playsInline></video>
        </div>
      </section>
    </main>
  );
};

export default LandingPageMain;