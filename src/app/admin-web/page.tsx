"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/SupabaseClient";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  Building2,
  MessageCircle,
  FileText,
  RefreshCw,
} from "lucide-react";

type Cotizacion = {
  id: number;
  nombre: string;
  empresa: string | null;
  correo: string;
  telefono: string | null;
  tipo_servicio: string | null;
  tipo_instalacion: string | null;
  comuna: string | null;
  cantidad_guardias: number | null;
  horario_requerido: string | null;
  urgencia: string | null;
  seguridad_electronica: string[] | null;
  comentarios: string | null;
  estado: string;
  comentario_interno: string | null;
  gestionado_at: string | null;
  created_at: string;
};

type Contacto = {
  id: number;
  nombre: string;
  empresa: string | null;
  correo: string;
  telefono: string | null;
  servicio_requerido: string | null;
  mensaje: string | null;
  estado: string;
  comentario_interno: string | null;
  gestionado_at: string | null;
  created_at: string;
};

type ChatLead = {
  id: number;
  nombre: string | null;
  empresa: string | null;
  correo: string | null;
  telefono: string | null;
  consulta: string | null;
  estado: string;
  comentario_interno: string | null;
  gestionado_at: string | null;
  created_at: string;
};


export default function AdminWebPage() {
    const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
    const [contactos, setContactos] = useState<Contacto[]>([]);
    const [chatLeads, setChatLeads] = useState<ChatLead[]>([]);
    const [loading, setLoading] = useState(false);
    const [tab, setTab] = useState<"cotizaciones" | "contactos" | "chat">(
      "cotizaciones"
    );
    const [busquedaNombre, setBusquedaNombre] = useState("");
    const [busquedaCorreo, setBusquedaCorreo] = useState("");
    const [estadoFiltro, setEstadoFiltro] = useState("todos");
    const PAGE_SIZE = 4;
    const [page, setPage] = useState(1);
    const [totalCotizaciones, setTotalCotizaciones] = useState(0);
    const [totalContactos, setTotalContactos] = useState(0);
    const [totalChat, setTotalChat] = useState(0);

            
  //  const cargarDatos = async () => {
  //    setLoading(true);
  //  
  //    const from = (page - 1) * PAGE_SIZE;
  //    const to = from + PAGE_SIZE - 1;
  //    //const [
  //    let cotQuery = supabase
  //          .schema("comercial")
  //          .from("cotizaciones")
  //          .select("*", { count: "exact" })
  //          .order("created_at", { ascending: false });
//
  //        if (estadoFiltro !== "todos") {
  //          cotQuery = cotQuery.eq("estado", estadoFiltro);
  //        }
//
  //        if (busquedaNombre) {
  //          cotQuery = cotQuery.ilike("nombre", `%${busquedaNombre}%`);
  //        }
//
  //        if (busquedaCorreo) {
  //          cotQuery = cotQuery.ilike("correo", `%${busquedaCorreo}%`);
  //        }
//
  //        const { data: cot, count: countCot } = await cotQuery.range(from, to);
  //  
  //    let contactQuery= supabase
  //        .schema("web")
  //        .from("contactos")
  //        .select("*", { count: "exact" })
  //        .order("created_at", { ascending: false })
  //    
  //        if (estadoFiltro !== "todos") {
  //          contactQuery = contactQuery.eq("estado", estadoFiltro);
  //        }
//
  //        if (busquedaNombre) {
  //          contactQuery = contactQuery.ilike("nombre", `%${busquedaNombre}%`);
  //        }
//
  //        if (busquedaCorreo) {
  //          contactQuery = contactQuery.ilike("correo", `%${busquedaCorreo}%`);
  //        }
//
  //        const { data: contact, count: countContact } = await contactQuery.range(from, to);
  //      
  //    let chatbotQuery=  supabase
  //        .schema("web")
  //        .from("chatbot_leads")
  //        .select("*", { count: "exact" })
  //        .order("created_at", { ascending: false })
  //    if (estadoFiltro !== "todos") {
  //      chatbotQuery = chatbotQuery.eq("estado", estadoFiltro);
  //    }
  //    if (busquedaNombre) {
  //      chatbotQuery = chatbotQuery.ilike("nombre", `%${busquedaNombre}%`);
  //    }
  //    if (busquedaCorreo) {
  //      chatbotQuery = chatbotQuery.ilike("correo", `%${busquedaCorreo}%`);
  //    }
  //    const { data: chatbot, count: countChatbot } = await chatbotQuery.range(from, to);
  //    
  //    
  //  //  console.log("ERR COT", errCot);
  //  //  console.log("ERR CON", errCon);
  //  //  console.log("ERR CHAT", errChat);
  //    console.log("COUNT COT", countCot);
  //    console.log("DATA COT", cot);
  //    
  //    setCotizaciones((cot || []) as Cotizacion[]);
  //    setContactos((contact || []) as Contacto[]);
  //    setChatLeads((chatbot || []) as ChatLead[]);
  //  
  //    setTotalCotizaciones(countCot || 0);
  //    setTotalContactos(countContact || 0);
  //    setTotalChat(countChatbot || 0);
  //  
  //    setLoading(false);
// };

//const cargarDatos = async () => {
  const cargarDatos = async () => {
    setLoading(true);
  
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
  
    if (tab === "cotizaciones") {
      let query = supabase
        .schema("comercial")
        .from("cotizaciones")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false });
  
      if (estadoFiltro !== "todos") query = query.eq("estado", estadoFiltro);
      if (busquedaNombre) query = query.ilike("nombre", `%${busquedaNombre}%`);
      if (busquedaCorreo) query = query.ilike("correo", `%${busquedaCorreo}%`);
  
      const { data, count, error } = await query.range(from, to);
  
      if (!error) {
        setCotizaciones((data || []) as Cotizacion[]);
        setTotalCotizaciones(count || 0);
      }
    }
  
    if (tab === "contactos") {
      let query = supabase
        .schema("web")
        .from("contactos")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false });
  
      if (estadoFiltro !== "todos") query = query.eq("estado", estadoFiltro);
      if (busquedaNombre) query = query.ilike("nombre", `%${busquedaNombre}%`);
      if (busquedaCorreo) query = query.ilike("correo", `%${busquedaCorreo}%`);
  
      const { data, count, error } = await query.range(from, to);
  
      if (!error) {
        setContactos((data || []) as Contacto[]);
        setTotalContactos(count || 0);
      }
    }
  
    if (tab === "chat") {
      let query = supabase
        .schema("web")
        .from("chatbot_leads")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false });
  
      if (estadoFiltro !== "todos") query = query.eq("estado", estadoFiltro);
      if (busquedaNombre) query = query.ilike("nombre", `%${busquedaNombre}%`);
      if (busquedaCorreo) query = query.ilike("correo", `%${busquedaCorreo}%`);
  
      const { data, count, error } = await query.range(from, to);
  
      if (!error) {
        setChatLeads((data || []) as ChatLead[]);
        setTotalChat(count || 0);
      }
    }
  
    setLoading(false);
  };

    useEffect(() => {
      const verificarSesion = async () => {
        const { data } = await supabase.auth.getUser();
  
        if (!data.user) {
          window.location.href = "/login";
          return;
        }
     
      cargarDatos();
        };
      verificarSesion();
    }, [page, tab, estadoFiltro, busquedaNombre, busquedaCorreo]);

    const filtrarLeads = <T extends {
      nombre?: string | null;
      correo?: string | null;
      estado?: string | null;
    }>(items: T[]) => {
      return items.filter((item) => {
        const coincideNombre = item.nombre
          ?.toLowerCase()
          .includes(busquedaNombre.toLowerCase());
    
        const coincideCorreo = item.correo
          ?.toLowerCase()
          .includes(busquedaCorreo.toLowerCase());
    
        const coincideEstado =
          estadoFiltro === "todos" || item.estado === estadoFiltro;
    
        return (
          (busquedaNombre === "" || coincideNombre) &&
          (busquedaCorreo === "" || coincideCorreo) &&
          coincideEstado
        );
      });
    };
    
  const cotizacionesFiltradas = filtrarLeads(cotizaciones);
  const contactosFiltrados = filtrarLeads(contactos);
  const chatLeadsFiltrados = filtrarLeads(chatLeads);

  const cambiarEstado = async (
    schema: "comercial" | "web",
    tabla: "cotizaciones" | "contactos" | "chatbot_leads",
    id: number,
    nuevoEstado: string
  ) => {
    const { error } = await supabase
      .schema(schema)
      .from(tabla)
      .update({
        estado: nuevoEstado,
        gestionado_at: new Date().toISOString(),
      })
      .eq("id", id);
  
    if (error) {
      console.error(error);
      alert("No se pudo actualizar el estado");
      return;
    }
  
    await cargarDatos();
  };
 
  const guardarComentario = async (
    schema: "comercial" | "web",
    tabla: "cotizaciones" | "contactos" | "chatbot_leads",
    id: number,
    comentario: string
  ) => {
    const { data: userData } = await supabase.auth.getUser();
  
    const { error: updateError } = await supabase
      .schema(schema)
      .from(tabla)
      .update({
        comentario_interno: comentario,
        gestionado_at: new Date().toISOString(),
      })
      .eq("id", id);
  
    if (updateError) {
      console.error("ERROR GUARDANDO COMENTARIO:", updateError);
      alert(updateError.message);
      return;
    }
  
    const { error: gestionError } = await supabase
      .schema("comercial")
      .from("gestiones")
      .insert({
        origen_schema: schema,
        origen_tabla: tabla,
        origen_id: id,
        tipo_gestion: "comentario",
        comentario,
        usuario_id: userData.user?.id,
        usuario_email: userData.user?.email,
      });
  
    if (gestionError) {
      console.error("ERROR GUARDANDO HISTORIAL:", gestionError);
      alert(gestionError.message);
      return;
    }
  
    console.log("Comentario e historial guardados por:", userData.user?.email);
  
    await cargarDatos();
  }; 
  
  const totalActual =
  tab === "cotizaciones"
    ? totalCotizaciones
    : tab === "contactos"
    ? totalContactos
    : totalChat;

