"use client";

import { useId, useRef, useState } from "react";
import { ArtistDetails, ArtistPhoto } from "@/components/ArtistProfile";
import { ui, type Artist, type Lang } from "@/lib/content";

export function SeasonArtists({ artists, lang }: { artists: Artist[]; lang: Lang }) {
  const [selected, setSelected] = useState<Artist | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  function openProfile(artist: Artist) {
    setSelected(artist);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {artists.map((artist) => (
          <button
            key={artist.name.en}
            type="button"
            onClick={() => openProfile(artist)}
            aria-label={`${ui.viewArtistProfile[lang]}: ${artist.name[lang]}`}
            aria-haspopup="dialog"
            className="group rounded-md border border-line bg-white p-3 text-left transition hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <div className="grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none">
              <ArtistPhoto artist={artist} sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw" />
            </div>
            <span className="mt-2 block font-semibold">{artist.name[lang]}</span>
            {artist.type && <span className="block text-sm text-accent">{artist.type}</span>}
          </button>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        onClose={() => setSelected(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            dialogRef.current?.close();
          }
        }}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-md border border-line bg-white p-5 text-ink shadow-xl backdrop:bg-black/60"
      >
        {selected && (
          <>
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="rounded-md border border-line px-3 py-1 text-sm text-forest hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {ui.close[lang]}
              </button>
            </div>
            {selected.photo && (
              <div className="mb-4">
                <ArtistPhoto artist={selected} sizes="(max-width: 512px) 100vw, 512px" />
              </div>
            )}
            <ArtistDetails artist={selected} lang={lang} headingId={headingId} />
          </>
        )}
      </dialog>
    </>
  );
}
