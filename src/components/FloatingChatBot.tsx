"use client";

import { useState } from "react";
import { Bot, X, Send, MessageCircle } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

export default function FloatingChatBot() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nombre: "",
    empresa: "",
    correo: "",
    telefono: "",
    consulta: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    setMessage("");

    if (!form.nombre || !form.telefono || !form.consulta) {
      setMessage("Completa nombre, teléfono y consulta.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase
        .schema("web")
        .from("chatbot_leads")
        .insert({
          nombre: form.nombre,
          empresa: form.empresa,
          correo: form.correo,
          telefono: form.telefono,
          consulta: form.consulta,
          origen: "agente_ia_web",
          estado: "nuevo",
        });

      if (error) {
        console.error(error);
        setMessage("No se pudo enviar tu consulta.");
        return;
      }

      setMessage("Consulta enviada. Pronto un ejecutivo te contactará.");

      setForm({
        nombre: "",
        empresa: "",
        correo: "",
        telefono: "",
        consulta: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 left-5 z-50 flex items-center gap-3 rounded-2xl border border-blue-300/20 bg-black/75 px-4 py-3 text-white backdrop-blur-xl shadow-[0_0_30px_rgba(37,99,235,0.45)] hover:scale-105 transition"
        >
          <div className="relative h-12 w-12 rounded-xl bg-[#0d4fb8] flex items-center justify-center pulse-glow">
            <Bot className="h-7 w-7" />
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-green-400 border border-white" />
          </div>

          <div className="hidden md:block text-left">
            <p className="text-sm font-bold">Agente IA</p>
            <p className="text-xs text-slate-300">
              ¿Necesitas apoyo en seguridad?
            </p>
          </div>
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 left-5 z-50 w-[92vw] max-w-[380px] overflow-hidden rounded-3xl border border-white/10 bg-[#071225]/95 text-white shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between bg-[#0d4fb8] px-5 py-4">
            <div className="flex items-center gap-3">
              <Bot className="h-6 w-6" />
              <div>
                <p className="font-bold">Agente IA</p>
                <p className="text-xs text-blue-100">
                  Asistente comercial
                </p>
              </div>
            </div>

            <button onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-5">
            <div className="mb-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex gap-3">
                <MessageCircle className="h-5 w-5 text-blue-300 mt-1" />
                <p className="text-sm text-slate-200">
                  Hola, puedo ayudarte con guardias, cámaras, control de acceso,
                  patrullaje o una cotización.
                </p>
              </div>
            </div>

            <div className="grid gap-3">
              <Input
                placeholder="Nombre"
                value={form.nombre}
                onChange={(v) => setForm({ ...form, nombre: v })}
              />

              <Input
                placeholder="Empresa"
                value={form.empresa}
                onChange={(v) => setForm({ ...form, empresa: v })}
              />

              <Input
                placeholder="Teléfono"
                value={form.telefono}
                onChange={(v) => setForm({ ...form, telefono: v })}
              />

              <Input
                placeholder="Correo"
                value={form.correo}
                onChange={(v) => setForm({ ...form, correo: v })}
              />

              <textarea
                rows={4}
                placeholder="¿Qué necesitas?"
                value={form.consulta}
                onChange={(e) =>
                  setForm({ ...form, consulta: e.target.value })
                }
                className="resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-slate-500 focus:border-blue-300"
              />

              {message && (
                <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-100">
                  {message}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#d62828] px-5 py-3 font-semibold hover:bg-[#ef4444] disabled:opacity-60 transition"
              >
                <Send className="h-4 w-4" />
                {loading ? "Enviando..." : "Enviar consulta"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP */}
        <a
          href="https://wa.me/56998425356"
          target="_blank"
          rel="noopener noreferrer"
          className="
            fixed
            right-5
            bottom-5
            z-50
            h-16
            w-16
            rounded-2xl
            bg-[#00c853]
            flex
            items-center
            justify-center
            shadow-[0_0_35px_rgba(0,200,83,0.55)]
            hover:scale-110
            transition-all
            duration-300
            floating
          "
        >
      <MessageCircle className="h-9 w-9 text-white" />
      <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-300 border-2 border-white" />
    </a>
    </>
  );
}

function Input({
  placeholder,
  value,
  onChange,
}: {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-slate-500 focus:border-blue-300"
    />
  );
}