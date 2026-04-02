
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";


function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      navigate("/home");
    } else {
      alert("Please enter login details");
    }
  };
  return (
    <div className="login-container">
      {/* Left Image Section */}
    <div className="login-left">
        <div className="overlay">
          <h1>Travel - Tourism</h1>
          
      <p>
            Travel is the only purchase that enriches you in ways
            beyond material wealth
        </p>
        </div>
    </div>

      {/* Right Form Section */}
      <div className="login-right">
        <h2>Welcome</h2>
        <p className="subtitle">Login with Username</p>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} />

          <label>Password</label>
          <input type="password" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} />

          <div className="forgot">Forgot your password?</div>

              <Link to="/home">
               </Link>
                        <Link to="/">
                                  <button className="login-btn">Login</button>

          </Link>

          <p className="register">
            Don't have an account? <Link to="/register"><span>Register Now</span></Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;