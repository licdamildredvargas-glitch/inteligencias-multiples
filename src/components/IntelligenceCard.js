import Link from "next/link";
import { IntelligenceIcon, IconArrowRight } from "./Icons";

export default function IntelligenceCard({ intel, index }) {
    return (
        <Link href={`/inteligencias/${intel.slug}`}>
            <div
                className="card group cursor-pointer relative overflow-hidden"
                style={{ animationDelay: `${index * 0.08}s` }}
            >
                {/* Barra superior de color */}
                <div
                    className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: intel.color }}
                ></div>

                {/* Contenido */}
                <div className="pt-3">
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: intel.colorLight }}
                    >
                        <IntelligenceIcon
                            id={intel.id}
                            size={22}
                            className="transition-colors"
                            style={{ color: intel.color }}
                        />
                    </div>
                    <h3
                        className="text-lg font-bold mb-2 transition-colors duration-200"
                        style={{ color: intel.color }}
                    >
                        {intel.nombre}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed line-clamp-3">
                        {intel.descripcionCorta}
                    </p>

                    {/* Arrow */}
                    <div
                        className="flex items-center gap-1.5 mt-4 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-8px] group-hover:translate-x-0"
                        style={{ color: intel.color }}
                    >
                        Conocer más
                        <IconArrowRight size={14} />
                    </div>
                </div>
            </div>
        </Link>
    );
}
