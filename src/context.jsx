import { createContext, useContext, useEffect, useState } from "react";

const seed = [
  { id: 1, nom: "Zouhal", prenom: "Yasser", email: "yasser@gmail.com", filiere: "Développement digital", niveau: "2ème année", note: 16 },
  { id: 2, nom: "Haytham", prenom: "Chafik", email: "chafik@gmail.com", filiere: "Développement digital", niveau: "2ème année", note: 15 },
  { id: 3, nom: "Alaoui", prenom: "Sara", email: "sara@gmail.com", filiere: "Infrastructure digitale", niveau: "1ère année", note: 14 },
  { id: 4, nom: "Benani", prenom: "Omar", email: "omar@gmail.com", filiere: "Gestion", niveau: "1ère année", note: 12 },
];

const AppCtx = createContext();
export const useApp = () => useContext(AppCtx);

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => load("user", null));
  const [students, setStudents] = useState(() => load("students", seed));

  useEffect(() => localStorage.setItem("students", JSON.stringify(students)), [students]);

  const login = (email, password) => {
    if (email === "admin@isfo.ma" && password === "admin123") {
      const u = { email, name: "Administrateur" };
      setUser(u);
      localStorage.setItem("user", JSON.stringify(u));
      return true;
    }
    return false;
  };
  const logout = () => { setUser(null); localStorage.removeItem("user"); };

  const addStudent = (s) => setStudents((prev) => [...prev, { ...s, id: Date.now() }]);
  const updateStudent = (id, s) => setStudents((prev) => prev.map((x) => (x.id === id ? { ...x, ...s } : x)));
  const deleteStudent = (id) => setStudents((prev) => prev.filter((x) => x.id !== id));

  return (
    <AppCtx.Provider value={{ user, login, logout, students, addStudent, updateStudent, deleteStudent }}>
      {children}
    </AppCtx.Provider>
  );
}
