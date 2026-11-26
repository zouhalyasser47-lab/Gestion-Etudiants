import { Link, useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context.jsx";

export default function StudentDetails() {
  const { id } = useParams();
  const { students, deleteStudent } = useApp();
  const navigate = useNavigate();
  const s = students.find((x) => x.id === Number(id));

  if (!s) return <p>Étudiant introuvable. <Link to="/students">Retour</Link></p>;

  const remove = () => {
    if (window.confirm("Confirmer la suppression ?")) {
      deleteStudent(s.id);
      navigate("/students");
    }
  };

  return (
    <div className="card">
      <h2>{s.prenom} {s.nom}</h2>
      <p><b>Email :</b> {s.email}</p>
      <p><b>Filière :</b> {s.filiere}</p>
      <p><b>Niveau :</b> {s.niveau}</p>
      <p><b>Note :</b> {s.note}/20</p>
      <div className="actions">
        <Link className="btn" to={`/students/${s.id}/edit`}>Modifier</Link>
        <button className="danger" onClick={remove}>Supprimer</button>
        <Link to="/students">← Retour</Link>
      </div>
    </div>
  );
}
