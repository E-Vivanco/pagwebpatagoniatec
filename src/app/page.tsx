"use client";

import {
  ShieldCheck,
  Camera,
  Bot,
  MessageCircle,
  LockKeyhole,
  RadioTower,
  Building2,
  ArrowRight,
  Users, Clock, Award,
  Phone,
} from "lucide-react";
import { Menu, X } from "lucide-react";
import { useState,useEffect } from "react";
import FloatingChatBot from "@/components/FloatingChatBot";
import Link from "next/link";
import { FaFacebookF, FaInstagram,FaLinkedin } from "react-icons/fa";
import { supabase } from "@/lib/SupabaseClient";
import { LogIn, LogOut, LayoutDashboard } from "lucide-react";

const heroImages = [
  "/hero/imagen_9_0.jpg",
  "/hero/imagen_1.jpg",
  "/hero/imagen_3.jpg",
  "/hero/imagen_10_0.jpg",
  "/hero/imagen_4.jpg",
  "/hero/imagen_0.jpg"
  
];
const services = [
  {
    icon: ShieldCheck,
    title: "Guardias de seguridad",
    text: "Dotación profesional, control operativo y supervisión permanente.",
  },
  {
    icon: Camera,
    title: "Cámaras",
    text: "Analítica de video, detección de eventos y evidencia trazable.",
  },
  {
    icon: LockKeyhole,
    title: "Control de acceso",
    text: "Validación de personas, visitas, proveedores y zonas restringidas.",
  },
  {
    icon: RadioTower,
    title: "Monitoreo 24/7",
    text: "Centro de monitoreo, alertas, incidentes y reportes para clientes.",
  },
];


