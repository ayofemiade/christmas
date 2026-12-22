"use client";
// /send: write, look, and share. The draft stays in this tab until a link is made.
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { OPENINGS } from "@/messages/prompts";
import {
  CLOSES,
  check,
  clean,
  count,
  LIMITS,
  say,
  STYLES,
  type Draft,
  type Problem,
} from "@/messages/rules";
import {
  blank,
  dropDraft,
  keepDraft,
  keepMine,
  readDraft,
  replyTo,
  ask,
  type Kept,
  type Mine,
} from "@/messages/link";
import { LOOKS, picture } from "@/messages/styles";
import { Backdrop, Letter, useCard } from "./parts";
import { Ready } from "./share";

const never = () => () => {};
type Field = "to" | "text" | "from";

export function Send() {
  const here = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  return here ? <Writing /> : <main className="light light-send" />;
}

function Writing() {
  const [draft, setDraft] = useState<Kept>(() => {
    const kept = readDraft();
    const to = replyTo();
    return to && !kept.text ? { ...blank(), to } : kept;
  });
  const [made, setMade] = useState<Mine & { remembered: boolean }>();
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [trouble, setTrouble] = useState("");
  const [serverProblems, setServerProblems] = useState<Problem[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const step = made ? "ready" : draft.step;
  const [closed] = useState(() => Date.now() > CLOSES);

  useEffect(() => {
    if (!made) keepDraft(draft);
  }, [draft, made]);
  useEffect(() => {
    heading.current?.focus();
  }, [step]);
  // Leaving with words that have no link yet: the browser asks first, where it can.
  useEffect(() => {
    const stay = (e: BeforeUnloadEvent) => {
      if (!made && draft.text.trim()) e.preventDefault();
    };
    addEventListener("beforeunload", stay);
    return () => removeEventListener("beforeunload", stay);
  }, [draft.text, made]);

  const letter: Draft = clean(draft);
  const problems = [...check(draft), ...serverProblems];
  const set = (field: keyof Kept, value: string) => {
    setServerProblems([]);
    setDraft((d) => ({ ...d, [field]: value }));
  };
  const card = useCard(step === "write" ? undefined : letter);

  const toLook = () => {
    setTried(true);
    if (problems.length) {
      document.getElementById(`field-${problems[0].field}`)?.focus();
      return;
    }
    setDraft((d) => ({ ...d, step: "look" }));
  };
  const create = async () => {
    if (busy) return;
    setBusy(true);
    setTrouble("");
    const [status, body] = await ask<{ id: string; ends: string; problems?: Problem[] }>(
      "/api/messages",
      {
        ...letter,
        token: draft.token,
        back: draft.back,
      },
    );
    setBusy(false);
    if ((status === 200 || status === 201) && body) {
      const mine: Mine = {
        token: draft.token,
        id: body.id,
        back: draft.back,
        to: letter.to,
        made: new Date().toISOString(),
      };
      const remembered = keepMine(mine);
      dropDraft();
      setMade({ ...mine, remembered });
    } else if (status === 422) {
      setServerProblems(body?.problems ?? []);
      setTried(true);
      setDraft((d) => ({ ...d, step: "write" }));
    } else if (status === 503 && (body as { error?: string } | undefined)?.error === "full")
      setTrouble(
        "So many lights have been sent that there's no room for more this season. You can still keep the card and send it yourself.",
      );
    else if (status === 503)
      setTrouble(
        "Private links aren't open yet. You can still keep the card and send it yourself.",
      );
    else if (status === 410)
      setTrouble(
        "Sending has closed for this season. Thank you for every light. You can still keep the card.",
      );
    else if (status === 429)
      setTrouble(
        "That's a lot of light in one hour. Please try again a little later. Your words are safe here.",
      );
    else
      setTrouble(
        "We couldn't make the link just now. Your words are safe here. Please try again in a minute.",
      );
  };

  if (made)
    return (
      <main className="light light-send" data-step="ready">
        <Backdrop style={letter.style} />
        <Ready
          mine={made}
          letter={letter}
          card={card}
          heading={heading}
          onAnother={() => {
            setMade(undefined);
            setTried(false);
            setDraft(blank());
          }}
        />
      </main>
    );

  return (
    <main className="light light-send" data-step={step}>
      <Backdrop style={letter.style} />
      {step === "write" ? (
        <form
          className="light-panel light-write"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            toLook();
          }}
        >
          <h1 ref={heading} tabIndex={-1}>
            Send a little light
          </h1>
          <p className="light-lede">
            A <strong>private</strong> message for someone. Nothing leaves this device until you
            make a link.
          </p>
          {closed && (
            <p className="light-alert">
              Sending has closed for this season. You can still make a card to keep.
            </p>
          )}
          <Input
            field="to"
            label="Who is it for?"
            optional
            value={draft.to}
            set={set}
            problems={tried ? problems : []}
          />
          <div className="light-field light-paper">
            <label htmlFor="field-text">Your message</label>
            <textarea
              id="field-text"
              dir="auto"
              rows={7}
              value={draft.text}
              onChange={(e) => set("text", e.target.value)}
              aria-describedby="text-help text-count"
              aria-invalid={tried && problems.some((p) => p.field === "text")}
            />
            <Count field="text" value={draft.text} />
            <Problems field="text" problems={tried ? problems : []} />
            <Openings
              onPick={(line) =>
                setDraft((d) => ({
                  ...d,
                  text: d.text.trim() ? `${line} ${d.text.trimStart()}` : `${line} `,
                }))
              }
            />
          </div>
          <Input
            field="from"
            label="Your name, so they know it's you"
            optional
            value={draft.from}
            set={set}
            problems={tried ? problems : []}
          />
          <p id="text-help" className="light-note">
            Up to {LIMITS.text} characters. Web addresses can&apos;t be included.
          </p>
          <button type="submit" className="light-button">
            See how it looks
          </button>
          <p className="light-fine">
            <Link href="/">Back to the story</Link>
          </p>
        </form>
      ) : (
        <section className="light-look" aria-labelledby="look-title">
          <div className="light-preview">
            <h1 id="look-title" ref={heading} tabIndex={-1} className="light-step">
              This is what they&apos;ll read
            </h1>
            <Letter letter={letter} />
          </div>
          <div className="light-panel light-choose">
            <fieldset>
              <legend>Choose a style</legend>
              {STYLES.map((style) => (
                <label key={style} className="light-style">
                  <input
                    type="radio"
                    name="style"
                    value={style}
                    checked={draft.style === style}
                    onChange={() => set("style", style)}
                  />
                  <picture>
                    <img src={picture(style, "small")} alt="" width={96} height={54} />
                  </picture>
                  <span>
                    <b>{LOOKS[style].name}</b>
                    <small>{LOOKS[style].about}</small>
                  </span>
                </label>
              ))}
            </fieldset>
            <p id="privacy" className="light-privacy">
              This is <strong>private</strong>. Anyone with the link can open it, so share it with
              care. It stays on until 31 January, and you can take it back.
            </p>
            <button
              type="button"
              className="light-button"
              onClick={create}
              disabled={busy || closed}
              aria-describedby="privacy"
            >
              {busy ? "Making your link…" : "Create private link"}
            </button>
            <p className="light-note" role="status">
              {trouble}
            </p>
            {trouble && !busy && /couldn't make/.test(trouble) && (
              <button type="button" className="light-quiet" onClick={create}>
                Try again
              </button>
            )}
            <div className="light-row">
              <button
                type="button"
                className="light-quiet"
                onClick={() => setDraft((d) => ({ ...d, step: "write" }))}
              >
                Change the words
              </button>
              {card ? (
                <a className="light-quiet" href={card} download="a-little-light.png">
                  Keep the card instead
                </a>
              ) : null}
            </div>
            <p className="light-fine">
              The card is made on this device. Keeping it sends nothing to us.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

function Input({
  field,
  label,
  optional,
  value,
  set,
  problems,
}: {
  field: Field;
  label: string;
  optional?: boolean;
  value: string;
  set: (field: Field, value: string) => void;
  problems: Problem[];
}) {
  return (
    <div className="light-field">
      <label htmlFor={`field-${field}`}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      <input
        id={`field-${field}`}
        dir="auto"
        value={value}
        autoComplete={field === "from" ? "given-name" : "off"}
        onChange={(e) => set(field, e.target.value)}
        aria-invalid={problems.some((p) => p.field === field)}
        aria-describedby={`${field}-count ${field}-problems`}
      />
      <Count field={field} value={value} />
      <Problems field={field} problems={problems} />
    </div>
  );
}

/** Shown from 80% of the limit. Announced at 80%, at the limit and over it, not on every key. */
function Count({ field, value }: { field: Field; value: string }) {
  const n = count(value.trim());
  const limit = LIMITS[field];
  const mark = n > limit ? "over" : n === limit ? "at" : n >= limit * 0.8 ? "near" : "";
  return (
    <p id={`${field}-count`} className="light-count" data-mark={mark}>
      {mark && `${n} of ${limit}`}
      <span className="sr-only" aria-live="polite">
        {mark === "over"
          ? `Over the limit by ${n - limit}`
          : mark === "at"
            ? "At the limit"
            : mark === "near"
              ? "Nearly at the limit"
              : ""}
      </span>
    </p>
  );
}

function Problems({ field, problems }: { field: Field; problems: Problem[] }) {
  const mine = problems.filter((p) => p.field === field);
  return (
    <div id={`${field}-problems`} className="light-problems" aria-live="polite">
      {mine.map((p) => (
        <p key={p.kind}>{say(p)}</p>
      ))}
    </div>
  );
}

function Openings({ onPick }: { onPick: (line: string) => void }) {
  return (
    <details className="light-openings">
      <summary>Not sure how to start?</summary>
      <p className="light-note">
        Pick a beginning. It goes at the start, and you can change every word.
      </p>
      <ul>
        {OPENINGS.map((line) => (
          <li key={line}>
            <button
              type="button"
              onClick={(e) => {
                onPick(line);
                (e.currentTarget.closest("details") as HTMLDetailsElement).open = false;
                const box = document.getElementById("field-text") as HTMLTextAreaElement;
                box.focus();
                requestAnimationFrame(() =>
                  box.setSelectionRange(line.length + 1, line.length + 1),
                );
              }}
            >
              {line}…
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
