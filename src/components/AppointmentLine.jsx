import { MessageCircle } from 'lucide-react';

export default function AppointmentLine() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl space-y-3 sm:mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-argile/80">La Ligne Directe</p>
          <h2 className="text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl">
            <span className="block">Prêt à</span>
            <span className="block font-serif text-argile italic">consulter.</span>
          </h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">Choisissez la voie qui vous convient le mieux : formulaire direct ou message instantané.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.1fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-600/30 bg-surface/90 p-8 shadow-glow backdrop-blur-xl">
            <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-white/70">
                  Nom
                  <input type="text" required className="mt-2 w-full rounded-3xl border border-slate-600/40 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-argile focus:ring-2 focus:ring-argile/20" />
                </label>
                <label className="block text-sm text-white/70">
                  Téléphone
                  <input type="tel" required className="mt-2 w-full rounded-3xl border border-slate-600/40 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-argile focus:ring-2 focus:ring-argile/20" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-white/70">
                  Email
                  <input type="email" required className="mt-2 w-full rounded-3xl border border-slate-600/40 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-argile focus:ring-2 focus:ring-argile/20" />
                </label>
                <label className="block text-sm text-white/70">
                  Date & heure
                  <input type="datetime-local" required className="mt-2 w-full rounded-3xl border border-slate-600/40 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-argile focus:ring-2 focus:ring-argile/20" />
                </label>
              </div>
              <label className="block text-sm text-white/70">
                Message
                <textarea rows="4" className="mt-2 w-full rounded-[1.75rem] border border-slate-600/40 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-argile focus:ring-2 focus:ring-argile/20" />
              </label>
              <button type="submit" className="w-full rounded-full bg-argile px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.03]">
                Envoyer la demande
              </button>
            </form>
          </div>
          <div className="flex items-center justify-center text-sm text-white/40">ou</div>
          <div className="rounded-[2rem] border border-slate-600/30 bg-surface/90 p-8 shadow-glow backdrop-blur-xl">
            <p className="mb-6 text-white/70">Réservez instantanément via WhatsApp avec un message pré-rempli.</p>
            <a
              href="https://wa.me/221XXXXXXXXX?text=Bonjour,%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20consultation%20dermatologique."
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-argile px-6 py-4 text-sm font-semibold text-mousse transition hover:scale-[1.02]"
            >
              <MessageCircle size={20} /> Réserver via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
