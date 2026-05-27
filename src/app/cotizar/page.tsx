"use client";

import { useState, type ElementType } from "react";
import { supabase } from "@/lib/SupabaseClient";
import {
  ArrowLeft,
  Building2,
  ShieldCheck,
  Camera,
  Clock3,
  Users,
  Send,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import Link from "next/link";

const seguridadOpciones = [
  "Cámaras CCTV",
  "Control de acceso",
  "Alarmas",
  "Cerco eléctrico",
  "GPS",
  "Barreras vehiculares",
];

export default function CotizarPage() {
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    correo: "",
    telefono: "",
    tipo_servicio: "",
    tipo_instalacion: "",
    comuna: "",
    cantidad_guardias: "",
    horario_requerido: "",
    urgencia: "",
    seguridad_electronica: [] as string[],
    comentarios: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleSeguridad = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      seguridad_electronica: prev.seguridad_electronica.includes(item)
        ? prev.seguridad_electronica.filter((x) => x !== item)
        : [...prev.seguridad_electronica, item],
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
        .schema("comercial")
        .from("cotizaciones")
        .insert({
          nombre: formData.nombre,
          empresa: formData.empresa,
          correo: formData.correo,
          telefono: formData.telefono,
          tipo_servicio: formData.tipo_servicio,
          tipo_instalacion: formData.tipo_instalacion,
          comuna: formData.comuna,
          cantidad_guardias: formData.cantidad_guardias
            ? Number(formData.cantidad_guardias)
            : null,
          horario_requerido: formData.horario_requerido,
          urgencia: formData.urgencia,
          seguridad_electronica: formData.seguridad_electronica,
          comentarios: formData.comentarios,
        });

      if (error) {
        console.error(error);
        setMensaje("No se pudo enviar la solicitud de cotización.");
        return;
      }

      setMensaje(
        "Cotización enviada correctamente. Pronto recibirá una respuesta de nuestro equipo comercial."
      );
      setFormData({
        nombre: "",
        empresa: "",
        correo: "",
        telefono: "",
        tipo_servicio: "",
        tipo_instalacion: "",
        comuna: "",
        cantidad_guardias: "",
        horario_requerido: "",
        urgencia: "",
        seguridad_electronica: [],
        comentarios: "",
      });
    } catch (error) {
      console.error(error);
      setMensaje("Error inesperado al enviar la solicitud.");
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

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
            <div>
            <div className="flex items-center gap-4">
                <img
                  src="/logo2.png"
                  alt="Grupo Patagonia"
                  className="h-35 w-35 object-contain opacity-90"
                />

                 <div className="flex flex-col">
                   <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase text-sm">
                     Contización
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>

              <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Solicita una propuesta de seguridad
              </h1>

              <p className="mt-6 text-lg text-slate-200 leading-relaxed">
                Completa los datos principales de tu operación y nuestro equipo
                comercial evaluará una solución a medida para tu empresa,
                instalación o comunidad.
              </p>

              <div className="mt-10 grid sm:grid-cols-2 gap-5">
                <InfoCard
                  icon={ShieldCheck}
                  title="Seguridad física"
                  text="Guardias, patrullaje, supervisión y control operativo."
                />

                <InfoCard
                  icon={Camera}
                  title="Seguridad electrónica"
                  text="CCTV, alarmas, control de acceso y monitoreo."
                />

                <InfoCard
                  icon={Clock3}
                  title="Servicio 24/7"
                  text="Cobertura por turnos, horarios especiales o permanente."
                />

                <InfoCard
                  icon={Building2}
                  title="Empresas y condominios"
                  text="Soluciones para instalaciones comerciales y residenciales."
                />
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] backdrop-blur-xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-14 w-14 rounded-2xl bg-[#d62828] flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.35)]">
                  <Send className="h-7 w-7 text-white" />
                </div>

                <div>
                  <h2 className="text-2xl md:text-3xl font-black">
                    Formulario de cotización
                  </h2>

                  <p className="text-slate-300 text-sm">
                    La solicitud quedará guardada como lead comercial.
                  </p>
                </div>
              </div>

              <form className="grid gap-5">
                <SectionTitle title="Datos del solicitante" />

                <div className="grid md:grid-cols-2 gap-5">
                  <Field
                    label="Nombre"
                    placeholder="Nombre completo"
                    value={formData.nombre}
                    onChange={(v) => handleChange("nombre", v)}
                  />

                  <Field
                    label="Empresa / Comunidad"
                    placeholder="Nombre empresa"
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
                  />
                </div>

                <SectionTitle title="Servicio requerido" />

                <div className="grid md:grid-cols-2 gap-5">
                  <SelectField
                    label="Tipo de servicio"
                    value={formData.tipo_servicio}
                    onChange={(v) => handleChange("tipo_servicio", v)}
                    options={[
                      "Guardias de seguridad",
                      "Monitoreo CCTV",
                      "Control de acceso",
                      "Patrullaje móvil",
                      "Seguridad electrónica",
                      "Servicio integral",
                    ]}
                  />

                  <SelectField
                    label="Tipo de instalación"
                    value={formData.tipo_instalacion}
                    onChange={(v) => handleChange("tipo_instalacion", v)}
                    options={[
                      "Condominio",
                      "Empresa",
                      "Retail",
                      "Bodega",
                      "Oficina",
                      "Faena",
                      "Evento",
                      "Otro",
                    ]}
                  />
                </div>

                <SectionTitle title="Datos operativos" />

                <div className="grid md:grid-cols-2 gap-5">
                  <Field
                    label="Comuna"
                    placeholder="Ej: Santiago"
                    value={formData.comuna}
                    onChange={(v) => handleChange("comuna", v)}
                    icon={MapPin}
                  />

                  <Field
                    label="Cantidad de guardias"
                    placeholder="Ej: 2"
                    value={formData.cantidad_guardias}
                    onChange={(v) => handleChange("cantidad_guardias", v)}
                    icon={Users}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <SelectField
                    label="Horario requerido"
                    value={formData.horario_requerido}
                    onChange={(v) => handleChange("horario_requerido", v)}
                    options={[
                      "Diurno",
                      "Nocturno",
                      "24/7",
                      "Fines de semana",
                      "Evento puntual",
                      "Por definir",
                    ]}
                  />

                  <SelectField
                    label="Urgencia"
                    value={formData.urgencia}
                    onChange={(v) => handleChange("urgencia", v)}
                    options={[
                      "Inmediata",
                      "Esta semana",
                      "Este mes",
                      "Solo evaluación",
                    ]}
                  />
                </div>

                <SectionTitle title="Seguridad electrónica" />

                <div className="grid sm:grid-cols-2 gap-3">
                  {seguridadOpciones.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#071225]/70 px-4 py-3 text-sm text-slate-200"
                    >
                      <input
                        type="checkbox"
                        checked={formData.seguridad_electronica.includes(item)}
                        onChange={() => toggleSeguridad(item)}
                        className="h-4 w-4"
                      />
                      {item}
                    </label>
                  ))}
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-200">
                    Comentarios adicionales
                  </label>

                  <textarea
                    rows={5}
                    value={formData.comentarios}
                    onChange={(e) =>
                      handleChange("comentarios", e.target.value)
                    }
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
                  {loading ? "Enviando..." : "Enviar solicitud de cotización"}
                </button>
              </form>
            </div>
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

function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-blue-200">
      {title}
    </h3>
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

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-200">{label}</label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 text-white outline-none focus:border-blue-300"
      >
        <option value="">Seleccionar</option>

        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  text,
}: {
  icon: ElementType;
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