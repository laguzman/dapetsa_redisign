"use server";

import { updateTag } from "next/cache";
import { addPhoto, groupNames, removePhoto } from "../photos";
import { isAdmin, signIn, signOut } from "./session";

const EXPIRED = "Su sesión terminó. Recargue la página y vuelva a entrar.";

// shortcut: only a one-second delay slows password guessing, add rate limiting if the password is ever short.
export async function login(_: string, data: FormData) {
  if (await signIn(String(data.get("password")))) return "";
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return "La contraseña no es correcta";
}

export async function logout() {
  await signOut();
}

/** Both return an error message, or nothing when it worked. */
export async function upload(data: FormData): Promise<string | undefined> {
  if (!(await isAdmin())) return EXPIRED;
  const group = String(data.get("group"));
  const photo = data.get("photo");
  if (!groupNames.includes(group) || !(photo instanceof File)) return "Faltan datos de la foto";
  const jpeg = Buffer.from(await photo.arrayBuffer());
  if (jpeg.subarray(0, 3).toString("hex") !== "ffd8ff") return "El archivo no es una foto válida";
  try {
    await addPhoto(group, jpeg);
  } catch (error) {
    console.error(error);
    return "No se pudo guardar la foto";
  }
  updateTag("gallery");
}

export async function remove(id: string): Promise<string | undefined> {
  if (!(await isAdmin())) return EXPIRED;
  try {
    await removePhoto(String(id));
  } catch (error) {
    console.error(error);
    return "No se pudo eliminar la foto";
  }
  updateTag("gallery");
}
