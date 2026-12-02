import { seasonVenue, type Lang, type Season } from "@/lib/content";

export function SeasonSchedule({ season, lang }: { season: Season; lang: Lang }) {
  return (
    <div className="mt-2 text-sm text-muted">
      <p><time dateTime={season.date}>{season.dateLabel[lang]}</time> · {season.time[lang]}</p>
      <p>{seasonVenue[lang]}</p>
    </div>
  );
}
