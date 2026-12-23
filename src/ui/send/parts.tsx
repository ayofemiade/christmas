"use client";
// Pieces shared by writing and receiving: the town behind, the letter, the snow, the card.
import { Fragment, useEffect, useRef, useState } from "react";
import { createWeather } from "@/animation/weather";
import { drawCard } from "@/messages/card";
import type { Draft, Style } from "@/messages/rules";
import { DATELINE, greeting, measure } from "@/messages/letter";
import { LOOKS, picture } from "@/messages/styles";

/** The story's own painting of the town, softened, behind everything. Phones get the tall painting. */
export function Backdrop({ style }: { style?: Style }) {
  return (
    <div className="light-backdrop" aria-hidden="true" data-on={style ? "true" : "false"}>
      {style && (
        <picture key={style}>
          <source
            media="(orientation: portrait)"
            type="image/avif"
            srcSet={picture(style, "phone", "avif")}
          />
          <source
            media="(orientation: portrait)"
            type="image/webp"
            srcSet={picture(style, "phone")}
          />
          <source type="image/avif" srcSet={picture(style, "wide", "avif")} />
          <img src={picture(style, "wide")} alt="" decoding="async" />
        </picture>
      )}
    </div>
  );
}

/** Has the letter's painting ready to show, so it is not decoded in the middle of the envelope opening. */
export function readyPicture(style: Style) {
  const seen = document.querySelector<HTMLImageElement>(".light-backdrop img")?.currentSrc ?? "";
  const ahead = new Image();
  ahead.src = picture(style, "wide", seen.endsWith(".avif") ? "avif" : "webp");
  ahead.decode().catch(() => {});
}

/** Mia's paper star, drawn with the story's pen: the letter's one ornament. */
export function StarMark({ className = "light-star" }: { className?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true">
      <path
        d="M0-9 2.4-3.1 8.6-2.8 3.7 1.1 5.4 7.3 0 3.9-5.3 7.4-3.7 1.2-8.5-2.7-2.5-3.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M0-9 0 3.9M-3.7 1.2 3.7 1.1" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
    </svg>
  );
}

/** The painting, set into the letter like a print with a narrow margin, and a line saying what it shows. */
export function Plate({ style }: { style: Style }) {
  const look = LOOKS[style];
  return (
    <figure className="light-plate">
      <picture key={style}>
        <source type="image/avif" srcSet={picture(style, "wide", "avif")} />
        <img src={picture(style, "wide")} alt={look.alt} decoding="async" />
      </picture>
      <figcaption>{look.caption}</figcaption>
    </figure>
  );
}

/** What the recipient reads. The preview uses this same piece, so it is exactly what arrives. */
export function Letter({ letter, id }: { letter: Draft; id?: string }) {
  const hello = greeting(letter);
  return (
    <article
      className="light-letter"
      data-style={letter.style}
      data-measure={measure(letter.text)}
      aria-labelledby={id}
    >
      <Plate style={letter.style} />
      <p className="light-date">{DATELINE}</p>
      <h2 className="sr-only" id={id}>
        {letter.to ? `A letter for ${letter.to}` : "A letter for you"}
      </h2>
      {hello && (
        <p className="light-for" dir="auto">
          {hello}
        </p>
      )}
      <p className="light-text" dir="auto">
        {/* Paragraphs get a little air between them, rather than a whole empty line. */}
        {letter.text.split(/\n[^\S\n]*\n\s*/).map((para, k) => (
          <Fragment key={k}>
            {k > 0 && "\n\n"}
            <span className="light-para">{para}</span>
          </Fragment>
        ))}
      </p>
      {letter.from && (
        <p className="light-from" dir="auto">
          <span>From</span> <span className="light-name">{letter.from}</span>
        </p>
      )}
      <Foot />
    </article>
  );
}

export function Foot() {
  return (
    <footer className="light-foot" aria-hidden="true">
      <StarMark />
      <span>The Light We Leave On</span>
    </footer>
  );
}

/** Snow, as in the story but lighter, so the words stay calm. None with less motion. */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    const weather = createWeather(ref.current);
    let handle = 0;
    let before = 0;
    const tick = (now: number) => {
      handle = requestAnimationFrame(tick);
      const dt = before ? Math.min((now - before) / 1000, 0.1) : 0;
      before = now;
      weather.draw(dt, 0.45, [], false);
    };
    handle = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(handle);
      weather.stop();
    };
  }, []);
  return <canvas ref={ref} className="light-snow" aria-hidden="true" />;
}

/**
 * The card, drawn ahead of time so that the download is a plain link and works on every phone.
 * Undefined while it is being drawn, "" if it could not be.
 */
export function useCard(letter: Draft | undefined, { after = 400, idle = false } = {}) {
  const [url, setUrl] = useState<string>();
  const key = letter && JSON.stringify(letter);
  useEffect(() => {
    if (!key) return;
    let made = "";
    let live = true;
    let quiet = 0;
    const draw = () => {
      drawCard(JSON.parse(key) as Draft, location.host)
        .then((blob) => {
          made = URL.createObjectURL(blob);
          if (live) setUrl(made);
        })
        .catch(() => live && setUrl(""));
    };
    // Drawing the card is the heaviest thing on the page: on a letter just opened, it waits for a quiet moment.
    const wait = setTimeout(() => {
      if (idle && "requestIdleCallback" in window)
        quiet = requestIdleCallback(draw, { timeout: 4000 });
      else draw();
    }, after);
    return () => {
      live = false;
      clearTimeout(wait);
      if (quiet) cancelIdleCallback(quiet);
      setUrl(undefined);
      if (made) URL.revokeObjectURL(made);
    };
  }, [key, after, idle]);
  return url;
}

export function KeepCard({
  url,
  label = "Keep the card",
}: {
  url: string | undefined;
  label?: string;
}) {
  if (url === "")
    return <p className="light-note">The card couldn&apos;t be made in this browser.</p>;
  return url ? (
    <a className="light-quiet" href={url} download="a-little-light.png">
      {label}
    </a>
  ) : (
    <span className="light-quiet" aria-disabled="true">
      Preparing the card…
    </span>
  );
}
