import "../css/pages/LandingPage.css";
import LandingPageHeader from "../components/headers/LandingPageHeader.jsx";
import LandingPageMain from "../components/main/LandingPageMain.jsx";
import LandingPageFooter from "../components/footer/LandingPageFooter.jsx";

const LandingPage = () => {
  return (
    <>
      <div className="landing-page">
        {/* header */}
        <header className="landing-page-header">
          <LandingPageHeader />
        </header>

        {/* main */}
        <main className="landing-page-main">
          <LandingPageMain />
        </main>

        {/* footer */}
        <footer className="landing-page-footer">
          <LandingPageFooter />
        </footer>
      </div>
    </>
  );
};

export default LandingPage;
