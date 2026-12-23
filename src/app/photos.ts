import "server-only";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, list, put } from "@vercel/blob";
import { cacheLife, cacheTag } from "next/cache";

export type Photo = { id: string; src: string };
export type Group = { name: string; photos: Photo[] };

export const groupNames = ["Recientes", "Empresa", "Eventos", "Sectores"];

// Vercel Blob once a store is connected, otherwise a git-ignored folder on this computer.
const blob = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const local = path.join(process.cwd(), "public", "uploads");

// The files are the whole record: galeria/<group>/<time>-<id>.jpg, newest first by name.
// The photos from the old WordPress site are named 0<n>-..., which keeps them in order after new ones.
const ROOT = "galeria/";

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

  const photos = (await files(ROOT)).sort((a, b) => (a.id < b.id ? 1 : -1));
  return groupNames.map((name) => ({ name, photos: photos.filter(({ id }) => id.startsWith(`${ROOT}${name}/`)) }));
}

export async function addPhoto(group: string, jpeg: Buffer) {
  await save(`${ROOT}${group}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.jpg`, jpeg, "image/jpeg");
}

export async function removePhoto(id: string) {
  const exists = (await getGallery()).some(({ photos }) => photos.some((photo) => photo.id === id));
  if (!exists) return; // already gone, or not a gallery photo
  if (blob) await del(id);
  else await rm(path.join(local, id), { force: true });
}
