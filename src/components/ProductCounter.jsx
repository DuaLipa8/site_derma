export default function ProductCounter({ quantity, onDecrement, onIncrement }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-sm">
      <button type="button" onClick={onDecrement} className="rounded-full bg-white/10 px-2 py-1 transition hover:bg-white/15">−</button>
      <span>{quantity}</span>
      <button type="button" onClick={onIncrement} className="rounded-full bg-white/10 px-2 py-1 transition hover:bg-white/15">+</button>
    </div>
  );
}
