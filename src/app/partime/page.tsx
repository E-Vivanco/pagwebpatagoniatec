"use client";

import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  FileSignature,
  UserCheck,
  LayoutDashboard,
  Download,
  Clock3,
  Search,
  BadgeCheck,
} from "lucide-react";

import Link from "next/link";

const funcionalidades = [
  {
    icon: UserCheck,
    title: "Registro de trabajadores",
    description:
      "Formulario digital para capturar información personal y laboral.",
  },
  {
    icon: FileText,
    title: "Formato Responsive",
    description:
      "Respaldos y visualización desde cualquier dispositivo.",
  },
  {
    icon: FileSignature,
    title: "Firma digital",
    description:
      "Captura firma del trabajador directamente desde el formulario.",
  },
  {
    icon: Download,
    title: "Contrato PDF",
    description:
      "Generación automática de contrato descargable para ambas partes.",
  },
  {
    icon: LayoutDashboard,
    title: "Panel administrativo",
    description:
      "Visualización y monitoreo completo del flujo operativo part-time.",
  },
  {
    icon: Search,
    title: "Búsqueda avanzada",
    description:
      "Consulta registros por nombre, RUT, fecha o instalación.",
  },
];

const beneficios = [
  "Reducción de procesos manuales",
  "Mayor trazabilidad operativa",
  "Respaldo digital auditable",
  "Mejor experiencia para el trabajador",
  "Centralización de información",
  "Ahorro de tiempo administrativo",
];

export default function PartimePage() {
  return (
<main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] text-white">
    <section className="relative z-10 px-6 lg:px-16 py-20">        <div className="max-w-7xl mx-auto">
          {/* VOLVER */}
          <div className="mb-10">
            <Link
              href="/"
              className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-white/10
                hover:bg-white/20
                border
                border-white/10
                px-5
                py-3
                text-white
                font-semibold
                backdrop-blur-xl
                transition-all
                duration-300
                hover:scale-105
              "
            >
              <ArrowLeft className="h-5 w-5" />
              Volver al inicio
            </Link>
          </div>
          <div className="pointer-events-none absolute top-[-200px] left-[-150px] z-0 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-[-200px] right-[-150px] z-0 h-[500px] w-[500px] rounded-full bg-[#d62828]/10 blur-3xl" />          {/* HERO */}
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
  
  {/* TEXTO */}
  <div className="max-w-[620px]">
  <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="Grupo Patagonia"
                  className="h-35 w-35 object-contain opacity-90"
                />

                 <div className="flex flex-col">
                   <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase text-sm">
                     Plataforma Partime
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>

    <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-tight">
      Gestión digital de turnos Part-Time
    </h1>

    <p className="mt-6 text-lg text-slate-200 leading-relaxed">
      Aplicación web desarrollada para registrar trabajadores,
      generar contratos digitales y monitorear todo el flujo operativo
      desde un panel administrativo centralizado.
    </p>

    <div className="mt-8 flex flex-wrap gap-4">
      <Link
        href="https://partime.grupo-patagonia.com/forms/partime"
        className="
          rounded-xl
          bg-red-600
          hover:bg-red-700
          px-7
          py-4
          font-semibold
          transition-all
          duration-300
          shadow-[0_0_25px_rgba(220,38,38,0.35)]
        "
      >
        Registrar trabajador
      </Link>

      <Link
        href="/contacto"
        className="
          rounded-xl
          border
          border-white/10
          bg-white/10
          hover:bg-white/20
          px-7
          py-4
          font-semibold
          transition-all
          duration-300
        "
      >
        Solicitar demo
      </Link>
    </div>
  </div>

  {/* IMAGEN */}
  <div className="flex justify-center lg:justify-end">
    <div className="relative max-w-[360px]">
      
      {/* GLOW */}
      <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

      <img
        src="/partime/formulario.png"
        alt="Formulario Partime"
        className="
          relative
          z-10
          rounded-3xl
          border
          border-white/10
          shadow-2xl
          w-full
          object-contain
        "
      />
    </div>
  </div>
</div>
          {/* DESCRIPCION */}
          <div className="mt-28 max-w-5xl">
            <h2 className="text-3xl md:text-5xl font-black">
              ¿Qué resuelve esta plataforma?
            </h2>

            <p className="mt-8 text-lg text-slate-300 leading-relaxed">
              El proceso de contratación part-time suele depender de planillas,
              documentos físicos, validaciones manuales y múltiples canales de
              comunicación.
            </p>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Nuestra solución centraliza el registro del trabajador, captura
              documentos, firma digital, selfie y genera automáticamente un
              contrato PDF descargable como respaldo para cliente y trabajador.
            </p>
          </div>

          {/* FUNCIONALIDADES */}
          <div className="mt-24">
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-10 w-10 text-blue-400" />

              <h2 className="text-3xl md:text-5xl font-black">
                Funcionalidades principales
              </h2>
            </div>

            <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {funcionalidades.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7 hover:bg-[#0d4fb8]/20 transition-all duration-300"
                  >
                    <div className="h-14 w-14 rounded-2xl bg-[#0d4fb8] flex items-center justify-center shadow-[0_0_25px_rgba(37,99,235,0.35)]">
                      <Icon className="h-7 w-7 text-white" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FLUJO */}
          <div className="mt-28">
            <div className="flex items-center gap-4">
              <Clock3 className="h-10 w-10 text-blue-400" />

              <h2 className="text-3xl md:text-5xl font-black">
                Flujo operativo digital
              </h2>
            </div>

            <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
              {[
                "El trabajador completa el formulario digital.",
                "Adjunta antecedentes y firma electrónicamente.",
                "El sistema genera automáticamente el contrato PDF.",
                "El administrador monitorea el proceso desde el panel.",
              ].map((step, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-white/10 bg-black/20 p-6"
                >
                  <div className="h-12 w-12 rounded-full bg-[#d62828] flex items-center justify-center font-black text-xl">
                    {index + 1}
                  </div>

                  <p className="mt-6 text-slate-200 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* BENEFICIOS */}
          <div className="mt-28">
            <div className="flex items-center gap-4">
              <BadgeCheck className="h-10 w-10 text-blue-400" />

              <h2 className="text-3xl md:text-5xl font-black">
                Beneficios operativos
              </h2>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-5">
              {beneficios.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5"
                >
                  <div className="h-3 w-3 rounded-full bg-[#d62828]" />

                  <p className="text-lg text-slate-200">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CIERRE */}
          <div className="mt-32 rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#0d4fb8]/30 to-[#071225]/50 p-10 backdrop-blur-xl">
            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Tecnología desarrollada para operaciones reales
            </h2>

            <p className="mt-6 max-w-4xl text-lg text-slate-200 leading-relaxed">
              Una plataforma diseñada para transformar procesos manuales en
              flujos digitales trazables, auditables y eficientes para empresas
              que operan servicios part-time a gran escala.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/cotizar"
                className="rounded-xl bg-red-600 hover:bg-red-700 px-8 py-4 font-semibold transition-all duration-300"
              >
                Solicitar demostración
              </Link>

              <Link
                href="/contacto"
                className="rounded-xl border border-white/10 bg-white/10 hover:bg-white/20 px-8 py-4 font-semibold transition-all duration-300"
              >
                Contactar ejecutivo
              </Link>
            </div>
          </div>
        </div>
      </section>
      <footer className="relative border-t border-white/10 bg-[#05070d]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-center md:flex-row md:text-left">

            <div className="flex items-center gap-4">
              <img
                src="/logo.png"
                alt="Grupo Patagonia"
                className="h-25 w-25 object-contain opacity-90"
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
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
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