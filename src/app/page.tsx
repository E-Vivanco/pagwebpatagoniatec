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
} from "lucide-react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import FloatingChatBot from "@/components/FloatingChatBot";
import Link from "next/link";

const heroImages = [
  "/hero/imagen_0.jpg",
  "/hero/imagen_1.jpg",
  "/hero/imagen_3.jpg",
  "/hero/imagen_6.jpg",
  "/hero/imagen_4.jpg",
  "/hero/imagen_5.jpg"
  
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
      backgroundSize: "150",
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
  <div className="flex items-center gap-2 md:gap-4 shrink-0">
    <img
      src="/logo2.png"
      alt="Logo"
      className="h-20 w-20 md:h-28 md:w-28 object-contain brightness-110 contrast-125 drop-shadow-[0_0_5px_rgba(255,255,255,0.25)]"
    />
  </div>

  {/* DESKTOP */}
  <div className="hidden lg:flex items-center gap-3 text-xs md:text-sm text-slate-200 whitespace-nowrap px-2">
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
        className="bg-[#0d4fb8] hover:bg-[#1b5fd1] text-white rounded-xl px-5 py-2.5 font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.35)] hover:shadow-[0_0_30px_rgba(37,99,235,0.55)] hover:scale-105 border border-white/10 backdrop-blur-xl"
      >
        <a
          href={item.href}
          className="hover:text-white transition"
        >
          {item.label}
        </a>
      </button>
    ))}

    <button className="bg-[#d62828] hover:bg-[#ef4444] text-white rounded-xl px-6 py-2.5 font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.35)] hover:shadow-[0_0_35px_rgba(239,68,68,0.55)] hover:scale-105 border border-red-300/20 backdrop-blur-xl">
      <a
        href="/cotizar"
        className="flex items-center gap-2"
      >
        Cotizar
      </a>
    </button>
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
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="rounded-xl bg-[#0d4fb8] px-5 py-3 font-semibold hover:bg-[#1b5fd1] transition"
          >
            {item.label}
          </a>
        ))}

        <a
          href="/cotizar"
          onClick={() => setMenuOpen(false)}
          className="mt-2 rounded-xl bg-[#d62828] px-5 py-3 font-semibold text-white hover:bg-[#ef4444] transition"
        >
          Cotizar
        </a>
      </div>
    </div>
  )}
