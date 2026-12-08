import type { Metadata } from "next";
import Image from "next/image";
import { Plus } from "@phosphor-icons/react/ssr";
import { up, wrap, h1, h2, leaf } from "../ui";
import { Dish } from "../dish";
import data from "./data.json";

const genera = data.all.toSorted((a, b) => a.name.localeCompare(b.name, "es"));
const letters = [...new Set(genera.map((genus) => genus.name[0]))];

export const metadata: Metadata = { title: "Cultivos - Dapetsa" };

export default function Cultivos() {
  return (
    <main>
      <section className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[6fr_5fr] lg:gap-20`}>
        <h1 className={`${h1} rise`}>Nuestra colección de cultivos</h1>
        <div className={`${leaf} relative aspect-[3/2] overflow-hidden`}>
          <Image
            src={up("2024/01/Slider-experimento.jpg")}
            alt="Manos con guantes revisando cultivos en placas de Petri"
            fill
            preload
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className={`${wrap} grid items-start gap-3 md:grid-cols-2`}>
          {data.featured.map((genus) =>
            genus.text.length || genus.species.length ? (
              <details key={genus.name} className="group rounded-xl bg-bg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-xl font-medium">
                  <span className="size-14 shrink-0">
                    <Dish count={genus.species.length} spread={6} dot={3} />
                  </span>
                  <span className="mr-auto">
                    {genus.name}
                    <span className="block text-sm font-normal text-muted">
                      {genus.species.length === 1 ? "1 especie" : `${genus.species.length} especies`}
                    </span>
                  </span>
                  <Plus size={20} className="shrink-0 text-accent group-open:rotate-45" />
                </summary>
                <div className="grid gap-4 px-5 pb-5 leading-relaxed text-soft">
                  {genus.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <ul className="gap-x-6 text-ink sm:columns-2">
                    {genus.species.map((species, i) => (
                      <li key={i} className="break-inside-avoid py-1">{species}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ) : (
              <p key={genus.name} className="rounded-xl bg-bg px-5 py-4 text-xl font-medium">{genus.name}</p>
            ),
          )}
        </div>
      </section>

      <section className={`${wrap} py-24`}>
        <h2 className={h2}>Lista completa de la colección</h2>
        <nav aria-label="Índice alfabético" className="mt-8 flex flex-wrap gap-2">
          {letters.map((letter) => (
            <a key={letter} href={`#letra-${letter}`} className="flex size-11 items-center justify-center rounded-lg border border-line font-medium hover:border-accent hover:text-accent">
              {letter}
            </a>
          ))}
        </nav>
        <div className="mt-12 gap-x-8 sm:columns-2 lg:columns-4">
          {genera.map((genus, i) => (
            <div
              key={genus.name}
              id={genus.name[0] === genera[i - 1]?.name[0] ? undefined : `letra-${genus.name[0]}`}
              className="scroll-mt-24 break-inside-avoid pb-6 target:rounded-lg target:bg-surface"
            >
              <h3 className="font-medium text-accent">{genus.name}</h3>
              <ul className="mt-1 text-sm leading-relaxed text-soft">
                {genus.species.map((species, i) => (
                  <li key={i}>{species}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
