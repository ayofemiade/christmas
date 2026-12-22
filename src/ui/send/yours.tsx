"use client";
// /yours and /take-back: taking a light back, from this device or with a take-back link.
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ask, forgetMine, letterLink, longDate, readYours, type Mine } from "@/messages/link";
import { ID, KEY } from "@/messages/rules";
import { Backdrop } from "./parts";

const never = () => () => {};

export function Yours() {
  const here = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const [list, setList] = useState<Mine[] | undefined>(undefined);
  const shown = list ?? (here ? readYours() : []);
  const [said, setSaid] = useState("");
  const [sure, setSure] = useState("");
  const take = async (mine: Mine) => {
    const [status] = await ask("/api/messages/back", { id: mine.id, key: mine.back });
    if (status === 200 || status === 404) {
      forgetMine(mine.id);
      setList(readYours());
      setSaid(`Taken back. The link${mine.to ? ` for ${mine.to}` : ""} no longer opens.`);
    } else setSaid("It couldn't be taken back just now. Please try again.");
    setSure("");
  };
  return (
    <main className="light light-plain">
      <Backdrop style="calm" />
      <section className="light-panel" aria-labelledby="yours-title">
        <h1 id="yours-title">Lights you&apos;ve made</h1>
        <p className="light-lede">
          Links made in this browser. Only the name and the date are kept here, never the words.
        </p>
        <p className="light-note" role="status">
          {said}
        </p>
        {here && shown.length === 0 && <p>There are none in this browser.</p>}
        <ul className="light-list">
          {shown.map((mine) => (
            <li key={mine.id}>
              <span>
                <b dir="auto">{mine.to ? `For ${mine.to}` : "For someone"}</b>{" "}
                <small>{longDate(mine.made, { utc: false, year: false })}</small>
              </span>
              <span className="light-row">
                <a
                  className="light-quiet"
                  href={letterLink(mine.token)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open
                </a>
                {sure === mine.id ? (
                  <>
                    <button type="button" className="light-button" onClick={() => take(mine)}>
                      Yes, take it back
                    </button>
                    <button type="button" className="light-quiet" onClick={() => setSure("")}>
                      Keep it
                    </button>
                  </>
                ) : (
                  <button type="button" className="light-quiet" onClick={() => setSure(mine.id)}>
                    Take it back
                  </button>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="light-fine">
          <Link href="/send">Send a little light</Link> · <Link href="/">Back to the story</Link>
        </p>
      </section>
    </main>
  );
}

export function TakeBack() {
  const here = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const [said, setSaid] = useState("");
  const [done, setDone] = useState(false);
  const [id, key] = here ? decodeURIComponent(location.hash.slice(1)).split(".") : [];
  const valid = !!id && !!key && ID.test(id) && KEY.test(key);
  const take = async () => {
    const [status] = await ask("/api/messages/back", { id, key });
    if (status === 200) {
      forgetMine(id);
      setDone(true);
      setSaid("Taken back. The link no longer opens.");
    } else if (status === 404)
      setSaid("This take-back link doesn't match a light that's still on.");
    else setSaid("It couldn't be taken back just now. Please try again.");
  };
  return (
    <main className="light light-plain">
      <Backdrop style="calm" />
      <section className="light-panel" aria-labelledby="back-title">
        <h1 id="back-title">Take a light back</h1>
        {!here ? null : !valid ? (
          <p>This take-back link isn&apos;t complete. Copy the whole link and try again.</p>
        ) : done ? null : (
          <>
            <p>
              Taking it back deletes the message. The link you sent will stop working for everyone.
            </p>
            <button type="button" className="light-button" onClick={take}>
              Take it back
            </button>
          </>
        )}
        <p className="light-note" role="status">
          {said}
        </p>
        <p className="light-fine">
          <Link href="/">Back to the story</Link>
        </p>
      </section>
    </main>
  );
}
