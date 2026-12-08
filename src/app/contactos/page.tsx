import type { Metadata } from "next";
import { wrap, h1 } from "../ui";
import { ContactForm } from "./form";

export const metadata: Metadata = { title: "Contactos - Dapetsa" };

// Phones, email and address are in the footer, directly below.
export default function Contactos() {
  return (
    <main className={`${wrap} grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20`}>
      <div className="rise">
        <h1 className={h1}>Escríbanos</h1>
        <p className="mt-6 max-w-md text-xl text-soft">Si necesita comunicarse, complete el formulario o llámenos</p>
        <ul className="mt-8 grid gap-3 text-2xl tabular-nums">
          <li><a href="tel:+59345103907" className="hover:text-accent">(+593) 4-5103907</a></li>
          <li><a href="tel:+593999434125" className="hover:text-accent">(+593) 9-99434125</a></li>
          <li><a href="tel:+593982781451" className="hover:text-accent">(+593) 9-82781451</a></li>
          <li><a href="mailto:info@dapetsa.com" className="hover:text-accent">info@dapetsa.com</a></li>
        </ul>
      </div>
      <ContactForm />
    </main>
  );
}
