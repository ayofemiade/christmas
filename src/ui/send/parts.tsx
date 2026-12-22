"use client";
// Pieces shared by writing and receiving: the town behind, the letter, the snow, the card.
import { useEffect, useRef, useState } from "react";
import { createWeather } from "@/animation/weather";
import { drawCard } from "@/messages/card";
import type { Draft, Style } from "@/messages/rules";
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

/** What the recipient reads. The preview uses this same piece, so it is exactly what arrives. */
export function Letter({ letter, id }: { letter: Draft; id?: string }) {
  const look = LOOKS[letter.style];
  return (
    <article className="light-letter" data-style={letter.style} aria-labelledby={id}>
      <figure className="light-band">
        <picture>
          <source type="image/avif" srcSet={picture(letter.style, "wide", "avif")} />
          <img src={picture(letter.style, "wide")} alt={look.alt} decoding="async" />
        </picture>
      </figure>
      <div className="light-sheet">
        <p className="light-for" id={id} dir="auto">
          {letter.to ? `For ${letter.to}` : "For you"}
        </p>
        <p className="light-text" dir="auto">
          {letter.text}
        </p>
        {letter.from && (
          <p className="light-from" dir="auto">
            From {letter.from}
          </p>
        )}
      </div>
    </article>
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
