import Link from "next/link";
import { inteligencias } from "@/data/inteligencias";
import { IconBrain, IntelligenceIcon } from "./Icons";

export default function Footer() {
    return (
        <footer className="bg-primary text-white">
            {/* Main Footer */}
            <div className="container-custom py-12 md:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                                <IconBrain size={20} className="text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[15px] font-bold text-white leading-tight">
                                    Inteligencias
                                </span>
                                <span className="text-[10px] font-semibold text-accent-light uppercase tracking-[0.15em] leading-tight">
                                    Múltiples
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-neutral-300 leading-relaxed mt-3 max-w-xs">
                            Descubre y potencia tus talentos únicos a través de la teoría de
                            las inteligencias múltiples de Howard Gardner.
                        </p>
                    </div>

                    {/* Navegación */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-300 mb-4">
                            Navegación
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { href: "/", label: "Inicio" },
                                { href: "/inteligencias", label: "Las 8 Inteligencias" },
                                { href: "/test", label: "Realizar Test" },
                                { href: "/acerca-de", label: "Acerca de" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <a
                                    href="/FICHAS DIDÁCTICAS PARA DESARROLLAR LAS INTELIGENCIAS MÚLTIPLES.pdf"
                                    download
                                    className="text-sm text-accent-light hover:text-accent transition-colors flex items-center gap-1.5"
                                >
                                    Descargar Fichas Didácticas
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Inteligencias col 1 */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-300 mb-4">
                            Las Inteligencias
                        </h4>
                        <ul className="space-y-2.5">
                            {inteligencias.slice(0, 4).map((intel) => (
                                <li key={intel.id}>
                                    <Link
                                        href={`/inteligencias/${intel.slug}`}
                                        className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
                                    >
                                        <IntelligenceIcon
                                            id={intel.id}
                                            size={14}
                                            className="opacity-60"
                                        />
                                        {intel.nombre}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Inteligencias col 2 */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-300 mb-4 invisible sm:visible lg:invisible xl:visible">
                            &nbsp;
                        </h4>
                        <ul className="space-y-2.5">
                            {inteligencias.slice(4).map((intel) => (
                                <li key={intel.id}>
                                    <Link
                                        href={`/inteligencias/${intel.slug}`}
                                        className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
                                    >
                                        <IntelligenceIcon
                                            id={intel.id}
                                            size={14}
                                            className="opacity-60"
                                        />
                                        {intel.nombre}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-neutral-400 text-center sm:text-left">
                        © {new Date().getFullYear()} Inteligencias Múltiples. Basado en la
                        teoría de Howard Gardner.
                    </p>
                    <p className="text-xs text-neutral-500">
                        Material con fines educativos
                    </p>
                </div>
            </div>
        </footer>
    );
}
