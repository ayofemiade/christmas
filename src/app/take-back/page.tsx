import type { Metadata } from "next";
import { TakeBack } from "@/ui/send/yours";

export const metadata: Metadata = {
  title: "Take a light back",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function TakeBackPage() {
  return <TakeBack />;
}
