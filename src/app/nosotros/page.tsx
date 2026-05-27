import {
    ArrowLeft,
    Truck,
    Wallet,
    Users,
    ShieldAlert,
    Cpu,
    Building2,
    CheckCircle2,
    BadgeCheck,
  } from "lucide-react";
  import Link from "next/link";

  const departamentos = [
    {
      icon: Truck,
      title: "Logística",
      text: "Coordinación operativa, control de recursos, distribución de equipamiento y apoyo permanente a las instalaciones.",
    },
    {
      icon: Wallet,
      title: "Finanzas",
      text: "Gestión administrativa, control presupuestario, facturación, pagos y soporte financiero para la continuidad del servicio.",
    },
    {
      icon: Users,
      title: "RRHH",
      text: "Reclutamiento, selección, documentación, turnos, asistencia y acompañamiento del personal operativo.",
    },
    {
      icon: ShieldAlert,
      title: "Prevención de Riesgos",
      text: "Control de cumplimiento, protocolos de seguridad, capacitaciones, inspecciones y gestión preventiva en terreno.",
    },
    {
      icon: Cpu,
      title: "Informática",
      text: "Soporte tecnológico, integración de plataformas, desarrollo de aplicaciones a medida.",
    },
    {
        icon: BadgeCheck,
        title: "Técnico",
        text: "Sistemas internos, seguridad electrónica, monitoreo, integración de plataformas y continuidad digital.",
      },
  ];
  
  export default function NosotrosPage() {
    return (
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] text-white">
        <div className="pointer-events-none absolute top-[-200px] left-[-150px] h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-[#d62828]/10 blur-3xl" />
  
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
  
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
              <div className="flex items-center gap-4">
                <img
                  src="/logo2.png"
                  alt="Grupo Patagonia"
                  className="h-35 w-35 object-contain opacity-90"
                />

                 <div className="flex flex-col">
                   <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase text-sm">
                     Nosotros
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>
  
                <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-tight">
                  Una organización preparada para operar seguridad moderna
                </h1>
  
                <p className="mt-6 text-lg text-slate-200 leading-relaxed">
                  Contamos con áreas internas especializadas que permiten entregar
                  un servicio de seguridad ordenado, medible y con soporte
                  permanente para clientes, trabajadores e instalaciones.
                </p>
  
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  {[
                    "Gestión operativa centralizada",
                    "Soporte administrativo",
                    "Control documental",
                    "Tecnología aplicada al servicio",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4"
                    >
                      <CheckCircle2 className="h-5 w-5 text-blue-300" />
                      <span className="text-slate-200 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
  
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] backdrop-blur-xl p-8 shadow-2xl">
                <Building2 className="h-14 w-14 text-blue-300 mb-6" />
  
                <h2 className="text-3xl font-black">
                  Estructura interna orientada al servicio
                </h2>
  
                <p className="mt-5 text-slate-300 leading-relaxed">
                  Cada departamento cumple un rol clave para asegurar continuidad
                  operacional, respuesta oportuna, cumplimiento normativo y una
                  experiencia profesional para nuestros clientes.
                </p>
  
                <div className="mt-8 rounded-2xl bg-[#0d4fb8]/25 border border-blue-300/20 p-5">
                  <p className="text-blue-100 font-semibold">
                    Nuestro enfoque combina personas, procesos y tecnología para
                    entregar seguridad con trazabilidad y control.
                  </p>
                </div>
              </div>
            </div>
  
            <div className="mt-28">
              <h2 className="text-3xl md:text-5xl font-black">
                Departamentos estratégicos
              </h2>
  
              <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {departamentos.map((item) => {
                  const Icon = item.icon;
  
                  return (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7 hover:bg-[#0d4fb8]/25 transition-all duration-300"
                    >
                      <div className="h-14 w-14 rounded-2xl bg-[#0d4fb8] flex items-center justify-center shadow-[0_0_25px_rgba(37,99,235,0.35)]">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
  
                      <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
  
                      <p className="mt-4 text-slate-300 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
  
            <div className="mt-28 rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#0d4fb8]/35 to-[#071225]/50 p-10 backdrop-blur-xl">
              <h2 className="text-3xl md:text-5xl font-black">
                Seguridad con respaldo organizacional
              </h2>
  
              <p className="mt-6 max-w-4xl text-lg text-slate-200 leading-relaxed">
                No solo entregamos personal de seguridad. Entregamos una estructura
                completa de soporte, control y mejora continua para que cada
                servicio funcione con eficiencia, responsabilidad y trazabilidad.
              </p>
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