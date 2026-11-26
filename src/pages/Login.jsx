import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context.jsx";

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (login(email, password)) navigate("/dashboard");
    else setError("Email ou mot de passe incorrect.");
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Connexion</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
      {error && <p className="error">{error}</p>}
      <button className="btn">Se connecter</button>
      <small>Test : admin@isfo.ma / admin123</small>
    </form>
  );
}
