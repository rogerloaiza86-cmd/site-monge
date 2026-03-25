import Link from "next/link";
import Image from "next/image";

export default function SideNavBar() {
  return (
    <aside className="h-full w-64 fixed left-0 top-0 hidden lg:flex flex-col bg-slate-50 dark:bg-slate-950 p-4 gap-2 border-r border-slate-200 dark:border-slate-800 z-40 pt-24">
      <div className="mb-8 px-2">
        <Image
          alt="LPO Monge Logo"
          className="w-full h-auto max-h-24 object-contain mb-2"
          src="/logo.png"
          width={200}
          height={96}
        />
        <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">
          L&apos;Excellence Académique
        </p>
      </div>
      <nav className="flex flex-col gap-1">
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="/"
        >
          <span className="material-symbols-outlined">home</span> Accueil
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="#"
        >
          <span className="material-symbols-outlined">school</span> Le Lycée
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="#"
        >
          <span className="material-symbols-outlined">settings_input_component</span> Formations
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="/vie-au-lycee"
        >
          <span className="material-symbols-outlined">groups</span> Vie au Lycée
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="#"
        >
          <span className="material-symbols-outlined">description</span> Scolarité
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="#"
        >
          <span className="material-symbols-outlined">explore</span> Orientation
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="/partenaires"
        >
          <span className="material-symbols-outlined">handshake</span> Partenaires
        </Link>
        <Link
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 rounded-xl font-medium text-sm"
          href="#"
        >
          <span className="material-symbols-outlined">mail</span> Contact
        </Link>
      </nav>
      <div className="mt-auto p-4 bg-primary text-white rounded-2xl">
        <p className="text-xs font-bold mb-2 uppercase tracking-tighter">Événement</p>
        <p className="text-sm font-semibold leading-tight mb-3">Journée Portes Ouvertes</p>
        <button className="w-full py-2 bg-secondary text-on-secondary rounded-lg text-xs font-bold uppercase tracking-widest">
          Voir plus
        </button>
      </div>
    </aside>
  );
}
