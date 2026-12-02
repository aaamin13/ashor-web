import { notFound } from "next/navigation";
import { ArtistList } from "@/components/ArtistList";
import { isLang, ui, artists, seasons } from "@/lib/content";

export const metadata = { title: "Artists | শিল্পী" };

export const instant = false;

export default async function Artists({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold text-forest">{ui.artistsTitle[lang]}</h1>
      <p className="mt-2 text-muted">{ui.artistsIntro[lang]}</p>
      <ArtistList artists={artists} seasons={seasons} lang={lang} />
    </div>
  );
}
