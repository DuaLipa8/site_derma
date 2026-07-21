import { useCart } from '../context/CartContext.jsx';

const products = [
  {
    id: 'cleanser-1',
    name: 'Lait Nettoyant Doux',
    price: 14000,
    image: '/images/products/Lait Nettoyant Doux.png',
    stars: 5
  },
  {
    id: 'serum-1',
    name: 'Sérum Concentré Vitamine C',
    price: 22000,
    image: '/images/products/Sérum Concentré Vitamine C.jpg',
    stars: 4
  },
  {
    id: 'cream-1',
    name: 'Crème Nuit Régénérante',
    price: 18000,
    image: '/images/products/Crème Nuit Régénérante.jpg',
    stars: 5
  },
  {
    id: 'cleanser-2',
    name: 'Gel Purifiant',
    price: 12000,
    image: '/images/products/Gel Purifiant.jpg',
    stars: 4
  },
  {
    id: 'serum-2',
    name: 'Sérum Hydratation Intense',
    price: 21000,
    image: '/images/products/Sérum Hydratation Intense.png',
    stars: 5
  },
  {
    id: 'cream-2',
    name: 'Crème Protection UV',
    price: 19500,
    image: '/images/products/Crème Protection UV.png',
    stars: 4
  }
];

export default function ProductGrid() {
  const { addItem } = useCart();

  return (
    <section id="comptoir" className="relative overflow-hidden px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl space-y-3 sm:mb-12 sm:space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-argile/80">Le Comptoir</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Sélectionnez votre rituel préconisé.</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">Six essentiels formulés comme une expérience tactile pour votre peau.</p>
        </div>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="group rounded-[2rem] border border-slate-600/30 bg-surface/80 p-6 shadow-glow transition hover:-translate-y-1 hover:border-argile/50">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-slate-950/80">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-white">{product.name}</h3>
                  <p className="text-sm text-white/60">{product.price.toLocaleString()} FCFA</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-argile/90">
                  {'★'.repeat(product.stars)}{'☆'.repeat(5 - product.stars)}
                </div>
                <button
                  type="button"
                  onClick={() => addItem(product)}
                  className="group relative overflow-hidden rounded-full bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <span className="absolute inset-x-0 bottom-0 h-0 bg-argile/10 transition-all duration-300 group-hover:h-full" />
                  <span className="relative">Ajouter</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