export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const cargarUsuario = async () => {
      const { data } = await supabase.auth.getUser();
      setUserEmail(data.user?.email ?? null);
    };

    cargarUsuario();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    setUserEmail(null);
  };
  return (
    <main className="min-h-screen bg-[#0a2d6f] text-white overflow-hidden relative">
       {/* BACKGROUND CAROUSEL */}
    <div className="absolute inset-0 z-0 overflow-hidden">
      {heroImages.map((image, index) => (
        <div
        key={`${image}-${index}`}
          className="
      absolute
      inset-0
      opacity-0
      animate-heroFade
      flex
      items-center
      justify-end
      pr-10
      lg:pr-24
    "
    style={{
      backgroundImage: `url('${image}')`,
      backgroundSize: "65",
      backgroundPosition: "center top",
      backgroundRepeat: "no-repeat",
      animationDelay: `${index * 5}s`,
      filter: "contrast(1.18) brightness(1.18) saturate(1.1)",
    }}
        />
      ))}
    </div>

{/* OVERLAY SUAVE */}
<div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0a2d6f]/35 via-[#0a2d6f]/8 to-transparent" />

{/* FADE INFERIOR */}
<div className="absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-b from-transparent to-[#0a2d6f]/80" />

{/* BOTTOM FADE */}
<div className="absolute inset-x-0 top-[420px] z-0 h-[260px] bg-gradient-to-b from-transparent to-[#071225]" />
      
      {/* HERO */}
      <section className="relative min-h-screen px-6 lg:px-16 py-6">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,7,13,.15),#05070d)]" />
        <div className="relative z-10 max-w-7xl mx-auto backdrop-blur-[1px]">
          
        {/*<div className="relative z-10 max-w-7xl mx-auto backdrop-blur-[1px] rounded-3xl max-w-[620px]">*/}

          {/* NAVBAR */}
          <nav className="relative flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-3 md:px-5 py-3 md:py-4 shadow-2xl">
          <div className="flex flex-col items-center shrink-0">
          <img
            src="/logo.png"
            alt="Grupo Patagonia"
            className="h-45 w-45 md:h-30 md:w-30 object-contain brightness-110 contrast-125 drop-shadow-[0_0_5px_rgba(255,255,255,0.25)]"
          />

          <div
          className="
          mt-2
          px-2
          py-2
          rounded-md
          bg-[#2a2f36]
          border
          border-slate-600/40
          shadow-[0_4px_20px_rgba(0,0,0,0.35)]
        "
          >
            <h1 className="text-lg md:text-xm font-black tracking-[0.11em] uppercase">
  <span className="text-[#5B8CFF]">Grupo</span>
  <span className="text-[#fff] ml-1">Patagonia</span>
</h1>
          </div>
        </div>
  {/* DESKTOP */}
  <div className="hidden lg:flex items-center gap-3 text-xs md:text-sm text-slate-200 whitespace-nowrap px-1">
    {[
      { label: "Inicio", href: "/" },
      { label: "Servicios", href: "/servicios" },
      { label: "Tecnología", href: "/tecnologia" },
      { label: "Nosotros", href: "/nosotros" },
      { label: "Contacto", href: "/contacto" },
      { label: "Partime", href: "/partime" },
      { label: "Enrolar", href: "/enrolar" },
    ].map((item) => (
      <button
        key={item.label}
        className="bg-[#0509A6] hover:bg-[#1b5fd1] text-white rounded-xl px-5 py-2.5 font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.35)] hover:shadow-[0_0_30px_rgba(37,99,235,0.55)] hover:scale-105 border border-white/10 backdrop-blur-xl"
      >
        <Link
          href={item.href}
          className="hover:text-white transition"
        >
          {item.label}
        </Link>
      </button>
    ))}

    <button className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-6 py-2.5 font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.35)] hover:shadow-[0_0_35px_rgba(239,68,68,0.55)] hover:scale-105 border border-red-300/20 backdrop-blur-xl">
      <Link
        href="/cotizar"
        className="flex items-center gap-2"
        
      >
        Cotizar
      </Link>
      
    </button>
    <div className="hidden lg:flex items-center gap-2 hover:scale-110 shadow-[0_0_15px_rgba(...)]">
        {userEmail ? (
          <>
            <Link
              href="/admin-web"
              title="Panel de administración"
              className="
                h-11 w-11
                rounded-xl
                border border-white/10
                bg-white/10
                flex items-center justify-center
                text-white
                hover:bg-[#0d4fb8]
                transition-all
                duration-300
              "
            >
              <LayoutDashboard className="h-5 w-5" />
            </Link>
        
            <button
              onClick={logout}
              title="Cerrar sesión"
              className="
                h-11 w-11
                rounded-xl
                border border-white/10
                bg-white/10
                flex items-center justify-center
                text-white
                hover:bg-red-600
                transition-all
                duration-300
              "
            >
              <LogOut className="h-5 w-5" />
            </button>
          </>
        ) : (
          <Link
            href="/login"
            title="Iniciar sesión"
            className="
              h-11 w-11
              rounded-xl
              border border-white/10
              bg-white/10
              flex items-center justify-center
              text-white
              hover:bg-green-600
              transition-all
              duration-300
            "
          >
            <LogIn className="h-5 w-5" />
          </Link>
        )}
      </div>
        
    </div>

  {/* MOBILE BUTTON */}
  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="lg:hidden h-12 w-12 rounded-xl border border-white/10 bg-white/10 flex items-center justify-center text-white"
  >
    {menuOpen ? (
      <X className="h-6 w-6" />
    ) : (
      <Menu className="h-6 w-6" />
    )}
  </button>

  {/* MOBILE MENU */}
  {menuOpen && (
    <div className="absolute left-0 right-0 top-full mt-3 z-50 rounded-2xl border border-white/10 bg-[#071225]/95 backdrop-blur-xl p-5 shadow-2xl lg:hidden">
      <div className="flex flex-col gap-3 text-white">
        {[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: "Tecnología", href: "/tecnologia" },
          { label: "Nosotros", href: "/nosotros" },
          { label: "Contacto", href: "/contacto" },
          { label: "Partime", href: "/partime" },
          { label: "Enrolar", href: "/enrolar" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="rounded-xl bg-[#0509A6] hover:bg-[#1b5fd1] px-5 py-3 font-semibold transition"
          >
            {item.label}
          </Link>
        ))}

        <Link
          href="/cotizar"
          onClick={() => setMenuOpen(false)}
          className="mt-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 transition"
        >
          Cotizar
        </Link>
      </div>
        {userEmail ? (
          <>
            <Link
              href="/admin-web"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-white/10 px-5 py-3 font-semibold text-white hover:bg-white/20 transition"
            >
              Admin
            </Link>
              
            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="rounded-xl border border-white/10 bg-black/20 px-5 py-3 text-left font-semibold text-white hover:bg-white/10 transition"
            >
              Salir
            </button>
          </>
        ) : (
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl border border-white/10 bg-white/10 px-5 py-3 font-semibold text-white hover:bg-white/20 transition"
          >
            Login
          </Link>
        )}
    </div>
  )}
