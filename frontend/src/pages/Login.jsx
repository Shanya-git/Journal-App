
import { useState } from "react";
import { BookHeart, Mail, Lock, ArrowRight } from "lucide-react";
import "./Auth.css";

function Login({ onLogin, onRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      alert("Please enter username and password.");
      return;
    }

    onLogin({ username, password });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <BookHeart size={32} />
        </div>

        <h1>Welcome back</h1>
        <p className="auth-subtitle">
          Your thoughts are waiting for you.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <label>Password</label>
          <div className="auth-input">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="auth-submit" type="submit">
            Sign In <ArrowRight size={18} />
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          <button onClick={onRegister}>Create account</button>
        </p>
      </div>
    </div>
  );
}

export default Login;
