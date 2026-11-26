import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context.jsx";

export default function StudentList() {
  const { students, deleteStudent } = useApp();
  const [q, setQ] = useState("");

  const filtered = students.filter((s) =>
    `${s.nom} ${s.prenom} ${s.email} ${s.filiere}`.toLowerCase().includes(q.toLowerCase())
  );

  const remove = (s) => {
    if (window.confirm(`Supprimer ${s.prenom} ${s.nom} ?`)) deleteStudent(s.id);
  };

  return (
    <>
      <div className="bar">
        <h2>Liste des étudiants ({filtered.length})</h2>
        <Link className="btn" to="/students/add">+ Ajouter</Link>
      </div>
      <input className="search" placeholder="🔍 Rechercher (nom, prénom, email, filière)..." value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nom</th><th>Prénom</th><th>Filière</th><th>Note</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td>{s.nom}</td><td>{s.prenom}</td><td>{s.filiere}</td><td>{s.note}</td>
                <td className="actions">
                  <Link to={`/students/${s.id}`}>Détails</Link>
                  <Link to={`/students/${s.id}/edit`}>Modifier</Link>
                  <button className="danger" onClick={() => remove(s)}>Supprimer</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan="5">Aucun étudiant trouvé.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
