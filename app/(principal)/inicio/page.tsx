import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { TarjetaPublicacion } from "../explorar/tarjeta-publicacion";

export const metadata: Metadata = {
  title: "Inicio · CrespoTrueké",
};

const ACCESOS = [
  { href: "/explorar", etiqueta: "Explorar" },
  { href: "/descubrir", etiqueta: "Descubrir" },
  { href: "/publicar/paso-1", etiqueta: "Publicar" },
  { href: "/chats", etiqueta: "Chats" },
  { href: "/matches", etiqueta: "Mis matches" },
  { href: "/perfil", etiqueta: "Mi perfil" },
];

export default async function InicioPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 py-8 text-center">
        <p className="rounded-lg border border-sand bg-beige px-4 py-3 text-sm font-medium text-earth">
          Tu sesión venció. Volvé a iniciar sesión.
        </p>
      </main>
    );
  }

  const { data: usuario } = await supabase
    .from("usuarios")
    .select("nombre")
    .eq("id", user.id)
    .maybeSingle();

  const { data: recientes } = await supabase
    .from("publicaciones")
    .select("id, tipo, categoria, titulo, zona, fotos, disponibilidad_inmediata")
    .eq("estado", "activa")
    .neq("usuario_id", user.id)
    .order("creado_en", { ascending: false })
    .limit(4);

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <div>
        <h1 className="font-display text-3xl font-semibold text-earth">
          Hola, {usuario?.nombre ?? "vecino/a"}
        </h1>
        <p className="mt-1 text-sm text-earth/70">¿Qué querés hacer hoy?</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {ACCESOS.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="flex h-14 items-center justify-center rounded-lg border border-sand bg-beige text-sm font-semibold text-earth transition-colors hover:bg-sand/40"
          >
            {a.etiqueta}
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-earth">
            Publicaciones recientes
          </h2>
          <Link
            href="/explorar"
            className="text-sm font-semibold text-terracotta focus-visible:outline-none focus-visible:underline"
          >
            Ver todas
          </Link>
        </div>

        {(recientes ?? []).length === 0 ? (
          <p className="mt-6 text-center text-sm text-earth/60">
            Todavía no hay publicaciones de otros vecinos.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-4">
            {recientes!.map((p) => (
              <TarjetaPublicacion key={p.id} publicacion={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
