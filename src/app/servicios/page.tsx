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
              <p className="text-blue-200 font-semibold tracking-[0.18em] sm:tracking-[0.25em] uppercase text-xs sm:text-sm">
                Servicios
              </p>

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
      //icon: React.ElementType;
      title: string;
    }[];
  }) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] backdrop-blur-xl p-6 md:p-8 shadow-2xl">
        <h2 className="text-2xl md:text-3xl font-black">{title}</h2>
  
        <p className="mt-4 text-slate-300 leading-relaxed">{description}</p>
  
        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {items.map((item) => {
            //const Icon = item.icon;
  
            return (
                <div
                key={item.title}
                className="
                  group
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-black/20
                  hover:bg-[#0d4fb8]/25
                  hover:border-blue-300/30
                  transition-all
                  duration-500
                  shadow-[0_0_20px_rgba(37,99,235,0.08)]
                  hover:shadow-[0_0_35px_rgba(37,99,235,0.22)]
                "
              >
                {item.image && (
                  <div className="h-52 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="
                        h-full
                        w-full
                        object-cover
                        opacity-90
                        group-hover:opacity-100
                        group-hover:scale-110
                        transition-all
                        duration-700
                      "
                    />
                  </div>
                )}
              
                <div className="p-5">
                  
              
                  <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }