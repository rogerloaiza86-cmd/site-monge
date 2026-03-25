export default function Partenaires() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[614px] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-primary/90 z-10"></div>
        <img
          className="absolute inset-0 w-full h-full object-cover"
          data-alt="Modern high-tech industrial logistics warehouse with automated systems and clean minimalist architecture, soft daylight filtering through ceiling windows."
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe2txtKKSv_giBUON6Rt6c-nNb39cqoxjiuprHPNmsMbzg3htx3LnKmYkPcC-mvlvPXvU_wUrO4jO380K2QX0xsOSUfPgBUi9-6ZKFJaLyFud90Ulg7cNhN8h7Y7X55GKFv8yFJPAVT0P6t3UhcRNjSHY7wzFUDARrp_uehfdQ8kGTablFARylEcIYAYJeJGBzI_CHS83XZ2yleQUZ1K7gKwtNOLgH3GDasu_cBisEC6qxLKwB9oFNtCEAA5MxB1708pFtLMWXXxAS"
        />
        <div className="relative z-20 max-w-5xl mx-auto px-8 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-md mb-6">
            <span className="material-symbols-outlined text-sm">handshake</span>
            <span className="text-xs font-bold font-headline uppercase tracking-wider">Partenariats Stratégiques</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white font-headline leading-[1.1] mb-6 tracking-tighter">
            L'Alliance de <br />
            <span className="text-secondary-fixed">l'Apprentissage.</span>
          </h1>
          <p className="text-xl text-primary-fixed max-w-2xl font-light leading-relaxed">
            Connecter l'excellence académique du LPO Monge aux leaders industriels de l'automobile et de la logistique pour former les experts de demain.
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black text-primary font-headline tracking-tight mb-4 uppercase">Le Réseau Monge</h2>
              <p className="text-on-surface-variant leading-relaxed">
                Plus de 50 entreprises partenaires nous font confiance chaque année pour l'accueil de stagiaires et d'apprentis dans les secteurs clés de l'économie régionale.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-6 py-4 bg-white rounded-xl shadow-sm border border-outline-variant/10">
                <span className="block text-3xl font-black text-secondary">450+</span>
                <span className="text-xs font-bold text-slate-500 uppercase">Apprentis</span>
              </div>
              <div className="text-center px-6 py-4 bg-white rounded-xl shadow-sm border border-outline-variant/10">
                <span className="block text-3xl font-black text-primary">120</span>
                <span className="text-xs font-bold text-slate-500 uppercase">Entreprises</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
            {/* Fake Logo Slots */}
            <div className="h-32 bg-white rounded-2xl flex items-center justify-center p-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="w-full h-8 bg-slate-200 rounded animate-pulse"></div>
            </div>
            <div className="h-32 bg-white rounded-2xl flex items-center justify-center p-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="w-full h-8 bg-slate-300 rounded animate-pulse"></div>
            </div>
            <div className="h-32 bg-white rounded-2xl flex items-center justify-center p-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="w-full h-8 bg-slate-200 rounded animate-pulse"></div>
            </div>
            <div className="h-32 bg-white rounded-2xl flex items-center justify-center p-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="w-full h-8 bg-slate-400 rounded animate-pulse"></div>
            </div>
            <div className="h-32 bg-white rounded-2xl flex items-center justify-center p-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="w-full h-8 bg-slate-200 rounded animate-pulse"></div>
            </div>
            <div className="h-32 bg-white rounded-2xl flex items-center justify-center p-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="w-full h-8 bg-slate-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Section: Logistique Responsable & Apprentissage */}
      <section className="py-24 px-8 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-tertiary-fixed/30 rounded-full blur-3xl"></div>
              <img
                className="rounded-[2.5rem] w-full aspect-square object-cover shadow-2xl relative z-10"
                data-alt="Close up of a professional logisitics dashboard showing green energy metrics and supply chain efficiency, reflecting sustainable practices in modern transport."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaAuXdlwmvhwDSMZN2UnKnN2QwYYLcrK7r4OyzkROaPYuVUCurHW6S5W-vWuwMAoHWN2a3A-lkgqyAeP1msTXSRXCgy2ZD3o_et91YKxPGff5srkCuMuuP0JHpkP_XJWN9cqVWtIZ2TivucF61JbWn_hydu4jwoqcxtnv13kSl4PsP5sTShlQUMugsMSQvPH9857KPkk6m1-FNCg3zGNJ9x3HJuzwm_wSiHihmtKZQbrH123ODxceCxvBHEkUrCHdgDffgdHzX8IOD"
              />
              <div className="absolute -bottom-6 -right-6 bg-tertiary text-white p-8 rounded-3xl z-20 max-w-[240px]">
                <p className="text-2xl font-black font-headline leading-tight">Logistique Responsable</p>
                <p className="mt-2 text-sm text-on-tertiary-container/80">Notre engagement pour une supply chain décarbonée.</p>
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <div>
                <span className="text-tertiary font-black font-headline uppercase tracking-widest text-sm">Innovation Verte</span>
                <h3 className="text-4xl font-black text-primary font-headline mt-2 leading-tight">Former aux enjeux de demain.</h3>
                <p className="mt-6 text-on-surface-variant text-lg leading-relaxed">
                  Le LPO Monge intègre les modules de <strong>RSE et de logistique durable</strong> dans tous ses parcours. Nous collaborons avec des entreprises pionnières pour offrir des terrains d'apprentissage alignés sur la transition écologique.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="p-6 bg-surface-container-low rounded-2xl flex items-start gap-4">
                  <span className="material-symbols-outlined text-tertiary text-3xl">eco</span>
                  <div>
                    <p className="font-bold text-primary">Contrats Pro "Green Tech"</p>
                    <p className="text-sm text-on-surface-variant">Parcours spécialisés en motorisations hybrides et électriques.</p>
                  </div>
                </div>
                <div className="p-6 bg-surface-container-low rounded-2xl flex items-start gap-4">
                  <span className="material-symbols-outlined text-tertiary text-3xl">local_shipping</span>
                  <div>
                    <p className="font-bold text-primary">Supply Chain Durable</p>
                    <p className="text-sm text-on-surface-variant">Optimisation des flux et réduction de l'empreinte carbone.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apprentissage & CFA Cards (Bento Style) */}
      <section className="py-24 px-8 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-primary font-headline text-center mb-16 uppercase tracking-tighter">Nos Filières Professionnelles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* CFA Card */}
            <div className="md:col-span-2 bg-primary p-10 rounded-[2rem] text-white flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="flex justify-between items-start">
                  <span className="px-4 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">Le Centre de Formation</span>
                  <span className="material-symbols-outlined text-secondary-fixed text-4xl">school</span>
                </div>
                <h3 className="text-4xl font-black font-headline mt-8 leading-tight">UFA Monge / CFA Académique</h3>
                <p className="mt-4 text-primary-fixed text-lg max-w-lg">
                  Notre Unité de Formation par Apprentissage propose des diplômes allant du CAP au BTS, alliant théorie rigoureuse et pratique intensive en entreprise.
                </p>
              </div>
              <div className="mt-12 flex gap-4 overflow-x-auto no-scrollbar pb-2">
                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl whitespace-nowrap border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-primary-fixed-dim mb-1">Automobile (Bac Pro / BTS)</p>
                  <p className="font-bold">Maintenance des Véhicules</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl whitespace-nowrap border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-primary-fixed-dim mb-1">Logistique (Bac Pro / BTS)</p>
                  <p className="font-bold">Gestion des Transports et Logistique</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl whitespace-nowrap border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-primary-fixed-dim mb-1">Carrosserie (CAP / Bac Pro)</p>
                  <p className="font-bold">Carrossier Peintre Automobile</p>
                </div>
              </div>
            </div>

            {/* GRETA Card */}
            <div className="bg-white p-10 rounded-[2rem] border border-outline-variant/10 flex flex-col justify-between shadow-sm">
              <div>
                <span className="px-4 py-1 bg-surface-container-high rounded-full text-xs font-bold text-primary uppercase tracking-widest">Formation Continue</span>
                <h3 className="text-3xl font-black text-primary font-headline mt-6 leading-tight">GRETA Savoie</h3>
                <p className="mt-4 text-on-surface-variant leading-relaxed">
                  Solution de montée en compétences pour les salariés et demandeurs d'emploi. VAE, modules courts, expertises métiers.
                </p>
              </div>
              <button className="mt-8 flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Découvrir le catalogue <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            {/* Contact Card 1 */}
            <div className="bg-secondary p-10 rounded-[2rem] text-on-secondary-container flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-4xl mb-4">person_search</span>
                <h4 className="text-2xl font-black font-headline leading-tight">Service Apprentissage</h4>
              </div>
              <div>
                <p className="text-sm font-medium opacity-80 mb-2">Responsable de zone :</p>
                <p className="font-bold text-lg">M. Jean Dupont</p>
                <p className="text-sm underline mt-2">apprentissage@monge.fr</p>
              </div>
            </div>

            {/* Contact Card 2 */}
            <div className="md:col-span-2 bg-surface-container-highest p-10 rounded-[2rem] flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1">
                <h4 className="text-2xl font-black text-primary font-headline leading-tight mb-4">Prêt à recruter ?</h4>
                <p className="text-on-surface-variant">Nous vous accompagnons dans la rédaction du contrat d'apprentissage et la sélection des candidats.</p>
              </div>
              <div className="flex-none flex flex-col gap-3 w-full md:w-auto">
                <button className="px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20">Déposer une offre</button>
                <button className="px-8 py-4 border-2 border-primary text-primary rounded-full font-bold">Guide de l'employeur</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-8 bg-inverse-surface text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black font-headline uppercase tracking-tighter">La Voix des Pros</h2>
            <p className="text-slate-400 mt-4">Témoignages de nos entreprises partenaires</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="relative p-10 bg-white/5 rounded-3xl border border-white/10">
              <span className="material-symbols-outlined text-secondary text-5xl absolute -top-4 -left-4 bg-inverse-surface px-2">format_quote</span>
              <p className="text-xl italic font-light leading-relaxed mb-8">
                "Le LPO Monge prépare ses élèves à la réalité du terrain. Leurs apprentis en maintenance automobile arrivent avec un bagage technique solide et une maturité qui facilite grandement leur intégration en garage."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold">RB</div>
                <div>
                  <p className="font-bold">Robert Bernard</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">Dirigeant, Garage Expert Chambéry</p>
                </div>
              </div>
            </div>
            <div className="relative p-10 bg-white/5 rounded-3xl border border-white/10">
              <span className="material-symbols-outlined text-secondary text-5xl absolute -top-4 -left-4 bg-inverse-surface px-2">format_quote</span>
              <p className="text-xl italic font-light leading-relaxed mb-8">
                "En logistique, la rigueur est primordiale. Nous recrutons régulièrement des diplômés du BTS GTLA de Monge car ils maîtrisent les enjeux de flux et de traçabilité dès le premier jour."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold">SC</div>
                <div>
                  <p className="font-bold">Sophie Chenu</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">Responsable RH, Savoie Transports</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-surface-container-low rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-black text-primary font-headline leading-tight uppercase tracking-tighter">Devenir Partenaire</h2>
              <p className="mt-6 text-on-surface-variant leading-relaxed">
                Vous souhaitez accueillir un stagiaire, un apprenti ou verser votre taxe d&apos;apprentissage ? Remplissez ce formulaire ou rendez-vous sur <a href="https://www.soltea.education.gouv.fr/espace-public/connexion-lespace-prive" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">SOLTéA</a>.
              </p>
              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm">phone</span>
                  </div>
                  <p className="font-bold">04 79 XX XX XX</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm">mail</span>
                  </div>
                  <p className="font-bold">pro@monge-chambery.fr</p>
                </div>
              </div>
            </div>
            <div className="flex-1 bg-white p-8 md:p-12 rounded-[2rem] shadow-sm">
              <form action="#" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Entreprise</label>
                    <input
                      className="bg-surface-container-highest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none"
                      placeholder="Nom de votre structure"
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Secteur</label>
                    <select className="bg-surface-container-highest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none">
                      <option>Automobile</option>
                      <option>Logistique</option>
                      <option>Bâtiment / Énergie</option>
                      <option>Autre</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Votre Message</label>
                  <textarea
                    className="bg-surface-container-highest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none"
                    placeholder="Comment pouvons-nous collaborer ?"
                    rows={4}
                  ></textarea>
                </div>
                <button
                  className="w-full py-5 bg-secondary text-on-secondary rounded-full font-black uppercase tracking-widest text-sm hover:translate-y-[-2px] hover:shadow-xl transition-all active:scale-95"
                  type="submit"
                >
                  Envoyer la demande
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
