import Link from "next/link";
import Image from "next/image";

export default function TopNavBar() {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 shadow-sm dark:shadow-none">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3 text-2xl font-black text-blue-900 dark:text-white tracking-tighter uppercase font-headline">
          <Image
            alt="LPO Monge Logo"
            className="h-12 w-auto object-contain"
            src="/logo.png"
            width={48}
            height={48}
          />
          <span>LPO Monge</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link
            className="text-blue-700 dark:text-blue-400 border-b-2 border-blue-700 dark:border-blue-400 pb-1 font-headline font-bold tracking-tight"
            href="/"
          >
            Accueil
          </Link>
          <Link
            className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors font-headline font-bold tracking-tight"
            href="/vie-au-lycee"
          >
            Vie au Lycée
          </Link>
          <Link
            className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors font-headline font-bold tracking-tight"
            href="/partenaires"
          >
            Partenaires
          </Link>
          <a
            className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors font-headline font-bold tracking-tight"
            href="https://ent.iledefrance.fr/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ENT
          </a>
          <a
            className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors font-headline font-bold tracking-tight"
            href="#"
          >
            Inscriptions
          </a>
        </nav>
        <button className="bg-secondary text-on-secondary px-6 py-2 rounded-full font-bold hover:opacity-90 transition-all scale-95 duration-200 ease-in-out">
          Contact
        </button>
      </div>
    </header>
  );
}
