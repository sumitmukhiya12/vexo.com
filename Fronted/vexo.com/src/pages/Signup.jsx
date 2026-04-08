import "../../src/css/pages/Signup.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="signup-container">
      <div className="signup-main">
        <div className="signup-intro">
          <h1>Create <span>V<span>E</span>XO</span> Account</h1>
          <p>Join us and start creating amazing videos!</p>
        </div>

        <form className="signup-form">
          <div className="signup-name-group">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          
          <input type="email" placeholder="Email Address" required />
          
          <div className="signup-password-group">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              required 
            />
            <button 
              type="button" 
              className="signup-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={showPassword ? "ri-eye-line" : "ri-eye-off-line"}></i>
            </button>
          </div>
          
          <input type="text" placeholder="Company Name (Optional)" />

          <button type="submit" className="signup-btn">Create Account</button>

          <div className="signup-terms">
            <p>By signing up, you agree to our <span>Terms of Service</span> and <span>Privacy Policy</span></p>
          </div>

          <div className="signup-login">
            <p>Already have an account?</p>
            <button
              type="button"
              className="signup-login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;