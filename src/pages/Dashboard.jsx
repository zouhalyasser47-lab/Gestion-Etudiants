import { Link } from "react-router-dom";
import { useApp } from "../context.jsx";

export default function Dashboard() {
  const { students, user } = useApp();
  const moyenne = students.length ? (students.reduce((s, x) => s + Number(x.note), 0) / students.length).toFixed(2) : 0;
  const filieres = [...new Set(students.map((s) => s.filiere))];
  return (
    <>
      <h2>Bonjour, {user.name} 👋</h2>
      <div className="stats">
        <div className="card"><h3>{students.length}</h3><p>Étudiants</p></div>
        <div className="card"><h3>{filieres.length}</h3><p>Filières</p></div>
        <div className="card"><h3>{moyenne}</h3><p>Moyenne générale</p></div>
      </div>
      <h3>Répartition par filière</h3>
      <ul className="card">
        {filieres.map((f) => (
          <li key={f}>{f} : <b>{students.filter((s) => s.filiere === f).length}</b></li>
        ))}
      </ul>
      <Link className="btn" to="/students/add">+ Ajouter un étudiant</Link>
    </>
  );
}
