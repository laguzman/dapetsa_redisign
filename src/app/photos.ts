import "server-only";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, list, put } from "@vercel/blob";
import { cacheLife, cacheTag } from "next/cache";
import originals from "./gallery.json";
import { up } from "./ui";

export type Photo = { id: string; src: string };
export type Group = { name: string; photos: Photo[] };

export const groupNames = originals.map((group) => group.name);

// Vercel Blob once a store is connected, otherwise a git-ignored folder on this computer.
const blob = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const local = path.join(process.cwd(), "public", "uploads");

// One file per fact, so two people editing at once cannot overwrite each other:
// galeria/<group>/<time>-<id>.jpg is an uploaded photo, ocultas/<path> hides an original one.
const UPLOADS = "galeria/";
const HIDDEN = "ocultas/";

async function files(prefix: string): Promise<Photo[]> {
  if (blob) {
    const found: Photo[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor });
      found.push(...page.blobs.map(({ pathname, url }) => ({ id: pathname, src: url })));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return found;
  }
  const entries = await readdir(path.join(local, prefix), { recursive: true, withFileTypes: true }).catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const id = path.relative(local, path.join(entry.parentPath, entry.name)).split(path.sep).join("/");
      return { id, src: `/uploads/${id}` };
    });
}

async function save(id: string, body: Buffer, contentType: string) {
  if (blob) {
    await put(id, body, { access: "public", contentType, allowOverwrite: true });
    return;
  }
  if (process.env.VERCEL) throw new Error("No Vercel Blob store is connected to this project");
  await mkdir(path.dirname(path.join(local, id)), { recursive: true });
  await writeFile(path.join(local, id), body);
}

export async function getGallery(): Promise<Group[]> {
  "use cache";
  cacheTag("gallery");
  cacheLife("max");

  const [uploads, hidden] = await Promise.all([files(UPLOADS), files(HIDDEN)]);
  const gone = new Set(hidden.map(({ id }) => id.slice(HIDDEN.length)));
  uploads.sort((a, b) => (a.id < b.id ? 1 : -1)); // newest first
  return originals.map(({ name, photos }) => ({
    name,
    photos: [
      ...uploads.filter(({ id }) => id.startsWith(`${UPLOADS}${name}/`)),
      ...photos.filter((photo) => !gone.has(photo)).map((photo) => ({ id: photo, src: up(photo) })),
    ],
  }));
}

export async function addPhoto(group: string, jpeg: Buffer) {
  await save(`${UPLOADS}${group}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.jpg`, jpeg, "image/jpeg");
}

/** Deletes an uploaded photo. An original one is only hidden: its file lives on the WordPress site. */
export async function removePhoto(id: string) {
  const exists = (await getGallery()).some(({ photos }) => photos.some((photo) => photo.id === id));
  if (!exists) return; // already gone, or not a gallery photo
  if (!id.startsWith(UPLOADS)) await save(`${HIDDEN}${id}`, Buffer.from("1"), "text/plain");
  else if (blob) await del(id);
  else await rm(path.join(local, id), { force: true });
}
