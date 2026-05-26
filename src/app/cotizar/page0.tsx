"use client";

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
import { supabase } from "@/lib/SupabaseClient";
import { useState } from "react";

export default function CotizarPage() {
    const [loading, setLoading] = useState(false);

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
      comentarios: "",
      seguridad_electronica: [] as string[],
    });
    const handleSubmit = async () => {
        try {
          setLoading(true);
      
          const { error } = await supabase
            .schema("comercial")
            .from("cotizaciones")
            .insert([
              {
                nombre: formData.nombre,
                empresa: formData.empresa,
                correo: formData.correo,
                telefono: formData.telefono,
                tipo_servicio: formData.tipo_servicio,
                tipo_instalacion: formData.tipo_instalacion,
                comuna: formData.comuna,
                cantidad_guardias: Number(formData.cantidad_guardias || 0),
                horario_requerido: formData.horario_requerido,
                urgencia: formData.urgencia,
                seguridad_electronica: formData.seguridad_electronica,
                comentarios: formData.comentarios,
              },
            ]);
      
          if (error) {
            console.error(error);
            alert("Error al enviar solicitud");
            return;
          }
      
          alert("Solicitud enviada correctamente");
      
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
            comentarios: "",
            seguridad_electronica: [],
          });
        } catch (error) {
          console.error(error);
          alert("Error inesperado");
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
              <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase">
                Cotización
              </p>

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
                    Recibiremos tu solicitud como lead comercial.
                  </p>
                </div>
              </div>

              <form className="grid gap-5">
                <SectionTitle title="Datos del solicitante" />

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Nombre" placeholder="Nombre completo" />
                  <Field label="Empresa / Comunidad" placeholder="Nombre empresa" />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Correo" placeholder="correo@empresa.cl" icon={Mail} />
                  <Field label="Teléfono" placeholder="+56 9 0000 0000" icon={Phone} />
                </div>

                <SectionTitle title="Servicio requerido" />

                <div className="grid md:grid-cols-2 gap-5">
                  <SelectField
                    label="Tipo de servicio"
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
                  <Field label="Comuna" placeholder="Ej: Santiago" icon={MapPin} />
                  <Field label="Cantidad de guardias" placeholder="Ej: 2" icon={Users} />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <SelectField
                    label="Horario requerido"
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
                  {[
                    "Cámaras CCTV",
                    "Control de acceso",
                    "Alarmas",
                    "Cerco eléctrico",
                    "GPS",
                    "Barreras vehiculares",
                  ].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#071225]/70 px-4 py-3 text-sm text-slate-200"
                    >
                      <input type="checkbox" className="h-4 w-4" />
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
                    placeholder="Describe brevemente tu necesidad..."
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
                  />
                </div>

                <button
                  type="button"
                  className="mt-3 rounded-xl bg-[#d62828] hover:bg-[#ef4444] px-7 py-4 font-semibold transition-all duration-300 shadow-[0_0_25px_rgba(220,38,38,0.35)] hover:scale-[1.02]"
                >
                  Enviar solicitud de cotización
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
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
  icon: Icon,
}: {
  label: string;
  placeholder: string;
  icon?: React.ElementType;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-200">{label}</label>

      <div className="relative mt-2">
        {Icon && (
          <Icon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-300" />
        )}

        <input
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
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-200">{label}</label>

      <select className="mt-2 w-full rounded-xl border border-white/10 bg-[#071225]/80 px-4 py-3 text-white outline-none focus:border-blue-300">
        <option value="">Seleccionar</option>
        {options.map((item) => (
          <option key={item}>{item}</option>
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