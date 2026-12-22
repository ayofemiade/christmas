import type { Metadata } from "next";
import { Send } from "@/ui/send/send";
import { NoScript } from "@/ui/send/noscript";

export const metadata: Metadata = {
  title: "Send a little light",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function SendPage() {
  return (
    <>
      <NoScript>
        Writing a message needs JavaScript, so your words can stay on this device until you choose
        to send them.
      </NoScript>
      <Send />
    </>
  );
}
