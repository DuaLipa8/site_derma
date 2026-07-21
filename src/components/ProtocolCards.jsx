const cards = [
  { title: 'Rendez-vous', description: 'Planifier un premier rendez-vous afin d’évaluer la peau en profondeur.' },
  { title: 'Consultation', description: 'Examiner les besoins et proposer un protocole personnalisé.' },
  { title: 'Plan de soin + produits', description: 'Livrer une feuille de route de soin et les produits recommandés.' }
];

export default function ProtocolCards() {
  return (
    <section id="protocol" className="relative overflow-hidden px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="rounded-[2rem] border border-slate-600/30 bg-surface/90 p-8 text-white shadow-glow backdrop-blur-xl">
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <p className="mt-4 text-white/70">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
