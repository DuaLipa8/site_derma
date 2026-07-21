const features = [
  {
    title: 'Mélangeur Diagnostique',
    description: 'Analyse les textures, les teints et les antécédents pour présélectionner les soins.',
  },
  {
    title: 'Machine à Écrire Télémétrie',
    description: 'Transcrit les signes vitaux de la peau en recommandations précises.',
  },
  {
    title: 'Planificateur Protocole Curseur',
    description: 'Crée des rituels sur mesure avec ajustement intuitif de concentration.',
  }
];

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl space-y-3 sm:mb-12 sm:space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-argile/80">Artefacts Fonctionnels Interactifs</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Un trio d’interfaces qui rendent chaque interaction tangible.</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">Chacun des outils s’appuie sur un vocabulaire visuel précis pour créer un parcours fluide et reconnu.</p>
        </div>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {features.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-slate-600/30 bg-surface/85 p-8 text-white shadow-glow backdrop-blur-xl">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-argile/15 text-argile">
                <span className="text-xl font-semibold">{item.title.charAt(0)}</span>
              </div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
