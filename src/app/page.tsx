import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <TopNavBar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-8 w-full">
        {/* Hero Section */}
        <section className="py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-3/5">
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-primary leading-[1.1] mb-6 tracking-tight">
              Lycée polyvalent <span className="block text-secondary">&amp; métiers du futur.</span>
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-medium max-w-2xl mb-8 leading-relaxed">
              Bienvenue au Lycée Polyvalent Gaspard Monge, labellisé Lycée des Métiers de l&apos;Automobile et de la Logistique. De la voie générale à l&apos;alternance, découvrez une palette de formations unique.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:translate-y-[-2px] transition-transform">
                Découvrir les formations <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="bg-surface-container-low text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-surface-container-high transition-colors border border-outline-variant/10">
                Prochaines JPO
              </button>
            </div>
          </div>
          <div className="w-full md:w-2/5 relative">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
              <Image
                alt="Atelier Automobile"
                className="object-cover"
                fill
                data-alt="Modern automotive workshop with high-end diagnostic tools and clean white surfaces, professional cinematic lighting, bright and focused atmosphere"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrJLgr_yPJLaVFg8gP75h3CiStSQJCayEclyt8rZ_ET3bVSLhG2HMToyTa2Lql7PQtkSYOJEfnMzlYlbyka2kH7SOeBn7UcH_rH3A4AbDr0WxsW27KNq6H1Gf6nhic0BU6tifZqwKaKTvLUIF4Fmj0XusRIK2qXb58PhmLRaW2o4f4bCIrhnp6jiHPKerp8poy05Nhs789VeK9BAxjKRmrj2AaDz7CE1ofZ8a8t7soWsDzbevSNiEVpI4F9guc0-P8gXIuHCjGTkun"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-tertiary text-white p-6 rounded-2xl shadow-xl max-w-[240px]">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-tertiary-fixed">eco</span>
                <span className="font-bold uppercase tracking-wider text-xs">Engagement Vert</span>
              </div>
              <p className="text-sm font-medium leading-snug">Pôle Excellence Environnement &amp; Technologies Durables.</p>
            </div>
          </div>
        </section>

        {/* Quick Access Bento Grid */}
        <section className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* ENT/Pronote Access */}
            <div className="md:col-span-2 bg-surface-container-low p-8 rounded-3xl flex flex-col justify-between group cursor-pointer hover:bg-surface-container-high transition-all">
              <div>
                <div className="flex gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm">
                    <span className="material-symbols-outlined">login</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm">
                    <span className="material-symbols-outlined">calendar_today</span>
                  </div>
                </div>
                <h3 className="text-3xl font-headline font-bold text-primary mb-2">Espaces Numériques</h3>
                <p className="text-on-surface-variant">Accédez à l&apos;ENT, Pronote et au service de restauration scolaire en un clic.</p>
              </div>
              <div className="mt-8 flex gap-2">
                <span className="px-4 py-1.5 bg-white rounded-md text-xs font-bold text-primary uppercase tracking-widest">ENT</span>
                <span className="px-4 py-1.5 bg-white rounded-md text-xs font-bold text-primary uppercase tracking-widest">Pronote</span>
              </div>
            </div>
            {/* JPO Card */}
            <div className="bg-secondary-container p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
              <div className="relative z-10">
                <span className="bg-on-secondary-container text-white text-[10px] font-black px-2 py-1 rounded-full uppercase mb-4 inline-block">Événement</span>
                <h3 className="text-2xl font-headline font-black text-on-secondary-container leading-tight">Portes Ouvertes 2024</h3>
              </div>
              <div className="mt-4 relative z-10">
                <p className="text-on-secondary-container/80 font-bold text-sm">Samedi 16 Mars</p>
                <p className="text-on-secondary-container/80 text-sm">9h00 - 13h00</p>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl text-on-secondary-container/10 rotate-12 group-hover:rotate-0 transition-transform">school</span>
            </div>
            {/* Formations Card */}
            <div className="bg-primary text-white p-8 rounded-3xl flex flex-col justify-between group cursor-pointer">
              <span className="material-symbols-outlined text-4xl mb-4">account_tree</span>
              <div>
                <h3 className="text-2xl font-headline font-bold mb-2">Formations</h3>
                <p className="text-primary-fixed-dim text-sm leading-relaxed">Du CAP au BTS, en passant par les voies générale, technologique et professionnelle.</p>
              </div>
            </div>
          </div>
        </section>

        {/* News Section */}
        <section className="py-16">
          <div className="flex justify-between items-end mb-10">
            <div className="max-w-xl">
              <h2 className="text-4xl font-headline font-extrabold text-primary mb-4 tracking-tight">Actualités du Lycée</h2>
              <p className="text-on-surface-variant font-medium">Suivez les projets, les réussites de nos élèves et la vie de notre établissement au quotidien.</p>
            </div>
            <a className="text-primary font-bold flex items-center gap-2 group" href="#">
              Voir toutes les actus
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* News Item 1 - Bac Pro MV Alternance */}
            <div className="group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-surface-container">
                <Image
                  alt="Bac Pro MV Alternance"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  fill
                  src="https://kimi-web-img.moonshot.cn/prod-data/online-image/search-upload/fc0679690821955d63c299b41047dabd.png"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">Alternance</span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="text-xs text-on-surface-variant font-medium">À la une</span>
              </div>
              <h4 className="text-xl font-headline font-bold text-primary mb-3 leading-snug group-hover:text-secondary transition-colors">Pré-inscription en Bac Pro Maintenance des Véhicules en Alternance</h4>
              <p className="text-on-surface-variant text-sm line-clamp-2">Lien pour une pré-inscription en Bac Pro MV en alternance 2026. Rejoignez notre formation d&apos;excellence.</p>
            </div>
            {/* News Item 2 - BTS MV Alternance */}
            <div className="group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-surface-container">
                <Image
                  alt="BTS MV Alternance"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  fill
                  src="https://kimi-web-img.moonshot.cn/prod-data/online-image/search-upload/80719f059dcbf028b804f533a2de9463.png"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold text-tertiary uppercase tracking-widest">Alternance</span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="text-xs text-on-surface-variant font-medium">À la une</span>
              </div>
              <h4 className="text-xl font-headline font-bold text-primary mb-3 leading-snug group-hover:text-secondary transition-colors">Pré-inscription en BTS Maintenance des Véhicules en Alternance</h4>
              <p className="text-on-surface-variant text-sm line-clamp-2">Tu es passionné(e) par l&apos;automobile, la mécanique, la technologie ? Le BTS MV te forme à un métier concret et recherché.</p>
            </div>
            {/* News Item 3 - Taxe d'apprentissage */}
            <div className="group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-surface-container">
                <Image
                  alt="Taxe d&apos;apprentissage 2026"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  fill
                  src="https://kimi-web-img.moonshot.cn/prod-data/online-image/search-upload/7c60d05884dd700cf82eefe294f786fe.png"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Entreprises</span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="text-xs text-on-surface-variant font-medium">À la une</span>
              </div>
              <h4 className="text-xl font-headline font-bold text-primary mb-3 leading-snug group-hover:text-secondary transition-colors">Taxe d&apos;apprentissage 2026</h4>
              <p className="text-on-surface-variant text-sm line-clamp-2">Informations à destination des entreprises. SIRET: 199 106 337 000 17 - UAI: 0912142</p>
            </div>
          </div>
        </section>

        {/* Simulateurs BAC Section */}
        <section className="py-12">
          <div className="flex justify-between items-end mb-10">
            <div className="max-w-xl">
              <h2 className="text-4xl font-headline font-extrabold text-primary mb-4 tracking-tight">Simulateurs BAC</h2>
              <p className="text-on-surface-variant font-medium">Calculez votre moyenne au baccalauréat en saisissant vos notes de terminale et de première.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Simulateur STI2D */}
            <a className="group bg-surface-container-low p-8 rounded-3xl flex items-center gap-6 hover:bg-surface-container-high transition-all cursor-pointer" href="#">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
                <span className="material-symbols-outlined text-3xl">calculate</span>
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold text-primary mb-2 group-hover:text-secondary transition-colors">Simulateur bac STI2D</h3>
                <p className="text-on-surface-variant text-sm">Simulez votre résultat au bac STI2D avec vos bulletins de terminale et de première.</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform ml-auto">arrow_forward</span>
            </a>
            {/* Simulateur Général */}
            <a className="group bg-surface-container-low p-8 rounded-3xl flex items-center gap-6 hover:bg-surface-container-high transition-all cursor-pointer" href="#">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-lg">
                <span className="material-symbols-outlined text-3xl">school</span>
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold text-primary mb-2 group-hover:text-secondary transition-colors">Simulateur BAC Général</h3>
                <p className="text-on-surface-variant text-sm">Simulez votre résultat au bac général avec vos bulletins de terminale et de première.</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform ml-auto">arrow_forward</span>
            </a>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12">
          <div className="bg-primary-container rounded-[2rem] p-12 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-headline font-black text-white mb-6">Rejoignez l&apos;élite de la mobilité</h2>
              <p className="text-on-primary-container text-lg max-w-2xl mx-auto mb-10">Inscriptions ouvertes pour la rentrée prochaine. Construisons ensemble votre parcours professionnel.</p>
              <button className="bg-secondary text-on-secondary px-10 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all active:scale-95">
                Dossier d&apos;inscription
              </button>
            </div>
            {/* Abstract Engine Decoration */}
            <span className="material-symbols-outlined absolute -top-10 -left-10 text-[15rem] text-white/5 rotate-12">settings</span>
            <span className="material-symbols-outlined absolute -bottom-10 -right-10 text-[15rem] text-white/5 -rotate-12">local_shipping</span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
