"use client";

import { useState } from "react";
import { supabase } from "@/lib/SupabaseClient";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setMensaje("");

    if (!email || !password) {
      setMensaje("Ingresa correo y contraseña.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMensaje("Credenciales incorrectas.");
      return;
    }

    router.push("/admin-web");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] px-6 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl shadow-2xl">
        <div className="mb-8 flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#0d4fb8] flex items-center justify-center">
            <LockKeyhole className="h-7 w-7" />
          </div>

          <div>
            <h1 className="text-2xl font-black">Acceso-Admin</h1>
            <p className="text-sm text-slate-300">Panel interno web</p>
          </div>
        </div>

        <div className="grid gap-4">
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 outline-none focus:border-blue-300"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 outline-none focus:border-blue-300"
          />

          {mensaje && (
            <p className="rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-100">
              {mensaje}
            </p>
          )}

          <button
            onClick={login}
            disabled={loading}
            className="rounded-xl bg-red-600 px-5 py-3 font-semibold hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </div>
      </div>
    </main>
  );
}