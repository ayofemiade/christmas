import type { Metadata } from "next";
import { Yours } from "@/ui/send/yours";

export const metadata: Metadata = {
  title: "Lights you've made",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function YoursPage() {
  return <Yours />;
}
