import "../../src/css/pages/LoginPage.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="loginpage-container">
      <div className="loginpage-main">
        <div className="loginpage-intro">
          <h1>Welcome To <span>V<span>E</span>XO</span></h1>
          <p>Login now and make your videos shine!</p>
        </div>

        <form className="loginpage-form">
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit" className="loginpage-btn">Login</button>

          <div className="loginpage-account">
            <p>Don't have an account?</p>
            <button
              type="button"
              className="loginpage-signup-btn"
              onClick={() => navigate("/signup")}
            >
              Signup
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;