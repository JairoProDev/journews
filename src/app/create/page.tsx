"use client";
import { useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase";
import { track, initAnalytics } from "@/lib/analytics";

type PieceType = "video" | "audio" | "image" | "note" | "article";

export default function CreatePage() {
  const [type, setType] = useState<PieceType>("video");
  const [title, setTitle] = useState("");
  const [topicTitle, setTopicTitle] = useState("");
  const [tags, setTags] = useState("");
  const [location, setLocation] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [doneSlug, setDoneSlug] = useState<string | null>(null);

  async function handlePublish() {
    initAnalytics();
    if (!title.trim()) return alert("Título requerido");
    setLoading(true);
    try {
      let contentUrl: string | undefined = undefined;
      let imageUrls: string[] | undefined = undefined;
      const sb = getSupabaseBrowser();
      // Upload media if Supabase configured; fallback to object URL for demo
      if ((type === "video" || type === "audio") && file) {
        if (sb) {
          const ext = file.name.split(".").pop();
          const init = await fetch("/upload/init", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ext }),
          }).then((r) => r.json());
          if (!init.ok) throw new Error("No se pudo firmar la subida");
          const { bucket, path, token, publicUrl } = init;
          const { data, error } = await sb.storage.from(bucket).uploadToSignedUrl(path, token, file);
          if (error) throw error;
          contentUrl = publicUrl;
        } else {
          contentUrl = URL.createObjectURL(file);
        }
      }
      if (type === "image" && images.length > 0) {
        if (sb) {
          imageUrls = [];
          for (const img of images) {
            const ext = img.name.split(".").pop();
            const init = await fetch("/upload/init", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ext }),
            }).then((r) => r.json());
            if (!init.ok) throw new Error("No se pudo firmar la subida");
            const { bucket, path, token, publicUrl } = init;
            const { error } = await sb.storage.from(bucket).uploadToSignedUrl(path, token, img);
            if (error) throw error;
            imageUrls.push(publicUrl);
          }
        } else {
          imageUrls = images.map((f) => URL.createObjectURL(f));
        }
      }
      const current = localStorage.getItem("jn_user") || "demo_creator";
      const res = await fetch("/api/pieces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          title,
          contentUrl,
          contentText: type === "note" || type === "article" ? text : undefined,
          images: imageUrls,
          topicTitle: topicTitle || undefined,
          tags: tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          location: location || undefined,
        }),
        // simple header to attribute author in-memory
        headers: {
          "Content-Type": "application/json",
          "x-jn-user": current,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error("Error al crear pieza");
      setDoneSlug(data.slug);
      try { track("create_piece", { type }); } catch {}
      setTitle("");
      setTopicTitle("");
      setTags("");
      setLocation("");
      setFile(null);
      setImages([]);
      setText("");
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 max-w-2xl">
      <h1 className="text-[24px] leading-[32px] font-semibold">Crear</h1>

      <label className="grid gap-1">
        <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Formato</span>
        <select
          className="h-10 rounded-[var(--radius-md)] border border-[var(--border)] px-2 bg-[var(--bg-elev)]"
          value={type}
          onChange={(e) => setType(e.target.value as PieceType)}
        >
          <option value="video">Video</option>
          <option value="audio">Audio</option>
          <option value="image">Imágenes</option>
          <option value="note">Nota</option>
          <option value="article">Artículo</option>
        </select>
      </label>

      <label className="grid gap-1">
        <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Título</span>
        <input
          className="h-10 rounded-[var(--radius-md)] border border-[var(--border)] px-3 bg-[var(--bg-elev)]"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título de la pieza"
        />
      </label>

      {(type === "video" || type === "audio") && (
        <label className="grid gap-1">
          <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Archivo</span>
          <input type="file" accept={type === "video" ? "video/*" : "audio/*"} onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
      )}

      {type === "image" && (
        <label className="grid gap-1">
          <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Imágenes</span>
          <input type="file" accept="image/*" multiple onChange={(e) => setImages(Array.from(e.target.files || []))} />
        </label>
      )}

      {(type === "note" || type === "article") && (
        <label className="grid gap-1">
          <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Texto</span>
          <textarea
            className="min-h-[120px] rounded-[var(--radius-md)] border border-[var(--border)] p-3 bg-[var(--bg-elev)]"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe tu nota o artículo"
          />
        </label>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="grid gap-1">
          <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Tema (opcional)</span>
          <input className="h-10 rounded-[var(--radius-md)] border border-[var(--border)] px-3 bg-[var(--bg-elev)]" value={topicTitle} onChange={(e) => setTopicTitle(e.target.value)} />
        </label>
        <label className="grid gap-1 sm:col-span-2">
          <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Etiquetas (coma)</span>
          <input className="h-10 rounded-[var(--radius-md)] border border-[var(--border)] px-3 bg-[var(--bg-elev)]" value={tags} onChange={(e) => setTags(e.target.value)} />
        </label>
      </div>

      <label className="grid gap-1">
        <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Ubicación (opcional)</span>
        <input className="h-10 rounded-[var(--radius-md)] border border-[var(--border)] px-3 bg-[var(--bg-elev)]" value={location} onChange={(e) => setLocation(e.target.value)} />
      </label>

      <button
        onClick={handlePublish}
        disabled={loading}
        className="inline-flex h-11 items-center justify-center rounded-[var(--radius-md)] px-5 text-white bg-[var(--primary-600)] hover:bg-[var(--primary-500)] disabled:opacity-60"
      >
        {loading ? "Publicando…" : "Publicar"}
      </button>

      {doneSlug && (
        <div className="text-[14px] leading-[20px] text-[var(--success)]">Publicado. Ver en <a className="underline" href="/">Feed</a>.</div>
      )}
    </div>
  );
}


