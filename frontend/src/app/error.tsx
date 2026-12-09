"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 text-center">
      <section>
        <h1 className="font-display text-3xl font-bold text-chrome-bright">
          No pudimos cargar la página
        </h1>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded border border-outline px-5 py-3 text-sm font-semibold"
        >
          Intentar nuevamente
        </button>
      </section>
    </main>
  );
}