const totalPages = Math.max(1, Math.ceil(totalActual / PAGE_SIZE));
console.log("PAGE", page);
console.log("TOTAL COT", totalCotizaciones);
console.log("COTIZACIONES", cotizaciones.length);
console.log("TOTAL PAGES", totalPages);
//
   return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-5 py-3 font-semibold hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
            Volver al inicio
          </Link>

          <button
            onClick={cargarDatos}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold hover:bg-red-700"
          >
            <RefreshCw className="h-5 w-5" />
            {loading ? "Actualizando..." : "Actualizar"}
          </button>
        </div>

        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">
            Panel interno
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-6xl">
            Informacion desde página web
          </h1>

          <p className="mt-4 max-w-3xl text-slate-300">
            Revisión de cotizaciones, formularios de contacto y consultas del
            agente IA.
          </p>
        </div>
        <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
            <div className="grid gap-4 md:grid-cols-3">
              <input
                value={busquedaNombre}
                onChange={(e) => {
                  setBusquedaNombre(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar por nombre..."
                className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
              />

              <input
                value={busquedaCorreo}
                onChange={(e) => {
                  setBusquedaCorreo(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar por correo..."
                className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
              />

              <select
                value={estadoFiltro}
                onChange={(e) => {
                  setEstadoFiltro(e.target.value);
                  setPage(1);
                }}                
                className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none focus:border-blue-300"
              >
                <option value="todos" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Todos los estados</option>
                <option value="nuevo" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Nuevo</option>
                <option value="contactado" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Contactado</option>
                <option value="cotizado" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Cotizado</option>
                <option value="cerrado" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Cerrado</option>
              </select>
            </div>
          </div>
        <div className="mb-8 grid gap-4 md:grid-cols-3">
        <StatCard title="Cotizaciones" value={totalCotizaciones} />
        <StatCard title="Contactos" value={totalContactos} />
        <StatCard title="Chatbot IA" value={totalChat} />
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
        <TabButton
          active={tab === "cotizaciones"}
          onClick={() => {
            setTab("cotizaciones");
            setPage(1);
          }}
        >
          Cotizaciones
        </TabButton>
        
        <TabButton
          active={tab === "contactos"}
          onClick={() => {
            setTab("contactos");
            setPage(1);
          }}
        >
            Contactos
          </TabButton>

          <TabButton
            active={tab === "chat"}
            onClick={() => {
              setTab("chat");
              setPage(1);
            }}
          >
            Chatbot IA
          </TabButton>
        </div>
        {tab === "cotizaciones" && (
          <div className="grid gap-5">
            {cotizacionesFiltradas.map((item) => (
              <LeadCard key={item.id}>
                <LeadHeader
                  title={item.nombre}
                  estado={item.estado}
                  fecha={item.created_at}
                />
                <EstadoSelect
                  value={item.estado}
                  onChange={(estado) =>
                    cambiarEstado("comercial", "cotizaciones", item.id, estado)
                  }
                />

                <InfoGrid
                  data={[
                    ["Empresa", item.empresa],
                    ["Correo", item.correo],
                    ["Teléfono", item.telefono],
                    ["Servicio", item.tipo_servicio],
                    ["Instalación", item.tipo_instalacion],
                    ["Comuna", item.comuna],
                    ["Guardias", item.cantidad_guardias?.toString()],
                    ["Horario", item.horario_requerido],
                    ["Urgencia", item.urgencia],
                  ]}
                />

                {item.seguridad_electronica?.length ? (
                  <div className="mt-4">
                    <p className="mb-2 text-sm font-semibold text-blue-200">
                      Seguridad electrónica
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.seguridad_electronica.map((x) => (
                        <span
                          key={x}
                          className="rounded-full bg-blue-500/15 px-3 py-1 text-sm text-blue-100"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {item.comentarios && (
                  <MessageBox title="Comentarios" text={item.comentarios} />
                  )}
                <ComentarioInterno
                    value={item.comentario_interno}
                    onGuardar={(texto) =>
                      guardarComentario(
                        "comercial",
                        "cotizaciones",
                        item.id,
                        texto
                      )
                    }
                  />
              </LeadCard>
            ))}
          </div>
        )}

        {tab === "contactos" && (
          <div className="grid gap-5">
            {contactosFiltrados.map((item) => (
              <LeadCard key={item.id}>
                <LeadHeader
                  title={item.nombre}
                  estado={item.estado}
                  fecha={item.created_at}
                />
                <EstadoSelect
                 value={item.estado}
                 onChange={(estado) =>
                   cambiarEstado("web", "contactos", item.id, estado)
                 }
                />

                <InfoGrid
                  data={[
                    ["Empresa", item.empresa],
                    ["Correo", item.correo],
                    ["Teléfono", item.telefono],
                    ["Servicio", item.servicio_requerido],
                  ]}
                />

                {item.mensaje && (
                  <MessageBox title="Mensaje" text={item.mensaje} />
                )}
                <ComentarioInterno
                    value={item.comentario_interno}
                    onGuardar={(texto) =>
                      guardarComentario(
                        "web",
                        "contactos",
                        item.id,
                        texto
                      )
                    }
                  />
              </LeadCard>
            ))}
          </div>
        )}

        {tab === "chat" && (
          <div className="grid gap-5">
            {chatLeadsFiltrados.map((item) => (
              <LeadCard key={item.id}>
                <LeadHeader
                  title={item.nombre || "Consulta sin nombre"}
                  estado={item.estado}
                  fecha={item.created_at}
                />

              <EstadoSelect
                value={item.estado}
                onChange={(estado) =>
                  cambiarEstado("web", "chatbot_leads", item.id, estado)
                }
              />

                <InfoGrid
                  data={[
                    ["Empresa", item.empresa],
                    ["Correo", item.correo],
                    ["Teléfono", item.telefono],
                  ]}
                />

                {item.consulta && (
                  <MessageBox title="Consulta" text={item.consulta} />
                )}
                <ComentarioInterno
                    value={item.comentario_interno}
                    onGuardar={(texto) =>
                      guardarComentario(
                        "web",
                        "chatbot_leads",
                        item.id,
                        texto
                      )
                    }
                  />
              </LeadCard>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="
              rounded-xl
              bg-white/10
              px-5
              py-3
              font-semibold
              text-white
              hover:bg-white/20
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            ← Anterior
          </button>

          <div className="text-center">
            <p className="text-sm text-slate-300">
              Página <span className="font-bold text-white">{page}</span> de{" "}
              <span className="font-bold text-white">{totalPages}</span>
            </p>

            <p className="text-xs text-slate-500">
              {totalActual} registros encontrados
            </p>
          </div>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="
              rounded-xl
              bg-white/10
              px-5
              py-3
              font-semibold
              text-white
              hover:bg-white/20
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            Siguiente →
          </button>
        </div>
      </div>
    </main>
  );
}



function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl">
      <p className="text-sm text-slate-300">{title}</p>
      <p className="mt-2 text-4xl font-black">{value}</p>
    </div>
  );
}

function TabButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-5 py-3 font-semibold transition ${
        active
          ? "bg-red-600 text-white"
          : "border border-white/10 bg-white/10 text-slate-200 hover:bg-white/20"
      }`}
    >
      {children}
    </button>
  );
}

function LeadCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl shadow-2xl">
      {children}
    </div>
  );
}

function LeadHeader({
  title,
  estado,
  fecha,
}: {
  title: string;
  estado: string;
  fecha: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-2xl font-black">{title}</h2>
        <p className="text-sm text-slate-400">
          {new Date(fecha).toLocaleString("es-CL")}
        </p>
      </div>

      <span className="rounded-full bg-green-500/15 px-4 py-2 text-sm font-semibold text-green-200">
        {estado || "nuevo"}
      </span>
    </div>
  );
}

function InfoGrid({ data }: { data: [string, string | null | undefined][] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {data
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-white/10 bg-black/20 p-4"
          >
            <p className="text-xs uppercase tracking-wide text-slate-400">
              {label}
            </p>
            <p className="mt-1 font-semibold text-white">{value}</p>
          </div>
        ))}
    </div>
  );
}

function MessageBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-5">
      <p className="mb-2 text-sm font-semibold text-blue-200">{title}</p>
      <p className="text-slate-200">{text}</p>
    </div>
  );
}

function EstadoSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-semibold text-blue-200">
        Estado de gestión
      </label>

      <select
        value={value || "nuevo"}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-white/10 bg-black/130 px-4 py-3 text-white outline-none focus:border-blue-300"
      >
        <option value="nuevo" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Nuevo</option>
        <option value="contactado" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Contactado</option>
        <option value="cotizado" className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Cotizado</option>
        <option value="cerrado"className="rounded-xl border border-white/10 bg-white/130 px-4 py-3 text-gray-900 outline-none focus:border-blue-300">Cerrado</option>
      </select>
    </div>
  );
}


function ComentarioInterno({
  value,
  onGuardar,
}: {
  value?: string | null;
  onGuardar: (texto: string) => void;
}) {
  const [texto, setTexto] = useState(value || "");

  return (
    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-blue-200">
        Comentario interno
      </label>

      <textarea
        rows={3}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Agregar comentario de gestión..."
        className="w-full rounded-xl border border-white/10 bg-black/25 p-4 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
      />

      {value && (
        <p className="mt-2 text-xs text-slate-400">
          Último guardado: {value}
        </p>
      )}

      <button
        type="button"
        onClick={() => onGuardar(texto)}
        className="mt-3 rounded-xl bg-[#0d4fb8] px-4 py-2 font-semibold hover:bg-[#1b5fd1]"
      >
        Guardar comentario
      </button>
    </div>
  );
}