import type { Metadata } from "next";
import Link from "next/link";
import { BEATS, SCENES } from "@/content/story";

export const metadata: Metadata = { title: "The story in words" };

export default function ReadPage() {
  return (
    <main className="read">
      <h1>The Light We Leave On</h1>
      {SCENES.map((name, i) => (
        <section key={name} id={`scene-${i + 1}`}>
          <h2>{name}</h2>
          {BEATS.filter((beat) => beat.scene === i + 1).map((beat) => (
            <div key={beat.id}>
              <p>{beat.seen}</p>
              {beat.words[1]?.joins ? (
                <p className="said">{beat.words.map((line) => line.text).join(" ")}</p>
              ) : (
                beat.words.map((line) => (
                  <p key={line.text} className="said">
                    {line.who && <b>{line.who}: </b>}
                    {line.text}
                  </p>
                ))
              )}
            </div>
          ))}
        </section>
      ))}
      <nav aria-label="After the story">
        <Link href="/">See it in the town</Link>
      </nav>
    </main>
  );
}
