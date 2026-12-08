import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Bird, Cow, Drop, Fish, Grains, Heartbeat, PawPrint, PiggyBank, Plant, Recycle } from "@phosphor-icons/react/ssr";
import { up, wrap, h1, h2, textLink, leaf } from "../ui";

export const metadata: Metadata = { title: "Soluciones - Dapetsa" };

const areas = [
  ["Acuacultura", Fish],
  ["Agronomía", Plant],
  ["Avicultura", Bird],
  ["Porcinocultura", PiggyBank],
  ["Inoculantes de ensilados", Grains],
  ["Ganadería", Cow],
  ["Mascotas", PawPrint],
  ["Compostaje", Recycle],
  ["Tratamiento de aguas residuales", Drop],
  ["Salud humana", Heartbeat],
] as const;

// [name, photo id, data sheet number], matched by the label printed on each package.
type Product = [name: string, photo: string, sheet: number];

const groups: { id: string; title: string; products: Product[] }[] = [
  {
    id: "acidulantes",
    title: "Acidulantes",
    products: [
      ["DP 3000", "130302_0006", 13],
      ["DP 4000, galón", "130302_0005", 12],
      ["DP 4000, balde", "130302_0003", 12],
      ["DP Líquido", "130302_0004", 14],
    ],
  },
  {
    id: "promotores-de-rendimiento",
    title: "Promotores de rendimiento",
    products: [
      ["Aminovit", "130303_0011", 8],
      ["Savor Forte", "130302_0000", 9],
      ["Zyme Pond", "130302_0001", 11],
    ],
  },
  {
    id: "otros-productos",
    title: "Otros productos",
    products: [
      ["Aquaferm D", "130303_0009", 2],
      ["Aquaferm L", "130303_0010", 1],
      ["Aquaferm P", "130303_0008", 3],
      ["Aquaferm W", "130303_0007", 4],
      ["Microhatch", "130302_0002", 5],
    ],
  },
];

export default function Soluciones() {
  return (
    <main>
      <section className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[6fr_5fr] lg:gap-20`}>
        <div className="rise">
          <h1 className={h1}>Soluciones</h1>
          <p className="mt-8 max-w-[56ch] text-xl leading-relaxed">
            Soluciones microbianas robustas, estables, activas y económicamente sostenibles, con el aval y apoyo de un
            gran soporte de I+D
          </p>
        </div>
        <div className={`${leaf} relative aspect-[3/2] overflow-hidden`}>
          <Image
            src={up("2024/02/20240206_175137_0000.png")}
            alt="Participantes de un congreso de biotecnología en el escenario"
            fill
            preload
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className={`${wrap} pb-24`}>
        <h2 className={h2}>Dónde trabajamos</h2>
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line md:grid-cols-5">
          {areas.map(([area, Icon]) => (
            <li key={area} className="group flex min-h-40 flex-col justify-between gap-6 bg-bg p-5 transition-colors hover:bg-surface">
              <Icon size={48} weight="light" aria-hidden className="text-accent transition-transform group-hover:-translate-y-1 motion-reduce:transition-none" />
              <span className="font-medium">{area}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="cultivo-de-microorganismos" className="bg-surface py-16">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6`}>
          <h2 className={h2}>Cultivo de microorganismos</h2>
          <a href="/cultivos" className={textLink}>
            Ver listado de productos <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.id} id={group.id} className={`${wrap} pt-24 last:pb-24`}>
          <h2 className={h2}>{group.title}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {group.products.map(([name, photo, sheet]) => (
              <li key={name}>
                <a href={up(`2023/10/Fichas-Tecnicas${sheet}.jpg`)} className="group block">
                  <span className="relative block aspect-square overflow-hidden rounded-xl bg-white">
                    <Image
                      src={up(`2023/10/20231027_${photo}.png`)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="mt-3 block text-lg font-medium">{name}</span>
                  <span className="text-sm text-accent group-hover:underline">Ver ficha técnica</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
