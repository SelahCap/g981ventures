import { Wordmark } from "@/components/Wordmark";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-midnight px-6 text-center text-ivory">
      <a href="/"><Wordmark className="text-[4rem]" /></a>
      <p className="mt-12 font-serif text-2xl italic">This page does not exist.</p>
      <a href="/" className="label link-quiet mt-6 text-ivory-muted">Return home</a>
    </main>
  );
}
