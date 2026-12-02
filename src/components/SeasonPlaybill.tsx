"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize, Minimize, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ArtistPhoto } from "@/components/ArtistProfile";
import { seasonVenue, ui, type Artist, type Lang, type Season } from "@/lib/content";

const SLIDE_DURATION = 10_000;
const BLURB_LIMIT = 180;

function excerpt(text: string) {
  const normalized = text.replace(/\s+/g, " ").trim();
  const characters = Array.from(normalized);
  if (characters.length <= BLURB_LIMIT) return normalized;
  const shortened = characters.slice(0, BLURB_LIMIT).join("");
  const lastSpace = shortened.lastIndexOf(" ");
  return `${lastSpace > 0 ? shortened.slice(0, lastSpace) : shortened}…`;
}

export function SeasonPlaybill({ season, artists, lang }: { season: Season; artists: Artist[]; lang: Lang }) {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideCount = artists.length + 1;
  const artist = slide === 0 ? undefined : artists[slide - 1];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || (!visible && !fullscreen) || slideCount < 2) return;
    const timer = window.setTimeout(() => setSlide((current) => (current + 1) % slideCount), SLIDE_DURATION);
    return () => window.clearTimeout(timer);
  }, [playing, visible, fullscreen, slide, slideCount]);

  useEffect(() => {
    if (stageRef.current) stageRef.current.scrollTop = 0;
  }, [slide]);

  useEffect(() => {
    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === containerRef.current);
    }
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  function moveSlide(direction: number) {
    setSlide((current) => (current + direction + slideCount) % slideCount);
  }

  async function toggleFullscreen() {
    setFullscreenError(false);
    try {
      if (document.fullscreenElement === containerRef.current) {
        await document.exitFullscreen();
      } else if (containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else {
        setFullscreenError(true);
      }
    } catch {
      setFullscreenError(true);
    }
  }

  return (
    <section className="mt-12" aria-labelledby={`playbill-heading-${season.n}`}>
      <h2 id={`playbill-heading-${season.n}`} className="text-2xl font-semibold text-forest">{ui.playbill[lang]}</h2>
      <p className="mt-2 text-muted">{ui.playbillIntro[lang]}</p>
      <div
        ref={containerRef}
        className="playbill mt-4 overflow-hidden rounded-md border border-line text-paper"
        data-theme={season.playbillTheme}
        role="region"
        aria-label={`${ui.playbill[lang]} — ${season.title[lang]}`}
        aria-roledescription={lang === "en" ? "carousel" : "স্লাইড প্রদর্শনী"}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            moveSlide(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div ref={stageRef} className="playbill-stage" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          {!artist ? (
            <div className="playbill-title-slide">
              <div className="playbill-artwork">
                <Image src={season.img} alt="" fill sizes="(max-width: 768px) 100vw, 60vw" className="object-contain" />
              </div>
              <div className="playbill-title-copy">
                <p className="playbill-eyebrow">{lang === "en" ? `Season ${season.n}` : `সিজন ${season.n}`}</p>
                <h3>{season.title[lang]}</h3>
                {season.subtitle && <p>{season.subtitle[lang]}</p>}
                <p className="playbill-title-label">{ui.playbillTitle[lang]}</p>
                <p>{season.dateLabel[lang]} · {season.time[lang]}<br />{seasonVenue[lang]}</p>
              </div>
            </div>
          ) : (
            <div className="playbill-artist-slide">
              <div className="playbill-photo">
                <ArtistPhoto artist={artist} sizes="(max-width: 768px) 70vw, 45vw" />
              </div>
              <div className="playbill-artist-copy">
                <p className="playbill-eyebrow">{ui.playbillTitle[lang]} · {season.title[lang]}</p>
                <h3>{artist.name[lang]}</h3>
                {artist.type && <p className="playbill-artist-type">{artist.type}</p>}
                <dl className="playbill-details">
                  {artist.austinResidentSince && <div><dt>{ui.austinResidentSince[lang]}</dt><dd>{artist.austinResidentSince}</dd></div>}
                  {artist.performingSince && <div><dt>{ui.performingSince[lang]}</dt><dd>{artist.performingSince}</dd></div>}
                  {artist.favoriteGenre && <div><dt>{ui.favoriteGenre[lang]}</dt><dd>{artist.favoriteGenre}</dd></div>}
                </dl>
                {artist.blurb && (
                  <blockquote>
                    <p className="playbill-quote-label">{ui.ashorExcitement[lang]}</p>
                    <p>“{excerpt(artist.blurb)}”</p>
                  </blockquote>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="playbill-controls">
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => moveSlide(-1)} aria-label={ui.previousSlide[lang]} className="playbill-button"><ChevronLeft aria-hidden="true" /></button>
            <button type="button" onClick={() => setPlaying((current) => !current)} className="playbill-button gap-2">
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              <span>{playing ? ui.pausePlaybill[lang] : ui.playPlaybill[lang]}</span>
            </button>
            <button type="button" onClick={() => moveSlide(1)} aria-label={ui.nextSlide[lang]} className="playbill-button"><ChevronRight aria-hidden="true" /></button>
          </div>
          <span className="playbill-count">{ui.slide[lang]} {slide + 1} {ui.of[lang]} {slideCount}</span>
          <button type="button" onClick={toggleFullscreen} className="playbill-button gap-2">
            {fullscreen ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
            <span>{fullscreen ? ui.exitFullscreen[lang] : ui.enterFullscreen[lang]}</span>
          </button>
        </div>
        {fullscreenError && <p role="alert" className="px-4 pb-3 text-sm text-paper">{ui.fullscreenError[lang]}</p>}
      </div>
    </section>
  );
}
