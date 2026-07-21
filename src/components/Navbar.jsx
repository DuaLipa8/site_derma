import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Comment ça marche', href: '#how' },
  { label: 'Tarifs', href: '#pricing' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    if (!totalItems) return;
    setBounce(true);
    const timeout = window.setTimeout(() => setBounce(false), 450);
    return () => window.clearTimeout(timeout);
  }, [totalItems]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-600/20 bg-slate-950/90 backdrop-blur-xl px-6 py-4 shadow-glow">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <a href="#" className="text-lg font-semibold tracking-[0.22em] text-white/95">DermaConsult</a>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-200/90 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative rounded-3xl border border-slate-600/40 bg-slate-900/90 p-3 text-white transition hover:bg-slate-800"
            aria-label="Ouvrir le panier"
          >
            <ShoppingBag size={20} />
            <span className={`absolute -right-1 -top-1 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-argile text-[0.65rem] font-semibold text-mousse transition-transform ${bounce ? 'animate-bounceScale' : ''}`}>
              {totalItems}
            </span>
          </button>
          <a
            href="#contact"
            className="rounded-full bg-argile px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:scale-[1.02]"
          >
            Prendre rendez-vous
          </a>
        </div>
      </div>
    </header>
  );
}
