import Link from "next/link";
import { notFound } from "next/navigation";
import { inteligencias } from "@/data/inteligencias";
import {
    IntelligenceIcon,
    IconCheck,
    IconChevronRight,
    IconChevronLeft,
    IconArrowRight,
    IconStar,
    IconTarget,
    IconLightbulb,
    IconBook,
    IconFlask,
    IconPencil,
    IconCompass,
    IconClipboard,
    IconDownload,
} from "@/components/Icons";

const PDF_FICHAS_URL = "/FICHAS DIDÁCTICAS PARA DESARROLLAR LAS INTELIGENCIAS MÚLTIPLES.pdf";

export async function generateStaticParams() {
    return inteligencias.map((intel) => ({
        slug: intel.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const intel = inteligencias.find((i) => i.slug === slug);
    if (!intel) return {};

    return {
        title: `Inteligencia ${intel.nombre} | Inteligencias Múltiples`,
        description: intel.descripcion.substring(0, 160),
    };
}

// Icons for activity categories
const categoryIcons = [
    <IconPencil key="p" size={18} />,
    <IconCompass key="c" size={18} />,
    <IconBook key="b" size={18} />,
    <IconLightbulb key="l" size={18} />,
    <IconFlask key="f" size={18} />,
    <IconTarget key="t" size={18} />,
];

export default async function InteligenciaDetailPage({ params }) {
    const { slug } = await params;
    const intel = inteligencias.find((i) => i.slug === slug);

    if (!intel) {
        notFound();
    }

    const currentIndex = inteligencias.findIndex((i) => i.slug === slug);
    const prevIntel = currentIndex > 0 ? inteligencias[currentIndex - 1] : null;
    const nextIntel =
        currentIndex < inteligencias.length - 1
            ? inteligencias[currentIndex + 1]
            : null;

    // Check if this intelligence uses the new data structure
    const isNewFormat = !!intel.fortalezas;

    return (
        <>
            {/* Header */}
            <section className="bg-primary pt-28 md:pt-32 pb-12 md:pb-16 relative overflow-hidden">
                <div
                    className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 rounded-full opacity-5 -translate-y-1/2 translate-x-1/2"
                    style={{ backgroundColor: intel.color }}
                ></div>

                <div className="container-custom relative z-10">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-neutral-400 mb-6 md:mb-8 flex-wrap">
                        <Link href="/" className="hover:text-white transition-colors">
                            Inicio
                        </Link>
                        <IconChevronRight size={14} />
                        <Link
                            href="/inteligencias"
                            className="hover:text-white transition-colors"
                        >
                            Inteligencias
                        </Link>
                        <IconChevronRight size={14} />
                        <span className="text-neutral-300">{intel.nombre}</span>
                    </nav>

                    <div className="flex items-start gap-4 md:gap-6">
                        <div
                            className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl flex items-center justify-center"
                            style={{ backgroundColor: `${intel.color}20` }}
                        >
                            <IntelligenceIcon
                                id={intel.id}
                                size={32}
                                className="md:hidden"
                                style={{ color: intel.colorLight !== "#ECFDF5" ? intel.colorLight : "#6EE7B7" }}
                            />
                            <IntelligenceIcon
                                id={intel.id}
                                size={40}
                                className="hidden md:block"
                                style={{ color: intel.colorLight !== "#ECFDF5" ? intel.colorLight : "#6EE7B7" }}
                            />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-3">
                                Inteligencia{" "}
                                <span
                                    style={{
                                        color:
                                            intel.color === "#DC2626"
                                                ? "#FCA5A5"
                                                : intel.colorLight !== "#ECFDF5"
                                                    ? intel.colorLight
                                                    : "#6EE7B7",
                                    }}
                                >
                                    {intel.nombre}
                                </span>
                            </h1>
                            {intel.subtitulo && (
                                <p className="text-base md:text-xl text-accent-light font-medium italic mb-2">
                                    &ldquo;{intel.subtitulo}&rdquo;
                                </p>
                            )}
                            <p className="text-sm md:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                                {intel.descripcionCorta}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            {isNewFormat ? (
                <NewFormatContent intel={intel} />
            ) : (
                <LegacyFormatContent intel={intel} />
            )}

            {/* Navigation between intelligences */}
            <section className="pb-12 md:pb-20">
                <div className="container-custom">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 md:gap-4">
                        {prevIntel ? (
                            <Link
                                href={`/inteligencias/${prevIntel.slug}`}
                                className="card flex items-center gap-3 group flex-1 sm:max-w-xs"
                            >
                                <IconChevronLeft
                                    size={18}
                                    className="text-neutral-400 group-hover:text-neutral-600 transition-colors"
                                />
                                <div>
                                    <span className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-wide">
                                        Anterior
                                    </span>
                                    <p className="text-xs md:text-sm font-semibold flex items-center gap-1.5" style={{ color: prevIntel.color }}>
                                        <IntelligenceIcon id={prevIntel.id} size={14} />
                                        {prevIntel.nombre}
                                    </p>
                                </div>
                            </Link>
                        ) : (
                            <div></div>
                        )}

                        {nextIntel ? (
                            <Link
                                href={`/inteligencias/${nextIntel.slug}`}
                                className="card flex items-center gap-3 group flex-1 sm:max-w-xs justify-end text-right"
                            >
                                <div>
                                    <span className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-wide">
                                        Siguiente
                                    </span>
                                    <p className="text-xs md:text-sm font-semibold flex items-center justify-end gap-1.5" style={{ color: nextIntel.color }}>
                                        {nextIntel.nombre}
                                        <IntelligenceIcon id={nextIntel.id} size={14} />
                                    </p>
                                </div>
                                <IconChevronRight
                                    size={18}
                                    className="text-neutral-400 group-hover:text-neutral-600 transition-colors"
                                />
                            </Link>
                        ) : (
                            <div></div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}

/* ============================================
   NEW FORMAT - For intelligences with full data
   ============================================ */

function SectionTitle({ title, color, icon }) {
    return (
        <div className="flex items-center gap-3 mb-4">
            {icon && (
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}15` }}
                >
                    <span style={{ color }}>{icon}</span>
                </div>
            )}
            <div>
                <h2
                    className="text-xl md:text-2xl font-bold"
                    style={{ color }}
                >
                    {title}
                </h2>
                <div
                    className="w-12 h-0.5 mt-1 rounded-full"
                    style={{ backgroundColor: color }}
                ></div>
            </div>
        </div>
    );
}

function NewFormatContent({ intel }) {
    return (
        <section className="section">
            <div className="container-custom">
                <div className="space-y-8 md:space-y-12 max-w-5xl mx-auto">

                    {/* 1. Descripción */}
                    <div className="card">
                        <SectionTitle
                            title="Descripción"
                            color={intel.color}
                            icon={<IconBook size={20} />}
                        />
                        <p className="text-neutral-600 leading-relaxed text-sm md:text-[16px] mb-4">
                            {intel.descripcion}
                        </p>
                        {intel.descripcionExtra && (
                            <div
                                className="p-4 rounded-xl border-l-4 mt-4"
                                style={{
                                    borderLeftColor: intel.color,
                                    backgroundColor: `${intel.color}08`,
                                }}
                            >
                                <p className="text-neutral-600 text-sm md:text-[15px] leading-relaxed italic">
                                    {intel.descripcionExtra}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* 2 & 3. Fortalezas y Habilidades - Side by side on desktop */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Fortalezas */}
                        <div className="card">
                            <SectionTitle
                                title="Fortalezas que se potencian"
                                color={intel.color}
                                icon={<IconStar size={20} />}
                            />
                            <div className="space-y-3">
                                {intel.fortalezas.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors"
                                    >
                                        <div
                                            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
                                            style={{ backgroundColor: intel.colorLight }}
                                        >
                                            <span className="text-xs font-bold" style={{ color: intel.color }}>
                                                {i + 1}
                                            </span>
                                        </div>
                                        <span className="text-neutral-600 text-sm leading-relaxed">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Habilidades */}
                        <div className="card">
                            <SectionTitle
                                title="Habilidades asociadas"
                                color={intel.color}
                                icon={<IconTarget size={20} />}
                            />
                            <div className="space-y-3">
                                {intel.habilidades.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors"
                                    >
                                        <div
                                            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                                            style={{ backgroundColor: intel.colorLight }}
                                        >
                                            <IconCheck
                                                size={12}
                                                style={{ color: intel.color }}
                                            />
                                        </div>
                                        <span className="text-neutral-600 text-sm leading-relaxed">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 4. Mediación Pedagógica */}
                    <div className="card">
                        <SectionTitle
                            title="Propuestas de mediación pedagógica"
                            color={intel.color}
                            icon={<IconLightbulb size={20} />}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                            {/* Rol del Docente */}
                            <div
                                className="p-5 rounded-xl border"
                                style={{
                                    borderColor: `${intel.color}30`,
                                    backgroundColor: `${intel.color}05`,
                                }}
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                                        style={{ backgroundColor: intel.color }}
                                    >
                                        <IconBook size={16} className="text-white" />
                                    </div>
                                    <h3
                                        className="font-bold text-base"
                                        style={{ color: intel.color }}
                                    >
                                        Rol del docente
                                    </h3>
                                </div>
                                <ul className="space-y-2.5">
                                    {intel.mediacion.rolDocente.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2.5">
                                            <div
                                                className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                                style={{ backgroundColor: intel.color }}
                                            ></div>
                                            <span className="text-neutral-600 text-sm leading-relaxed">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Rol del Estudiante */}
                            <div
                                className="p-5 rounded-xl border"
                                style={{
                                    borderColor: `${intel.color}30`,
                                    backgroundColor: `${intel.color}05`,
                                }}
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                                        style={{ backgroundColor: intel.color }}
                                    >
                                        <IconPencil size={16} className="text-white" />
                                    </div>
                                    <h3
                                        className="font-bold text-base"
                                        style={{ color: intel.color }}
                                    >
                                        Rol del estudiante
                                    </h3>
                                </div>
                                <ul className="space-y-2.5">
                                    {intel.mediacion.rolEstudiante.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2.5">
                                            <div
                                                className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                                style={{ backgroundColor: intel.color }}
                                            ></div>
                                            <span className="text-neutral-600 text-sm leading-relaxed">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 5. Actividades Mediadas */}
                    <div className="card">
                        <SectionTitle
                            title="Actividades mediadas"
                            color={intel.color}
                            icon={<IconFlask size={20} />}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                            {intel.actividadesMediadas.map((grupo, gi) => (
                                <div
                                    key={gi}
                                    className="p-4 rounded-xl border border-neutral-100 hover:border-neutral-200 transition-colors"
                                >
                                    <div className="flex items-center gap-2 mb-3">
                                        <span style={{ color: intel.color }}>
                                            {categoryIcons[gi % categoryIcons.length]}
                                        </span>
                                        <h4
                                            className="font-semibold text-sm"
                                            style={{ color: intel.color }}
                                        >
                                            {grupo.categoria}
                                        </h4>
                                    </div>
                                    <ul className="space-y-2">
                                        {grupo.items.map((item, ii) => (
                                            <li key={ii} className="flex items-start gap-2">
                                                <div
                                                    className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                                                    style={{ backgroundColor: intel.color }}
                                                ></div>
                                                <span className="text-neutral-600 text-xs md:text-sm leading-relaxed">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 5.5 Estrategias concretas de mediación en clase */}
                    {intel.estrategias && intel.estrategias.length > 0 && (
                        <div className="card">
                            <SectionTitle
                                title="Estrategias concretas de mediación en clase"
                                color={intel.color}
                                icon={<IconClipboard size={20} />}
                            />
                            <p className="text-neutral-500 text-sm mb-5">
                                Técnicas y dinámicas puntuales que el docente puede aplicar directamente en el aula.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {intel.estrategias.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group"
                                        style={{
                                            borderColor: `${intel.color}25`,
                                            backgroundColor: `${intel.color}06`,
                                        }}
                                    >
                                        <div
                                            className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-sm group-hover:scale-110 transition-transform"
                                            style={{ backgroundColor: intel.color }}
                                        >
                                            {i + 1}
                                        </div>
                                        <span className="text-neutral-700 text-sm leading-relaxed font-medium">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 6 & 7. Herramientas y Recursos - Side by side */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Herramientas */}
                        <div className="card">
                            <SectionTitle
                                title="Herramientas didácticas"
                                color={intel.color}
                                icon={<IconCompass size={20} />}
                            />
                            <ol className="space-y-3">
                                {intel.herramientas.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors"
                                    >
                                        <div
                                            className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                                            style={{ backgroundColor: intel.color }}
                                        >
                                            {i + 1}
                                        </div>
                                        <span className="text-neutral-600 text-sm leading-relaxed">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* Recursos */}
                        <div className="card">
                            <SectionTitle
                                title="Recursos"
                                color={intel.color}
                                icon={<IconBook size={20} />}
                            />
                            <div className="space-y-3">
                                {intel.recursos.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors"
                                    >
                                        <div
                                            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                                            style={{ backgroundColor: intel.colorLight }}
                                        >
                                            <IconCheck
                                                size={12}
                                                style={{ color: intel.color }}
                                            />
                                        </div>
                                        <span className="text-neutral-600 text-sm leading-relaxed">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CTA Test */}
                    <div
                        className="rounded-2xl p-8 md:p-10 text-center"
                        style={{ backgroundColor: intel.color }}
                    >
                        <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                            <IconTarget size={28} className="text-white" />
                        </div>
                        <h3 className="text-white font-bold text-xl md:text-2xl mb-2">
                            ¿Es tu inteligencia dominante?
                        </h3>
                        <p className="text-white/70 text-sm md:text-base mb-6 max-w-md mx-auto">
                            Descubre cuál es tu tipo de inteligencia predominante con nuestro test interactivo.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                href="/test"
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white rounded-xl font-semibold text-sm md:text-base transition-all hover:bg-neutral-50 hover:shadow-lg"
                                style={{ color: intel.color }}
                            >
                                Realizar el Test
                                <IconArrowRight size={18} />
                            </Link>
                            <a
                                href={PDF_FICHAS_URL}
                                download
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/15 border-2 border-white/30 rounded-xl font-semibold text-sm md:text-base text-white transition-all hover:bg-white/25"
                            >
                                <IconDownload size={18} />
                                Descargar Fichas Didácticas
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ============================================
   LEGACY FORMAT - For intelligences still using old data
   ============================================ */

function LegacyFormatContent({ intel }) {
    const activityIcons = [
        <IconBook key="b" size={18} />,
        <IconFlask key="f" size={18} />,
        <IconTarget key="t" size={18} />,
        <IconLightbulb key="l" size={18} />,
        <IconPencil key="p" size={18} />,
        <IconCompass key="c" size={18} />,
    ];

    return (
        <section className="section">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
                    {/* Main Column */}
                    <div className="lg:col-span-2 space-y-6 md:space-y-10">
                        {/* Description */}
                        <div className="card">
                            <h2
                                className="text-xl md:text-2xl font-bold mb-4"
                                style={{ color: intel.color }}
                            >
                                ¿Qué es la Inteligencia {intel.nombre}?
                            </h2>
                            <div
                                className="divider mb-6"
                                style={{ backgroundColor: intel.color }}
                            ></div>
                            <p className="text-neutral-600 leading-relaxed text-sm md:text-[16px]">
                                {intel.descripcion}
                            </p>
                        </div>

                        {/* Characteristics */}
                        <div className="card">
                            <h2
                                className="text-xl md:text-2xl font-bold mb-4"
                                style={{ color: intel.color }}
                            >
                                Características Principales
                            </h2>
                            <div
                                className="divider mb-6"
                                style={{ backgroundColor: intel.color }}
                            ></div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                {intel.caracteristicas.map((car, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors"
                                    >
                                        <div
                                            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                                            style={{ backgroundColor: intel.colorLight }}
                                        >
                                            <IconCheck
                                                size={12}
                                                style={{ color: intel.color }}
                                            />
                                        </div>
                                        <span className="text-neutral-600 text-sm leading-relaxed">
                                            {car}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="card">
                            <h2
                                className="text-xl md:text-2xl font-bold mb-4"
                                style={{ color: intel.color }}
                            >
                                Actividades Recomendadas
                            </h2>
                            <div
                                className="divider mb-6"
                                style={{ backgroundColor: intel.color }}
                            ></div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {intel.actividades.map((act, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-3 p-3 md:p-4 rounded-xl border border-neutral-100 hover:border-neutral-200 transition-colors"
                                        style={{ backgroundColor: intel.colorLight + "40" }}
                                    >
                                        <span style={{ color: intel.color }}>
                                            {activityIcons[i % activityIcons.length]}
                                        </span>
                                        <span className="text-xs md:text-sm font-medium text-neutral-700">
                                            {act}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-4 md:space-y-6">
                        {/* Card Destaca */}
                        <div
                            className="card border-t-4"
                            style={{ borderTopColor: intel.color }}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <IconStar size={18} style={{ color: intel.color }} />
                                <h3
                                    className="font-bold text-lg"
                                    style={{ color: intel.color }}
                                >
                                    Destaca en...
                                </h3>
                            </div>
                            <p className="text-sm text-neutral-600 leading-relaxed">
                                {intel.destaca}
                            </p>
                        </div>

                        {/* Card Le Gusta */}
                        <div
                            className="card border-t-4"
                            style={{ borderTopColor: intel.color }}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <IconTarget size={18} style={{ color: intel.color }} />
                                <h3
                                    className="font-bold text-lg"
                                    style={{ color: intel.color }}
                                >
                                    Le gusta...
                                </h3>
                            </div>
                            <p className="text-sm text-neutral-600 leading-relaxed">
                                {intel.leGusta}
                            </p>
                        </div>

                        {/* Card Recomendaciones */}
                        <div
                            className="card border-t-4"
                            style={{ borderTopColor: intel.color }}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <IconLightbulb size={18} style={{ color: intel.color }} />
                                <h3
                                    className="font-bold text-lg"
                                    style={{ color: intel.color }}
                                >
                                    Recomendaciones
                                </h3>
                            </div>
                            <p className="text-sm text-neutral-600 leading-relaxed">
                                {intel.recomendaciones}
                            </p>
                        </div>

                        {/* Personajes Famosos */}
                        <div
                            className="card"
                            style={{ backgroundColor: intel.colorLight }}
                        >
                            <h3
                                className="font-bold text-lg mb-4"
                                style={{ color: intel.color }}
                            >
                                Personajes Famosos
                            </h3>
                            <ul className="space-y-3">
                                {intel.personajesFamosos.map((persona, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                                            style={{ backgroundColor: intel.color }}
                                        >
                                            {persona.charAt(0)}
                                        </div>
                                        <span className="text-sm font-medium text-neutral-700">
                                            {persona}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* CTA Test */}
                        <div className="card bg-primary text-center">
                            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-3">
                                <IconTarget size={24} className="text-accent" />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">
                                ¿Es tu inteligencia dominante?
                            </h3>
                            <p className="text-neutral-300 text-sm mb-4">
                                Descúbrelo con nuestro test
                            </p>
                            <Link
                                href="/test"
                                className="btn-accent w-full justify-center !text-sm"
                            >
                                Realizar el Test
                            </Link>
                        </div>

                        {/* CTA Descargar Fichas */}
                        <div className="card border-t-4 text-center" style={{ borderTopColor: '#C9A84C' }}>
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                                <IconDownload size={24} className="text-accent" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-primary">
                                Fichas Didácticas
                            </h3>
                            <p className="text-neutral-500 text-sm mb-4">
                                Descarga material para desarrollar las inteligencias múltiples
                            </p>
                            <a
                                href={PDF_FICHAS_URL}
                                download
                                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-accent/10 text-accent font-semibold text-sm rounded-lg hover:bg-accent/20 transition-all"
                            >
                                <IconDownload size={16} />
                                Descargar PDF
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