</nav>
          {/* HERO CONTENT */}
          <div className="grid lg:grid-cols-2 gap-10 items-center pt-80 lg:pt-100">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 mb-6">
                <Bot className="h-4 w-4" />
                Protección inteligente 24/7 
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[.85]">
                Seguridad privada inteligente para empresas
              </h1>

              <p className="mt-6 text-lg md:text-xl text-slate-200 max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Guardias, monitoreo, cámaras, control de acceso y portal cliente
                en una sola plataforma operativa.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link 
                href="/cotizar"
                className="rounded-2xl bg-[#d62828] px-8 py-4 font-semibold text-white hover:bg-[#ef4444] transition flex items-center justify-center"
                >
                  Solicitar cotización
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <Link
                   href="https://wa.me/56998425356?text=Hola,%20necesito%20asesoría%20en%20seguridad"
                   target="_blank"
                   rel="noopener noreferrer"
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
                     backdrop-blur-xl
                   "
                  >                 
                    Hablar con un experto <MessageCircle className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-2xl backdrop-blur-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                    <Camera className="h-8 w-8 mb-4 text-blue-300" />

                    <p className="text-3xl font-black">128</p>

                    <p className="text-sm text-slate-300">
                      Cámaras monitoreadas
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                    <ShieldCheck className="h-8 w-8 mb-4 text-blue-300" />

                    <p className="text-3xl font-black">99.8%</p>

                    <p className="text-sm text-slate-300">
                      Cumplimiento
                    </p>
                  </div>

                  <div className="col-span-2 rounded-2xl border border-white/10 bg-[#071126] p-5">
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-semibold">
                        Dashboard operacional
                      </p>

                      <span className="text-xs rounded-full bg-blue-500/20 text-blue-200 px-3 py-1">
                        En vivo
                      </span>
                    </div>

                    <div className="space-y-3">
                      {[78, 54, 92, 66].map((v, i) => (
                        <div
                          key={i}
                          className="h-3 rounded-full bg-white/10 overflow-hidden"
                        >
                          <div
                            className="h-full bg-[#003785]"
                            style={{ width: `${v}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* CHATBOT */}
              <div className="absolute -bottom-8 -left-4 max-w-xs rounded-2xl border border-white/10 bg-black/70 p-4 backdrop-blur-xl shadow-2xl">
                <div className="flex gap-3 items-start">
                  <div className="h-12 w-12 rounded-xl bg-[#003785] flex items-center justify-center">
                    <Bot />
                  </div>

                  <p className="text-sm text-slate-200">
                    Realiza tu consulta de seguridad
                  
                  </p>
                </div>
              </div>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/56998425356"
                target="_blank"
                className="absolute -bottom-10 right-6 h-20 w-20 rounded-3xl bg-green-500 flex items-center justify-center shadow-2xl shadow-green-950/50 hover:scale-105 transition"
              >
                <MessageCircle className="h-11 w-11 text-white" />
              </a>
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
              <a
                href="/contacto"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contacto
              </a>

              <a
                href="/cotizar"
                className="rounded-xl bg-[#d62828] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#ef4444]"
              >
                Cotizar
              </a>
            </div>
          </div>

          <div className="border-t border-white/5 py-4 text-center text-xs text-slate-500">
            Seguridad Inteligente · Tecnología · Monitoreo · Operaciones 24/7
          </div>
          </footer>
    </main>
  );
}

//function FloatingAgents() {
//  const whatsappNumber = "minumero-whatsapp"; // Reemplaza con tu número de WhatsApp en formato internacional sin signos ni espacios
//
//  return (
//    <>
//      {/* AGENTE IA */}
//      <button
//        type="button"
//        className="
//          fixed
//          left-5
//          bottom-5
//          z-50
//          hidden
//          md:flex
//          items-center
//          gap-3
//          rounded-2xl
//          border
//          border-blue-300/20
//          bg-black/70
//          px-4
//          py-3
//          text-left
//          text-white
//          backdrop-blur-xl
//          shadow-[0_0_30px_rgba(37,99,235,0.35)]
//          hover:scale-105
//          transition-all
//          duration-300
//        "
//      >
//        <div className="relative h-12 w-12 rounded-xl bg-[#0d4fb8] flex items-center justify-center pulse-glow">
//          <Bot className="h-7 w-7 text-white" />
//
//          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-green-400 border border-white" />
//        </div>
//
//        <div>
//          <p className="text-sm font-bold">Agente IA</p>
//          <p className="text-xs text-slate-300">
//            ¿Necesitas apoyo en seguridad?
//          </p>
//        </div>
//      </button>
//
//      {/* AGENTE IA MOBILE */}
//      <button
//        type="button"
//        className="
//          fixed
//          left-4
//          bottom-5
//          z-50
//          md:hidden
//          h-14
//          w-14
//          rounded-2xl
//          bg-[#0d4fb8]
//          flex
//          items-center
//          justify-center
//          shadow-[0_0_30px_rgba(37,99,235,0.55)]
//          pulse-glow
//        "
//      >
//        <Bot className="h-7 w-7 text-white" />
//      </button>
//
//      {/* WHATSAPP */}
//      <a
//        href={`https://wa.me/${whatsappNumber}`}
//        target="_blank"
//        rel="noopener noreferrer"
//        className="
//          fixed
//          right-5
//          bottom-5
//          z-50
//          h-16
//          w-16
//          rounded-2xl
//          bg-[#00c853]
//          flex
//          items-center
//          justify-center
//          shadow-[0_0_35px_rgba(0,200,83,0.55)]
//          hover:scale-110
//          transition-all
//          duration-300
//          floating
//        "
//      >
//        <MessageCircle className="h-9 w-9 text-white" />
//
//        <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-300 border-2 border-white" />
//      </a>
//    </>
//  );
//}