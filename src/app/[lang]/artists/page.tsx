import { notFound } from "next/navigation";
import { ArtistList } from "@/components/ArtistList";
import { isLang, artists, seasons } from "@/lib/content";

export const metadata = { title: "Artists | শিল্পী" };

export const instant = false;

export default async function Artists({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="py-10">
      <ArtistList artists={artists} seasons={seasons} lang={lang} />
    </div>
  );
}
