import { ExternalLink, ListVideo } from "lucide-react";
import Image from "next/image";
import { ui, type Lang, type Season } from "@/lib/content";
import type { SeasonVideoCollection } from "@/lib/seasonVideos";

export function SeasonVideos({ season, collection, lang, showSeasonTitle = false }: { season: Season; collection: SeasonVideoCollection; lang: Lang; showSeasonTitle?: boolean }) {
  const headingId = `recordings-heading-${season.n}`;
  const heading = showSeasonTitle
    ? `${lang === "en" ? `Season ${season.n}` : `সিজন ${season.n}`} — ${season.title[lang]}`
    : ui.gallery[lang];
  return (
    <section className="season-recordings mt-10 rounded-lg p-5 sm:p-8" data-theme={season.playbillTheme} aria-labelledby={headingId}>
      {showSeasonTitle
        ? <h3 id={headingId} className="text-2xl font-semibold">{heading}</h3>
        : <h2 id={headingId} className="text-2xl font-semibold">{heading}</h2>}
      <p className="mt-2 text-sm">{ui.unofficialRecordings[lang]}</p>
      {collection.videoCredit && <p className="mt-1 text-sm">{ui.videoCredit[lang]}: {collection.videoCredit}</p>}
      <a
        href={`https://www.youtube.com/playlist?list=${collection.playlistId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="recordings-playlist mt-5 inline-flex items-center gap-2 rounded-md px-4 py-3 font-semibold"
      >
        <ListVideo aria-hidden="true" className="h-5 w-5" />
        {ui.watchFullPlaylist[lang]}
        <ExternalLink aria-hidden="true" className="h-4 w-4" />
      </a>
      <p className="mt-2 text-sm">{ui.playlistIncludesMc[lang]}</p>
      {showSeasonTitle
        ? <h4 className="mt-7 text-xl font-semibold">{ui.setList[lang]}</h4>
        : <h3 className="mt-7 text-xl font-semibold">{ui.setList[lang]}</h3>}
      <p className="mt-1 text-sm">{ui.unmatchedRecordings[lang]}</p>
      <ol className="mt-4 space-y-3">
        {collection.recordings.map((recording, index) => (
          <li key={`${index}-${recording.title}`} className="recordings-item rounded-md px-4 py-3">
            <div className="flex gap-3">
              <span className="recordings-number shrink-0 font-semibold">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <p className="font-semibold">{lang === "bn" ? recording.titleBn : recording.title}</p>
                {recording.clips?.length ? (
                  <ul className="mt-2 space-y-2">
                    {recording.clips.map((clip) => (
                      <li key={clip.videoId}>
                        <a href={`https://www.youtube.com/watch?v=${clip.videoId}`} target="_blank" rel="noopener noreferrer" className="recordings-link inline-flex max-w-full items-center gap-3 text-sm">
                          <Image
                            src={`https://i.ytimg.com/vi/${clip.videoId}/mqdefault.jpg`}
                            alt=""
                            width={96}
                            height={54}
                            className="h-[54px] w-24 shrink-0 rounded object-cover"
                          />
                          <span className="min-w-0 underline underline-offset-2">
                            {ui.watchClip[lang]}: {lang === "bn" ? clip.titleBn : clip.title} <ExternalLink aria-hidden="true" className="inline h-3.5 w-3.5" />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-1 text-sm">{ui.videoNotMatched[lang]}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
