export function HeroSection() {
  return (
    <section className="mx-auto flex min-h-0 max-w-6xl flex-col items-center justify-between gap-10 px-6 py-16 md:min-h-[680px] md:flex-row md:gap-16 md:py-16">
      <div className="max-w-xl">
        <h1 className="mb-5 text-4xl font-bold leading-tight text-amber-950 md:text-6xl">
          Selamat Datang di Kopi Hihu
        </h1>
        <p className="mb-7 text-lg leading-relaxed text-amber-900">
          #1 Kopi terbaik se-Indonesia yang menyediakan kopi berkualitas tinggi
          &amp; khusus untuk gen-z
        </p>
        <a
          className="inline-block rounded-full bg-amber-400 px-6 py-3 font-bold text-amber-950 transition-colors hover:bg-amber-500"
          href="/produk.html"
        >
          Lihat Menu
        </a>
      </div>
      <img
        className="max-h-[540px] w-full rounded-2xl object-cover shadow-xl md:w-[44%]"
        src="/assets/hero.png"
        alt="Kopi di Kopi Hihu"
      />
    </section>
  )
}
