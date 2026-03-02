"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
    inteligencias,
    preguntasTest,
    opcionesRespuesta,
} from "@/data/inteligencias";
import {
    IntelligenceIcon,
    IconArrowRight,
    IconArrowLeft,
    IconClipboard,
    IconCheck,
    IconChevronDown,
    IconTarget,
    IconClock,
    IconLock,
    IconStar,
    IconLightbulb,
    IconTrophy,
    IconRepeat,
    IconBarChart,
} from "@/components/Icons";

export default function TestClient() {
    const [fase, setFase] = useState("intro"); // intro | test | resultados
    const [preguntaActual, setPreguntaActual] = useState(0);
    const [respuestas, setRespuestas] = useState({});
    const [resultados, setResultados] = useState(null);
    const [inteligenciaExpandida, setInteligenciaExpandida] = useState(null);
    const testRef = useRef(null);

    const totalPreguntas = preguntasTest.length;
    const progreso = Math.round(
        (Object.keys(respuestas).length / totalPreguntas) * 100
    );

    const iniciarTest = () => {
        setFase("test");
        setRespuestas({});
        setPreguntaActual(0);
        setResultados(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const responderPregunta = (preguntaId, valor) => {
        const nuevasRespuestas = { ...respuestas, [preguntaId]: valor };
        setRespuestas(nuevasRespuestas);

        if (preguntaActual < totalPreguntas - 1) {
            setTimeout(() => {
                setPreguntaActual(preguntaActual + 1);
            }, 300);
        }
    };

    const calcularResultados = () => {
        const puntuaciones = {};

        inteligencias.forEach((intel) => {
            puntuaciones[intel.id] = 0;
        });

        preguntasTest.forEach((pregunta) => {
            if (respuestas[pregunta.id] !== undefined) {
                puntuaciones[pregunta.inteligencia] += respuestas[pregunta.id];
            }
        });

        const maxPuntos = 40;
        const resultadosArray = inteligencias.map((intel) => ({
            ...intel,
            puntuacion: puntuaciones[intel.id],
            porcentaje: Math.round((puntuaciones[intel.id] / maxPuntos) * 100),
        }));

        resultadosArray.sort((a, b) => b.porcentaje - a.porcentaje);

        setResultados(resultadosArray);
        setFase("resultados");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const todasRespondidas = Object.keys(respuestas).length === totalPreguntas;
    const pregunta = preguntasTest[preguntaActual];

    const intelActual = inteligencias.find(
        (i) => i.id === pregunta?.inteligencia
    );

    const getNivelTexto = (porcentaje) => {
        if (porcentaje >= 80) return "Muy Alto";
        if (porcentaje >= 60) return "Alto";
        if (porcentaje >= 40) return "Medio";
        if (porcentaje >= 20) return "Bajo";
        return "Muy Bajo";
    };

    // ============ PANTALLA DE INTRODUCCIÓN ============
    if (fase === "intro") {
        return (
            <>
                <section className="bg-primary pt-28 md:pt-32 pb-12 md:pb-16">
                    <div className="container-custom">
                        <div className="max-w-3xl">
                            <span className="badge bg-white/10 text-neutral-300 mb-4">
                                Test Interactivo
                            </span>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                                Test de Inteligencias Múltiples
                            </h1>
                            <p className="text-base md:text-lg text-neutral-300 leading-relaxed">
                                Descubre cuáles son las inteligencias que predominan en ti y
                                conoce tu perfil único de aprendizaje.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="section">
                    <div className="container-custom">
                        <div className="max-w-2xl mx-auto">
                            <div className="card">
                                <div className="text-center mb-8">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-4">
                                        <IconClipboard size={28} className="text-primary" />
                                    </div>
                                    <h2 className="text-xl md:text-2xl font-bold mb-2 text-primary">
                                        Instrucciones
                                    </h2>
                                    <div className="divider mx-auto"></div>
                                </div>

                                <ul className="space-y-3 md:space-y-4 mb-8">
                                    {[
                                        "Este test te permitirá identificar los talentos que facilitan tu aprendizaje.",
                                        "A continuación aparecen criterios relacionados a las 8 inteligencias múltiples de Howard Gardner.",
                                        "No hay límite de tiempo para contestar el test. No te ocupará más de 15 minutos.",
                                        "No hay respuestas correctas o erróneas. Será útil en la medida que seas sincero/a en tus respuestas.",
                                        "Indica hasta qué punto coincides con lo expresado en cada afirmación.",
                                        "Por favor responde a todos los ítems.",
                                        "El test es confidencial y los resultados son solo para ti.",
                                    ].map((instruccion, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                                                <span className="text-xs font-bold text-accent">
                                                    {i + 1}
                                                </span>
                                            </div>
                                            <span className="text-neutral-600 text-sm leading-relaxed">
                                                {instruccion}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Escala */}
                                <div className="bg-neutral-50 rounded-xl p-4 md:p-6 mb-8">
                                    <h3 className="font-semibold text-primary mb-3 text-sm uppercase tracking-wide">
                                        Escala de valoración
                                    </h3>
                                    <div className="space-y-2">
                                        {opcionesRespuesta.map((opcion) => (
                                            <div
                                                key={opcion.valor}
                                                className="flex items-center gap-3"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                                    <span className="text-sm font-bold text-primary">
                                                        {opcion.valor}
                                                    </span>
                                                </div>
                                                <span className="text-sm text-neutral-600">
                                                    {opcion.etiqueta}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="text-center">
                                    <button
                                        onClick={iniciarTest}
                                        className="btn-accent !text-sm md:!text-base !py-3.5 md:!py-4 !px-10 md:!px-12"
                                    >
                                        Iniciar Test
                                        <IconArrowRight size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Info cards */}
                            <div className="grid grid-cols-3 gap-3 md:gap-4 mt-6 md:mt-8">
                                {[
                                    {
                                        icon: <IconClipboard size={20} className="text-primary" />,
                                        label: "80 Preguntas",
                                    },
                                    {
                                        icon: <IconClock size={20} className="text-primary" />,
                                        label: "~15 minutos",
                                    },
                                    {
                                        icon: <IconLock size={20} className="text-primary" />,
                                        label: "Confidencial",
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="card text-center !p-3 md:!p-4">
                                        <div className="flex justify-center mb-1.5">{item.icon}</div>
                                        <span className="text-[10px] md:text-xs font-semibold text-neutral-500">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    }

    // ============ PANTALLA DEL TEST ============
    if (fase === "test") {
        return (
            <section className="min-h-screen bg-neutral-50 pt-24 md:pt-28 pb-8 md:pb-12">
                <div className="container-custom">
                    {/* Barra de progreso */}
                    <div className="max-w-2xl mx-auto mb-6 md:mb-8">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs md:text-sm font-semibold text-primary">
                                Pregunta {preguntaActual + 1} de {totalPreguntas}
                            </span>
                            <span className="text-xs md:text-sm font-semibold text-accent">
                                {progreso}% completado
                            </span>
                        </div>
                        <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-500 ease-out"
                                style={{
                                    width: `${progreso}%`,
                                    backgroundColor: intelActual?.color || "#C8913A",
                                }}
                            ></div>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                            <div
                                className="w-5 h-5 rounded flex items-center justify-center"
                                style={{ backgroundColor: intelActual?.colorLight }}
                            >
                                <IntelligenceIcon
                                    id={intelActual?.id}
                                    size={12}
                                    style={{ color: intelActual?.color }}
                                />
                            </div>
                            <span className="text-xs text-neutral-400">
                                Sección: {intelActual?.nombre}
                            </span>
                        </div>
                    </div>

                    {/* Pregunta */}
                    <div className="max-w-2xl mx-auto" ref={testRef}>
                        <div className="card animate-scale-in" key={preguntaActual}>
                            {/* Número de pregunta */}
                            <div className="flex items-center gap-3 mb-6">
                                <div
                                    className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs md:text-sm"
                                    style={{ backgroundColor: intelActual?.color }}
                                >
                                    {preguntaActual + 1}
                                </div>
                                <div className="flex-1 h-px bg-neutral-100"></div>
                                <div
                                    className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center"
                                    style={{ backgroundColor: intelActual?.colorLight }}
                                >
                                    <IntelligenceIcon
                                        id={intelActual?.id}
                                        size={18}
                                        style={{ color: intelActual?.color }}
                                    />
                                </div>
                            </div>

                            {/* Texto de la pregunta */}
                            <h2 className="text-lg md:text-xl font-semibold text-primary mb-6 md:mb-8 leading-relaxed">
                                {pregunta.texto}
                            </h2>

                            {/* Opciones */}
                            <div className="space-y-2.5 md:space-y-3">
                                {opcionesRespuesta.map((opcion) => {
                                    const isSelected =
                                        respuestas[pregunta.id] === opcion.valor;
                                    return (
                                        <button
                                            key={opcion.valor}
                                            onClick={() =>
                                                responderPregunta(pregunta.id, opcion.valor)
                                            }
                                            className={`w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer
                        ${isSelected
                                                    ? "border-current shadow-sm"
                                                    : "border-neutral-100 hover:border-neutral-200 hover:bg-neutral-50"
                                                }`}
                                            style={
                                                isSelected
                                                    ? {
                                                        backgroundColor: intelActual?.colorLight,
                                                        borderColor: intelActual?.color,
                                                        color: intelActual?.color,
                                                    }
                                                    : {}
                                            }
                                        >
                                            <div
                                                className={`flex-shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center font-bold text-xs md:text-sm transition-colors
                          ${isSelected
                                                        ? "text-white"
                                                        : "bg-neutral-100 text-neutral-500"
                                                    }`}
                                                style={
                                                    isSelected
                                                        ? { backgroundColor: intelActual?.color }
                                                        : {}
                                                }
                                            >
                                                {opcion.valor}
                                            </div>
                                            <span
                                                className={`text-xs md:text-sm font-medium flex-1 ${isSelected ? "" : "text-neutral-600"
                                                    }`}
                                            >
                                                {opcion.etiqueta}
                                            </span>
                                            {isSelected && (
                                                <IconCheck size={18} className="ml-auto flex-shrink-0" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Navegación */}
                        <div className="flex items-center justify-between mt-4 md:mt-6">
                            <button
                                onClick={() =>
                                    setPreguntaActual(Math.max(0, preguntaActual - 1))
                                }
                                disabled={preguntaActual === 0}
                                className="flex items-center gap-2 px-4 md:px-5 py-2.5 text-xs md:text-sm font-medium text-neutral-500 hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors rounded-lg hover:bg-white cursor-pointer"
                            >
                                <IconArrowLeft size={14} />
                                Anterior
                            </button>

                            {preguntaActual < totalPreguntas - 1 ? (
                                <button
                                    onClick={() =>
                                        setPreguntaActual(
                                            Math.min(totalPreguntas - 1, preguntaActual + 1)
                                        )
                                    }
                                    className="flex items-center gap-2 px-4 md:px-5 py-2.5 text-xs md:text-sm font-medium text-neutral-500 hover:text-primary transition-colors rounded-lg hover:bg-white cursor-pointer"
                                >
                                    Siguiente
                                    <IconArrowRight size={14} />
                                </button>
                            ) : (
                                <button
                                    onClick={calcularResultados}
                                    disabled={!todasRespondidas}
                                    className="btn-accent !text-xs md:!text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Ver Resultados
                                    <IconBarChart size={16} />
                                </button>
                            )}
                        </div>

                        {/* Indicador de preguntas rápido */}
                        <div className="mt-6 md:mt-8 flex flex-wrap gap-1 md:gap-1.5 justify-center">
                            {preguntasTest.map((p, i) => {
                                const intel = inteligencias.find(
                                    (intl) => intl.id === p.inteligencia
                                );
                                const respondida = respuestas[p.id] !== undefined;
                                const esActual = i === preguntaActual;
                                return (
                                    <button
                                        key={p.id}
                                        onClick={() => setPreguntaActual(i)}
                                        className={`w-6 h-6 md:w-7 md:h-7 rounded-md text-[10px] md:text-xs font-medium transition-all duration-200 cursor-pointer
                      ${esActual
                                                ? "text-white scale-110 shadow-md"
                                                : respondida
                                                    ? "text-white opacity-70 hover:opacity-100"
                                                    : "bg-neutral-100 text-neutral-400 hover:bg-neutral-200"
                                            }`}
                                        style={
                                            esActual || respondida
                                                ? { backgroundColor: intel?.color }
                                                : {}
                                        }
                                        title={`Pregunta ${i + 1}`}
                                    >
                                        {i + 1}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Botón ver resultados si todas respondidas */}
                        {todasRespondidas && (
                            <div className="text-center mt-6 md:mt-8 animate-fade-in-up">
                                <button
                                    onClick={calcularResultados}
                                    className="btn-accent !text-sm md:!text-base !py-3.5 md:!py-4 !px-10 md:!px-12"
                                >
                                    <IconTrophy size={18} />
                                    Ver mis Resultados
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        );
    }

    // ============ PANTALLA DE RESULTADOS ============
    if (fase === "resultados" && resultados) {
        const dominante = resultados[0];

        return (
            <>
                {/* Header Resultados */}
                <section className="bg-primary pt-28 md:pt-32 pb-12 md:pb-16">
                    <div className="container-custom text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-5 md:mb-6 animate-scale-in">
                            <IconTrophy size={32} className="text-accent" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
                            Tus Resultados
                        </h1>
                        <p className="text-base md:text-lg text-neutral-300 max-w-xl mx-auto animate-fade-in-up delay-100">
                            Tu inteligencia dominante es
                        </p>
                        <div
                            className="inline-flex items-center gap-3 mt-4 px-5 md:px-6 py-3 rounded-xl animate-fade-in-up delay-200"
                            style={{ backgroundColor: `${dominante.color}20` }}
                        >
                            <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: dominante.colorLight }}
                            >
                                <IntelligenceIcon
                                    id={dominante.id}
                                    size={18}
                                    style={{ color: dominante.color }}
                                />
                            </div>
                            <span
                                className="text-xl md:text-2xl font-bold"
                                style={{
                                    color:
                                        dominante.colorLight !== "#ECFDF5"
                                            ? dominante.colorLight
                                            : "#6EE7B7",
                                }}
                            >
                                {dominante.nombre}
                            </span>
                            <span className="text-white font-bold text-base md:text-lg">
                                ({dominante.porcentaje}%)
                            </span>
                        </div>
                    </div>
                </section>

                {/* Gráfico de barras */}
                <section className="section">
                    <div className="container-custom">
                        <div className="max-w-3xl mx-auto">
                            <div className="card mb-6 md:mb-8">
                                <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">
                                    Tu Perfil de Inteligencias
                                </h2>
                                <p className="text-sm md:text-base text-neutral-500 mb-6 md:mb-8">
                                    Haz clic en cada barra para ver más detalles sobre cada
                                    inteligencia.
                                </p>

                                <div className="space-y-3 md:space-y-4">
                                    {resultados.map((result, i) => (
                                        <div key={result.id}>
                                            {/* Barra */}
                                            <button
                                                onClick={() =>
                                                    setInteligenciaExpandida(
                                                        inteligenciaExpandida === result.id
                                                            ? null
                                                            : result.id
                                                    )
                                                }
                                                className="w-full text-left cursor-pointer group"
                                            >
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <div className="flex items-center gap-2">
                                                        <div
                                                            className="w-6 h-6 rounded flex items-center justify-center"
                                                            style={{ backgroundColor: result.colorLight }}
                                                        >
                                                            <IntelligenceIcon
                                                                id={result.id}
                                                                size={13}
                                                                style={{ color: result.color }}
                                                            />
                                                        </div>
                                                        <span className="text-xs md:text-sm font-semibold text-neutral-700">
                                                            {result.nombre}
                                                        </span>
                                                        {i === 0 && (
                                                            <span className="text-[10px] md:text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-semibold">
                                                                Dominante
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-1.5 md:gap-2">
                                                        <span
                                                            className="text-xs md:text-sm font-bold"
                                                            style={{ color: result.color }}
                                                        >
                                                            {result.porcentaje}%
                                                        </span>
                                                        <span className="text-[10px] md:text-xs text-neutral-400 hidden sm:inline">
                                                            ({getNivelTexto(result.porcentaje)})
                                                        </span>
                                                        <IconChevronDown
                                                            size={14}
                                                            className={`text-neutral-400 transition-transform duration-200 ${inteligenciaExpandida === result.id
                                                                ? "rotate-180"
                                                                : ""
                                                                }`}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="w-full h-7 md:h-8 bg-neutral-100 rounded-lg overflow-hidden">
                                                    <div
                                                        className="h-full rounded-lg transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                                                        style={{
                                                            width: `${Math.max(result.porcentaje, 3)}%`,
                                                            backgroundColor: result.color,
                                                        }}
                                                    >
                                                        {result.porcentaje > 15 && (
                                                            <span className="text-[10px] md:text-xs font-bold text-white">
                                                                {result.puntuacion}/40
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </button>

                                            {/* Panel expandido */}
                                            {inteligenciaExpandida === result.id && (
                                                <div
                                                    className="mt-3 p-4 md:p-5 rounded-xl border animate-fade-in"
                                                    style={{
                                                        backgroundColor: result.colorLight,
                                                        borderColor: `${result.color}30`,
                                                    }}
                                                >
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                                                        <div>
                                                            <div className="flex items-center gap-1.5 mb-2">
                                                                <IconStar size={14} style={{ color: result.color }} />
                                                                <h4
                                                                    className="font-bold text-xs md:text-sm"
                                                                    style={{ color: result.color }}
                                                                >
                                                                    Características
                                                                </h4>
                                                            </div>
                                                            <p className="text-xs text-neutral-600 leading-relaxed">
                                                                {result.descripcionCorta}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-1.5 mb-2">
                                                                <IconTarget size={14} style={{ color: result.color }} />
                                                                <h4
                                                                    className="font-bold text-xs md:text-sm"
                                                                    style={{ color: result.color }}
                                                                >
                                                                    {result.fortalezas ? "Fortalezas" : "Destaca en..."}
                                                                </h4>
                                                            </div>
                                                            {result.fortalezas ? (
                                                                <ul className="space-y-1">
                                                                    {result.fortalezas.slice(0, 3).map((f, fi) => (
                                                                        <li key={fi} className="text-xs text-neutral-600 leading-relaxed flex items-start gap-1.5">
                                                                            <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: result.color }}></span>
                                                                            {f}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : (
                                                                <p className="text-xs text-neutral-600 leading-relaxed">
                                                                    {result.destaca}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-1.5 mb-2">
                                                                <IconStar size={14} style={{ color: result.color }} />
                                                                <h4
                                                                    className="font-bold text-xs md:text-sm"
                                                                    style={{ color: result.color }}
                                                                >
                                                                    {result.habilidades ? "Habilidades" : "Le gusta..."}
                                                                </h4>
                                                            </div>
                                                            {result.habilidades ? (
                                                                <ul className="space-y-1">
                                                                    {result.habilidades.slice(0, 3).map((h, hi) => (
                                                                        <li key={hi} className="text-xs text-neutral-600 leading-relaxed flex items-start gap-1.5">
                                                                            <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: result.color }}></span>
                                                                            {h}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : (
                                                                <p className="text-xs text-neutral-600 leading-relaxed">
                                                                    {result.leGusta}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-1.5 mb-2">
                                                                <IconLightbulb size={14} style={{ color: result.color }} />
                                                                <h4
                                                                    className="font-bold text-xs md:text-sm"
                                                                    style={{ color: result.color }}
                                                                >
                                                                    {result.herramientas ? "Herramientas" : "Recomendaciones"}
                                                                </h4>
                                                            </div>
                                                            {result.herramientas ? (
                                                                <ul className="space-y-1">
                                                                    {result.herramientas.slice(0, 3).map((h, hi) => (
                                                                        <li key={hi} className="text-xs text-neutral-600 leading-relaxed flex items-start gap-1.5">
                                                                            <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: result.color }}></span>
                                                                            {h}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : (
                                                                <p className="text-xs text-neutral-600 leading-relaxed">
                                                                    {result.recomendaciones}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="mt-4 text-right">
                                                        <Link
                                                            href={`/inteligencias/${result.slug}`}
                                                            className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                                                            style={{ color: result.color }}
                                                        >
                                                            Ver más sobre esta inteligencia
                                                            <IconArrowRight size={12} />
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Acciones */}
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
                                <button onClick={iniciarTest} className="btn-secondary w-full sm:w-auto justify-center">
                                    <IconRepeat size={16} />
                                    Repetir el Test
                                </button>
                                <Link
                                    href={`/inteligencias/${dominante.slug}`}
                                    className="btn-accent w-full sm:w-auto justify-center"
                                >
                                    Conocer más sobre {dominante.nombre}
                                    <IconArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    }

    return null;
}
