"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/SupabaseClient";
import Link from "next/link";
import {
  ArrowLeft,
  RefreshCw,
  UserCircle,
  MessageSquare,
} from "lucide-react";

type Perfil = {
  nombre_completo: string;
};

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

type Gestion = {
  id: number;
  tipo_gestion: string;
  comentario: string | null;
  usuario_nombre: string | null;
  usuario_email: string | null;
  created_at: string;
};

export default function AdminWebPage() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [chatLeads, setChatLeads] = useState<ChatLead[]>([]);
  // mapa: origen_id → lista de gestiones
  const [gestiones, setGestiones] = useState<Record<number, Gestion[]>>({});
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"cotizaciones" | "contactos" | "chat">("cotizaciones");
  const [busquedaNombre, setBusquedaNombre] = useState("");
  const [busquedaCorreo, setBusquedaCorreo] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("todos");
  const PAGE_SIZE = 4;
  const [page, setPage] = useState(1);
  const [totalCotizaciones, setTotalCotizaciones] = useState(0);
  const [totalContactos, setTotalContactos] = useState(0);
  const [totalChat, setTotalChat] = useState(0);

  // ─── Verificar sesión y cargar perfil ────────────────────────────────────
  useEffect(() => {
    const verificarSesion = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        window.location.href = "/login";
        return;
      }

      // Cargar nombre_completo desde core3.perfiles3
      const { data: perfilData, error } = await supabase
        .schema("core3")
        .from("perfiles3")
        .select("nombre_completo")
        .eq("id", data.user.id)
        .single();

      if (!error && perfilData) {
        setPerfil(perfilData as Perfil);
      }
    };

    verificarSesion();
  }, []);

  // ─── Cargar datos paginados ───────────────────────────────────────────────
  const cargarDatos = useCallback(async () => {
    setLoading(true);

    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const [{ count: cCot }, { count: cCon }, { count: cChat }] =
      await Promise.all([
        supabase
          .schema("comercial")
          .from("cotizaciones")
          .select("*", { count: "exact", head: true }),
        supabase
          .schema("web")
          .from("contactos")
          .select("*", { count: "exact", head: true }),
        supabase
          .schema("web")
          .from("chatbot_leads")
          .select("*", { count: "exact", head: true }),
      ]);

    setTotalCotizaciones(cCot || 0);
    setTotalContactos(cCon || 0);
    setTotalChat(cChat || 0);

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
        const items = (data || []) as Cotizacion[];
        setCotizaciones(items);
        setTotalCotizaciones(count || 0);

        // Cargar historial de gestiones para estos registros
        if (items.length > 0) {
          const ids = items.map((i) => i.id);
          const { data: gData } = await supabase
            .schema("comercial")
            .from("gestiones")
            .select("id, origen_id, tipo_gestion, comentario, usuario_nombre, usuario_email, created_at")
            .eq("origen_schema", "comercial")
            .eq("origen_tabla", "cotizaciones")
            .in("origen_id", ids)
            .order("created_at", { ascending: false });

          const mapa: Record<number, Gestion[]> = {};
          for (const g of gData || []) {
            if (!mapa[g.origen_id]) mapa[g.origen_id] = [];
            mapa[g.origen_id].push(g as Gestion);
          }
          setGestiones(mapa);
        }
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
        const items = (data || []) as Contacto[];
        setContactos(items);
        setTotalContactos(count || 0);

        if (items.length > 0) {
          const ids = items.map((i) => i.id);
          const { data: gData } = await supabase
            .schema("comercial")
            .from("gestiones")
            .select("id, origen_id, tipo_gestion, comentario, usuario_nombre, usuario_email, created_at")
            .eq("origen_schema", "web")
            .eq("origen_tabla", "contactos")
            .in("origen_id", ids)
            .order("created_at", { ascending: false });

          const mapa: Record<number, Gestion[]> = {};
          for (const g of gData || []) {
            if (!mapa[g.origen_id]) mapa[g.origen_id] = [];
            mapa[g.origen_id].push(g as Gestion);
          }
          setGestiones(mapa);
        }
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
        const items = (data || []) as ChatLead[];
        setChatLeads(items);
        setTotalChat(count || 0);

        if (items.length > 0) {
          const ids = items.map((i) => i.id);
          const { data: gData } = await supabase
            .schema("comercial")
            .from("gestiones")
            .select("id, origen_id, tipo_gestion, comentario, usuario_nombre, usuario_email, created_at")
            .eq("origen_schema", "web")
            .eq("origen_tabla", "chatbot_leads")
            .in("origen_id", ids)
            .order("created_at", { ascending: false });

          const mapa: Record<number, Gestion[]> = {};
          for (const g of gData || []) {
            if (!mapa[g.origen_id]) mapa[g.origen_id] = [];
            mapa[g.origen_id].push(g as Gestion);
          }
          setGestiones(mapa);
        }
      }
    }

    setLoading(false);
  }, [page, tab, estadoFiltro, busquedaNombre, busquedaCorreo]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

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
        usuario_nombre: perfil?.nombre_completo ?? null,
      });

    if (gestionError) {
      console.error("ERROR GUARDANDO HISTORIAL:", gestionError);
      alert(gestionError.message);
      return;
    }

    await cargarDatos();
  };

  const totalActual =
    tab === "cotizaciones"
      ? totalCotizaciones
      : tab === "contactos"
      ? totalContactos
      : totalChat;

  const totalPages = Math.max(1, Math.ceil(totalActual / PAGE_SIZE));

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a2d6f] via-[#071225] to-[#05070d] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        {/* ── Header ── */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-5 py-3 font-semibold hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
            Volver al inicio
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {/* ── Usuario conectado ── */}
            {perfil && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3">
                <UserCircle className="h-5 w-5 text-blue-300" />
                <span className="text-sm font-semibold text-blue-100">
                  {perfil.nombre_completo}
                </span>
              </div>
            )}

            <button
              onClick={cargarDatos}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold hover:bg-red-700"
            >
              <RefreshCw className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Actualizando..." : "Actualizar"}
            </button>
          </div>
        </div>

        {/* ── Título ── */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-200">
            Panel interno
          </p>
          <h1 className="mt-3 text-4xl font-black md:text-6xl">
            Información desde página web
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            Revisión de cotizaciones, formularios de contacto y consultas del agente IA.
          </p>
        </div>

        {/* ── Filtros ── */}
        <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl">
          <div className="grid gap-4 md:grid-cols-3">
            <input
              value={busquedaNombre}
              onChange={(e) => { setBusquedaNombre(e.target.value); setPage(1); }}
              placeholder="Buscar por nombre..."
              className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
            />
            <input
              value={busquedaCorreo}
              onChange={(e) => { setBusquedaCorreo(e.target.value); setPage(1); }}
              placeholder="Buscar por correo..."
              className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
            />
            <select
              value={estadoFiltro}
              onChange={(e) => { setEstadoFiltro(e.target.value); setPage(1); }}
              className="rounded-xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-blue-300"
            >
              <option value="todos">Todos los estados</option>
              <option value="nuevo">Nuevo</option>
              <option value="contactado">Contactado</option>
              <option value="cotizado">Cotizado</option>
              <option value="cerrado">Cerrado</option>
            </select>
          </div>
        </div>

        {/* ── Stat Cards ── */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <StatCard title="Cotizaciones" value={totalCotizaciones} />
          <StatCard title="Contactos" value={totalContactos} />
          <StatCard title="Chatbot IA" value={totalChat} />
        </div>

        {/* ── Tabs ── */}
        <div className="mb-8 flex flex-wrap gap-3">
          <TabButton active={tab === "cotizaciones"} onClick={() => { setTab("cotizaciones"); setPage(1); }}>
            Cotizaciones
          </TabButton>
          <TabButton active={tab === "contactos"} onClick={() => { setTab("contactos"); setPage(1); }}>
            Contactos
          </TabButton>
          <TabButton active={tab === "chat"} onClick={() => { setTab("chat"); setPage(1); }}>
            Chatbot IA
          </TabButton>
        </div>

        {tab === "cotizaciones" && (
          <div className="grid gap-5">
            {cotizaciones.length === 0 && !loading && (
              <p className="text-center text-slate-400 py-10">Sin resultados.</p>
            )}
            {cotizaciones.map((item) => (
              <LeadCard key={item.id}>
                <LeadHeader title={item.nombre} estado={item.estado} fecha={item.created_at} />
                <EstadoSelect
                  value={item.estado}
                  onChange={(estado) => cambiarEstado("comercial", "cotizaciones", item.id, estado)}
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
                    <p className="mb-2 text-sm font-semibold text-blue-200">Seguridad electrónica</p>
                    <div className="flex flex-wrap gap-2">
                      {item.seguridad_electronica.map((x) => (
                        <span key={x} className="rounded-full bg-blue-500/15 px-3 py-1 text-sm text-blue-100">
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
                {item.comentarios && <MessageBox title="Comentarios" text={item.comentarios} />}
                <ComentarioInterno
                  value={item.comentario_interno}
                  onGuardar={(texto) => guardarComentario("comercial", "cotizaciones", item.id, texto)}
                />
                <HistorialGestiones gestiones={gestiones[item.id] || []} />
              </LeadCard>
            ))}
          </div>
        )}

        {tab === "contactos" && (
          <div className="grid gap-5">
            {contactos.length === 0 && !loading && (
              <p className="text-center text-slate-400 py-10">Sin resultados.</p>
            )}
            {contactos.map((item) => (
              <LeadCard key={item.id}>
                <LeadHeader title={item.nombre} estado={item.estado} fecha={item.created_at} />
                <EstadoSelect
                  value={item.estado}
                  onChange={(estado) => cambiarEstado("web", "contactos", item.id, estado)}
                />
                <InfoGrid
                  data={[
                    ["Empresa", item.empresa],
                    ["Correo", item.correo],
                    ["Teléfono", item.telefono],
                    ["Servicio", item.servicio_requerido],
                  ]}
                />
                {item.mensaje && <MessageBox title="Mensaje" text={item.mensaje} />}
                <ComentarioInterno
                  value={item.comentario_interno}
                  onGuardar={(texto) => guardarComentario("web", "contactos", item.id, texto)}
                />
                <HistorialGestiones gestiones={gestiones[item.id] || []} />
              </LeadCard>
            ))}
          </div>
        )}

        {tab === "chat" && (
          <div className="grid gap-5">
            {chatLeads.length === 0 && !loading && (
              <p className="text-center text-slate-400 py-10">Sin resultados.</p>
            )}
            {chatLeads.map((item) => (
              <LeadCard key={item.id}>
                <LeadHeader title={item.nombre || "Consulta sin nombre"} estado={item.estado} fecha={item.created_at} />
                <EstadoSelect
                  value={item.estado}
                  onChange={(estado) => cambiarEstado("web", "chatbot_leads", item.id, estado)}
                />
                <InfoGrid
                  data={[
                    ["Empresa", item.empresa],
                    ["Correo", item.correo],
                    ["Teléfono", item.telefono],
                  ]}
                />
                {item.consulta && <MessageBox title="Consulta" text={item.consulta} />}
                <ComentarioInterno
                  value={item.comentario_interno}
                  onGuardar={(texto) => guardarComentario("web", "chatbot_leads", item.id, texto)}
                />
                <HistorialGestiones gestiones={gestiones[item.id] || []} />
              </LeadCard>
            ))}
          </div>
        )}

        {/* ── Paginación ── */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <button
            disabled={page === 1 || loading}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-xl bg-white/10 px-5 py-3 font-semibold text-white hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Anterior
          </button>

          <div className="text-center">
            <p className="text-sm text-slate-300">
              Página <span className="font-bold text-white">{page}</span> de{" "}
              <span className="font-bold text-white">{totalPages}</span>
            </p>
            <p className="text-xs text-slate-500">{totalActual} registros encontrados</p>
          </div>

          <button
            disabled={page >= totalPages || loading}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-xl bg-white/10 px-5 py-3 font-semibold text-white hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente →
          </button>
        </div>

      </div>
    </main>
  );
}

// ─── Componentes auxiliares ────────────────────────────────────────────────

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
    <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur-xl">
      {children}
    </div>
  );
}

function LeadHeader({ title, estado, fecha }: { title: string; estado: string; fecha: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-2xl font-black">{title}</h2>
        <p className="text-sm text-slate-400">{new Date(fecha).toLocaleString("es-CL")}</p>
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
          <div key={label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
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

function EstadoSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-semibold text-blue-200">Estado de gestión</label>
      <select
        value={value || "nuevo"}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-white/10 bg-black/80 px-4 py-3 text-white outline-none focus:border-blue-300"
      >
        <option value="nuevo">Nuevo</option>
        <option value="contactado">Contactado</option>
        <option value="cotizado">Cotizado</option>
        <option value="cerrado">Cerrado</option>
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
      <label className="mb-2 block text-sm font-semibold text-blue-200">Comentario interno</label>
      <textarea
        rows={3}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Agregar comentario de gestión..."
        className="w-full rounded-xl border border-white/10 bg-black/25 p-4 text-white outline-none placeholder:text-slate-500 focus:border-blue-300"
      />
      {value && (
        <p className="mt-2 text-xs text-slate-400">Último guardado: {value}</p>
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

function HistorialGestiones({ gestiones }: { gestiones: Gestion[] }) {
  if (gestiones.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-blue-300" />
        <p className="text-sm font-semibold text-blue-200">
          Historial de gestiones ({gestiones.length})
        </p>
      </div>

      <div className="relative space-y-0">
        {/* línea vertical de la timeline */}
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/10" />

        {gestiones.map((g, i) => (
          <div key={g.id} className="relative flex gap-4 pb-4 last:pb-0">
            {/* dot */}
            <div
              className={`relative z-10 mt-1 h-[22px] w-[22px] flex-shrink-0 rounded-full border-2 flex items-center justify-center text-[10px] font-bold
                ${i === 0
                  ? "border-blue-400 bg-blue-500/20 text-blue-300"
                  : "border-white/20 bg-white/5 text-slate-400"
                }`}
            >
              {gestiones.length - i}
            </div>

            {/* contenido */}
            <div className="flex-1 rounded-2xl border border-white/[0.08] bg-black/20 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  {g.usuario_nombre ?? g.usuario_email ?? "Usuario desconocido"}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(g.created_at).toLocaleString("es-CL")}
                </span>
              </div>
              {g.comentario && (
                <p className="mt-1 text-sm text-slate-300">{g.comentario}</p>
              )}
              <span className="mt-2 inline-block rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">
                {g.tipo_gestion}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
