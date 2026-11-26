import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context.jsx";

const empty = { nom: "", prenom: "", email: "", filiere: "", niveau: "1ère année", note: 10 };

export default function StudentForm() {
  const { id } = useParams();
  const { students, addStudent, updateStudent } = useApp();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const existing = students.find((x) => x.id === Number(id));
  const [form, setForm] = useState(existing || empty);

  if (editing && !existing) return <p>Étudiant introuvable.</p>;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const data = { ...form, note: Number(form.note) };
    if (editing) updateStudent(existing.id, data);
    else addStudent(data);
    navigate("/students");
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{editing ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h2>
      <input name="nom" placeholder="Nom" value={form.nom} onChange={change} required />
      <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={change} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="filiere" placeholder="Filière" value={form.filiere} onChange={change} required />
      <select name="niveau" value={form.niveau} onChange={change}>
        <option>1ère année</option>
        <option>2ème année</option>
      </select>
      <input name="note" type="number" min="0" max="20" step="0.25" value={form.note} onChange={change} required />
      <button className="btn">{editing ? "Enregistrer" : "Ajouter"}</button>
    </form>
  );
}
