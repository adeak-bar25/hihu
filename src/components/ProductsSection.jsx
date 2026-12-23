import { useState } from "react";
import { menuKopi } from "../data/kopi";
import { OrderIndicator } from "./OrderIndicator";
import { ProductCard } from "./ProductCard";

export function ProductsSection() {
  const [totalPesanan, setTotalPesanan] = useState(0);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20" id="products">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.13em] text-amber-700">
          Dibuat dengan penuh cinta
        </p>
        <h2 className="mb-5 text-4xl font-bold text-amber-950 md:text-5xl">
          Produk Kami
        </h2>
        <p className="text-lg leading-relaxed text-amber-900">
          Kami menyediakan berbagai macam kopi yang disajikan dengan penuh cinta
          dan perhatian (assekk)
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        {/* Menggunakan map() untuk menampilkan daftar produk kopi dari menuKopi */}
        {menuKopi.map((kopi) => (
          <ProductCard key={kopi.nama} kopi={kopi} fungsiPesan={setTotalPesanan}/>
        ))}
        
      </div>
      <OrderIndicator total={totalPesanan}/>
    </section>
  );
}

