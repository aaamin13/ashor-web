import { ExternalLink, ListVideo } from "lucide-react";
import { ui, type Lang, type Season } from "@/lib/content";
import type { SeasonVideoCollection } from "@/lib/seasonVideos";

export function SeasonVideos({ season, collection, lang }: { season: Season; collection: SeasonVideoCollection; lang: Lang }) {
  return (
    <section className="season-recordings mt-10 rounded-lg p-5 sm:p-8" data-theme={season.playbillTheme} aria-labelledby="recordings-heading">
      <h2 id="recordings-heading" className="text-2xl font-semibold">{ui.gallery[lang]}</h2>
      <p className="mt-2 text-sm">{ui.unofficialRecordings[lang]}</p>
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
      <h3 className="mt-7 text-xl font-semibold">{ui.setList[lang]}</h3>
      <p className="mt-1 text-sm">{ui.unmatchedRecordings[lang]}</p>
      <ol className="mt-4 space-y-3">
        {collection.recordings.map((recording, index) => (
          <li key={`${index}-${recording.title}`} className="recordings-item rounded-md px-4 py-3">
            <div className="flex gap-3">
              <span className="recordings-number shrink-0 font-semibold">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-semibold">{recording.title}</p>
                {recording.clips?.length ? (
                  <ul className="mt-2 space-y-1">
                    {recording.clips.map((clip) => (
                      <li key={clip.videoId}>
                        <a href={`https://www.youtube.com/watch?v=${clip.videoId}`} target="_blank" rel="noopener noreferrer" className="recordings-link inline-flex items-center gap-1 text-sm underline underline-offset-2">
                          {ui.watchClip[lang]}: {clip.title} <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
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
