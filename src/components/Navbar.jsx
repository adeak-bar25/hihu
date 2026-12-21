export function Navbar() {
  return (
    <nav className="flex flex-col items-start justify-between gap-4 bg-amber-950 px-6 py-5 text-amber-50 md:flex-row md:items-center lg:px-[6vw]">
      <a className="text-2xl font-black" href="/">Kopi Hihu</a>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3" aria-label="Navigasi utama">
        <a className="transition-colors hover:text-amber-400" href="/">Beranda</a>
        <a
          className="transition-colors hover:text-amber-400"
          href='#about'
        >
          Tentang Kami
        </a>
        <a
          className="transition-colors hover:text-amber-400"
          href='/produk.html'
        >
          Produk
        </a>
        <button
          className="rounded-full bg-amber-400 px-5 py-2 font-semibold text-amber-950 transition-colors hover:bg-amber-500"
          type="button"
        >
          Masuk
        </button>
      </div>
    </nav>
  )
}
