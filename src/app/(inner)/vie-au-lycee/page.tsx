import Image from "next/image";

export default function VieAuLycee() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[614px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 z-10"></div>
          <Image
            className="object-cover"
            fill
            alt="Hero background"
            data-alt="dynamic group of students in a modern high school hallway laughing and collaborating in a bright sunlit environment"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO1KZ3-7oVsHu5V8iQzU6kwgbW1Ha1wOM7nd6PrWHUnpkriQP46f3chFwrrOoZRRJ4Ai0Hq-1GBkMsYr3tVFLRDgYKPBiQO5KGhWUT3oxIJw_YxFgiws0UdOM9L0x-640I3GKwNNg9gcpdickaVHhjzq2M8VtwwNq2X6OBelegRYi48LRroqlVvZDNg1jztgjofw5QHAIg7jHJzyopC43Kwz42ZG9E9FSZTaeCnu6A1V8h9u1CEg3ckAbFN8nznK-0uL2_5yhcVwJ9"
          />
        </div>
        <div className="container mx-auto px-8 relative z-20">
          <div className="max-w-3xl">
            <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-4 inline-block">
              Épanouissement &amp; Engagement
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight mb-6 tracking-tighter">
              Vie au <br />
              <span className="text-secondary-fixed-dim">Lycée Monge.</span>
            </h1>
            <p className="text-xl text-white/90 font-medium max-w-xl leading-relaxed">
              Bien plus qu&apos;un lieu d&apos;étude, un écosystème dynamique où chaque élève construit sa citoyenneté et ses passions.
            </p>
          </div>
        </div>
      </section>

      {/* Bento Grid Sections */}
      <div className="max-w-7xl mx-auto px-8 py-20 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Vie Scolaire (CPE) - Tall Card */}
          <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between group transition-all hover:bg-surface-container-high">
            <div>
              <div className="bg-primary-fixed text-on-primary-fixed-variant w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">supervised_user_circle</span>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-4 tracking-tight">Vie Scolaire &amp; CPE</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                Accompagnement quotidien, respect du règlement et suivi personnalisé pour un climat scolaire serein et propice à la réussite.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <span className="material-symbols-outlined text-lg">check_circle</span> Dialogue &amp; Écoute
                </li>
                <li className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <span className="material-symbols-outlined text-lg">check_circle</span> Gestion des Absences
                </li>
                <li className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <span className="material-symbols-outlined text-lg">check_circle</span> Règlement Intérieur
                </li>
              </ul>
            </div>
            <a className="mt-8 flex items-center gap-2 font-bold text-secondary group-hover:gap-4 transition-all" href="#">
              Consulter le règlement <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>

          {/* Internat - Large Feature Card */}
          <div className="md:col-span-8 bg-surface-container-low rounded-xl overflow-hidden relative group">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
              <Image
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                fill
                alt="Internat"
                data-alt="modern and clean dormitory room with minimalist furniture soft lighting and a studious atmosphere"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn4WUWfdKKisf9nnWz1PD0MGhkvm53-uk5eca0NBhW3oCwWxRaDTJh9t0sqgynStt7p4p1zYlxlFMB9bsCsq5lSkbu1Tr8Yyv9_Hr6qcAmaKT_O8GVAQflleJNh9A5xMWg5Lb74tju3OAuulXB5vsK6Hutur_zSd7GOmUSplCHjn3HnZ3Vh8fsUbeXmIOVdAkXlh-NWMbo2d_RNNt8iu_UVOrrilQkpoX_GDWEsIfhMLhqFkYIEjtaUMHp6O7WGUUFNahV8mzjN7ZD"
              />
            </div>
            <div className="relative z-20 h-full p-10 flex flex-col justify-end">
              <div className="max-w-lg">
                <h3 className="text-4xl font-bold text-white mb-4">L&apos;Internat d&apos;Excellence</h3>
                <p className="text-white/80 mb-6">
                  Un cadre de vie structuré favorisant l&apos;autonomie et la cohésion. Plus qu&apos;un hébergement, un véritable lieu d&apos;apprentissage du vivre-ensemble.
                </p>
                <button className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-primary-fixed transition-colors">
                  Découvrir les services
                </button>
              </div>
            </div>
          </div>

          {/* EPS / UNSS - Wide Card */}
          <div className="md:col-span-7 bg-surface-container-lowest p-8 rounded-xl flex flex-col md:flex-row gap-8 items-center border-l-8 border-secondary">
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-on-background mb-4">Énergie Sportive</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                L&apos;Association Sportive (UNSS) propose escalade, futsal, et musculation chaque mercredi. Le sport comme vecteur de dépassement.
              </p>
              <div className="flex gap-4">
                <span className="bg-surface-container-high px-4 py-2 rounded-lg font-bold text-primary text-sm">#UNSS</span>
                <span className="bg-surface-container-high px-4 py-2 rounded-lg font-bold text-primary text-sm">#Compétition</span>
              </div>
            </div>
            <div className="relative w-full md:w-64 h-48 rounded-lg overflow-hidden shrink-0">
              <Image
                className="object-cover"
                fill
                alt="Sporting action shot"
                data-alt="action shot of high school students playing basketball in a bright modern gymnasium with vibrant colors"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe045l-ye96no-y0ON8j0XW-DYQnAW7GmCmIDabF702_ByDVAHzN-FOBMha8Nfufy0ImRgEtGnzWu93XtpPb-peWxSG5Xd32E-LU6SF2bqHTEZO0XAyu1Ps1_ea8dbkvpuDXq7DPNP3t6nqjsGhMxXjDGD0bjN-ej0oPfhV-VW1fS4ly22zfU7Fa6TXjmfX61DzdWBmEFGizSmxRNORYPEmZcPMVxJya6gx9hIma_109HOeHX2PIAJBgCgzhMmaWH8Tw7dvm5PPJ-P"
              />
            </div>
          </div>

          {/* CVL - Square Card */}
          <div className="md:col-span-5 bg-primary p-8 rounded-xl text-white relative overflow-hidden">
            <span className="material-symbols-outlined text-white/10 text-9xl absolute -bottom-8 -right-8">campaign</span>
            <h3 className="text-3xl font-bold mb-4 relative z-10">Instances Lycéennes</h3>
            <p className="text-white/80 leading-relaxed mb-8 relative z-10">
              Le Conseil de la Vie Lycéenne (CVL) donne une voix aux élèves. Portez vos projets, animez la maison des lycéens (MDL).
            </p>
            <button className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-full font-bold relative z-10 hover:scale-105 transition-transform">
              S&apos;engager au CVL
            </button>
          </div>
        </div>
      </div>

      {/* Environmental Section */}
      <section className="bg-tertiary-container py-24 my-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <span className="text-tertiary-fixed font-bold tracking-widest uppercase mb-4 block">Développement Durable</span>
              <h2 className="text-5xl font-black text-white mb-8 leading-tight">Nos Jardins Pédagogiques &amp; Projets Éco-responsables</h2>
              <p className="text-tertiary-fixed-dim text-xl leading-relaxed mb-10">
                Labellisé E3D, le Lycée Monge s&apos;engage concrètement : compostage, potager partagé et sensibilisation technique aux énergies propres.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                  <span className="material-symbols-outlined text-tertiary-fixed text-4xl mb-4">eco</span>
                  <h4 className="text-white font-bold text-lg mb-2">Potager Collaboratif</h4>
                  <p className="text-white/60 text-sm">Géré par le club environnement tous les mardis midis.</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                  <span className="material-symbols-outlined text-tertiary-fixed text-4xl mb-4">recycling</span>
                  <h4 className="text-white font-bold text-lg mb-2">Tri Sélectif Technique</h4>
                  <p className="text-white/60 text-sm">Gestion optimisée des déchets industriels en ateliers.</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 aspect-square">
                <Image
                  className="object-cover"
                  fill
                  alt="Students gardening"
                  data-alt="lush educational vegetable garden with raised beds and students working together in soft natural sunlight"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbouFzgPfaAmLOC1NTWVIyp7G4eDW79U6rcybJHBJW0icyvfmcDL-Px_4UCHLrlFLublz65HiROwyY4xH_CV6wMWEqDOu6gcTGd9-6ceiwkUv2kKIrQiKoRkbl9osMhzXTKtFAMO1v9X1OZY7WiwAEeK7uzQzHz8TXj8i2JYUr7q7-AhwBDzKy8wfeITKJ3Gm16SrzUQUn4Icv2yG9XEeaf-e416F4thDfIC5xoOQbfXmtEhDK-mnsHLaCvSC8YC7uIZwp7XdyTLIr"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-tertiary p-8 rounded-2xl shadow-xl hidden md:block">
                <span className="text-4xl font-black text-tertiary-fixed-dim block">100%</span>
                <span className="text-white text-sm font-bold uppercase tracking-wider">Énergie Verte</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arts & Culture Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-primary mb-4">Culture &amp; Créativité</h2>
          <div className="w-24 h-2 bg-secondary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group">
            <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
              <Image
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                fill
                alt="Art exhibition"
                data-alt="artistic workshop with canvas and vibrant paints capturing the essence of a student art project"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeePGZhTOPSyJ3uUxfs21-Nzw5iQxfnnX3tfXTfcP5GT1jOzpzLz5ijCs3ohGd0m075msAo5WxC-4L0VOZvAgooaRVWxa03jMG4c8s7o_oH48wSXJHLwULmSBW5hI-htFMl44KgZ_a_yt53VE6fEuotdpCJBwkIrBuaxxIK4mJdpccfVNnQJqRNHBDtTpvJGHf_P595PsBba3UeS2ZoEzQNUbkh3S9A9tWVCe-gzfYOZlfEVXZzVGVXPcYPc8C82ShaoIrET_Nw518"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold text-primary">ARTS PLASTIQUES</div>
            </div>
            <h4 className="text-2xl font-bold mb-2">Exposition Annuelle</h4>
            <p className="text-on-surface-variant">Les élèves de l&apos;option Art exposent leurs créations au hall d&apos;accueil chaque mois de Mai.</p>
          </div>
          <div className="group">
            <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
              <Image
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                fill
                alt="Theatre group"
                data-alt="students performing on a theater stage with dramatic lighting and expressive poses"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOtkXn625NhUHKICa66FYd8KkHBTykhv9PPSV4BwwYJ4vbNamK2sqLjdQJp5PB3ub3xwvSdj1sbOSN8v-T0I2DOYFDvEnIEKrpN7VbVgwxV6pw76lppvtUVGTDv8Jp6BmtqgDmX0jt-CT6zlmNof9guJ_420oM63Ryu34uQHreNZXIfD39HLd9s1BQZK1Qj1vjUY1iN884Q6F6UoekyljqTNYCRoi9mAMopWS2a3px8OI5zELegxO9hDQNT_Hy7IkuCwY26UkXar9E"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold text-primary">THÉÂTRE</div>
            </div>
            <h4 className="text-2xl font-bold mb-2">Troupe des Planches</h4>
            <p className="text-on-surface-variant">Un atelier hebdomadaire pour travailler la voix, le corps et la confiance en soi devant public.</p>
          </div>
          <div className="group">
            <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
              <Image
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                fill
                alt="Culture outings"
                data-alt="high school students visiting a contemporary art museum looking at large scale installations"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoGgPgb95cSgvt3b26AgsLZYmWJJYxQXBFDRrmeZYDoNr7q5VDTp2dwCS2X7_islsAo2nhPFpg0DZ_IC9nQCShhV3mpfUS4mj8XM0imtJG-2IfQbKJNwLSBo4TxrHm9dQXpmj1GZXZ5AOOVPh7i_6hig2v8oagpnR648d5O6qRQ5sKNC0igNdUZVF842NIwiu0ufWOc0mbs40WELP1MuT9hpBhEKXQoQzhM3F91edHSAmN8hybfdbOgMVwpiCb7sDaw-_QzQjo_jLG"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold text-primary">SORTIES</div>
            </div>
            <h4 className="text-2xl font-bold mb-2">Pass Culture</h4>
            <p className="text-on-surface-variant">Accompagnement des élèves dans leurs sorties cinéma, opéra et concerts grâce aux dispositifs régionaux.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-8 mb-20">
        <div className="bg-surface-container-high rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-4xl font-bold text-primary mb-2 tracking-tight">Besoin d&apos;aide ou d&apos;info ?</h2>
            <p className="text-on-surface-variant text-lg">L&apos;équipe de la vie scolaire est disponible de 8h à 18h.</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold shadow-xl hover:translate-y-[-2px] transition-all">Contacter le CPE</button>
            <button className="bg-white text-primary border border-outline-variant px-10 py-4 rounded-full font-bold hover:bg-surface-container-low transition-all">FAQ Élèves</button>
          </div>
        </div>
      </section>
    </>
  );
}
