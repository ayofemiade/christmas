import { Journey } from "@/ui/journey";

export default function StoryPage() {
  return (
    <>
      <noscript>
        <p className="no-script">
          The town needs JavaScript to move. <a href="/read">Read the story in words</a>
        </p>
      </noscript>
      <Journey />
    </>
  );
}
