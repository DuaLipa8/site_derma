import { useMemo } from 'react';
import { X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import ProductCounter from './ProductCounter.jsx';

const phonePlaceholder = '221XXXXXXXXX';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, totalPrice } = useCart();

  const waMessage = useMemo(() => {
    if (!items.length) return '';
    const lines = items.map((item) => `${item.quantity}× ${item.name} (${item.price.toLocaleString()} FCFA)`);
    return encodeURIComponent(`Bonjour, je souhaite commander :\n${lines.join('\n')}\nTotal : ${totalPrice.toLocaleString()} FCFA`);
  }, [items, totalPrice]);

  return (
    <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-md transform overflow-hidden bg-slate-950/95 backdrop-blur-xl shadow-glow transition duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between border-b border-slate-600/30 px-6 py-5">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-argile/80">Le Comptoir</p>
          <h2 className="text-2xl font-semibold text-white">Votre panier</h2>
        </div>
        <button onClick={() => setIsOpen(false)} className="rounded-full bg-white/5 p-3 text-white transition hover:bg-white/10">
          <X size={18} />
        </button>
      </div>
      <div className="h-full overflow-y-auto px-6 py-6">
        {items.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-600/30 bg-surface/70 p-8 text-center text-white/70">
            Votre panier est encore vide.
          </div>
        ) : (
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="rounded-[2rem] border border-white/10 bg-background/80 p-5">
                <div className="flex items-start gap-4">
                  <div className="h-20 w-20 rounded-3xl bg-white/5" style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                        <p className="text-sm text-white/60">{item.price.toLocaleString()} FCFA</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-sm uppercase tracking-[0.2em] text-white/60 transition hover:text-white">Supprimer</button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <ProductCounter
                        quantity={item.quantity}
                        onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
                        onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
                      />
                      <p className="text-sm font-semibold text-white/90">{(item.price * item.quantity).toLocaleString()} FCFA</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-[2rem] border border-white/10 bg-surface/80 p-6">
              <div className="flex items-center justify-between text-sm text-white/70">
                <span>Sous-total</span>
                <span>{totalPrice.toLocaleString()} FCFA</span>
              </div>
            </div>
            <div className="space-y-3">
              <button onClick={clearCart} className="w-full rounded-full border border-slate-600/30 bg-slate-900/85 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Vider le panier
              </button>
              <a
                href={`https://wa.me/${phonePlaceholder}?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-argile px-4 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
              >
                Commander
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
