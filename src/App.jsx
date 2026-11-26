import { Routes, Route, Navigate, Link, NavLink, Outlet } from "react-router-dom";
import { useApp } from "./context.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import StudentList from "./pages/StudentList.jsx";
import StudentDetails from "./pages/StudentDetails.jsx";
import StudentForm from "./pages/StudentForm.jsx";

function Layout() {
  const { user, logout } = useApp();
  return (
    <>
      <nav className="nav">
        <Link to="/" className="brand">🎓 Gestion Étudiants</Link>
        <div className="links">
          <NavLink to="/">Accueil</NavLink>
          {user && <NavLink to="/dashboard">Dashboard</NavLink>}
          {user && <NavLink to="/students">Étudiants</NavLink>}
          {user ? <button onClick={logout}>Déconnexion</button> : <NavLink to="/login">Connexion</NavLink>}
        </div>
      </nav>
      <main className="container"><Outlet /></main>
    </>
  );
}

function Protected({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="/students" element={<Protected><StudentList /></Protected>} />
        <Route path="/students/add" element={<Protected><StudentForm /></Protected>} />
        <Route path="/students/:id" element={<Protected><StudentDetails /></Protected>} />
        <Route path="/students/:id/edit" element={<Protected><StudentForm /></Protected>} />
        <Route path="*" element={<h2>404 – Page introuvable</h2>} />
      </Route>
    </Routes>
  );
}
