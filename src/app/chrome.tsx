import Image from "next/image";
import Link from "next/link";
import { FacebookLogo, InstagramLogo, List, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { up, WHATSAPP, wrap, h2, button } from "./ui";

// Plain <a> on purpose: a full load closes the <details> menu.
const nav = [
  ["Inicio", "/"],
  ["Nosotros", "/nosotros"],
  ["Soluciones", "/soluciones"],
  ["Galería", "/#galeria"],
  ["Sociedad", "/sociedad"],
  ["Contactos", "/contactos"],
];

// The same flag image the WordPress site uses: Windows has no flag emoji of its own.
function MexicoFlag() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="https://s.w.org/images/core/emoji/17.0.2/svg/1f1f2-1f1fd.svg"
      alt="🇲🇽"
      width={18}
      height={18}
      className="ml-1.5 inline-block align-[-3px]"
    />
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className={`${wrap} flex h-[72px] items-center justify-between gap-6`}>
        <Link href="/" className="relative h-12 w-32 shrink-0">
          <Image src={up("2023/10/Logo.png")} alt="Dapetsa Microtech" fill sizes="128px" className="object-cover" />
        </Link>
        <nav aria-label="Principal" className="hidden gap-8 text-soft lg:flex">
          {nav.map(([label, href]) => (
            <a key={label} href={href} className="transition-colors hover:text-ink">
              {label}
                {href === "/sociedad" && <MexicoFlag />}
            </a>
          ))}
        </nav>
        <details className="lg:hidden">
          <summary aria-label="Menú" className="flex size-11 cursor-pointer list-none items-center justify-center">
            <List size={24} />
          </summary>
          <nav aria-label="Principal" className="absolute inset-x-0 top-[72px] grid border-b border-line bg-surface px-5 py-2">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="py-3">
                {label}
                {href === "/sociedad" && <MexicoFlag />}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-line bg-surface">
      <div className={`${wrap} grid gap-12 py-20 md:grid-cols-[7fr_5fr]`}>
        <div>
          <h2 className={h2}>Hablemos de su producción</h2>
          <a href={WHATSAPP} className={`${button} mt-8 bg-accent text-bg hover:bg-ink`}>
            <WhatsappLogo size={20} />
            Escribir por WhatsApp
          </a>
        </div>
        <address className="grid content-start gap-3 not-italic text-soft">
          <span>Mapasingue Oeste, calle primera #17 y avenida sexta, Guayaquil</span>
          <a href="tel:+59345103907" className="tabular-nums hover:text-ink">(+593) 4-5103907</a>
          <a href="tel:+593999434125" className="tabular-nums hover:text-ink">(+593) 9-99434125</a>
          <a href="tel:+593982781451" className="tabular-nums hover:text-ink">(+593) 9-82781451</a>
          <a href="mailto:info@dapetsa.com" className="hover:text-ink">info@dapetsa.com</a>
          <div className="mt-2 flex gap-4">
            <a href="https://www.facebook.com/dapetsa/" aria-label="Facebook" className="hover:text-ink">
              <FacebookLogo size={24} />
            </a>
            <a href="https://www.instagram.com/dapetsa_sa/" aria-label="Instagram" className="hover:text-ink">
              <InstagramLogo size={24} />
            </a>
          </div>
        </address>
      </div>
      <p className={`${wrap} border-t border-line py-6 text-sm text-muted`}>
        © Dapetsa. Todos los derechos reservados
      </p>
    </footer>
  );
}
