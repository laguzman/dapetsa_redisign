import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";

const COOKIE = "dapetsa_admin";
const DAY = 24 * 60 * 60;

// Keyed with the password, so changing it signs everyone out.
const sign = (text: string) => createHmac("sha256", process.env.ADMIN_PASSWORD!).update(text).digest();

export async function signIn(password: string) {
  if (!process.env.ADMIN_PASSWORD) return false;
  if (!timingSafeEqual(sign(password), sign(process.env.ADMIN_PASSWORD))) return false;
  const expires = String(Date.now() + DAY * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(`session:${expires}`).toString("hex")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: DAY,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!process.env.ADMIN_PASSWORD || !expires || !signature) return false;
  const given = Buffer.from(signature, "hex");
  const expected = sign(`session:${expires}`);
  await io(); // the clock may only be read at request time
  return given.length === expected.length && timingSafeEqual(given, expected) && Number(expires) > Date.now();
}
