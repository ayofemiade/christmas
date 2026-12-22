import type { Metadata } from "next";
import { Message } from "@/ui/send/message";
import { NoScript } from "@/ui/send/noscript";

// What a chat app shows when the link is pasted: no name, no words (D17).
export const metadata: Metadata = {
  title: { absolute: "Someone left a light on for you" },
  description: "A private message is waiting for you.",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
  openGraph: {
    title: "Someone left a light on for you",
    description: "A private message is waiting for you.",
    images: [
      {
        url: "/pictures/send/share.jpg",
        width: 1200,
        height: 630,
        alt: "A snowy town at night, its windows lit.",
      },
    ],
  },
};

export default function MessagePage() {
  return (
    <>
      <NoScript hide=".light-arrive">
        This message needs JavaScript to open, because it is kept private until you open it.
      </NoScript>
      <Message />
    </>
  );
}
