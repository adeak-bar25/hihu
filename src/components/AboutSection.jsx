export function AboutSection() {
  return (
    <section
      className="flex min-h-[350px] flex-col items-center justify-center bg-amber-200 px-6 py-16 text-center"
      id="about"
    >
      <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.13em] text-amber-700">
        Cerita kami
      </p>
      <h2 className="mb-5 text-4xl font-bold text-amber-950 md:text-5xl">
        Tentang Kami
      </h2>
      <p className="max-w-3xl text-lg leading-relaxed text-amber-900">
        Kami adalah kafe kopi yang menyediakan kopi berkualitas dengan rasa
        yang wuenak dan layanan bintang 100.
      </p>
    </section>
  )
}