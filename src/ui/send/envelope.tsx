"use client";
// The envelope, drawn in the story's ink. One button. It opens in about 1.7 seconds; a second press finishes it.
import { useEffect, useRef } from "react";
import type { Style } from "@/messages/rules";
import { picture } from "@/messages/styles";

export type Seal = "closed" | "opening" | "open";

/** Mia's tucked star, small, as the seal. */
function Star() {
  return (
    <svg viewBox="-12 -12 24 24" className="env-star" aria-hidden="true">
      <path
        d="M0-8.6 2.3-3 8.3-2.7 3.6 1.1 5.2 7 0 3.7-5.1 7.1-3.6 1.2-8.2-2.6-2.4-3.1Z"
        fill="#fbf6ea"
        stroke="#2b211d"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M0-8.6 0 3.7M-3.6 1.2 3.6 1.1"
        stroke="#2b211d"
        strokeWidth="0.45"
        opacity="0.55"
        fill="none"
      />
    </svg>
  );
}

export function Envelope({
  to,
  style,
  state,
  onOpen,
  onFinish,
}: {
  to: string | undefined;
  /** The letter's painting, glimpsed at the top of the paper as it comes out. */
  style?: Style;
  state: Seal;
  onOpen: () => void;
  onFinish: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (state !== "opening") return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = setTimeout(onFinish, calm ? 300 : 1650);
    return () => clearTimeout(done);
  }, [state, onFinish]);
  const name = to ? `For ${to}` : to === "" ? "For you" : "";
  return (
    <button
      ref={ref}
      type="button"
      className="light-envelope"
      data-state={state}
      onClick={state === "closed" ? onOpen : onFinish}
      aria-label={
        state === "closed" ? `A message for ${to || "you"}. Open it` : "Show the message now"
      }
    >
      <Parts name={name} style={style} />
      <span className="env-open">{state === "closed" ? "Open" : ""}</span>
    </button>
  );
}

/** The envelope as drawn: the same for the sender's last look and the recipient's first. */
function Parts({ name, style }: { name: string; style?: Style }) {
  return (
    <>
      <span className="env-back" />
      <span className="env-paper">
        {style && (
          <picture>
            <img src={picture(style, "wide")} alt="" decoding="async" />
          </picture>
        )}
      </span>
      <svg
        className="env-front"
        viewBox="0 0 300 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M1.5 1.5 L150 128 L298.5 1.5 L298.5 198.5 L1.5 198.5Z" fill="#f4ead6" />
        <path
          d="M2 61 C40 82 104 113 150 132 C196 112 258 83 298 61 M2 197 C60 150 104 126 140 128 M298 197 C242 151 198 127 160 128"
          fill="none"
          stroke="#2b211d"
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M1.5 3 C1 70 2 140 1.8 198.4 C100 197.6 200 198.8 298.4 198 C299 130 298.2 60 298.6 3"
          fill="none"
          stroke="#2b211d"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="env-flap">
        <svg viewBox="0 0 300 140" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern
              id="env-hatch"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <path d="M0 0 0 5" stroke="#2b211d" strokeWidth="0.6" opacity="0.22" />
            </pattern>
          </defs>
          <path d="M1.5 1.5 L298.5 1.5 L150 128Z" fill="#efe3cc" />
          <path d="M60 40 L240 40 L150 118Z" fill="url(#env-hatch)" />
          <path
            d="M1.6 1.8 C60 50 110 92 150 128 C192 90 240 50 298.4 1.8 M1.5 1.5 L298.5 1.5"
            fill="none"
            stroke="#2b211d"
            strokeWidth="1.5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
      <span className="env-seal">
        <Star />
      </span>
      <span className="env-to" dir="auto">
        {name}
      </span>
    </>
  );
}

/** The envelope, sealed, as the sender last sees it before it goes. Only a picture. */
export function Sealed({ to }: { to: string }) {
  return (
    <div className="light-envelope light-sealed" aria-hidden="true" data-state="closed">
      <Parts name={to ? `For ${to}` : "For you"} />
    </div>
  );
}
