import {
    ShieldCheck,
    RadioTower,
    Car,
    Camera,
    BarChart3,
    Cpu,
    Zap,
    Cctv,
    MapPin,
    Fence,
    DoorOpen,
    Siren,
    Flame,
    LockKeyhole,
    ArrowLeft ,
  } from "lucide-react";
  import Link from "next/link";
  
  //const seguridadFisica = [
  //  { icon: ShieldCheck, title: "Guardias de seguridad" },
  //  { icon: RadioTower, title: "Central de operaciones" },
  //  { icon: Car, title: "Patrullaje móvil 24/7" },
  //  { icon: Camera, title: "Monitoreo CCTV en tiempo real" },
  //  { icon: BarChart3, title: "Indicadores KPI del servicio" },
  //  { icon: RadioTower, title: "Central de operaciones 24/7" },
  //];

  const seguridadFisica = [{
    title: "Guardias de seguridad",
    image: "/servicios/fisico/guardias.png",
  },
  {
    title: "Central de operaciones",
    image: "/servicios/fisico/monitoreo.png",
  },
  {
    title: "Patrullaje móvil 24/7",
    image: "/servicios/fisico/patrullaje.png",
  },
  {
    title: "Monitoreo CCTV en tiempo real",
    image: "/servicios/fisico/cctv.png",
  },
  {
    title: "Indicadores KPI del servicio",
    image: "/servicios/fisico/kpi.png",

  },
  {
    title: "GGSS Motorizados",
    image: "/servicios/fisico/moto.png",
  },
]
  
  //const seguridadElectronica = [
  //  { icon: Cctv, title: "Circuito Cerrado de TV" },
  //  { icon: MapPin, title: "GPS" },
  //  { icon: Fence, title: "Cerco eléctrico" },
  //  { icon: Camera, title: "Cámaras de seguridad" },
  //  { icon: DoorOpen, title: "Barreras vehiculares" },
  //  { icon: LockKeyhole, title: "Control de acceso" },
  //  { icon: Cpu, title: "Torniquetes" },
  //  { icon: Zap, title: "Motores para portones" },
  //  { icon: Flame, title: "Sistema de alarma contra incendios" },
  //  { icon: Siren, title: "Sistema de alarma contra intrusos" },
  //];

  const seguridadElectronica = [
    {
      
      title: "Circuito Cerrado de TV",
      image: "/servicios/electrico/camara.png",
    },
    {
    
      title: "Cerco eléctrico",
      image: "/servicios/electrico/cercos.png",
    },
    {
      
      title: "Barreras vehiculares",
      image: "/servicios/electrico/barreras.png",
    },
    {
      
      title: "Control de acceso",
      image: "/servicios/electrico/acceso.png",
    },
    {
      
      title: "Torniquetes",
      image: "/servicios/electrico/torniquetes.png",
    },
    {
      
        title: "Alarmas",
        image: "/servicios/electrico/alarmas.png",
      },
  ];
  
  export default function ServiciosPage() {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] text-white">
        <section className="px-6 lg:px-16 py-20">
          <div className="max-w-7xl mx-auto">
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
                shadow-[0_0_20px_rgba(37,99,235,0.25)]
              "
            >
              <ArrowLeft className="h-5 w-5" />
              Volver al inicio
            </Link>
            </div>
            <div className="w-full max-w-full sm:max-w-[620px] lg:max-w-[900px]">
            <div className="flex items-center gap-4">
                <img
                  src="/logo2.png"
                  alt="Grupo Patagonia"
                  className="h-35 w-35 object-contain opacity-90"
                />

                 <div className="flex flex-col">
                   <p className="text-blue-200 font-semibold tracking-[0.25em] uppercase text-sm">
                     Servicios
                   </p>

                   <h3 className="text-white font-black text-lg leading-none">
                     Grupo Patagonia
                   </h3>
                 </div>
              </div>

              <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] sm:leading-tight">
                Seguridad Física y Electrónica para empresas
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-full sm:max-w-xl">
                Integramos guardias, monitoreo, patrullaje, tecnología y reportes
                operativos para entregar un servicio moderno, trazable y medible.
              </p>
            </div>
            <div className="mt-16 grid lg:grid-cols-2 gap-8">
              <ServiceBlock
                title="Seguridad física"
                description="Cobertura operativa presencial, supervisión permanente y control en terreno para instalaciones críticas, condominios, retail, bodegas, oficinas y faenas."
                items={seguridadFisica}
              />
  
              <ServiceBlock
                title="Seguridad electrónica"
                description="Diseño, instalación e integración de sistemas tecnológicos para prevención, control, monitoreo y respuesta ante eventos."
                items={seguridadElectronica}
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
  
  function ServiceBlock({
    title,
    description,
    items,
  }: {
    title: string;
    description: string;
    items: {
      icon?: React.ElementType;
      title: string;
      image?: string;
    }[];
  }) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] backdrop-blur-xl p-6 md:p-8 shadow-2xl">
        <h2 className="text-2xl md:text-3xl font-black">{title}</h2>
  
        <p className="mt-4 text-slate-300 leading-relaxed">{description}</p>
  
        <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {items.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title}>
                {item.image && (
                  <div className="h-52 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {Icon && <Icon className="h-6 w-6 text-white" />}
              
                <h3>{item.title}</h3>
              </div>
            );
            })}
        </div>
      </div>
    );
  }