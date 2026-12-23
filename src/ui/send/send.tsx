"use client";
// /send: write, look, and share. The draft stays in this tab until a link is made.
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { DATELINE, GAP, measure } from "@/messages/letter";
import { THEMES } from "@/messages/prompts";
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
import { Backdrop, Foot, Letter, Plate, useCard } from "./parts";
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

  // A suggestion's [brackets] left unfilled would reach them as they are.
  const gap = draft.text.match(GAP)?.[0];
  const toLook = () => {
    setTried(true);
    if (problems.length) {
      document.getElementById(`field-${problems[0].field}`)?.focus();
      return;
    }
    if (gap) {
      const box = document.getElementById("field-text") as HTMLTextAreaElement;
      const at = draft.text.indexOf(gap);
      box.focus();
      box.setSelectionRange(at, at + gap.length);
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
          className="light-desk"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            toLook();
          }}
        >
          <header className="light-head">
            <h1 ref={heading} tabIndex={-1}>
              Send a little light
            </h1>
            <p className="light-lede">
              Write to one person, right on the letter they&apos;ll open. It&apos;s{" "}
              <strong>private</strong>: nothing leaves this device until you make a link.
            </p>
            {closed && (
              <p className="light-alert">
                Sending has closed for this season. You can still make a card to keep.
              </p>
            )}
          </header>
          <div className="light-desk-grid">
            <div
              className="light-letter light-writing"
              data-style={draft.style}
              data-measure={measure(draft.text)}
            >
              <Plate style={draft.style} />
              <p className="light-date" aria-hidden="true">
                {DATELINE}
              </p>
              <Line
                field="to"
                label="Who is it for?"
                before="Dear"
                after=","
                hint="their name"
                value={draft.to}
                set={set}
                problems={tried ? problems : []}
              />
              <div className="light-body">
                <label htmlFor="field-text" className="light-margin">
                  Your message
                </label>
                <Grow
                  value={draft.text}
                  onChange={(v) => set("text", v)}
                  invalid={tried && (problems.some((p) => p.field === "text") || !!gap)}
                />
                <Count field="text" value={draft.text} />
                <Problems field="text" problems={tried ? problems : []} />
                {tried && gap && (
                  <p className="light-gap" role="status">
                    There&apos;s still <q>{gap}</q> to fill in with your own words.
                  </p>
                )}
              </div>
              <Line
                field="from"
                label="Your name, so they know it's you"
                before="From"
                hint="your name"
                value={draft.from}
                set={set}
                problems={tried ? problems : []}
                end
              />
              <Foot />
            </div>
            <Help
              text={draft.text}
              put={(text, select) => {
                set("text", text);
                requestAnimationFrame(() => {
                  const box = document.getElementById("field-text") as HTMLTextAreaElement;
                  box.focus();
                  const found = text.match(GAP);
                  if (found?.index !== undefined)
                    box.setSelectionRange(found.index, found.index + found[0].length);
                  else box.setSelectionRange(select, select);
                });
              }}
            />
          </div>
          <div className="light-go">
            <button type="submit" className="light-button">
              See how it looks
            </button>
            <p id="text-help" className="light-note">
              Up to {LIMITS.text} characters. Web addresses can&apos;t be included.
            </p>
            <p className="light-fine">
              <Link href="/">Back to the story</Link>
            </p>
          </div>
        </form>
      ) : (
        <section className="light-look" aria-labelledby="look-title">
          <div className="light-preview">
            <h1 id="look-title" ref={heading} tabIndex={-1} className="light-step">
              This is what they&apos;ll read
            </h1>
            <p className="light-note light-under">
              After the envelope opens, exactly this. Nothing about the website comes first.
            </p>
            <Letter letter={letter} />
          </div>
          <div className="light-panel light-choose">
            <fieldset>
              <legend>Choose the picture</legend>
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

/** A name written on the letter itself: "Dear ___," at the top, "From ___" at the foot. */
function Line({
  field,
  label,
  before,
  after,
  hint,
  value,
  set,
  problems,
  end,
}: {
  field: Field;
  label: string;
  before: string;
  after?: string;
  hint: string;
  value: string;
  set: (field: Field, value: string) => void;
  problems: Problem[];
  end?: boolean;
}) {
  return (
    <div className={end ? "light-line light-sign" : "light-line"}>
      <label htmlFor={`field-${field}`} className="light-margin">
        {label} <span>(optional)</span>
      </label>
      <div className="light-on">
        <span aria-hidden="true">{before}</span>
        <input
          id={`field-${field}`}
          dir="auto"
          value={value}
          placeholder={hint}
          size={value ? value.length + 1 : hint.length}
          autoComplete={field === "from" ? "given-name" : "off"}
          onChange={(e) => set(field, e.target.value)}
          aria-invalid={problems.some((p) => p.field === field)}
          aria-describedby={`${field}-count ${field}-problems`}
        />
        {after && <span aria-hidden="true">{after}</span>}
      </div>
      <Count field={field} value={value} />
      <Problems field={field} problems={problems} />
    </div>
  );
}

/** The message, written in the letter's own type. It grows with the words, so nothing scrolls inside it. */
function Grow({
  value,
  onChange,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    box.style.height = "auto";
    box.style.height = `${box.scrollHeight + 2}px`;
  }, [value]);
  return (
    <textarea
      ref={ref}
      id="field-text"
      className="light-text"
      dir="auto"
      rows={4}
      value={value}
      placeholder="Write what you'd want them to hear."
      onChange={(e) => onChange(e.target.value)}
      aria-describedby="text-help text-count text-problems"
      aria-invalid={invalid}
    />
  );
}

