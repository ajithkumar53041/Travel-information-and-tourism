import "./Register.css";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (username && password && password === confirmPassword) {
      // Simulate registration success
      alert("Registration successful!");
      navigate("/login");
    } else if (password !== confirmPassword) {
      alert("Passwords do not match");
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div className="register-container">
      {/* Left Image Section */}
      <div className="register-left">
        <div className="overlay">
          <h1>Travel - Tourism</h1>
          <p>
            Join us and start your journey to explore the world
          </p>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="register-right">
        <h2>Create Account</h2>
        <p className="subtitle">Register with Username</p>

        <form onSubmit={handleRegister}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="********"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" className="register-btn">REGISTER</button>

          <p className="login-link">
            Already have an account? <Link to="/login"><span>Login Here</span></Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;