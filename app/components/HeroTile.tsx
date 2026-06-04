import { Flame } from "lucide-react";

export default function HeroTile() {
  return (
    <article
      className="
      relative
      overflow-hidden
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900
      p-8
      min-h-[220px]
    "
    >
      <div
        className="
        absolute
        inset-0
        bg-gradient-to-br
        from-violet-500/10
        via-cyan-500/5
        to-transparent
      "
      />

      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-white">
          Welcome back, Student 👋
        </h1>

        <p className="mt-3 text-zinc-400">
          Continue your learning journey today.
        </p>

        <div
          className="
          mt-8
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-orange-500/10
          px-4
          py-2
          text-orange-400
        "
        >
          <Flame size={18} />
          <span>12 Day Learning Streak</span>
        </div>
      </div>
    </article>
  );
}