"use client";

import Image from "next/image";
import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

interface FigureThumbnailProps {
  src: string;
  alt: string;
  caption?: string;
}

// A results figure shown as a small fixed-ratio thumbnail. Clicking it opens
// the full-size image in a modal so plots and tables stay readable.
export function FigureThumbnail({ src, alt, caption }: FigureThumbnailProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="group relative block w-full aspect-[4/3] overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm cursor-zoom-in transition-[box-shadow,border-color] duration-300 hover:border-accent/40 hover:shadow-md"
        aria-label={`Enlarge figure: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 640px) 176px, 100vw"
          className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute bottom-1.5 right-1.5 rounded-md bg-white/90 p-1 text-zinc-600 opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 size={12} />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        // A click on the backdrop lands on the dialog itself, not its content.
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="figure-lightbox m-auto rounded-xl bg-white p-3 shadow-2xl sm:p-4"
      >
        <figure className="relative">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-zinc-600 shadow transition-colors hover:text-zinc-900"
            aria-label="Close figure"
          >
            <X size={16} />
          </button>
          <Image
            src={src}
            alt={alt}
            width={0}
            height={0}
            sizes="92vw"
            className="h-auto max-h-[80vh] w-auto max-w-full rounded-md"
          />
          {caption && (
            // w-0 + min-w-full keeps the caption from widening past the image.
            <figcaption className="mt-3 w-0 min-w-full font-serif text-sm leading-relaxed text-zinc-600">
              {caption}
            </figcaption>
          )}
        </figure>
      </dialog>
    </>
  );
}