</nav>
          {/* HERO CONTENT */}
          <div className="grid lg:grid-cols-2 gap-10 items-center pt-40 lg:pt-60">
            {/* LEFT */}
            <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 mb-6">
                <Bot className="h-4 w-4" />
                Seguridad-Protección 
              </div>
            <h1 className="text-6xl md:text-7xl font-bold leading-[1.05] mb-6 tracking-tight">
              Seguridad Privada <br />
              <span className="text-[#5B8CFF]">protege tu paz</span>
            </h1>

            <p className="text-2xl text-gray-300 mb-10 max-w-2xl">
              Más de 20 años protegiendo empresas en Chile con guardias profesionales, 
              tecnología de vanguardia y monitoreo 24/7.
            </p>
          {/*Botones redes*/}
          <div className="mt-6 flex flex-wrap items-center gap-4">
               {/* FACEBOOK */}
               <Link
                 href="https://www.facebook.com/people/Grupo-Patagonia/61585588794342"
                 target="_blank"
                 className="
                   flex items-center gap-2
                   rounded-xl
                   border border-white/10
                   bg-white/5
                   px-4 py-3
                   text-white
                   hover:bg-[#1877F2]/20
                   transition-all
                   duration-300
                 "
               >
                 <FaFacebookF className="h-5 w-5 text-[#1877F2]" />
                 <span className="text-sm font-medium">
                   Facebook
                 </span>
               </Link>

               {/* INSTAGRAM */}
               <Link
                 href="https://www.instagram.com/grupopatagonia_cl/"
                 target="_blank"
                 className="
                   flex items-center gap-2
                   rounded-xl
                   border border-white/10
                   bg-white/5
                   px-4 py-3
                   text-white
                   hover:bg-pink-500/20
                   transition-all
                   duration-300
                 "
               >
                 <FaInstagram className="h-5 w-5 text-pink-400" />
                 <span className="text-sm font-medium">
                   Instagram
                 </span>
               </Link>
                
                {/* Linkedin */}
               <Link
                 href="https://www.linkedin.com/in/grupo-patagonia-b245981ba/"
                 target="_blank"
                 className="
                   flex items-center gap-2
                   rounded-xl
                   border border-white/10
                   bg-white/5
                   px-4 py-3
                   text-white
                   hover:bg-[#1877F2]/20
                   transition-all
                   duration-300
                 "
               >
                 <FaLinkedin className="h-5 w-5 text-[#1877F2]" />
                 <span className="text-sm font-medium">
                   Linkedin
                 </span>
               </Link>

               {/* CALL CENTER */}
               <Link
                 href="https://wa.me/56227567113?text=Hola,%20necesito%20información%20sobre%20sus%20servicios"
                 className="
                   flex items-center gap-2
                   rounded-xl
                   border border-green-400/20
                   bg-green-500/10
                   px-5 py-3
                   text-white
                   hover:bg-green-500/20
                   transition-all
                   duration-300
                   shadow-[0_0_15px_rgba(34,197,94,0.15)]
                 "
               >
                 <Phone className="h-5 w-5 text-green-400" />
                 <span className="font-semibold">
                  +56227567113
                 </span>
               </Link>
            </div>
            <br/>
            {/* Trust Bar */}
            <div className="flex flex-wrap gap-x-10 gap-y-6 mb-12 text-sm">
              <div className="flex items-center gap-3">
                <Award className="text-[#5B8CFF]" />
                <div>
                  <div className="font-semibold">20+ Años</div>
                  <div className="text-gray-400">de experiencia</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-[#5B8CFF]" />
                <div>
                  <div className="font-semibold">16+ Clientes</div>
                  <div className="text-gray-400">en todo Chile</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-[#5B8CFF]" />
                <div>
                  <div className="font-semibold">Respuestas</div>
                  <div className="text-gray-400"> Rápidas</div>
                </div>
              </div>
            </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link 
                href="/cotizar"
                className="
                bg-red-600
                hover:bg-red-700
                active:scale-[0.98]
                active:shadow-[0_0_18px_rgba(239,68,68,0.45)]
                text-white
                text-lg
                px-10
                py-7
                rounded-xl
                font-semibold
                transition-all
                duration-200
                shadow-[0_0_10px_rgba(220,38,38,0.18)]
              "
                >
                  Cotizar Ahora
                </Link>

                <Link
                   href="https://wa.me/56998425356?text=Hola,%20necesito%20asesoría%20en%20seguridad"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="
                     border
                     border-white/30
                     bg-white/5
                     hover:bg-white/10
                     text-white
                     text-lg
                     px-10
                     py-7
                     rounded-xl
                     backdrop-blur-xl
                     transition-all
                     duration-300
                     hover:scale-105
                     shadow-[0_0_25px_rgba(255,255,255,0.08)]
                     "
                  >                 
                    Hablar con un experto 
                </Link>
              </div>
            </div>

            
            {/* RIGHT */}
              <div className="relative">
                <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-2xl backdrop-blur-xl">
                  <div className="grid grid-cols-2 gap-4">
                    {/* CAMARAS */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">
                      <Camera className="h-8 w-8 mb-4 text-blue-300" />

                      <p className="text-3xl font-black">24/7</p>

                      <p className="text-sm text-slate-300">
                        Cámaras monitoreadas
                      </p>
                    </div>

                    {/* CUMPLIMIENTO */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">
                      <ShieldCheck className="h-8 w-8 mb-4 text-blue-300" />

                      <p className="text-3xl font-black">99.8%</p>

                      <p className="text-sm text-slate-300">
                        Cumplimiento operativo
                      </p>
                    </div>

                    {/* DASHBOARD */}
                    <div className="col-span-2 rounded-2xl border border-white/10 bg-[#071126] p-5">
                      <div className="flex items-center justify-between mb-5">
                        <p className="font-semibold">
                          Dashboard operacional
                        </p>

                        <span className="inline-flex items-center gap-2 text-xs rounded-full bg-green-500/10 text-green-300 px-3 py-1 border border-green-400/20">
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                          </span>
                          En vivo
                        </span>
                      </div>

                      {/* MINI GRAFICO */}
                      <div className="mb-6 flex items-end gap-3 h-28 rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                        {[45, 70, 55, 88, 64, 92, 78].map((v, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t-xl bg-gradient-to-t from-[#003785] to-blue-300 shadow-[0_0_12px_rgba(59,130,246,0.35)] transition-all duration-500 hover:scale-y-105"
                            style={{ height: `${v}%` }}
                          />
                        ))}
                      </div>
                      
                      {/* KPIS */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <p className="text-lg font-black text-white">18</p>
                          <p className="text-[11px] text-slate-400">
                            Eventos
                          </p>
                        </div>
                      
                        <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <p className="text-lg font-black text-white">04</p>
                          <p className="text-[11px] text-slate-400">
                            Alertas
                          </p>
                        </div>
                      
                        <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <p className="text-lg font-black text-white">12</p>
                          <p className="text-[11px] text-slate-400">
                            Rondas
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                      
          {/* BADGE PROTECCION */}
          <div className="absolute -bottom-7 left-4 inline-flex items-center gap-2 bg-black/70 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm shadow-2xl">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>

            <span className="text-slate-100 font-semibold">
              PROTECCIÓN INTELIGENTE 24/7
            </span>
          </div>

          {/* WHATSAPP */}
          <Link
            href="https://wa.me/56227567113"
            target="_blank"
            className="absolute -bottom-10 right-6 h-20 w-20 rounded-3xl bg-green-500 flex items-center justify-center shadow-2xl shadow-green-950/50 hover:scale-105 transition"
          >
            <MessageCircle className="h-11 w-11 text-white" />
          </Link>
        </div>
        </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="px-6 lg:px-16 py-20 bg-[#05070d]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-blue-300 font-semibold">Servicios</p>

              <h2 className="text-3xl md:text-5xl font-black mt-2">
                Seguridad integral con trazabilidad
              </h2>
            </div>

            <Building2 className="hidden md:block h-12 w-12 text-slate-500" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white/[.04] border border-white/10 rounded-3xl p-6 hover:bg-white/[.07] transition"
                >
                  <Icon className="h-9 w-9 text-blue-300 mb-5" />

                  <h3 className="font-bold text-xl mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <FloatingChatBot />
      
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
                className="rounded-xl bg-[#0509A6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contacto
              </Link>

              <Link
                href="/cotizar"
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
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

