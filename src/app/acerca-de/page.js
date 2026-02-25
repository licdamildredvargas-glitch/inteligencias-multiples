import Link from "next/link";
import {
    IconArrowRight,
    IconCheck,
    IconPuzzle,
    IconUsers,
    IconTrendingUp,
    IconGlobe,
    IconFlask,
    IconTarget,
    IconCalendar,
    IconGraduation,
    IconBook,
    IconMedal,
    IconAward,
    IconStar,
    IconLightbulb,
    IconBarChart,
    IconCompass,
    IconHeart,
    IconBrain,
} from "@/components/Icons";

export const metadata = {
    title: "Acerca de | Inteligencias Múltiples",
    description:
        "Conoce la teoría de las inteligencias múltiples de Howard Gardner, su historia, evolución y el impacto que ha tenido en la educación moderna.",
};

export default function AcercaDePage() {
    return (
        <>
            {/* Header */}
            <section className="bg-primary pt-28 md:pt-32 pb-12 md:pb-16">
                <div className="container-custom">
                    <div className="max-w-3xl">
                        <span className="badge bg-white/10 text-neutral-300 mb-4">
                            La Teoría
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                            Acerca de las Inteligencias Múltiples
                        </h1>
                        <p className="text-base md:text-lg text-neutral-300 leading-relaxed">
                            Una revolución en nuestra comprensión de la inteligencia humana
                            que ha transformado la educación en todo el mundo.
                        </p>
                    </div>
                </div>
            </section>

            {/* Howard Gardner */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                        <div className="lg:col-span-2">
                            <span className="badge bg-accent/10 text-accent mb-4">
                                El Autor
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold mb-4">Howard Gardner</h2>
                            <div className="divider mb-6"></div>

                            <div className="space-y-4 text-neutral-600 leading-relaxed text-sm md:text-base">
                                <p>
                                    <strong className="text-primary">Howard Earl Gardner</strong>{" "}
                                    (nacido el 11 de julio de 1943) es un psicólogo
                                    estadounidense, profesor de la Universidad de Harvard y
                                    director del Proyecto Zero. Es conocido en el ámbito
                                    científico por su teoría de las inteligencias múltiples, que
                                    cuestiona la visión tradicional de la inteligencia como una
                                    capacidad unitaria.
                                </p>
                                <p>
                                    En 1983, Gardner publicó su obra fundamental{" "}
                                    <em className="text-primary font-medium">
                                        &quot;Frames of Mind: The Theory of Multiple
                                        Intelligences&quot;
                                    </em>{" "}
                                    (Estructuras de la mente: La teoría de las inteligencias
                                    múltiples), donde propuso que la inteligencia no es una
                                    entidad única, sino un conjunto de capacidades relativamente
                                    autónomas.
                                </p>
                                <p>
                                    Gardner ha recibido numerosos premios y reconocimientos por su
                                    trabajo, incluyendo la beca MacArthur (&quot;premio de
                                    genio&quot;) y el Premio Príncipe de Asturias de Ciencias
                                    Sociales en 2011. Su trabajo ha influenciado profundamente la
                                    educación a nivel mundial.
                                </p>
                            </div>
                        </div>

                        {/* Sidebar con datos */}
                        <div className="space-y-6">
                            <div className="card bg-neutral-50 !border-0">
                                <h3 className="font-bold text-primary text-lg mb-4">
                                    Datos Clave
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        {
                                            label: "Nacimiento",
                                            value: "11 de julio de 1943",
                                            icon: <IconCalendar size={18} className="text-primary" />,
                                        },
                                        {
                                            label: "Nacionalidad",
                                            value: "Estadounidense",
                                            icon: <IconGlobe size={18} className="text-primary" />,
                                        },
                                        {
                                            label: "Institución",
                                            value: "Universidad de Harvard",
                                            icon: <IconGraduation size={18} className="text-primary" />,
                                        },
                                        {
                                            label: "Obra principal",
                                            value: "Frames of Mind (1983)",
                                            icon: <IconBook size={18} className="text-primary" />,
                                        },
                                        {
                                            label: "Proyecto",
                                            value: "Proyecto Zero",
                                            icon: <IconFlask size={18} className="text-primary" />,
                                        },
                                        {
                                            label: "Premio",
                                            value: "Príncipe de Asturias 2011",
                                            icon: <IconMedal size={18} className="text-primary" />,
                                        },
                                    ].map((dato, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center">
                                                {dato.icon}
                                            </div>
                                            <div>
                                                <span className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-wide font-semibold">
                                                    {dato.label}
                                                </span>
                                                <p className="text-xs md:text-sm font-medium text-neutral-700">
                                                    {dato.value}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* La Teoría */}
            <section className="section bg-neutral-50">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
                        <span className="badge bg-primary/10 text-primary mb-4">
                            Fundamentos
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">La Teoría</h2>
                        <div className="divider mx-auto mb-6"></div>
                        <p className="text-neutral-600 text-base md:text-lg leading-relaxed">
                            La teoría de las inteligencias múltiples propone que la
                            inteligencia humana no es una capacidad general única, sino un
                            conjunto de capacidades específicas que pueden desarrollarse de
                            forma independiente.
                        </p>
                    </div>

                    {/* Principios */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
                        {[
                            {
                                icon: <IconPuzzle size={28} className="text-primary" />,
                                title: "Inteligencias Independientes",
                                desc: "Cada inteligencia funciona de manera relativamente autónoma. Una persona puede tener un alto nivel en una inteligencia y un nivel menor en otra.",
                            },
                            {
                                icon: <IconUsers size={28} className="text-primary" />,
                                title: "Interacción entre Inteligencias",
                                desc: "Aunque son independientes, las inteligencias interactúan y trabajan juntas en las actividades complejas de la vida cotidiana.",
                            },
                            {
                                icon: <IconTrendingUp size={28} className="text-primary" />,
                                title: "Desarrollo y Crecimiento",
                                desc: "Las inteligencias pueden desarrollarse y fortalecerse a lo largo de toda la vida mediante la educación, la práctica y las experiencias.",
                            },
                            {
                                icon: <IconGlobe size={28} className="text-primary" />,
                                title: "Universalidad Cultural",
                                desc: "Todas las culturas humanas manifiestan las ocho inteligencias, aunque el grado en que se valoran puede variar según el contexto cultural.",
                            },
                            {
                                icon: <IconFlask size={28} className="text-primary" />,
                                title: "Base Neurológica",
                                desc: "Cada inteligencia tiene su base en áreas específicas del cerebro, lo que ha sido demostrado mediante estudios de lesiones cerebrales y neuroimagen.",
                            },
                            {
                                icon: <IconTarget size={28} className="text-primary" />,
                                title: "Aplicación Práctica",
                                desc: "La teoría ha transformado la educación al proponer que se debe enseñar respetando los diferentes perfiles de inteligencia de los estudiantes.",
                            },
                        ].map((principio, i) => (
                            <div key={i} className="card">
                                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-3">
                                    {principio.icon}
                                </div>
                                <h3 className="text-base md:text-lg font-bold text-primary mb-2">
                                    {principio.title}
                                </h3>
                                <p className="text-xs md:text-sm text-neutral-500 leading-relaxed">
                                    {principio.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Línea del tiempo */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
                        <span className="badge bg-accent/10 text-accent mb-4">
                            Evolución
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Historia y Evolución</h2>
                        <div className="divider mx-auto mb-6"></div>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        <div className="space-y-6 md:space-y-8">
                            {[
                                {
                                    year: "1983",
                                    title: 'Publicación de "Frames of Mind"',
                                    desc: "Gardner presenta su teoría original con 7 inteligencias: lingüística, lógico-matemática, musical, espacial, corporal-kinestésica, interpersonal e intrapersonal.",
                                    icon: <IconBook size={14} className="text-white" />,
                                },
                                {
                                    year: "1995",
                                    title: "Se añade la Inteligencia Naturalista",
                                    desc: "Gardner incorpora la octava inteligencia, reconociendo la capacidad de reconocer y clasificar elementos de la naturaleza.",
                                    icon: <IconStar size={14} className="text-white" />,
                                },
                                {
                                    year: "1999",
                                    title: '"Intelligence Reframed"',
                                    desc: "Gardner publica una revisión de su teoría, considerando la posible existencia de una inteligencia existencial.",
                                    icon: <IconLightbulb size={14} className="text-white" />,
                                },
                                {
                                    year: "2006",
                                    title: '"Multiple Intelligences: New Horizons"',
                                    desc: "Actualización de la teoría con nuevas evidencias y aplicaciones prácticas en la educación.",
                                    icon: <IconBarChart size={14} className="text-white" />,
                                },
                                {
                                    year: "2011",
                                    title: "Premio Príncipe de Asturias",
                                    desc: "Gardner recibe el Premio Príncipe de Asturias de Ciencias Sociales por su contribución a la psicología y la educación.",
                                    icon: <IconAward size={14} className="text-white" />,
                                },
                                {
                                    year: "Hoy",
                                    title: "Impacto Global",
                                    desc: "La teoría es utilizada en sistemas educativos de todo el mundo para diseñar currículos más inclusivos y personalizados.",
                                    icon: <IconGlobe size={14} className="text-white" />,
                                },
                            ].map((evento, i) => (
                                <div key={i} className="flex gap-4 md:gap-6 items-start">
                                    <div className="flex-shrink-0 w-16 md:w-20 text-right pt-1">
                                        <span className="text-xs md:text-sm font-bold text-accent">
                                            {evento.year}
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                                            {evento.icon}
                                        </div>
                                        {i < 5 && (
                                            <div className="w-px h-full min-h-12 md:min-h-16 bg-neutral-200"></div>
                                        )}
                                    </div>
                                    <div className="flex-1 pb-2">
                                        <h4 className="font-bold text-primary mb-1 text-sm md:text-base">
                                            {evento.title}
                                        </h4>
                                        <p className="text-xs md:text-sm text-neutral-500 leading-relaxed">
                                            {evento.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Importancia en la Educación */}
            <section className="section bg-neutral-50">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-8 md:mb-12">
                            <span className="badge bg-primary/10 text-primary mb-4">
                                Impacto
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold mb-4">
                                Importancia en la Educación
                            </h2>
                            <div className="divider mx-auto mb-6"></div>
                        </div>

                        <div className="card">
                            <div className="space-y-5 md:space-y-6 text-neutral-600 leading-relaxed text-sm md:text-base">
                                <p>
                                    La teoría de las inteligencias múltiples ha tenido un impacto
                                    profundo en la educación moderna. Su principal contribución es
                                    el reconocimiento de que{" "}
                                    <strong className="text-primary">
                                        cada estudiante aprende de manera diferente
                                    </strong>{" "}
                                    y que el sistema educativo debe adaptarse a estas diferencias.
                                </p>
                                <p>
                                    En lugar de evaluar a todos los estudiantes con los mismos
                                    criterios, la teoría propone que debemos identificar las
                                    fortalezas individuales y diseñar estrategias de enseñanza que
                                    las aprovechen. Esto no significa abandonar las áreas débiles,
                                    sino utilizarlas como puente para el aprendizaje.
                                </p>
                                <p>
                                    Algunos beneficios de aplicar esta teoría en la educación
                                    incluyen:
                                </p>
                                <ul className="space-y-3 ml-2 md:ml-4">
                                    {[
                                        "Mayor motivación y participación de los estudiantes",
                                        "Mejor autoestima al reconocer las fortalezas propias",
                                        "Desarrollo de habilidades diversas y complementarias",
                                        "Evaluación más justa y comprensiva del rendimiento",
                                        "Creación de ambientes de aprendizaje más inclusivos",
                                        "Preparación para un mundo que valora la diversidad de talentos",
                                    ].map((beneficio, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                                                <IconCheck size={11} className="text-accent" />
                                            </div>
                                            <span className="text-xs md:text-sm">{beneficio}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section bg-white">
                <div className="container-custom text-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-5">
                        <IconBrain size={28} className="text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                        ¿Listo para descubrir tu perfil?
                    </h2>
                    <p className="text-neutral-500 text-base md:text-lg mb-6 md:mb-8 max-w-xl mx-auto">
                        Ahora que conoces la teoría, realiza nuestro test y descubre cuáles
                        son tus inteligencias dominantes.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
                        <Link href="/test" className="btn-accent !text-sm md:!text-base !py-3.5 md:!py-4 !px-8 md:!px-10">
                            Realizar el Test
                            <IconArrowRight size={18} />
                        </Link>
                        <Link href="/inteligencias" className="btn-secondary">
                            Explorar las inteligencias
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
