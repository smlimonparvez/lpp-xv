import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";

export function generateStaticParams() { return site.journeys.map((j) => ({ slug: j.slug })); }

// Placeholder until each journey site is built.
export default async function Journey({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const j = site.journeys.find((x) => x.slug === slug);
  if (!j) notFound();
  return (
    <main className="grid min-h-dvh place-items-center bg-surface px-6 text-center">
      <div>
        <p className="text-sm text-muted">{j.n}</p>
        <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight sm:text-7xl">{j.title}</h1>
        <p className="mt-4 text-muted">This journey is coming next.</p>
        <Link href="/hub" className="mt-8 inline-block rounded-full border border-line px-6 py-3 font-medium hover:border-accent/60">Back to hub</Link>
      </div>
    </main>
  );
}
