import Link from "next/link";
import { inteligencias } from "@/data/inteligencias";
import { IntelligenceIcon, IconChevronRight, IconArrowRight } from "@/components/Icons";

export const metadata = {
    title: "Las 8 Inteligencias Múltiples | Inteligencias Múltiples",
    description:
        "Explora en detalle cada una de las 8 inteligencias múltiples propuestas por Howard Gardner: lingüística, lógico-matemática, musical, visual-espacial, cinestésica-corporal, interpersonal, intrapersonal y naturalista.",
};

export default function InteligenciasPage() {
    return (
        <>
            {/* Header */}
            <section className="bg-primary pt-28 md:pt-32 pb-12 md:pb-16">
                <div className="container-custom">
                    <div className="max-w-3xl">
                        <span className="badge bg-white/10 text-neutral-300 mb-4">
                            Las 8 Inteligencias
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                            Conoce cada Inteligencia
                        </h1>
                        <p className="text-base md:text-lg text-neutral-300 leading-relaxed">
                            Howard Gardner identificó ocho tipos de inteligencia que todos
                            poseemos en diferentes grados. Explora cada una y descubre sus
                            características únicas.
                        </p>
                    </div>
                </div>
            </section>

            {/* Listado */}
            <section className="section">
                <div className="container-custom">
                    <div className="space-y-4 md:space-y-6">
                        {inteligencias.map((intel) => (
                            <Link key={intel.id} href={`/inteligencias/${intel.slug}`}>
                                <div className="card group cursor-pointer flex flex-col md:flex-row items-start gap-4 md:gap-6 relative overflow-hidden mb-2">
                                    {/* Barra lateral de color */}
                                    <div
                                        className="hidden md:block absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 group-hover:w-1.5"
                                        style={{ backgroundColor: intel.color }}
                                    ></div>

                                    {/* Barra superior mobile */}
                                    <div
                                        className="md:hidden absolute left-0 right-0 top-0 h-1"
                                        style={{ backgroundColor: intel.color }}
                                    ></div>

                                    {/* Icono */}
                                    <div
                                        className="md:ml-4 flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mt-1 md:mt-0"
                                        style={{ backgroundColor: intel.colorLight }}
                                    >
                                        <IntelligenceIcon
                                            id={intel.id}
                                            size={26}
                                            style={{ color: intel.color }}
                                        />
                                    </div>

                                    {/* Contenido */}
                                    <div className="flex-1 min-w-0">
                                        <h2
                                            className="text-lg md:text-xl font-bold mb-2"
                                            style={{ color: intel.color }}
                                        >
                                            {intel.nombre}
                                        </h2>
                                        <p className="text-sm md:text-base text-neutral-500 leading-relaxed mb-3 md:mb-4">
                                            {intel.descripcion.substring(0, 180)}...
                                        </p>

                                        {/* Tags preview */}
                                        {(() => {
                                            const tags = intel.fortalezas || intel.caracteristicas || [];
                                            return (
                                                <div className="flex flex-wrap gap-1.5 md:gap-2">
                                                    {tags.slice(0, 2).map((item, j) => (
                                                        <span
                                                            key={j}
                                                            className="inline-flex items-center px-2.5 md:px-3 py-1 rounded-full text-[11px] md:text-xs font-medium"
                                                            style={{
                                                                backgroundColor: intel.colorLight,
                                                                color: intel.color,
                                                            }}
                                                        >
                                                            {item}
                                                        </span>
                                                    ))}
                                                    {tags.length > 2 && (
                                                        <>
                                                            <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                                                                style={{
                                                                    backgroundColor: intel.colorLight,
                                                                    color: intel.color,
                                                                }}
                                                            >
                                                                {tags[2]}
                                                            </span>
                                                            <span className="inline-flex items-center text-xs text-neutral-400 font-medium">
                                                                +{tags.length - 2} más
                                                            </span>
                                                        </>
                                                    )}
                                                </div>
                                            );
                                        })()}
                                    </div>

                                    {/* Arrow */}
                                    <div className="hidden md:flex items-center self-center">
                                        <IconChevronRight
                                            size={20}
                                            className="text-neutral-300 group-hover:text-neutral-500 transition-all duration-300 group-hover:translate-x-1"
                                        />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-16 md:pb-20">
                <div className="container-custom text-center">
                    <p className="text-base md:text-lg text-neutral-500 mb-6">
                        ¿Ya conoces las 8 inteligencias? Descubre cuál es tu perfil
                    </p>
                    <Link
                        href="/test"
                        className="btn-accent !text-sm md:!text-base !py-3.5 md:!py-4 !px-8 md:!px-10"
                    >
                        Realizar el Test
                        <IconArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </>
    );
}
