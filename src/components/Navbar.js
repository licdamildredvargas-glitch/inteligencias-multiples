"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconBrain, IconMenu, IconX, IconChevronDown } from "./Icons";
import { inteligencias } from "@/data/inteligencias";
import { IntelligenceIcon } from "./Icons";

const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/inteligencias", label: "Las 8 Inteligencias", hasDropdown: true },
    { href: "/test", label: "Realizar Test" },
    { href: "/acerca-de", label: "Acerca de" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Cerrar menú al cambiar de ruta
    useEffect(() => {
        setIsOpen(false);
        setDropdownOpen(false);
    }, [pathname]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
                    ? "bg-white/98 shadow-[0_1px_3px_rgba(0,0,0,0.08)] backdrop-blur-md"
                    : "bg-white/95 backdrop-blur-sm"
                }`}
        >
            <nav className="container-custom">
                <div className="flex items-center justify-between h-[68px] md:h-[72px]">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                            <IconBrain size={20} className="text-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[15px] font-bold text-primary leading-tight tracking-tight">
                                Inteligencias
                            </span>
                            <span className="text-[10px] font-semibold text-accent uppercase tracking-[0.15em] leading-tight">
                                Múltiples
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive =
                                pathname === link.href ||
                                (link.href !== "/" && pathname.startsWith(link.href));

                            if (link.hasDropdown) {
                                return (
                                    <div
                                        key={link.href}
                                        className="relative"
                                        onMouseEnter={() => setDropdownOpen(true)}
                                        onMouseLeave={() => setDropdownOpen(false)}
                                    >
                                        <Link
                                            href={link.href}
                                            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                        ${isActive
                                                    ? "text-primary bg-neutral-100"
                                                    : "text-neutral-500 hover:text-primary hover:bg-neutral-50"
                                                }`}
                                        >
                                            {link.label}
                                            <IconChevronDown
                                                size={14}
                                                className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </Link>

                                        {/* Dropdown - pt-2 acts as invisible bridge to prevent hover gap */}
                                        {dropdownOpen && (
                                            <div className="absolute top-full left-0 pt-2 w-72">
                                                <div className="bg-white rounded-xl border border-neutral-200 shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-2 animate-fade-in">
                                                    {inteligencias.map((intel) => (
                                                        <Link
                                                            key={intel.id}
                                                            href={`/inteligencias/${intel.slug}`}
                                                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-50 transition-colors group/item"
                                                        >
                                                            <div
                                                                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                                                style={{ backgroundColor: intel.colorLight }}
                                                            >
                                                                <IntelligenceIcon
                                                                    id={intel.id}
                                                                    size={16}
                                                                    className="transition-colors"
                                                                    style={{ color: intel.color }}
                                                                />
                                                            </div>
                                                            <div className="min-w-0">
                                                                <span
                                                                    className="text-sm font-medium block leading-tight"
                                                                    style={{ color: intel.color }}
                                                                >
                                                                    {intel.nombre}
                                                                </span>
                                                                <span className="text-xs text-neutral-400 leading-tight truncate block">
                                                                    {intel.descripcionCorta.substring(0, 45)}...
                                                                </span>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                    <div className="border-t border-neutral-100 mt-1 pt-1">
                                                        <Link
                                                            href="/inteligencias"
                                                            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/5 transition-colors"
                                                        >
                                                            Ver todas las inteligencias
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                                            ? "text-primary bg-neutral-100"
                                            : "text-neutral-500 hover:text-primary hover:bg-neutral-50"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link
                            href="/test"
                            className="ml-3 btn-accent !py-2.5 !px-5 !text-sm !rounded-lg"
                        >
                            Descubre tu Inteligencia
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors"
                        aria-label="Menú de navegación"
                    >
                        {isOpen ? <IconX size={22} /> : <IconMenu size={22} />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {isOpen && (
                    <div className="lg:hidden py-4 border-t border-neutral-100 animate-fade-in max-h-[calc(100vh-72px)] overflow-y-auto">
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => {
                                const isActive =
                                    pathname === link.href ||
                                    (link.href !== "/" && pathname.startsWith(link.href));

                                if (link.hasDropdown) {
                                    return (
                                        <div key={link.href}>
                                            <button
                                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer
                          ${isActive
                                                        ? "text-primary bg-neutral-100"
                                                        : "text-neutral-500 hover:text-primary hover:bg-neutral-50"
                                                    }`}
                                            >
                                                {link.label}
                                                <IconChevronDown
                                                    size={16}
                                                    className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                                                        }`}
                                                />
                                            </button>
                                            {dropdownOpen && (
                                                <div className="ml-4 mt-1 space-y-0.5 animate-fade-in">
                                                    {inteligencias.map((intel) => (
                                                        <Link
                                                            key={intel.id}
                                                            href={`/inteligencias/${intel.slug}`}
                                                            onClick={() => setIsOpen(false)}
                                                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-50 transition-colors"
                                                        >
                                                            <div
                                                                className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                                                                style={{ backgroundColor: intel.colorLight }}
                                                            >
                                                                <IntelligenceIcon
                                                                    id={intel.id}
                                                                    size={14}
                                                                    style={{ color: intel.color }}
                                                                />
                                                            </div>
                                                            <span
                                                                className="text-sm font-medium"
                                                                style={{ color: intel.color }}
                                                            >
                                                                {intel.nombre}
                                                            </span>
                                                        </Link>
                                                    ))}
                                                    <Link
                                                        href="/inteligencias"
                                                        onClick={() => setIsOpen(false)}
                                                        className="block px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg"
                                                    >
                                                        Ver todas →
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    );
                                }

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors
                      ${isActive
                                                ? "text-primary bg-neutral-100"
                                                : "text-neutral-500 hover:text-primary hover:bg-neutral-50"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                            <Link
                                href="/test"
                                onClick={() => setIsOpen(false)}
                                className="mt-2 btn-accent !text-sm text-center !rounded-lg"
                            >
                                Descubre tu Inteligencia
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
