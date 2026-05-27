import {
    ArrowLeft,
    Camera,
    DoorOpen,
    Fence,
    ShieldCheck,
    Cpu,
    Siren,
    RadioTower,
    MonitorCheck,
    LockKeyhole,
    Zap,
    Network,
    BadgeCheck,
  } from "lucide-react";
  import Link from "next/link";
  const tecnologias = [
    {
      icon: Camera,
      title: "Cámaras de seguridad",
      text: "Sistemas CCTV, visualización remota, monitoreo preventivo y respaldo de evidencia.",
    },
    {
      icon: DoorOpen,
      title: "Torniquetes",
      text: "Control de ingreso peatonal para edificios, empresas, instalaciones y zonas restringidas.",
    },
    {
      icon: Fence,
      title: "Cercos eléctricos",
      text: "Protección perimetral disuasiva integrada a protocolos de seguridad.",
    },
    {
      icon: LockKeyhole,
      title: "Control de acceso",
      text: "Validación de personas, visitas, trabajadores y proveedores.",
    },
    {
      icon: Siren,
      title: "Alarmas",
      text: "Sistemas contra intrusión, eventos críticos y alertas operativas.",
    },
    {
      icon: RadioTower,
      title: "Monitoreo operativo",
      text: "Supervisión remota de eventos, cámaras y puntos críticos.",
    },
  ];
  
  export default function TecnologiaPage() {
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
                     Tecnología
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>
  
                <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-tight">
                  Seguridad electrónica integrada a la operación
                </h1>
  
                <p className="mt-6 text-lg text-slate-200 leading-relaxed">
                  Integramos cámaras, torniquetes, cercos eléctricos, alarmas,
                  control de acceso y sistemas de monitoreo para fortalecer la
                  seguridad física con respaldo tecnológico.
                </p>
  
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/cotizar"
                    className="rounded-xl bg-[#d62828] hover:bg-[#ef4444] px-7 py-4 font-semibold transition-all duration-300 shadow-[0_0_25px_rgba(220,38,38,0.35)]"
                  >
                    Cotizar tecnología
                  </Link>
  
                  <Link
                    href="/contacto"
                    className="rounded-xl border border-white/10 bg-white/10 hover:bg-white/20 px-7 py-4 font-semibold transition-all duration-300"
                  >
                    Hablar con un especialista
                  </Link>
                </div>
              </div>
  
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] backdrop-blur-xl p-8 shadow-2xl">
                <div className="h-16 w-16 rounded-2xl bg-[#0d4fb8] flex items-center justify-center shadow-[0_0_25px_rgba(37,99,235,0.35)]">
                  <MonitorCheck className="h-8 w-8 text-white" />
                </div>
  
                <h2 className="mt-7 text-3xl font-black">
                  Tecnología para prevenir, controlar y responder
                </h2>
  
                <p className="mt-5 text-slate-300 leading-relaxed">
                  La seguridad moderna no depende solo de presencia física.
                  Requiere sistemas conectados, monitoreo oportuno, control de
                  eventos y evidencia disponible para la toma de decisiones.
                </p>
  
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  {[
                    "Control operacional",
                    "Evidencia visual",
                    "Alertas preventivas",
                    "Acceso restringido",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-4"
                    >
                      <BadgeCheck className="h-5 w-5 text-blue-300" />
                      <span className="text-slate-200 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
  
            <div className="mt-28">
              <div className="flex items-center gap-4">
                <Cpu className="h-10 w-10 text-blue-400" />
                <h2 className="text-3xl md:text-5xl font-black">
                  Soluciones tecnológicas
                </h2>
              </div>
  
              <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {tecnologias.map((item) => {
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
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
  
            <div className="mt-28 grid lg:grid-cols-2 gap-8">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl">
                <Network className="h-12 w-12 text-blue-300" />
  
                <h2 className="mt-6 text-3xl font-black">
                  Integración con marcas líderes
                </h2>
  
                <p className="mt-5 text-slate-300 leading-relaxed">
                  La operación puede incorporar equipos de fabricantes reconocidos,
                  incluyendo soluciones Hikvision, cámaras IP, grabadores,
                  controladores, sensores y otros dispositivos compatibles con
                  proyectos de seguridad electrónica.
                </p>
              </div>
  
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl">
                <ShieldCheck className="h-12 w-12 text-blue-300" />
  
                <h2 className="mt-6 text-3xl font-black">
                  Seguridad física + tecnología
                </h2>
  
                <p className="mt-5 text-slate-300 leading-relaxed">
                  Los sistemas tecnológicos complementan la labor de los guardias,
                  permitiendo mayor cobertura, mejor trazabilidad, respuesta más
                  rápida y control permanente de puntos críticos.
                </p>
              </div>
            </div>
  
            <div className="mt-28 rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#0d4fb8]/35 to-[#071225]/50 p-10 backdrop-blur-xl">
              <Zap className="h-12 w-12 text-blue-300" />
  
              <h2 className="mt-6 text-3xl md:text-5xl font-black leading-tight">
                Tecnología diseñada para operaciones reales
              </h2>
  
              <p className="mt-6 max-w-4xl text-lg text-slate-200 leading-relaxed">
                Nuestro enfoque combina equipamiento, instalación, monitoreo y
                operación diaria para entregar soluciones funcionales, escalables
                y alineadas con las necesidades de cada cliente.
              </p>
  
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/cotizar"
                  className="rounded-xl bg-[#d62828] hover:bg-[#ef4444] px-8 py-4 font-semibold transition-all duration-300"
                >
                  Solicitar cotización
                </Link>
  
                <Link
                  href="/servicios"
                  className="rounded-xl border border-white/10 bg-white/10 hover:bg-white/20 px-8 py-4 font-semibold transition-all duration-300"
                >
                  Ver servicios
                </Link>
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