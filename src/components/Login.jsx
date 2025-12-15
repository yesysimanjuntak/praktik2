import React, { useState } from "react";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "simanjuntak@gmail.com" && password === "12345") {
      onLogin();
    } else {
      alert("Email atau password salah!");
    }
  };

  return (
    <div className="login-container">
      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />
      <div className="login-box">
        <h2>Masuk</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Kata Sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
