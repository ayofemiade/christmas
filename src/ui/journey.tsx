"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { createPainter } from "@/animation/painter";
import { LENGTH, SCENE_STARTS, WORDS } from "@/animation/journey";
import { createTownSound } from "@/audio/town";
import { BEATS, SCENES } from "@/content/story";
import { OpeningPicture } from "./opening-picture";

const query = (text: string) => ({
  watch: (tell: () => void) => {
    const media = matchMedia(text);
    media.addEventListener("change", tell);
    return () => media.removeEventListener("change", tell);
  },
  read: () => matchMedia(text).matches,
});
const lessMotion = query("(prefers-reduced-motion: reduce)");
const upright = query("(max-aspect-ratio: 1/1)");
const no = () => false;
const yes = () => true;
const never = () => () => {};
/** Where something lies on the page, as a part of the whole way. */
const along = (screens: number) =>
  ({ top: `calc((100% - 100lvh) * ${(screens / LENGTH).toFixed(5)})` }) satisfies CSSProperties;

/**
 * One ordinary tall page. The stage stays in view while the page scrolls, and the painter reads the scroll position.
 * React lays the page out once; it does not render while the visitor scrolls.
 */
export function Journey() {
  const root = useRef<HTMLElement>(null);
  const picture = useRef<HTMLCanvasElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const words = useRef<(HTMLElement | null)[]>([]);
  const painter = useRef<ReturnType<typeof createPainter>>(undefined);
  const calm = useSyncExternalStore(lessMotion.watch, lessMotion.read, no);
  const tall = useSyncExternalStore(upright.watch, upright.read, no);
  /** Only a page that can move offers to move. */
  const running = useSyncExternalStore(never, yes, no);
  const [live, setLive] = useState(true);
  const [loud, setLoud] = useState(false);
  const sound = useRef<ReturnType<typeof createTownSound>>(undefined);
  const here = useRef<[string, number]>(["1.1b", 1]);

  useEffect(() => {
    const made = createPainter({
      root: root.current!,
      picture: picture.current!,
      air: air.current!,
      words: words.current as HTMLElement[],
      calm,
      reached: (...step) => {
        here.current = step;
        sound.current?.at(...step);
      },
    });
    painter.current = made;
    return () => made.stop();
  }, [calm, tall]);
  useEffect(() => painter.current?.live(live), [live, calm, tall]);

  function listen(on: boolean) {
    // A browser without sound still gets an answer from the button.
    try {
      if (on) sound.current ??= createTownSound();
    } catch {
      sound.current = undefined;
    }
    sound.current?.at(...here.current);
    void sound.current?.on(on);
    setLoud(on);
  }
  // A page nobody is looking at is silent.
  useEffect(() => {
    const hush = () => void sound.current?.on(loud && !document.hidden);
    document.addEventListener("visibilitychange", hush);
    return () => document.removeEventListener("visibilitychange", hush);
  }, [loud]);
  useEffect(
    () => () => {
      sound.current?.stop();
      sound.current = undefined;
    },
    [],
  );

  // Turning a phone changes the height of every screen of the way, so the place is kept as a part of the whole.
  useEffect(() => {
    let part = 0;
    let width = innerWidth;
    const way = () => root.current!.offsetHeight - innerHeight;
    const note = () => {
      if (innerWidth === width) part = scrollY / way();
    };
    const turn = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      scrollTo({ top: part * way(), behavior: "instant" });
    };
    addEventListener("scroll", note, { passive: true });
    addEventListener("resize", turn);
    return () => {
      removeEventListener("scroll", note);
      removeEventListener("resize", turn);
    };
  }, []);

  return (
    <main ref={root} className="journey" style={{ "--way": LENGTH.toFixed(2) } as CSSProperties}>
      <a className="journey-skip" href="/read">
        Read the story in words
      </a>
      <div className="journey-stage" aria-hidden="true">
        <OpeningPicture />
        {/* A new size of screen gets new canvases, so nothing of the old one is left. */}
        <canvas key={`picture-${tall}-${calm}`} ref={picture} />
        <canvas key={`air-${tall}-${calm}`} ref={air} />
      </div>

      <header className="journey-title">
        <h1>The Light We Leave On</h1>
        {/* pending: the sentences on this page are drafts, waiting for the owner */}
        <p>A Christmas story about making room for someone.</p>
        {running && (
          <p className="journey-invite" aria-hidden="true">
            Scroll to come into town
          </p>
        )}
      </header>

      {SCENES.map((name, i) => {
        const scene = i + 1;
        return (
          <section
            key={name}
            id={`scene-${scene}`}
            aria-labelledby={`scene-${scene}-name`}
            style={along(SCENE_STARTS[i])}
          >
            <h2 id={`scene-${scene}-name`} className="sr-only">
              {name}
            </h2>
            {BEATS.filter((beat) => beat.scene === scene).map((beat) => (
              <div key={beat.id}>
                <p className="sr-only">{beat.seen}</p>
                {beat.words.map((line) => {
                  const n = WORDS.findIndex((word) => word.text === line.text);
                  const { place, tone, last } = WORDS[n];
                  return (
                    <div
                      key={line.text}
                      ref={(el) => {
                        words.current[n] = el;
                      }}
                      className="journey-words"
                      data-place={place}
                      data-tone={tone}
                      data-last={last}
                    >
                      <p>
                        {line.who && <b>{line.who}</b>}
                        {line.text}
                      </p>
                      {last && (
                        <nav aria-label="After the story">
                          <Link href="/send" className="journey-send">
                            Send a little light
                          </Link>
                          <a href="#scene-1">Back to the beginning</a>
                          <Link href="/read">Read it in words</Link>
                        </nav>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </section>
        );
      })}

      {running && (
        <div className="journey-tools">
          {/* pending: draft words */}
          <button type="button" onClick={() => listen(!loud)}>
            {loud ? "Sound off" : "Sound on"}
          </button>
          {!calm && (
            <button type="button" onClick={() => setLive(!live)}>
              {live ? "Pause the snow" : "Let it snow"}
            </button>
          )}
        </div>
      )}
    </main>
  );
}
