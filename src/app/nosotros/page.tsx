import type { Metadata } from "next";
import Image from "next/image";
import {
  Atom,
  Buildings,
  Certificate,
  Dna,
  Drop,
  Fish,
  Flag,
  Flask,
  GlobeHemisphereEast,
  Handshake,
  MapPin,
  Plant,
  SlidersHorizontal,
} from "@phosphor-icons/react/ssr";
import { Dish } from "../dish";
import { up, wrap, h1, h2, leaf } from "../ui";

export const metadata: Metadata = { title: "Nosotros - Dapetsa" };

const history = [
  { year: "2004", Icon: Flag, text: "Inicio de operaciones.", era: "Acuicultura" },
  { year: "2006", Icon: Fish, text: "Se fabrican hidrolizados de pescado con técnica enzimática." },
  { year: "2009", Icon: Flask, text: "Se descubre un método novedoso de producción de ácidos orgánicos y se patenta en EEUU." },
  { year: "2010", Icon: Drop, text: "Inicio de operaciones en el sector del medio ambiente: plantas de agua con microorganismos.", era: "Medio ambiente" },
  { year: "2012", Icon: GlobeHemisphereEast, text: "Se diversifican mercados en Asia." },
  { year: "2018", Icon: Handshake, text: "Se inician relaciones comerciales con MicroSynergies USA en Ecuador.", era: "A la medida" },
  { year: "2019", Icon: Dna, text: "El catálogo cuenta con más de 500 cepas, autorizadas por ASM." },
  { year: "2020", Icon: SlidersHorizontal, text: "Se crea el concepto de traje a la medida: fórmulas con diferentes concentraciones de microorganismos para cada cliente." },
  { year: "2022", Icon: Plant, text: "Diversificación en el sector agrícola y pecuario con fórmulas específicas." },
  { year: "2023", Icon: Certificate, text: "Ingreso a las normas GLOBALG.A.P. y BAP." },
  { year: "2024", Icon: Buildings, text: "Apertura de Dapetsa Corp en EEUU para atender la demanda de los mercados de Latinoamérica.", era: "Expansión" },
  { year: "2025", Icon: MapPin, text: "Inicio de Dapetsa Perú y Dapetsa México." },
  { year: "2026", Icon: Atom, text: "Dapetsa se reinventa con organismos de nueva generación como Rhodopseudomonas sp. y Paracoccus sp. para mejorar la calidad del agua con contaminantes fibrosos en acuacultura." },
];

const ceo = {
  name: "John Weir",
  role: "Presidente Ejecutivo, CEO",
  img: "2024/01/John-Weir5.jpg",
  bio: "Más de 25 años de experiencia en las ciencias de la biotecnología para salud animal y calidad del agua. Experto en diseño y desarrollo de soluciones nutricionales y ambientales a partir de los microorganismos. Experiencia en América Latina y Asia en el control de enfermedades y patologías en todas las áreas de la biología.",
};

const team = [
  {
    name: "Pamela Negrete",
    role: "Administradora",
    img: "2023/12/Pamela-Negrete2.jpg",
    bio: "Técnica Superior en Administración de Empresas. Experta en finanzas, manejo de cartera y negociación corporativa.",
  },
  {
    name: "Maria Claudia Weir",
    role: "Gerente administrativa",
    img: "2023/12/Maria-Claudia-Weir2.jpg",
    bio: "Ingeniera en Dirección de Empresas con experiencia en el sector camaronero, sistemas de gestión integrados, inventarios, gestión por indicadores, negociación e implementación de procesos. Liderazgo para alcanzar objetivos, agente de cambio.",
  },
  {
    name: "Pamela Weir",
    role: "Departamento de Marketing",
    img: "2023/12/Pamela-Weir2.jpg",
    bio: "Coordinadora de marketing y eventos y de redes sociales. Creadora de contenido.",
  },
  {
    name: "Joan Weir",
    role: "Jefe de ventas",
    img: "2024/01/Joan-Weir5.jpg",
    bio: "Dirección del área de producción y ventas. Culminando la carrera de Economía en la UCSG.",
  },
];

