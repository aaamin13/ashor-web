"use client";

import { useId, useState } from "react";
import { ArtistDetails, ArtistPhoto } from "@/components/ArtistProfile";
import { ui, type Artist, type Lang, type Season } from "@/lib/content";

export function ArtistList({ artists, seasons, lang }: { artists: Artist[]; seasons: Season[]; lang: Lang }) {
  const [season, setSeason] = useState("");
  const filterId = useId();
  const filtered = season ? artists.filter((artist) => artist.seasons.includes(Number(season))) : artists;

  return (
    <>
      <div className="mt-8">
        <label htmlFor={filterId} className="mr-3 font-semibold text-forest">{ui.filterBySeason[lang]}</label>
        <select
          id={filterId}
          value={season}
          onChange={(event) => setSeason(event.target.value)}
          className="rounded-md border border-line bg-white px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <option value="">{ui.allSeasons[lang]}</option>
          {seasons.map((item) => (
            <option key={item.n} value={item.n}>
              {lang === "en" ? `Season ${item.n}` : `সিজন ${item.n}`} — {item.title[lang]}
            </option>
          ))}
        </select>
      </div>
      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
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
        <p className="mt-6 text-muted" role="status">{ui.noArtistsForSeason[lang]}</p>
      )}
    </>
  );
}
