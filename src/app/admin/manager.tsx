"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { Trash } from "@phosphor-icons/react";
import type { Group, Photo } from "../photos";
import { button } from "../ui";
import { login, logout, remove, upload } from "./actions";

const field = "w-full rounded-lg border border-ink/30 bg-bg px-4 py-3 text-ink";
const primary = `${button} justify-self-start bg-accent text-bg hover:bg-ink disabled:opacity-50`;

export function Login() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className="mt-8 grid max-w-sm gap-5">
      <label className="grid gap-2">
        Contraseña
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>
      <button disabled={pending} className={primary}>
        {pending ? "Entrando" : "Entrar"}
      </button>
      <p role="alert">{error}</p>
    </form>
  );
}

/** Phone photos exceed the server's upload limit, so shrink them here. This also drops their GPS data. */
async function shrink(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("toBlob failed"))), "image/jpeg", 0.85),
  );
}

export function Manager({ gallery }: { gallery: Group[] }) {
  const [busy, start] = useTransition();
  const [status, setStatus] = useState("");
  const [chosen, setChosen] = useState<Photo>();
  const dialog = useRef<HTMLDialogElement>(null);

  function send(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const photos = data.getAll("photos") as File[];
    start(async () => {
      const problems: string[] = [];
      for (const [i, photo] of photos.entries()) {
        setStatus(`Subiendo ${i + 1} de ${photos.length}`);
        const body = new FormData();
        body.set("group", String(data.get("group")));
        try {
          body.set("photo", await shrink(photo), "foto.jpg");
        } catch {
          problems.push(`${photo.name}: este navegador no puede leer el archivo, use JPG o PNG`);
          continue;
        }
        const error = await upload(body).catch(() => "No hay conexión con el servidor");
        if (error) problems.push(`${photo.name}: ${error}`);
      }
      const done = photos.length - problems.length;
      setStatus([`${done} de ${photos.length} fotos subidas`, ...problems].join("\n"));
      if (!problems.length) form.reset();
    });
  }

  function erase(photo: Photo) {
    dialog.current?.close();
    start(async () => {
      setStatus("Eliminando");
      const error = await remove(photo.id).catch(() => "No hay conexión con el servidor");
      setStatus(error ?? "Foto eliminada");
    });
  }

  return (
    <>
      <form onSubmit={send} className="mt-8 grid max-w-xl gap-5 rounded-xl bg-surface p-6">
        <label className="grid gap-2">
          Fotos
          <input name="photos" type="file" accept="image/*" multiple required className={field} />
        </label>
        <label className="grid gap-2">
          Sección
          <select name="group" className={field}>
            {gallery.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button disabled={busy} className={primary}>
          Subir fotos
        </button>
      </form>
      <p role="status" className="sticky top-[72px] z-10 min-h-12 whitespace-pre-line bg-bg py-3">
        {status}
      </p>

      {gallery.map((group) => (
        <section key={group.name} className="mb-12">
          <h2 className="text-lg text-soft">
            {group.name} <span className="tabular-nums text-muted">({group.photos.length})</span>
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {group.photos.map((photo, i) => (
              <li key={photo.id} className="relative aspect-square overflow-hidden rounded-xl bg-surface">
                <Image
                  src={photo.src}
                  alt={`${group.name}, foto ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setChosen(photo);
                    dialog.current?.showModal();
                  }}
                  aria-label={`Eliminar ${group.name}, foto ${i + 1}`}
                  className="absolute top-2 right-2 flex size-11 items-center justify-center rounded-lg bg-bg/85 transition-colors hover:bg-ink hover:text-bg disabled:opacity-50"
                >
                  <Trash size={20} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <dialog
        ref={dialog}
        aria-labelledby="confirmar"
        className="m-auto w-[min(26rem,calc(100vw-2.5rem))] rounded-xl bg-surface p-6 text-ink backdrop:bg-bg/80"
      >
        <h2 id="confirmar" className="text-xl font-semibold">
          ¿Eliminar esta foto?
        </h2>
        <p className="mt-2 text-soft">Se borrará de la galería para siempre. No se puede deshacer.</p>
        {chosen && (
          <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-lg bg-bg">
            <Image src={chosen.src} alt="Foto que se eliminará" fill sizes="420px" className="object-contain" />
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            className={`${button} border border-ink/30 hover:bg-ink/10`}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => chosen && erase(chosen)}
            className={`${button} bg-red-700 text-white hover:bg-red-800`}
          >
            <Trash size={20} />
            Eliminar foto
          </button>
        </div>
      </dialog>

      <form action={logout}>
        <button className={`${button} border border-ink/30 hover:bg-ink/10`}>Cerrar sesión</button>
      </form>
    </>
  );
}
