/** The town at night, sent with the page itself, so there is something to see before anything else has loaded. */
export function OpeningPicture() {
  const from = (shape: "wide" | "phone", type: "avif" | "webp") =>
    `/pictures/3/${shape}/1.1b.${type}`;
  const upright = "(max-aspect-ratio: 1/1)";
  return (
    <picture>
      <source media={upright} type="image/avif" srcSet={from("phone", "avif")} />
      <source media={upright} type="image/webp" srcSet={from("phone", "webp")} />
      <source type="image/avif" srcSet={from("wide", "avif")} />
      <img src={from("wide", "webp")} alt="" fetchPriority="high" draggable={false} />
    </picture>
  );
}
