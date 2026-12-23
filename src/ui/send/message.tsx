"use client";
// /m#token: the envelope, then the letter, in the fixed receiving order (C7).
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ask, replyTo, tokenHere, until } from "@/messages/link";
import type { Draft, Style } from "@/messages/rules";
import { Envelope, type Seal } from "./envelope";
import { Backdrop, KeepCard, Letter, readyPicture, Snow, StarMark, useCard } from "./parts";

type Phase = "looking" | "closed" | "gone" | "away";
type Opened = Draft & { ends: string };

export function Message() {
  const [token, setToken] = useState<string>();
  const [phase, setPhase] = useState<Phase>("looking");
  const [cover, setCover] = useState<{ to: string; style: Style }>();
  const [seal, setSeal] = useState<Seal>("closed");
  const [letter, setLetter] = useState<Opened>();
  const [trouble, setTrouble] = useState("");
  const shown = seal === "open" && letter;
  const reading = useRef<HTMLDivElement>(null);

  const look = useCallback(async () => {
    const here = tokenHere();
    setToken(here);
    if (!here) return setPhase("gone");
    setTrouble("");
    const [status, body] = await ask<{ to: string; style: Style }>("/api/messages/open", {
      token: here,
      part: "cover",
    });
    if (status === 200 && body) {
      setCover(body);
      setPhase("closed");
    } else if (status === 404) setPhase("gone");
    else setPhase("away");
  }, []);
  useEffect(() => {
    // the first look happens once the page is in the browser; the address after # never reaches the server
    const first = setTimeout(look, 0);
    return () => clearTimeout(first);
  }, [look]);

  const onOpen = () => {
    setTrouble("");
    setSeal("opening");
    void ask<Opened>("/api/messages/open", {
      token,
      part: "letter",
    }).then(([status, body]) => {
      if (status === 200 && body) {
        readyPicture(body.style);
        return setLetter(body);
      }
      if (status === 404) return setPhase("gone");
      setSeal("closed");
      setTrouble("We couldn't reach it. Your message is still there.");
    });
  };
  const onFinish = useCallback(() => setSeal((s) => (s === "opening" ? "open" : s)), []);
  // When the letter arrives after the envelope has finished, it simply appears.
  useEffect(() => {
    if (shown) reading.current?.focus();
  }, [shown]);

  const card = useCard(
    shown
      ? { to: letter.to, text: letter.text, from: letter.from, style: letter.style }
      : undefined,
    { after: 1200, idle: true },
  );

  if (phase === "gone") return <Gone />;
  return (
    <main className="light light-receive" data-phase={shown ? "open" : phase}>
      <Backdrop style={cover?.style} />
      <Snow />
      {!shown && (
        <div className="light-arrive">
          {phase === "away" ? (
            <div className="light-panel" role="alert">
              <p>We couldn&apos;t reach it. Your message is still there.</p>
              <button type="button" className="light-button" onClick={look}>
                Try again
              </button>
            </div>
          ) : (
            <Envelope
              to={phase === "closed" ? cover?.to : undefined}
              style={cover?.style}
              state={phase === "closed" ? seal : "closed"}
              onOpen={phase === "closed" ? onOpen : () => {}}
              onFinish={onFinish}
            />
          )}
          {seal === "open" && !letter && !trouble && (
            <p className="light-note light-wait">Opening…</p>
          )}
          <p className="light-note" role="status">
            {trouble}
          </p>
          {trouble && (
            <button type="button" className="light-button" onClick={onOpen}>
              Try again
            </button>
          )}
        </div>
      )}
      {shown && (
        <div className="light-read" ref={reading} tabIndex={-1}>
          <div className="light-held">
            <Letter letter={letter} id="the-letter" />
          </div>
          <div className="light-after">
            <StarMark className="light-after-star" />
            <Link className="light-button" href="/send" onClick={() => replyTo(letter.from)}>
              {letter.from ? "Send one back" : "Send a light to someone"}
            </Link>
            <Link className="light-link" href="/">
              See where this light came from
            </Link>
            <div className="light-small">
              <KeepCard url={card} />
              <Report token={token!} />
            </div>
            <p className="light-fine">
              This light stays on until {until(letter.ends)}. Anyone with its link can open it.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

function Report({ token }: { token: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [said, setSaid] = useState("");
  const [done, setDone] = useState(false);
  const send = async () => {
    setSaid("");
    const [status] = await ask("/api/messages/report", { token, reason: reason.slice(0, 300) });
    if (status === 200) {
      setDone(true);
      setSaid(
        "Thank you. This message is switched off now, for anyone with its link. Your report is kept for the person who looks after this site, until the season ends.",
      );
    } else if (status === 429)
      setSaid("Too many reports from this connection. Please try again later.");
    else setSaid("The report couldn't be sent. Please try again.");
  };
  if (!open)
    return (
      <button type="button" className="light-quiet" onClick={() => setOpen(true)}>
        Report this message
      </button>
    );
  return (
    <div className="light-report">
      {!done && (
        <>
          <label htmlFor="report-why">What&apos;s wrong with it? (optional)</label>
          <textarea
            id="report-why"
            rows={2}
            maxLength={300}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <p className="light-note">
            Reporting switches off this one message, for anyone with its link. A copy is kept so a
            person can look at it, until the season ends.
          </p>
          <div className="light-row">
            <button type="button" className="light-button" onClick={send}>
              Report it
            </button>
            <button type="button" className="light-quiet" onClick={() => setOpen(false)}>
              Cancel
            </button>
          </div>
        </>
      )}
      <p className="light-note" role="status">
        {said}
      </p>
    </div>
  );
}

/** Expired, taken back, reported, cut short or never made: one page for all (D21). */
export function Gone() {
  return (
    <main className="light light-gone">
      <Backdrop style="calm" />
      <div className="light-panel">
        <h1>This light is no longer on.</h1>
        <p>
          It may have been taken back, or its season has ended. If you were expecting a message, ask
          for the link again: it may have been cut short when it was copied.
        </p>
        <Link className="light-button" href="/">
          See where this light came from
        </Link>
      </div>
    </main>
  );
}
