export default function SkeletonCard() {
  return (
    <article
      className="
      animate-pulse
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900
      p-5
    "
    >
      <div
        className="
        h-6
        w-6
        rounded
        bg-zinc-700
      "
      />

      <div
        className="
        mt-5
        h-5
        w-3/4
        rounded
        bg-zinc-700
      "
      />

      <div
        className="
        mt-6
        h-3
        w-full
        rounded-full
        bg-zinc-700
      "
      />
    </article>
  );
}