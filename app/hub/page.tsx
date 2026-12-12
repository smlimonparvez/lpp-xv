import Link from "next/link";
import { site } from "@/lib/site";

// Placeholder until the hub page is built.
export default function Hub() {
  return (
    <main className="grid min-h-dvh place-items-center bg-accent px-6 text-bg">
      <div className="text-center">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">Choose a path into my world</h1>
        <p className="mt-4 opacity-80">The hub is next. Paths: {site.paths.map((p) => p.title).join(", ")}.</p>
        <Link href="/" className="mt-8 inline-block rounded-full border border-bg/40 px-6 py-3 font-medium">Back to start</Link>
      </div>
    </main>
  );
}
