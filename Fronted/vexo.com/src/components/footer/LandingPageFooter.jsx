import "../../css/footer/LandingPageFooter.css";

const LandingPageFooter = () => {
  return (
    <footer className="landing-footer">
      <div className="footer-top">
        <div className="footer-pages">
          <p>About</p>
          <p>Services</p>
          <p>Contact</p>
        </div>
        <div className="footer-social">
          <i className="ri-twitter-fill"></i>
          <i className="ri-facebook-circle-fill"></i>
          <i className="ri-instagram-fill"></i>
          <i className="ri-linkedin-box-fill"></i>
          <i className="ri-youtube-fill"></i>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 <span>VEXO</span>. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default LandingPageFooter;
