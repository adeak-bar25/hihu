export function ProductCard({ kopi, fungsiPesan }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-md transition hover:-translate-y-1 hover:border-amber-600">
      <img
        className="h-60 w-full object-cover"
        src={kopi.gambar}
        alt={kopi.nama}
      />
      <div className="flex flex-col gap-4 p-6">
        <div>
          <h3 className="mb-1 text-xl font-black text-amber-950">
            {kopi.nama}
          </h3>
          <p
            className={`text-sm ${kopi.tersedia ? "text-green-700" : "text-red-700"}`}
          >
            {kopi.tersedia ? "Tersedia" : "Tidak tersedia"}
          </p>
        </div>
        <p className="leading-relaxed text-amber-900">{kopi.deskripsi}</p>
        <p className="font-bold text-amber-950">
          Rp {kopi.harga.toLocaleString("id-ID")}
        </p>
        <button
          className="rounded-full bg-amber-400 px-5 py-3 font-bold text-amber-950 transition-colors hover:bg-amber-500"
          type="button"
          onClick={() => fungsiPesan((prevTotal) => prevTotal + 1)}
        >
          Pesan
        </button>
      </div>
    </div>
  );
}
