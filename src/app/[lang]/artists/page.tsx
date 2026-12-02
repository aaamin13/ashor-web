import Image from "next/image";
import { notFound } from "next/navigation";
import { isLang, ui, artists } from "@/lib/content";

export const metadata = { title: "Artists | শিল্পী" };

export const instant = false;

export default async function Artists({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold text-forest">{ui.artistsTitle[lang]}</h1>
      <p className="mt-2 text-muted">{ui.artistsIntro[lang]}</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {artists.map((a) => (
          <article key={a.name.en} className="rounded-md border border-line bg-white p-5">
            {a.photo && (
              <div className="mb-4 aspect-square overflow-hidden rounded-md">
                <Image
                  src={a.photo}
                  alt={a.name[lang]}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                  style={{
                    objectPosition: a.photoPosition,
                    transform: a.photoScale ? `scale(${a.photoScale})` : undefined,
                    transformOrigin: a.photoScaleOrigin ?? "top center",
                  }}
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
            )}
            <h2 className="text-xl font-semibold">{a.name[lang]}</h2>
            {a.type && <p className="text-sm text-accent">{a.type}</p>}
            <dl className="mt-3 space-y-1 text-sm text-ink">
              {a.austinResidentSince && <div><dt className="inline font-semibold">{ui.austinResidentSince[lang]}: </dt><dd className="inline">{a.austinResidentSince}</dd></div>}
              {a.performingSince && <div><dt className="inline font-semibold">{ui.performingSince[lang]}: </dt><dd className="inline">{a.performingSince}</dd></div>}
              {a.favoriteGenre && <div><dt className="inline font-semibold">{ui.favoriteGenre[lang]}: </dt><dd className="inline">{a.favoriteGenre}</dd></div>}
              {a.seasons.length > 0 && <div><dt className="inline font-semibold">{ui.participated[lang]}: </dt><dd className="inline">{a.seasons.join(", ")}</dd></div>}
            </dl>
            {a.blurb && (
              <div className="mt-3 text-muted">
                <p className="text-sm font-semibold">{ui.ashorExcitement[lang]}</p>
                <p className="whitespace-pre-line italic">{a.blurb}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
