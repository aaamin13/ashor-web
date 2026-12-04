"use client";

import { useState } from "react";
import { SeasonVideos } from "@/components/SeasonVideos";
import { ui, type Lang, type Season } from "@/lib/content";
import type { SeasonVideoCollection } from "@/lib/seasonVideos";

export function UnofficialVideos({ lang, collections }: {
  lang: Lang;
  collections: { season: Season; collection: SeasonVideoCollection }[];
}) {
  const [selectedSeason, setSelectedSeason] = useState("all");
  const visible = collections.filter(({ season }) => selectedSeason === "all" || String(season.n) === selectedSeason);

  return (
    <section className="mt-12" aria-labelledby="unofficial-videos-heading">
      <h2 id="unofficial-videos-heading" className="text-2xl font-semibold text-forest">{ui.unofficialVideosTitle[lang]}</h2>
      {collections.length === 0 ? (
        <p className="mt-4 rounded-md border border-dashed border-line p-6 text-muted">{ui.comingSoon[lang]}</p>
      ) : (
        <>
          <label htmlFor="video-season-filter" className="mt-4 block text-sm font-semibold text-forest">{ui.filterBySeason[lang]}</label>
          <select
            id="video-season-filter"
            value={selectedSeason}
            onChange={(event) => setSelectedSeason(event.target.value)}
            className="mt-2 max-w-full rounded-md border border-line bg-white px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <option value="all">{ui.allSeasons[lang]}</option>
            {collections.map(({ season }) => (
              <option key={season.n} value={season.n}>
                {lang === "en" ? `Season ${season.n}` : `সিজন ${season.n}`} — {season.title[lang]}
              </option>
            ))}
          </select>
          {visible.map(({ season, collection }) => (
            <SeasonVideos key={season.n} season={season} collection={collection} lang={lang} showSeasonTitle />
          ))}
        </>
      )}
    </section>
  );
}
