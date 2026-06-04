// export default function Loading() {
//   return (
//     <div className="grid gap-4">
//       <div className="animate-pulse h-40 bg-zinc-800 rounded-xl"/>
//       <div className="animate-pulse h-40 bg-zinc-800 rounded-xl"/>
//       <div className="animate-pulse h-40 bg-zinc-800 rounded-xl"/>
//     </div>
//   );
// }
import SkeletonCard from "./components/SkeletonCard";

export default function Loading() {
  return (
    <main className="p-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </main>
  );
}