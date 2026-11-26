import { Link } from "react-router-dom";
import { useApp } from "../context.jsx";

export default function Home() {
  const { user } = useApp();
  return (
    <section className="hero">
      <h1>Gérez vos étudiants simplement</h1>
      <p>Ajoutez, modifiez, recherchez et suivez les étudiants de votre établissement de formation.</p>
      <Link className="btn" to={user ? "/dashboard" : "/login"}>
        {user ? "Aller au tableau de bord" : "Se connecter"}
      </Link>
    </section>
  );
}
