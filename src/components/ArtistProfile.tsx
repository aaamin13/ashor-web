import Image from "next/image";
import { UserRound } from "lucide-react";
import { ui, type Artist, type Lang } from "@/lib/content";

export function ArtistPhoto({ artist, sizes }: { artist: Artist; sizes: string }) {
  return (
    <div className="aspect-square overflow-hidden rounded-md bg-paper">
      {artist.photo ? (
        <Image
          src={artist.photo}
          alt=""
          width={400}
          height={400}
          className="h-full w-full object-cover"
          style={{
            objectPosition: artist.photoPosition,
            transform: artist.photoScale ? `scale(${artist.photoScale})` : undefined,
            transformOrigin: artist.photoScaleOrigin ?? "top center",
          }}
          sizes={sizes}
        />
      ) : (
        <div className="flex h-full items-center justify-center text-muted" aria-hidden="true">
          <UserRound className="h-1/3 w-1/3" strokeWidth={1} />
        </div>
      )}
    </div>
  );
}

export function ArtistDetails({ artist, lang, headingId }: { artist: Artist; lang: Lang; headingId?: string }) {
  return (
    <>
      <h2 id={headingId} className="text-xl font-semibold">{artist.name[lang]}</h2>
      {artist.type && <p className="text-sm text-accent">{artist.type}</p>}
      <dl className="mt-3 space-y-1 text-sm text-ink">
        {artist.austinResidentSince && <div><dt className="inline font-semibold">{ui.austinResidentSince[lang]}: </dt><dd className="inline">{artist.austinResidentSince}</dd></div>}
        {artist.performingSince && <div><dt className="inline font-semibold">{ui.performingSince[lang]}: </dt><dd className="inline">{artist.performingSince}</dd></div>}
        {artist.favoriteGenre && <div><dt className="inline font-semibold">{ui.favoriteGenre[lang]}: </dt><dd className="inline">{artist.favoriteGenre}</dd></div>}
        {artist.seasons.length > 0 && <div><dt className="inline font-semibold">{ui.participated[lang]}: </dt><dd className="inline">{artist.seasons.join(", ")}</dd></div>}
      </dl>
      {artist.blurb && (
        <div className="mt-3 text-muted">
          <p className="text-sm font-semibold">{ui.ashorExcitement[lang]}</p>
          <p className="whitespace-pre-line italic">{artist.blurb}</p>
        </div>
      )}
    </>
  );
}
