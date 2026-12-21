export function Footer() {
  return (
    <footer className="bg-amber-950 px-6 py-12 text-amber-50 lg:px-[6vw]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-[2fr_1fr_1fr] md:gap-12">
        <div>
          <h2 className="mb-4 text-xl font-black text-amber-200">Kopi Hihu</h2>
          <p className="leading-relaxed">
            #1 Kopi terbaik se-Indonesia yang menyediakan kopi berkualitas
            tinggi &amp; khusus untuk gen-z
          </p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <h3 className="font-semibold text-amber-200">Menu</h3>
          <a className="hover:text-amber-400 hover:underline" href="/">Beranda</a>
          <a
            className="hover:text-amber-400 hover:underline"
            href='#about'
          >
            Tentang kami
          </a>
          <a
            className="hover:text-amber-400 hover:underline"
            href='/produk.html'
          >
            Daftar produk
          </a>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-amber-200">Kontak</h3>
          <p className="mb-2">Alamat: Jl. Hihu No. 123, Kota</p>
          <p>Telepon: (021) 12345678</p>
        </div>
      </div>
      <p className="mx-auto mt-9 max-w-6xl border-t border-amber-900 pt-6 text-center">
        &copy; 2026 Kopi Hihu. All rights reserved.
      </p>
    </footer>
  )
}
