import Navbar from './components/Navbar.jsx';
import Features from './components/Features.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Philosophy from './components/Philosophy.jsx';
import ProtocolCards from './components/ProtocolCards.jsx';
import AppointmentLine from './components/AppointmentLine.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { CartProvider } from './context/CartContext.jsx';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen text-white">
        <Navbar />
        <main>
          <section className="relative overflow-hidden px-4 py-16 sm:px-6 md:px-8 md:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="space-y-6 sm:space-y-8">
                  <p className="text-sm uppercase tracking-[0.3em] text-argile/80">L’Île Flottante</p>
                  <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">DermaConsult incarne une approche dédiée à votre peau.</h1>
                  <p className="max-w-2xl text-base text-white/70 sm:text-lg">Nous assemblons diagnostics, protocoles et rituels dans une expérience visuelle cohérente qui fait sens à chaque étape.</p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href="#comptoir" className="rounded-full bg-argile px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:scale-[1.02]">Découvrir le comptoir</a>
                    <a href="#protocol" className="rounded-full border border-white/20 px-6 py-3 text-center text-sm text-white/80 transition hover:border-argile">Voir le protocole</a>
                  </div>
                </div>
                <div className="rounded-[2rem] border border-slate-600/30 bg-surface/90 p-4 shadow-glow backdrop-blur-xl sm:p-8">
                  <div className="overflow-hidden rounded-[1.75rem]">
                    <img 
                      src="/images/dermatologue.jpg"
                      alt="Dermatologue consulte un patient"
                      className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <Features />
          <ProductGrid />
          <Philosophy />
          <ProtocolCards />
          <AppointmentLine />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
