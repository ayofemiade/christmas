"use client";
// "Your light is ready." Every control says what really happened, and nothing claims it was sent.
import Link from "next/link";
import { useState, type RefObject } from "react";
import { ask, backLink, forgetMine, letterLink, longDate, type Mine } from "@/messages/link";
import { ENDS, type Draft } from "@/messages/rules";
import { Sealed } from "./envelope";

const ending = longDate(ENDS);

/** Copies, or failing that selects the text so it can be copied by hand. */
async function copy(text: string, field: HTMLInputElement | null) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    field?.focus();
    field?.select();
    return false;
  }
}

export function Ready({
  mine,
  letter,
  card,
  heading,
  onAnother,
}: {
  mine: Mine & { remembered: boolean };
  letter: Draft;
  card: string | undefined;
  heading: RefObject<HTMLHeadingElement | null>;
  onAnother: () => void;
}) {
  const link = letterLink(mine.token);
  const back = backLink(mine.id, mine.back);
  const [said, setSaid] = useState("");
  const [taken, setTaken] = useState(false);
  const [sure, setSure] = useState(false);
  const canShare = typeof navigator !== "undefined" && "share" in navigator;
  const words = letter.to ? `A little light for ${letter.to}` : "A little light for you";

  const share = async () => {
    try {
      await navigator.share({ title: words, text: "Someone left a light on for you.", url: link });
      setSaid("");
    } catch (e) {
      if ((e as DOMException).name !== "AbortError")
        setSaid("The share menu didn't open. Copy the link instead.");
    }
  };
  const takeBack = async () => {
    const [status] = await ask("/api/messages/back", { id: mine.id, key: mine.back });
    if (status === 200 || status === 404) {
      forgetMine(mine.id);
      setTaken(true);
      setSaid("Taken back. The link no longer opens.");
    } else setSaid("It couldn't be taken back just now. Please try again.");
  };

  if (taken)
    return (
      <section className="light-panel light-ready">
        <h1 ref={heading} tabIndex={-1}>
          Taken back
        </h1>
        <p>The link no longer opens, for anyone.</p>
        <div className="light-row">
          <button type="button" className="light-button" onClick={onAnother}>
            Write another
          </button>
          <Link className="light-quiet" href="/">
            Back to the story
          </Link>
        </div>
      </section>
    );

  return (
    <section className="light-panel light-ready" aria-labelledby="ready-title">
      <Sealed to={letter.to} />
      <h1 id="ready-title" ref={heading} tabIndex={-1}>
        Your light is ready
      </h1>
      <p className="light-lede">
        Send it the way you&apos;d send anything to {letter.to || "them"}: the link opens the
        envelope.
      </p>
      <div className="light-shares">
        {canShare && (
          <button type="button" className="light-button" onClick={share}>
            Share…
          </button>
        )}
        <a
          className="light-button light-second"
          href={`https://wa.me/?text=${encodeURIComponent(`Someone left a light on for you: ${link}`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <button
          type="button"
          className="light-button light-second"
          onClick={async () =>
            setSaid(
              (await copy(link, document.getElementById("the-link") as HTMLInputElement))
                ? "Link copied."
                : "Couldn't copy. The link is selected: copy it with your keyboard, or press and hold.",
            )
          }
        >
          Copy link
        </button>
      </div>
      <label className="light-note" htmlFor="the-link">
        The private link
      </label>
      <input
        id="the-link"
        className="light-linkbox"
        readOnly
        value={link}
        onFocus={(e) => e.currentTarget.select()}
      />
      <p className="light-note" role="status">
        {said}
      </p>
      <p>
        It stays on until {ending}. We can&apos;t tell you when it&apos;s opened, and they
        don&apos;t need to reply.
      </p>
      <div className="light-row">
        {card ? (
          <a className="light-quiet" href={card} download="a-little-light.png">
            Download the card
          </a>
        ) : (
          <span className="light-quiet">Preparing the card…</span>
        )}
        <a className="light-quiet" href={link} target="_blank" rel="noopener noreferrer">
          See it as they will
        </a>
      </div>
      <div className="light-change" data-first={mine.remembered ? undefined : "true"}>
        <h2>If you change your mind</h2>
        {!mine.remembered && (
          <p>
            This browser won&apos;t remember this light, so save the take-back link somewhere safe.
            It is not the link to send.
          </p>
        )}
        {sure ? (
          <div className="light-row">
            <span>Take it back? The link will stop working for everyone.</span>
            <button type="button" className="light-button" onClick={takeBack}>
              Yes, take it back
            </button>
            <button type="button" className="light-quiet" onClick={() => setSure(false)}>
              Keep it
            </button>
          </div>
        ) : (
          <div className="light-row">
            <button type="button" className="light-quiet" onClick={() => setSure(true)}>
              Take it back
            </button>
            <button
              type="button"
              className="light-quiet"
              onClick={async () =>
                setSaid(
                  (await copy(back, null))
                    ? "Take-back link copied. Keep it for yourself; don't send it."
                    : `Couldn't copy. Your take-back link is: ${back}`,
                )
              }
            >
              Copy a take-back link (for you, not them)
            </button>
          </div>
        )}
      </div>
      <div className="light-row light-end">
        <button type="button" className="light-quiet" onClick={onAnother}>
          Write another
        </button>
        <Link className="light-quiet" href="/yours">
          Lights you&apos;ve made
        </Link>
        <Link className="light-quiet" href="/">
          Back to the story
        </Link>
      </div>
    </section>
  );
}
