import type { Metadata } from "next";
import Image from "next/image";
import { up, wrap, h1, h2, leaf, textLink } from "../ui";
import { Dish } from "../dish";

export const metadata: Metadata = { title: "Sociedad - Dapetsa" };

const states = [
  ["Coahuila", "Parte del corazón de La Laguna"],
  ["Durango", "Parte del corazón de La Laguna"],
  ["Sinaloa", "Una zona clave de producción acuícola y agrícola"],
];

const sectors = [
  ["Acuícola", "Bioestimulantes y biorremediación para producción de camarón", "2023/10/FotoHome.png"],
  ["Pecuario", "Soluciones para producción de leche y carne", "2024/01/Slider-cerdos2.jpg"],
  ["Agrícola", "Forraje y otros cultivos agrícolas", "2024/01/Slider-cultivo.jpg"],
];

const solutions = [
  ["Bioestimulantes", "Para producción de camarón, leche y carne, forraje y otros cultivos agrícolas", "2026/12/WhatsApp-Image-2026-11-30-at-20.14.47.jpeg"],
  ["Biorremediación", "Para producción de camarón y mejora del medio de cultivo", "2024/01/Empresa-2.jpg"],
  ["A la medida", "Soluciones trabajadas según los retos y necesidades de cada productor", "2026/12/WhatsApp-Image-2026-11-30-at-20.14.47-2.jpeg"],
];

const history = [
  ["2025", "Inicio del trabajo conjunto con Intecsos"],
  ["Hoy", "Presencia en Coahuila, Durango y Sinaloa"],
  ["Futuro", "Hacer fuerte la presencia de esta tecnología en México, en las diferentes industrias con enfoque biotecnológico"],
];

export default function Sociedad() {
  return (
    <main>
      <section className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[5fr_6fr] lg:gap-20`}>
        <div className="rise">
          <h1 className={h1}>Dapetsa en México</h1>
          <p className="mt-6 max-w-[52ch] text-xl leading-relaxed text-soft">
            Una nueva sociedad para llevar soluciones microbianas a la acuacultura, la agricultura y la ganadería
            mexicana, junto a nuestro socio estratégico Intecsos
          </p>
        </div>
        <div className={`${leaf} relative aspect-[4/3] overflow-hidden`}>
          <Image
            src={up("2026/10/WhatsApp-Image-2026-09-30-at-12.21.57-scaled.jpeg")}
            alt="Equipos de Dapetsa e Intecsos en una planta en México"
            fill
            preload
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className={wrap}>
          <h2 className={h2}>Presencia en La Laguna y Sinaloa</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {states.map(([state, text]) => (
              <div key={state}>
                <dt className="text-3xl font-medium text-accent">{state}</dt>
                <dd className="mt-2 text-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} pt-24`}>
        <h2 className={h2}>Sectores que atendemos</h2>
        <div className="mt-10 grid gap-4 md:h-[544px] md:grid-cols-[7fr_5fr] md:grid-rows-2">
          {sectors.map(([name, text, img], i) => (
            <article key={name} className={`${leaf} relative h-72 overflow-hidden md:h-full ${i === 0 ? "md:row-span-2" : ""}`}>
              <Image src={up(img)} alt="" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-bg/95 via-bg/50 to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <h3 className="text-2xl font-medium">{name}</h3>
                <p className="text-soft">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${wrap} py-24`}>
        <h2 className={h2}>Nuestra alianza</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <article>
            <div className="relative h-24 w-48 rounded-xl bg-white">
              <Image src={up("2026/12/intecsos-logo-2026.png")} alt="" fill sizes="192px" className="object-contain" />
            </div>
            <h3 className="mt-6 text-2xl font-medium">Intecsos</h3>
            <p className="text-accent">Intersisa Tecnologías Sostenibles</p>
            <div className="mt-4 grid max-w-[56ch] gap-4 leading-relaxed text-soft">
              <p>Empresa de biotecnología enfocada en impulsar tecnologías sostenibles en cadenas productivas y de servicio de diferentes industrias.</p>
              <p>En México busca generar rentabilidad sostenible en las industrias productivas, tanto en alimentos y cultivos como en otras que se benefician de los microorganismos benéficos. Identifica oportunidades donde generar valor y se encarga de la operación de llevar el producto hasta el usuario final.</p>
            </div>
            <a href="https://www.intecsos.com" className={`${textLink} mt-4`}>www.intecsos.com</a>
          </article>
          <article>
            <div className="relative h-24 w-48 overflow-hidden rounded-xl">
              <Image src={up("2023/10/DAPETSA-LOGO.png")} alt="" fill sizes="192px" className="object-cover" />
            </div>
            <h3 className="mt-6 text-2xl font-medium">Dapetsa</h3>
            <p className="text-accent">Soluciones microbianas</p>
            <div className="mt-4 grid max-w-[56ch] gap-4 leading-relaxed text-soft">
              <p>Aporta tecnología de alta calidad y efectividad, con soluciones trabajadas a la medida según los retos y necesidades del mercado.</p>
              <p>La alianza nace de una búsqueda mutua de sociedad comercial para expandir soluciones, territorio e industrias alcanzables. Trabajamos en conjunto desde 2025.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className={wrap}>
          <h2 className={h2}>Soluciones en conjunto</h2>
          <div className="mt-10 grid gap-10">
            {solutions.map(([name, text, img]) => (
              <article key={name} className="reveal grid items-center gap-6 sm:grid-cols-[16rem_1fr]">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                  <Image src={up(img)} alt="" fill sizes="(min-width: 640px) 256px, 100vw" className="object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-medium">{name}</h3>
                  <p className="mt-2 max-w-[56ch] text-soft">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-24`}>
        <h2 className={h2}>Nuestra historia en México</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {history.map(([when, what], i) => (
            <li key={when} className="reveal">
              <div className="flex items-center">
                {/* One colony at the start, one per state today, a planned plate ahead. */}
                <div className="size-40 shrink-0">
                  <Dish count={[1, 3, 60][i]} planned={i === 2} />
                </div>
                {i < 2 && (
                  <span
                    aria-hidden
                    className={`-mr-8 hidden flex-1 border-t border-accent md:block ${i === 1 ? "border-dashed" : ""}`}
                  />
                )}
              </div>
              <p className="mt-6 text-4xl font-semibold text-accent">{when}</p>
              <p className="mt-2 max-w-[36ch] leading-relaxed text-soft">{what}</p>
            </li>
          ))}
        </ol>
        <div className={`${leaf} relative mt-16 aspect-[16/9] overflow-hidden md:aspect-[21/9]`}>
          <Image
            src={up("2026/10/WhatsApp-Image-2026-09-30-at-12.21.57-1-scaled.jpeg")}
            alt="Representantes de Dapetsa e Intecsos"
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
      </section>
    </main>
  );
}
