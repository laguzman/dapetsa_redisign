import Image from "next/image";
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { up, WHATSAPP, wrap, h2, textLink, leaf, button } from "./ui";
import { Dish } from "./dish";
import { getGallery } from "./photos";

const solutions = [
  {
    name: "Cultivo de microorganismos",
    href: "/soluciones#cultivo-de-microorganismos",
    img: up("2024/01/Empresa-4.jpg"),
    alt: "Biorreactor de acero para cultivo de microorganismos",
    className: "h-96 md:row-span-2 md:h-full",
  },
  {
    name: "Acidulantes",
    href: "/soluciones#acidulantes",
    img: up("2024/01/Empresa-2.jpg"),
    alt: "Técnico de Dapetsa preparando producto en bodega",
    className: "h-64",
  },
  {
    name: "Promotores de rendimiento",
    href: "/soluciones#promotores-de-rendimiento",
    img: up("2023/10/FotoHome-2.jpg"),
    alt: "Camarones sostenidos en las manos",
    className: "h-64",
  },
];

export default async function Home() {
  const gallery = (await getGallery()).filter((group) => group.photos.length);
  return (
    <>
      <main>
        <section id="inicio" className="relative flex min-h-[calc(100dvh-72px-112px)] items-end">
          <Image
            src={up("2023/10/20231025_092545_0000.png")}
            alt="Vista aérea de piscinas camaroneras en Ecuador"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/70 to-bg/10" />
          <div className={`${wrap} rise relative pt-24 pb-12 md:pb-16`}>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-balance md:text-6xl">
              Biotecnología con microorganismos benéficos
            </h1>
            <p className="mt-5 max-w-xl text-lg text-soft md:text-xl">
              Fórmulas a medida para la nutrición y el medio ambiente, en el Ecuador desde 2004
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP} className={`${button} bg-accent text-bg hover:bg-ink`}>
                <WhatsappLogo size={20} />
                Escribir por WhatsApp
              </a>
              <a href="#soluciones" className={`${button} border border-ink/30 hover:bg-ink/10`}>
                Ver soluciones
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Certificaciones" className="border-b border-line">
          <div className={`${wrap} flex min-h-28 flex-wrap items-center justify-between gap-x-10 gap-y-4 py-5`}>
            <p className="text-soft">Contamos con las normas de calidad GLOBAL&nbsp;G.A.P. y BAP</p>
            <div className="flex h-16 items-center gap-2 rounded-xl bg-ink px-4">
              {[
                ["2024/01/Logos5.png", "GLOBAL G.A.P."],
                ["2024/01/Logos7.png", "Best Aquaculture Practices"],
              ].map(([src, alt]) => (
                <span key={src} className="relative h-10 w-36">
                  <Image src={up(src)} alt={alt} fill sizes="240px" className="object-cover" />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="nosotros" className={`${wrap} grid gap-12 py-24 md:py-32 lg:grid-cols-[5fr_6fr] lg:gap-20`}>
          <div>
            <h2 className={h2}>Sobre nosotros</h2>
            <p className="mt-8 text-xl leading-relaxed md:text-2xl">
              Creamos fórmulas personalizadas como un traje a la medida, sinergizando la biología de muchas formas de
              vida para lograr el equilibrio deseado en cada ecosistema.
            </p>
            <div className="mt-6 grid max-w-[62ch] gap-4 leading-relaxed text-soft">
              <p>
                Dapetsa Microtech provee al mercado de Ecuador un novedoso y generoso portafolio de microorganismos
                benéficos. Fundada en 2004, tiene vasta experiencia en biotecnología para la nutrición y el medio
                ambiente.
              </p>
              <p>
                Estamos asociados mundialmente a MicroSynergies, líder norteamericano en la producción y
                comercialización de más de 500 microorganismos, desde Milwaukee, Wisconsin. Nos comprometemos a ofrecer
                fórmulas altamente concentradas, puntuales y con garantía de calidad.
              </p>
            </div>
            <a href="/nosotros" className={`${textLink} mt-8`}>
              Conocer la empresa <ArrowRight size={18} />
            </a>
          </div>
          <div className={`${leaf} reveal relative min-h-80 overflow-hidden`}>
            <Image
              src={up("2026/12/PHOTO-2025-06-26-15-22-59_4.jpg")}
              alt="Especialista de Dapetsa observando una muestra al microscopio"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="border-t border-line py-24">
          <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
            <div className="reveal mx-auto aspect-square w-full max-w-lg">
              {/* One colony per strain. */}
              <Dish count={500} spread={2} dot={0.6} />
            </div>
            <div>
              <h2 className="text-8xl font-semibold leading-none tabular-nums text-accent md:text-[160px]">+500</h2>
              <p className="mt-4 max-w-md text-2xl leading-snug">cepas de microorganismos en nuestro catálogo</p>
              <p className="mt-3 text-soft">Cada punto de la placa es una de ellas</p>
              <a href="/cultivos" className={`${textLink} mt-8`}>
                Explorar los cultivos <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <section id="soluciones" className="bg-surface py-24 md:py-32">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={h2}>Soluciones</h2>
              <a href="/soluciones" className={textLink}>
                Ver todas <ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-12 grid gap-4 md:h-[544px] md:grid-cols-[7fr_5fr] md:grid-rows-2">
              {solutions.map((s) => (
                <a key={s.name} href={s.href} className={`${leaf} ${s.className} group relative overflow-hidden md:h-full`}>
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-bg/95 via-bg/30 to-transparent" />
                  <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-2xl font-medium">
                    {s.name}
                    <ArrowRight size={24} className="shrink-0" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="py-24 md:py-32">
          <div className={wrap}>
            <h2 className={h2}>Galería</h2>
            {gallery.map((group) => (
              <div key={group.name} className="mt-12">
                <h3 className="text-lg text-soft">
                  {group.name} <span className="tabular-nums text-muted">({group.photos.length})</span>
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {group.photos.map((photo, i) => (
                    <li key={photo.id}>
                      <a href={photo.src} className="relative block aspect-square overflow-hidden rounded-xl bg-surface">
                        <Image
                          src={photo.src}
                          alt={`${group.name}, foto ${i + 1}`}
                          fill
                          sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                          className="object-cover"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <a href="/videos" className={`${textLink} mt-8`}>
              Ver los videos <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

    </>
  );
}
