import Link from "next/link";
import type { ReactNode } from "react";

/** Said when scripts are off. `hide` takes away what cannot work without them, such as the envelope. */
export function NoScript({ children, hide }: { children: ReactNode; hide?: string }) {
  return (
    <noscript>
      {hide && <style>{`${hide}{display:none}`}</style>}
      <div className="light-noscript">
        <p>{children}</p>
        <Link href="/read">Read the story in words</Link>
      </div>
    </noscript>
  );
}
