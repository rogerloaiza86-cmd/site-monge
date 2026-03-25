import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-black w-full pt-16 pb-8 px-8 mt-20 border-t border-slate-800">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <div className="relative mb-6 h-10 w-48">
            <Image
              alt="LPO Monge Logo"
              className="object-contain object-left"
              fill
              src="/logo.png"
            />
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 font-body">
            L&apos;excellence au service de l&apos;industrie, de l&apos;automobile et de la logistique durable.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-amber-500 transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">social_leaderboard</span>
            </a>
            <a
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-amber-500 transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
          </div>
        </div>
        <div>
          <h5 className="text-amber-500 dark:text-amber-400 font-bold mb-6 text-sm uppercase tracking-widest">
            Navigation
          </h5>
          <ul className="space-y-4">
            <li>
              <Link
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="/"
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="#"
              >
                Les Formations
              </Link>
            </li>
            <li>
              <Link
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="/vie-au-lycee"
              >
                Vie au Lycée
              </Link>
            </li>
            <li>
              <Link
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="#"
              >
                Orientation
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-amber-500 dark:text-amber-400 font-bold mb-6 text-sm uppercase tracking-widest">
            Informations
          </h5>
          <ul className="space-y-4">
            <li>
              <a
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="#"
              >
                Accessibilité
              </a>
            </li>
            <li>
              <a
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="#"
              >
                Données Personnelles
              </a>
            </li>
            <li>
              <a
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="#"
              >
                Plan du Site
              </a>
            </li>
            <li>
              <a
                className="text-slate-400 hover:text-amber-400 transition-colors text-sm hover:underline decoration-amber-500 underline-offset-4"
                href="#"
              >
                Mentions Légales
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-amber-500 dark:text-amber-400 font-bold mb-6 text-sm uppercase tracking-widest">
            Contact
          </h5>
          <p className="text-slate-400 text-sm mb-2">123 Avenue de l&apos;Excellence</p>
          <p className="text-slate-400 text-sm mb-6">75000 Ville — France</p>
          <a
            className="text-white font-semibold hover:text-amber-400 transition-colors text-sm flex items-center gap-2"
            href="mailto:contact@lpo-monge.fr"
          >
            <span className="material-symbols-outlined text-sm">mail</span>
            contact@lpo-monge.fr
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 text-xs font-body">
          © 2024 Lycée Polyvalent Gaspard Monge - UAI: 0912142A - Tous droits réservés.
        </p>
        <div className="flex gap-6">
          <span className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">
            Éducation Nationale
          </span>
          <span className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">
            Région Académique
          </span>
        </div>
      </div>
    </footer>
  );
}
