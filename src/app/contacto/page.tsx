"use client";
import {
    ArrowLeft,
    Mail,
    Phone,
    MapPin,
    MessageCircle,
    Building2,
    ShieldCheck,
    Clock3,
    Send,
  } from "lucide-react";
import Link  from "next/link";

import { useState, type ElementType } from "react";
import { supabase } from "../../lib/SupabaseClient";

  export default function ContactoPage() {
    const [loading, setLoading] = useState(false);
    const [mensaje, setMensaje] = useState("");
    
    const [formData, setFormData] = useState({
      nombre: "",
      empresa: "",
      correo: "",
      telefono: "",
      servicio_requerido: "Seguridad física",
      mensaje: "",
    });
    
    const handleChange = (field: string, value: string) => {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    };
    
    const handleSubmit = async () => {
      setMensaje("");
    
      if (!formData.nombre || !formData.correo || !formData.telefono) {
        setMensaje("Completa nombre, correo y teléfono.");
        return;
      }
    
      try {
        setLoading(true);
    
        const { error } = await supabase
          .schema("web")
          .from("contactos")
          .insert({
            nombre: formData.nombre,
            empresa: formData.empresa,
            correo: formData.correo,
            telefono: formData.telefono,
            servicio_requerido: formData.servicio_requerido,
            mensaje: formData.mensaje,
            origen: "web_contacto",
            estado: "nuevo",
          });
    
        if (error) {
          console.error(error);
          setMensaje("No se pudo enviar el mensaje.");
          return;
        }
    
        setMensaje(
          "Gracias por su mensaje. Pronto recibirá una respuesta de nuestro equipo."
        );
    
        setFormData({
          nombre: "",
          empresa: "",
          correo: "",
          telefono: "",
          servicio_requerido: "Seguridad física",
          mensaje: "",
        });
      } catch (error) {
        console.error(error);
        setMensaje("Error inesperado al enviar el mensaje.");
      } finally {
        setLoading(false);
      }
    };


    return (
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] text-white">
        <div className="pointer-events-none absolute top-[-200px] left-[-150px] z-0 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-200px] right-[-150px] z-0 h-[500px] w-[500px] rounded-full bg-[#d62828]/10 blur-3xl" />
  
        <section className="relative z-10 px-6 lg:px-16 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-5 py-3 text-white font-semibold backdrop-blur-xl transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="h-5 w-5" />
                Volver al inicio
              </Link>
            </div>
  
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
              <div className="flex items-center gap-4">
                <img
                  src="/logo2.png"
                  alt="Grupo Patagonia"
                  className="h-35 w-35 object-contain opacity-90"
                />

                 <div className="flex flex-col">
                   <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase text-sm">
                     Contacto
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>  
              
                <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-tight">
                  Hablemos de seguridad para tu empresa
                </h1>
  
                <p className="mt-6 text-lg text-slate-200 leading-relaxed">
                  Cuéntanos qué necesitas y nuestro equipo comercial evaluará la
                  mejor solución para tu instalación, operación o proyecto.
                </p>
  
                <div className="mt-10 grid sm:grid-cols-2 gap-5">
                  <ContactCard
                    icon={Phone}
                    title="Teléfono"
                    text="+56 9 98425356"
                  />
  
                  <ContactCard
                    icon={Mail}
                    title="Correo"
                    text="contacto@grupo-patagonia.cl"
                  />
  
                  <ContactCard
                    icon={MessageCircle}
                    title="WhatsApp"
                    text="Atención comercial directa"
                  />
  
                  <ContactCard
                    icon={MapPin}
                    title="Cobertura"
                    text="Servicios para empresas e instalaciones"
                  />
                </div>
  
                <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7">
                  <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-[#0d4fb8] flex items-center justify-center shadow-[0_0_25px_rgba(37,99,235,0.35)]">
                      <ShieldCheck className="h-7 w-7 text-white" />
                    </div>
  
                    <div>
                      <h2 className="text-2xl font-black">
                        Atención profesional
                      </h2>
  
                      <p className="mt-3 text-slate-300 leading-relaxed">
                        Recibimos solicitudes comerciales, requerimientos de
                        seguridad física, seguridad electrónica, monitoreo,
                        patrullaje, control de acceso y soluciones tecnológicas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] backdrop-blur-xl p-6 md:p-8 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-14 w-14 rounded-2xl bg-[#d62828] flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.35)]">
                    <Send className="h-7 w-7 text-white" />
                  </div>
  
                  <div>
                    <h2 className="text-2xl md:text-3xl font-black">
                      Solicitar contacto
                    </h2>
  
                    <p className="text-slate-300 text-sm">
                      Completa tus datos y te contactaremos.
                    </p>
                  </div>
                </div>
  
                <form className="grid gap-5">
                  <div className="grid md:grid-cols-2 gap-5">
                  <Field
                    label="Nombre"
                    placeholder="Tu nombre"
                    value={formData.nombre}
                    onChange={(v) => handleChange("nombre", v)}
                    />
                    <Field label="Empresa" 
                    placeholder="Nombre de empresa" 
                    value={formData.empresa}
                    onChange={(v) => handleChange("empresa", v)}
                    />
                  </div>
  
                  <div className="grid md:grid-cols-2 gap-5">
                  <Field
                    label="Correo"
                    placeholder="correo@empresa.cl"
                    value={formData.correo}
                    onChange={(v) => handleChange("correo", v)}
                    icon={Mail}
                  />                    
                  <Field
                    label="Teléfono"
                    placeholder="+56 9 0000 0000"
                    value={formData.telefono}
                    onChange={(v) => handleChange("telefono", v)}
                    icon={Phone}
                  />                  </div>
  
                  <div>
                    <label className="text-sm font-semibold text-slate-200">
                      Servicio requerido
                    </label>
  
                    <select
                      value={formData.servicio_requerido}
                      onChange={(e) => handleChange("servicio_requerido", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 text-white outline-none focus:border-blue-300">                      <option>Seguridad física</option>
                      <option>Seguridad electrónica</option>
                      <option>Monitoreo CCTV</option>
                      <option>Control de acceso</option>
                      <option>Patrullaje móvil</option>
                      <option>Otro requerimiento</option>
                    </select>
                  </div>
  
                  <div>
                    <label className="text-sm font-semibold text-slate-200">
                      Mensaje
                    </label>
  
                    <textarea
                    rows={5}
                    value={formData.mensaje}
                    onChange={(e) => handleChange("mensaje", e.target.value)}
                    placeholder="Describe brevemente tu necesidad..."
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
                    />
                  </div>
                  
                {mensaje && (
                  <div
                    className="
                      rounded-2xl
                      border
                      border-green-300/30
                      bg-green-500/15
                      px-5
                      py-4
                      text-green-100
                      shadow-[0_0_25px_rgba(34,197,94,0.18)]
                    "
                  >
                    <p className="font-semibold">
                      {mensaje}
                    </p>
                  </div>
                  )}

  
                  <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="mt-3 rounded-xl bg-[#d62828] hover:bg-[#ef4444] disabled:opacity-60 disabled:cursor-not-allowed px-7 py-4 font-semibold transition-all duration-300 shadow-[0_0_25px_rgba(220,38,38,0.35)] hover:scale-[1.02]"
                >
                  {loading ? "Enviando..." : "Enviar Consulta"}
                </button>
                </form>
              </div>
            </div>
  
            <div className="mt-24 grid md:grid-cols-3 gap-6">
              <InfoBox
                icon={Building2}
                title="Empresas"
                text="Soluciones para edificios corporativos, bodegas, retail, oficinas, condominios y faenas."
              />
  
              <InfoBox
                icon={Clock3}
                title="Respuesta oportuna"
                text="Canal directo para coordinar evaluación comercial y levantamiento de necesidades."
              />
  
              <InfoBox
                icon={ShieldCheck}
                title="Solución integral"
                text="Combinamos personas, tecnología y procesos para entregar seguridad trazable."
              />
            </div>
          </div>
        </section>
        <footer className="relative border-t border-white/10 bg-[#05070d]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-center md:flex-row md:text-left">

            <div className="flex items-center gap-4">
              <img
                src="/logo2.png"
                alt="Grupo Patagonia"
                className="h-14 w-14 object-contain opacity-90"
              />

              <div>
                <h3 className="text-lg font-black text-white">
                  Grupo Patagonia
                </h3>

                <p className="text-sm text-slate-400">
                  Soluciones integrales en seguridad física y electrónica.
                </p>
              </div>
            </div>

            <div className="text-sm text-slate-400">
              © 2026 Grupo Patagonia. Todos los derechos reservados.
              <br />
              Plataforma desarrollada por Grupo Patagonia.
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/contacto"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contacto
              </Link>

              <Link
                href="/cotizar"
                className="rounded-xl bg-[#d62828] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#ef4444]"
              >
                Cotizar
              </Link>
            </div>
          </div>

          <div className="border-t border-white/5 py-4 text-center text-xs text-slate-500">
            Seguridad Inteligente · Tecnología · Monitoreo · Operaciones 24/7
          </div>
          </footer>
      </main>
    );
  }
  
  function Field({
    label,
    placeholder,
    value,
    onChange,
    icon: Icon,
  }: {
    label: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    icon?: ElementType;
  }) {
    return (
      <div>
        <label className="text-sm font-semibold text-slate-200">{label}</label>
  
        <div className="relative mt-2">
          {Icon && (
            <Icon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-300" />
          )}
  
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`w-full rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300 ${
              Icon ? "pl-11" : ""
            }`}
          />
        </div>
      </div>
    );
  }
  
  function ContactCard({
    icon: Icon,
    title,
    text,
  }: {
    icon: React.ElementType;
    title: string;
    text: string;
  }) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-6">
        <div className="h-12 w-12 rounded-2xl bg-[#0d4fb8] flex items-center justify-center">
          <Icon className="h-6 w-6 text-white" />
        </div>
  
        <h3 className="mt-5 text-xl font-black">{title}</h3>
        <p className="mt-2 text-slate-300">{text}</p>
      </div>
    );
  }
  
  function InfoBox({
    icon: Icon,
    title,
    text,
  }: {
    icon: React.ElementType;
    title: string;
    text: string;
  }) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7">
        <Icon className="h-10 w-10 text-blue-300" />
        <h3 className="mt-5 text-2xl font-black">{title}</h3>
        <p className="mt-4 text-slate-300 leading-relaxed">{text}</p>
      </div>
    );
  }