export default function Nosotros() {
  return (
    <main>
      <section className={`${wrap} grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20`}>
        <div className="rise">
          <h1 className={h1}>Dapetsa se fundó en el 2004</h1>
          <div className="mt-8 grid max-w-[62ch] gap-4 leading-relaxed text-soft">
            <p>
              Inició operaciones en el sector acuícola fabricando un amplio catálogo de aditivos nutricionales:
              hidrolizados enzimáticos de pescado, acidificantes orgánicos, multivitamínicos y probióticos en baja
              concentración. A partir del 2010 entró al sector del medio ambiente con diseños de plantas de tratamiento
              de aguas residuales y sus respectivos microorganismos limpiadores.
            </p>
            <p>
              Desde el 2019 ofrece soluciones “traje a la medida” con un catálogo de más de 500 cepas de
              microorganismos, apoyada por su socio y proveedor MicroSynergies en EEUU. Dapetsa es la única empresa de
              Ecuador capacitada para apoyar a los sectores acuícola, agrícola, pecuario e industrial con soluciones
              microbianas que fortalecen la salud y equilibran el medio ambiente.
            </p>
            <p>
              Somos una empresa fabricante de compuestos microbianos y probióticos, con normas de calidad como GLOBAL
              G.A.P. y BAP. Desde el 2022 incorporamos socios estratégicos con alta experiencia empresarial y
              productiva.
            </p>
          </div>
        </div>
        <div className={`${leaf} relative aspect-[3/2] overflow-hidden`}>
          <Image
            src={up("2026/12/WhatsApp_Image_2026-12-01_at_19.31.04_1.jpg")}
            alt="Equipo de Dapetsa reunido en un evento"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className={wrap}>
          <h2 className={h2}>Nuestra historia</h2>
          <ol className="relative mt-16">
            {/* The spine fills as you scroll through the years. */}
            <span aria-hidden className="absolute inset-y-0 left-10 w-px bg-line md:left-1/2" />
            <span aria-hidden className="fill-line absolute inset-y-0 left-10 w-px origin-top bg-accent md:left-1/2" />
            {history.map(({ year, Icon, text, era }, i) => (
              <li key={year} className="relative">
                {era && (
                  <h3 className="relative z-10 w-fit rounded-lg border border-accent bg-surface px-4 py-2 font-medium md:mx-auto">
                    {era}
                  </h3>
                )}
                <div className="reveal grid grid-cols-[5rem_1fr] items-center gap-5 py-6 md:grid-cols-[1fr_10rem_1fr] md:gap-10">
                  <div className="relative size-20 md:col-start-2 md:row-start-1 md:size-40">
                    {/* Dishes grow from 1 colony in 2004 to a full plate in 2026. */}
                    <Dish count={1 + i * 6} />
                  </div>
                  <div className={`md:row-start-1 ${i % 2 ? "md:col-start-3" : "md:col-start-1 md:text-right"}`}>
                    <p className={`flex items-center gap-3 ${i % 2 ? "" : "md:flex-row-reverse"}`}>
                      <span className="text-4xl font-semibold tabular-nums text-accent md:text-6xl">{year}</span>
                      <Icon size={32} weight="light" aria-hidden className="shrink-0 text-soft" />
                    </p>
                    <p className={`mt-2 max-w-[40ch] leading-relaxed text-soft ${i % 2 ? "" : "md:ml-auto"}`}>{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-24`}>
        <h2 className={h2}>Nuestro equipo</h2>
        <article className="mt-12 grid items-center gap-8 md:grid-cols-[4fr_7fr] md:gap-16">
          <div className={`${leaf} relative aspect-[4/5] overflow-hidden`}>
            <Image src={up(ceo.img)} alt={ceo.name} fill sizes="(min-width: 768px) 36vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h3 className="text-3xl font-medium">{ceo.name}</h3>
            <p className="mt-1 text-accent">{ceo.role}</p>
            <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-soft">{ceo.bio}</p>
          </div>
        </article>
        <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <article key={person.name} className="reveal">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image
                  src={up(person.img)}
                  alt={person.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-xl font-medium">{person.name}</h3>
              <p className="text-accent">{person.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-soft">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
