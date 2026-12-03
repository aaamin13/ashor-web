"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ArtistDetails, ArtistPhoto } from "@/components/ArtistProfile";
import { ui, type Artist, type Lang, type Season } from "@/lib/content";

const combinedTypes: Record<string, readonly string[]> = {
  "Tabla & Drums": ["Tabla", "Drums"],
  "Vocal, Electric Guitar, Harmonica": ["Vocal", "Electric Guitar", "Harmonica"],
  "Vocals and Keyboard/Piano": ["Vocal", "Keyboard", "Piano"],
  "Bass, Vocal": ["Bass", "Vocal"],
  "Instrument - flute": ["Flute"],
  "Lead and back vocal": ["Vocal"],
  "Vocal and Manjira Instrument": ["Vocal", "Manjira"],
  "Tabla and Bass": ["Tabla", "Bass"],
};

function artistTypes(artist: Artist): readonly string[] {
  if (!artist.type) return [];
  return combinedTypes[artist.type] ?? [artist.type];
}

export function ArtistList({ artists, seasons, lang }: { artists: Artist[]; seasons: Season[]; lang: Lang }) {
  const [selectedSeasons, setSelectedSeasons] = useState<number[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const filterId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const types = [...new Set(artists.flatMap((artist) => artistTypes(artist)))].sort((a, b) => a.localeCompare(b, lang));
  const selectionCount = selectedSeasons.length + selectedTypes.length;
  const filtered = artists.filter((artist) =>
    (selectedSeasons.length === 0 || artist.seasons.some((season) => selectedSeasons.includes(season))) &&
    (selectedTypes.length === 0 || artistTypes(artist).some((type) => selectedTypes.includes(type)))
  );

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setOpen(false);
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-forest">{ui.artistsTitle[lang]}</h1>
          <p className="mt-2 text-muted">{ui.artistsIntro[lang]}</p>
        </div>
        <div ref={containerRef} className="relative shrink-0">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={open ? filterId : undefined}
            aria-label={`${ui.filterArtists[lang]}${selectionCount ? ` (${selectionCount})` : ""}`}
            onClick={() => setOpen(!open)}
            className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-3 text-forest transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
            {selectionCount > 0 && <span className="rounded-full bg-forest px-2 text-xs font-semibold text-white">{selectionCount}</span>}
          </button>
          {open && (
            <div id={filterId} className="absolute right-0 z-20 mt-2 max-h-[min(70dvh,36rem)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-lg border border-line bg-white p-4 shadow-lg">
              <fieldset>
                <legend className="text-sm font-semibold text-forest">{ui.filterBySeason[lang]}</legend>
                <div className="mt-3 space-y-3">
                  {seasons.map((item) => (
                    <label key={item.n} className="flex cursor-pointer items-start gap-3 text-sm text-ink">
                      <input
                        type="checkbox"
                        checked={selectedSeasons.includes(item.n)}
                        onChange={(event) => {
                          const checked = event.target.checked;
                          setSelectedSeasons((current) => checked
                            ? [...current, item.n]
                            : current.filter((value) => value !== item.n));
                        }}
                        className="mt-1 h-4 w-4 accent-forest"
                      />
                      <span>{lang === "en" ? `Season ${item.n}` : `সিজন ${item.n}`} — {item.title[lang]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-5 border-t border-line pt-4">
                <legend className="sr-only">{ui.filterByType[lang]}</legend>
                <p aria-hidden="true" className="text-sm font-semibold text-forest">{ui.filterByType[lang]}</p>
                <div className="mt-3 space-y-3">
                  {types.map((type) => (
                    <label key={type} className="flex cursor-pointer items-start gap-3 text-sm text-ink">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={(event) => {
                          const checked = event.target.checked;
                          setSelectedTypes((current) => checked
                            ? [...current, type]
                            : current.filter((value) => value !== type));
                        }}
                        className="mt-1 h-4 w-4 accent-forest"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button
                type="button"
                onClick={() => {
                  setSelectedSeasons([]);
                  setSelectedTypes([]);
                }}
                disabled={selectionCount === 0}
                className="mt-4 text-sm font-medium text-accent hover:underline disabled:text-muted disabled:no-underline"
              >
                {ui.clearFilters[lang]}
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="sr-only" role="status">{lang === "en" ? `${filtered.length} artists shown` : `${filtered.length} জন শিল্পী দেখানো হচ্ছে`}</p>
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {filtered.map((artist) => (
            <article key={artist.name.en} className="rounded-md border border-line bg-white p-5">
              {artist.photo && (
                <div className="mb-4">
                  <ArtistPhoto artist={artist} sizes="(max-width: 640px) 100vw, 50vw" />
                </div>
              )}
              <ArtistDetails artist={artist} lang={lang} />
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-muted" role="status">{ui.noArtistsForFilters[lang]}</p>
      )}
    </>
  );
}
