import { Suspense } from "react";
import type { Metadata } from "next";
import { getGallery } from "../photos";
import { h1, wrap } from "../ui";
import { Login, Manager } from "./manager";
import { isAdmin } from "./session";

export const metadata: Metadata = { title: "Administrar galería - Dapetsa", robots: { index: false } };

async function Gate() {
  return (await isAdmin()) ? <Manager gallery={await getGallery()} /> : <Login />;
}

export default function Admin() {
  return (
    <main className={`${wrap} min-h-[70dvh] py-16`}>
      <h1 className={h1}>Administrar galería</h1>
      <Suspense fallback={<p className="mt-8 text-soft">Cargando</p>}>
        <Gate />
      </Suspense>
    </main>
  );
}
