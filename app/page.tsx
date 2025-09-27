"use client";

import { useEffect, useState } from "react";
import { db } from "../firebase/firebase.config";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

type User = { id: string; name: string; email: string; role: string; createdAt?: any };

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Administrador");
  const [users, setUsers] = useState<User[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // 🔄 Leer usuarios en tiempo real
  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as any),
      }));
      setUsers(data as User[]);
    });
    return () => unsub();
  }, []);

  // ➕ Crear usuario
  const handleAdd = async () => {
    if (!name.trim() || !email.trim() || !role.trim()) return;
    await addDoc(collection(db, "users"), {
      name: name.trim(),
      email: email.trim(),
      role: role.trim(),
      createdAt: serverTimestamp(),
    });
    setName("");
    setEmail("");
    setRole("Administrador");
    setShowForm(false);
  };

  // ✏️ Actualizar usuario
  const handleUpdate = async (id: string, newName: string, newEmail: string, newRole: string) => {
    const ref = doc(db, "users", id);
    await updateDoc(ref, { name: newName, email: newEmail, role: newRole });
    setEditingId(null);
  };

  // 🗑️ Eliminar usuario
  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "users", id));
  };

  // 🎨 estilos base
  const baseButton =
    "rounded-xl px-4 py-2 font-medium transition shadow-sm border text-slate-700";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      <div className="w-[90%] h-[90%] rounded-3xl bg-white/90 backdrop-blur p-10 shadow-xl overflow-y-auto">
        {/* Header con botón crear */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Usuarios</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className={`${baseButton} bg-blue-200 hover:bg-blue-300 border-blue-300`}
          >
            Crear Usuario
          </button>
        </div>

        {/* Lista */}
        <h2 className="text-xl font-semibold text-slate-700 mb-3">Lista</h2>
        <ul className="space-y-3 mb-8">
          {users.map((u) => (
            <li
              key={u.id}
              className="flex justify-between items-center border border-slate-200 rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition"
            >
              {editingId === u.id ? (
                <div className="flex flex-col gap-2 w-full">
                  <input
                    defaultValue={u.name}
                    onChange={(e) => (u.name = e.target.value)}
                    className="border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                  <input
                    defaultValue={u.email}
                    onChange={(e) => (u.email = e.target.value)}
                    className="border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                  <select
                    defaultValue={u.role}
                    onChange={(e) => (u.role = e.target.value)}
                    className="border border-slate-300 rounded p-2 mt-2 focus:ring-2 focus:ring-green-100 outline-none"
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Analista">Analista</option>
                  </select>
                  <button
                    onClick={() => handleUpdate(u.id, u.name, u.email, u.role)}
                    className={`${baseButton} bg-green-200 hover:bg-green-300 border-green-300 w-fit`}
                  >
                    Guardar
                  </button>
                </div>
              ) : (
                <div>
                  <p className="font-semibold text-slate-800">{u.name}</p>
                  <p className="text-slate-500 text-sm">{u.email}</p>
                  <p className="text-xs text-slate-400 italic">{u.role}</p>
                </div>
              )}

              {editingId !== u.id && (
                <div className="flex gap-2 ml-3">
                  <button
                    onClick={() => setEditingId(u.id)}
                    className={`${baseButton} bg-blue-200 hover:bg-blue-300 border-blue-300`}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className={`${baseButton} bg-red-200 hover:bg-red-300 border-red-300`}
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Formulario toggle */}
        {showForm && (
          <div className="space-y-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre"
              className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-100 outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Correo"
              className="w-full rounded-xl border border-slate-300 p-3 focus:ring-2 focus:ring-blue-100 outline-none"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 mt-2 focus:ring-2 focus:ring-green-100 outline-none"
            >
              <option value="Administrador">Administrador</option>
              <option value="Analista">Analista</option>
            </select>
            <button
              onClick={handleAdd}
              className={`${baseButton} bg-blue-200 hover:bg-blue-300 border-blue-300 w-full`}
            >
              Crear Usuario
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