/**
 * "Help me find the words". Not a machine writing for them: a few honest ways in, chosen by what they want
 * to say. A first line is put before their own words; a whole note replaces them, and can be undone.
 */
function Help({ text, put }: { text: string; put: (text: string, select: number) => void }) {
  const [theme, setTheme] = useState(THEMES[0].key);
  const [undo, setUndo] = useState<string>();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // Beside the letter on a wide screen there is room for it to stay open.
    const wide = matchMedia("(min-width: 64rem)");
    const pick = () => setOpen(wide.matches);
    pick();
    wide.addEventListener("change", pick);
    return () => wide.removeEventListener("change", pick);
  }, []);
  const chosen = THEMES.find((t) => t.key === theme)!;
  const mine = text.trim();
  return (
    <aside className="light-help" aria-labelledby="help-title">
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary id="help-title">Help me find the words</summary>
        <p className="light-help-lede">What would you like to say?</p>
        <div className="light-themes" role="group" aria-label="What it's about">
          {THEMES.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={t.key === theme}
              onClick={() => setTheme(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <h3>Begin with a line</h3>
        <ul className="light-starts">
          {chosen.starts.map((line) => (
            <li key={line}>
              <button
                type="button"
                onClick={() => {
                  setUndo(undefined);
                  put(mine ? `${line} ${text.trimStart()}` : `${line} `, line.length + 1);
                }}
              >
                {line}
              </button>
            </li>
          ))}
        </ul>
        <h3>Or start from a whole note</h3>
        <ul className="light-notes">
          {chosen.notes.map((note) => (
            <li key={note}>
              <p>{note}</p>
              <button
                type="button"
                className="light-quiet"
                onClick={() => {
                  setUndo(mine ? text : undefined);
                  put(note, note.length);
                }}
              >
                {mine ? "Use this instead of my words" : "Use this note"}
              </button>
            </li>
          ))}
        </ul>
        <p className="light-note" role="status">
          {undo !== undefined && (
            <>
              Your words were replaced.{" "}
              <button
                type="button"
                className="light-quiet"
                onClick={() => {
                  put(undo, undo.length);
                  setUndo(undefined);
                }}
              >
                Put mine back
              </button>
            </>
          )}
        </p>
        <p className="light-fine">
          Everything in [brackets] is yours to fill in, and every word can be changed. Nothing is
          sent until you make the link.
        </p>
      </details>
    </aside>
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
