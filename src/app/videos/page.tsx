import type { Metadata } from "next";
import { wrap, h1 } from "../ui";

export const metadata: Metadata = { title: "Videos - Dapetsa" };

// Too large for the repository, so they sit in the same Vercel Blob store as the gallery.
const BLOB = "https://qsrvrevxgraluk4o.public.blob.vercel-storage.com/videos";

// The live page has no titles; these come from the file names.
const videos = [
  ["Dapodcast: microorganismos", "Dapodcast-John-Microorganismos.mp4"],
  ["Dapodcast: mancha blanca", "Dapodcast-MANCHA-BLANCA.mp4"],
  ["Quentin y Dapetsa", "Quentin_Dapetsa.mp4"],
  ["For dummies", "forDummies.mp4"],
  ["Video Dapetsa", "lv_0_20240111092130.mp4"],
  ["Roberto Manrique", "Roberto-Manrique-1.mp4"],
  ["Tratamiento", "Tratamiento.mp4"],
];

const frame = "aspect-video w-full rounded-xl bg-surface";

export default function Videos() {
  return (
    <main className={`${wrap} py-16 md:py-24`}>
      <h1 className={`${h1} rise`}>Videos</h1>
      <iframe
        className={`${frame} mt-12`}
        src="https://www.youtube-nocookie.com/embed/7yYtVxo8UV0?rel=0"
        title="Video de Dapetsa en YouTube"
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
      <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2">
        {videos.map(([title, file]) => (
          <figure key={file}>
            {/* #t=0.1 makes the browser show a first frame instead of a blank box. */}
            <video className={frame} src={`${BLOB}/${file}#t=0.1`} controls preload="metadata" playsInline aria-label={title} />
            <figcaption className="mt-3 text-soft">{title}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
