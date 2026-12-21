export function OrderIndicator({ total }) {
  return (
    <div
      className="fixed bottom-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-5 py-3 text-sm text-amber-950 shadow-lg"
      role="status"
      aria-live="polite"
    >
      Jumlah Pesanan: <strong>{total}</strong>
    </div>
  )
}