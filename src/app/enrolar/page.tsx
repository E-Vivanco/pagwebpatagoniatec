import {
    ArrowLeft,
    UserPlus,
    FolderUp,
    LayoutDashboard,
    CheckCircle2,
    FileSignature,
    ShieldCheck,
    Clock3,
    Search,
    BadgeCheck,
    XCircle,
  } from "lucide-react";
import Link from "next/link";

  const funcionalidades = [
    {
      icon: UserPlus,
      title: "Registro inicial",
      description:
        "Formulario digital para capturar datos personales, salud, dirección, contacto de emergencia, información bancaria, estudios, tallas y firma digital.",
    },
    {
      icon: FolderUp,
      title: "Carga de documentación",
      description:
        "Segunda etapa para subir cédula, currículum, certificados, antecedentes y documentos requeridos para validar la postulación.",
    },
    {
      icon: LayoutDashboard,
      title: "Panel administrativo",
      description:
        "Panel interno para revisar postulantes, controlar estados, aprobar o rechazar ingresos y mantener trazabilidad del proceso.",
    },
    {
      icon: Search,
      title: "Búsqueda y filtros",
      description:
        "Consulta postulantes por nombre, RUT, correo, estado, perfil o etapa del proceso.",
    },
    {
      icon: FileSignature,
      title: "Firma digital",
      description:
        "Captura de firma del trabajador como respaldo del proceso de ingreso.",
    },
    {
      icon: ShieldCheck,
      title: "Trazabilidad completa",
      description:
        "Control del avance por etapas, documentos cargados, revisión administrativa y estado final del postulante.",
    },
  ];
  
  const flujo = [
    {
      title: "Etapa 1",
      text: "El trabajador completa el formulario de ingreso con sus datos personales y laborales.",
    },
    {
      title: "Etapa 2",
      text: "El postulante sube la documentación requerida para revisión.",
    },
    {
      title: "Panel Admin",
      text: "El equipo administrativo revisa antecedentes y aprueba o rechaza el ingreso.",
    },
  ];
  
  export default function EnrolarPage() {
    return (
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] text-white">
        <div className="pointer-events-none absolute top-[-200px] left-[-150px] z-0 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-200px] right-[-150px] z-0 h-[500px] w-[500px] rounded-full bg-[#d62828]/10 blur-3xl" />
  
        <section className="relative z-10 px-6 lg:px-16 py-20">
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="mb-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-5 py-3 text-white font-semibold backdrop-blur-xl transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="h-5 w-5" />
                Volver al inicio
              </Link>
            </div>
  
            {/* HERO */}
            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
              <div className="max-w-[660px]">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="Grupo Patagonia"
                  className="h-35 w-35 object-contain opacity-90"
                />

                 <div className="flex flex-col">
                   <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase text-sm">
                     Portal de Ingreso
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>
  
                <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-tight">
                  Enrolamiento digital de trabajadores
                </h1>
  
                <p className="mt-6 text-lg text-slate-200 leading-relaxed">
                  Plataforma web desarrollada para registrar trabajadores, recibir
                  documentación, revisar postulantes y administrar el proceso de
                  incorporación desde un panel centralizado.
                </p>
  
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="https://enrolar.grupo-patagonia.com/"
                    className="rounded-xl bg-red-600 hover:bg-red-700 px-7 py-4 font-semibold transition-all duration-300 shadow-[0_0_25px_rgba(220,38,38,0.35)]"
                  >
                    Iniciar enrolamiento
                  </Link>
  
                  <Link
                    href="/contacto"
                    className="rounded-xl border border-white/10 bg-white/10 hover:bg-white/20 px-7 py-4 font-semibold transition-all duration-300"
                  >
                    Ver panel admin
                  </Link>
                </div>
  
                <div className="mt-10 grid sm:grid-cols-3 gap-4">
                  {[
                    { label: "Etapas", value: "2" },
                    { label: "Panel", value: "Admin" },
                    { label: "Estados", value: "A/R" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur-xl"
                    >
                      <p className="text-2xl font-black">{item.value}</p>
                      <p className="text-sm text-slate-300">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
  
              {/* IMAGEN */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative max-w-[430px]">
                  <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl" />
  
                  <img
                    src="/enrolar/portal.png"
                    alt="Portal de ingreso de trabajadores"
                    className="relative z-10 w-full rounded-3xl border border-white/10 object-contain shadow-2xl"
                  />
                </div>
              </div>
            </div>
  
            {/* DESCRIPCION */}
            <div className="mt-24 max-w-5xl">
              <h2 className="text-3xl md:text-5xl font-black">
                Digitalización completa del proceso de ingreso
              </h2>
  
              <p className="mt-8 text-lg text-slate-300 leading-relaxed">
                El proceso de incorporación de trabajadores requiere orden,
                documentación, validación y seguimiento. Esta plataforma permite
                centralizar todo el flujo, desde el registro inicial hasta la
                aprobación administrativa.
              </p>
  
              <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                Con formularios digitales, carga documental y panel de revisión,
                la empresa obtiene mayor control, trazabilidad y respaldo
                operativo para cada postulante.
              </p>
            </div>
  
            {/* FLUJO */}
            <div className="mt-28">
              <div className="flex items-center gap-4">
                <Clock3 className="h-10 w-10 text-blue-400" />
  
                <h2 className="text-3xl md:text-5xl font-black">
                  Flujo de enrolamiento
                </h2>
              </div>
  
              <div className="mt-12 grid md:grid-cols-3 gap-6">
                {flujo.map((item, index) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7"
                  >
                    <div className="h-12 w-12 rounded-full bg-[#d62828] flex items-center justify-center font-black text-xl">
                      {index + 1}
                    </div>
  
                    <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
  
                    <p className="mt-4 text-slate-300 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
  
            {/* FUNCIONALIDADES */}
            <div className="mt-28">
              <div className="flex items-center gap-4">
                <BadgeCheck className="h-10 w-10 text-blue-400" />
  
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
                      className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7 hover:bg-[#0d4fb8]/25 transition-all duration-300"
                    >
                      <div className="h-14 w-14 rounded-2xl bg-[#0d4fb8] flex items-center justify-center shadow-[0_0_25px_rgba(37,99,235,0.35)]">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
  
                      <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
  
                      <p className="mt-3 text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
  
            {/* APROBACION */}
            <div className="mt-28 grid lg:grid-cols-2 gap-8">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl">
                <CheckCircle2 className="h-12 w-12 text-green-400" />
  
                <h2 className="mt-6 text-3xl font-black">
                  Aprobación de postulantes
                </h2>
  
                <p className="mt-5 text-slate-300 leading-relaxed">
                  El panel permite revisar la información del trabajador,
                  validar documentos, controlar estados y aprobar postulantes
                  aptos para continuar el proceso.
                </p>
              </div>
  
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl">
                <XCircle className="h-12 w-12 text-red-400" />
  
                <h2 className="mt-6 text-3xl font-black">
                  Rechazo con trazabilidad
                </h2>
  
                <p className="mt-5 text-slate-300 leading-relaxed">
                  Cuando un postulante no cumple los requisitos, el sistema
                  permite rechazar el ingreso dejando registro del estado y
                  manteniendo respaldo administrativo del proceso.
                </p>
              </div>
            </div>
  
            {/* CIERRE */}
            <div className="mt-32 rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#0d4fb8]/35 to-[#071225]/50 p-10 backdrop-blur-xl">
              <h2 className="text-3xl md:text-5xl font-black leading-tight">
                Una solución propia para ordenar el ingreso de trabajadores
              </h2>
  
              <p className="mt-6 max-w-4xl text-lg text-slate-200 leading-relaxed">
                Esta plataforma transforma un proceso administrativo complejo en
                un flujo digital claro, medible y controlado, entregando respaldo
                para la empresa y una mejor experiencia para cada postulante.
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