import Link from "next/link";
import { inteligencias } from "@/data/inteligencias";
import IntelligenceCard from "@/components/IntelligenceCard";
import {
  IconClipboard,
  IconArrowRight,
  IconTarget,
  IconPuzzle,
  IconTrendingUp,
  IconUsers,
  IconBarChart,
  IconCalendar,
  IconInfinity,
  IconDownload,
} from "@/components/Icons";

const PDF_FICHAS_URL = "/FICHAS DIDÁCTICAS PARA DESARROLLAR LAS INTELIGENCIAS MÚLTIPLES.pdf";

export default function HomePage() {
  return (
    <>
      {/* ============ HERO SECTION ============ */}
      <section className="relative bg-primary min-h-[80vh] md:min-h-[85vh] flex items-center overflow-hidden">
        {/* Patrón de fondo decorativo */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container-custom relative z-10 py-16 md:py-20">
          <div className="flex items-center gap-8 lg:gap-12">
            {/* Contenido principal */}
            <div className="max-w-3xl flex-1">
              {/* Logos en móvil - fila horizontal */}
              <div className="flex items-center gap-3 mb-5 md:hidden animate-fade-in-up">
                <img
                  src="/logo-usac.png"
                  alt="Universidad de San Carlos de Guatemala"
                  className="h-10 w-auto object-contain drop-shadow-lg"
                />
                <img
                  src="/logo-humanidades.png"
                  alt="Facultad de Humanidades"
                  className="h-10 w-auto object-contain drop-shadow-lg"
                />
              </div>

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6 md:mb-8 animate-fade-in-up">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span className="text-xs md:text-sm font-medium text-neutral-300 tracking-wide">
                  Teoría de Howard Gardner
                </span>
              </div>

              {/* Título */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5 md:mb-6 animate-fade-in-up delay-100">
                Descubre tus{" "}
                <span className="text-accent">Inteligencias Múltiples</span>
              </h1>

              {/* Subtítulo */}
              <p className="text-base sm:text-lg md:text-xl text-neutral-300 leading-relaxed mb-8 md:mb-10 max-w-2xl animate-fade-in-up delay-200">
                Todos poseemos diferentes tipos de inteligencias. Conoce cuáles
                son tus fortalezas y aprende a potenciar tu forma única de
                aprender y relacionarte con el mundo.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 animate-fade-in-up delay-300">
                <Link
                  href="/test"
                  className="btn-accent !text-sm md:!text-base !py-3.5 md:!py-4 !px-6 md:!px-8 justify-center"
                >
                  <IconClipboard size={18} />
                  Realizar el Test
                </Link>
                <Link
                  href="/inteligencias"
                  className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold text-white border-2 border-white/20 rounded-lg hover:bg-white/10 transition-all"
                >
                  Explorar las 8 Inteligencias
                  <IconArrowRight size={18} />
                </Link>
                <a
                  href={PDF_FICHAS_URL}
                  download
                  className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold text-white border-2 border-accent/40 rounded-lg hover:bg-accent/20 transition-all bg-accent/10"
                >
                  <IconDownload size={18} />
                  Descargar Fichas Didácticas
                </a>
              </div>
            </div>

            {/* Logos institucionales - Desktop (lado derecho) */}
            <div className="hidden md:flex flex-col items-center gap-6 flex-shrink-0 animate-fade-in-up delay-300">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center gap-5 border border-white/10">
                <img
                  src="/logo-usac.png"
                  alt="Universidad de San Carlos de Guatemala"
                  className="h-20 lg:h-24 w-auto object-contain drop-shadow-lg"
                />
                <div className="w-12 h-px bg-white/20"></div>
                <img
                  src="/logo-humanidades.png"
                  alt="Facultad de Humanidades"
                  className="h-20 lg:h-24 w-auto object-contain drop-shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-12 md:mt-16 pt-10 md:pt-12 border-t border-white/10 animate-fade-in-up delay-500">
            {[
              {
                number: "8",
                label: "Tipos de Inteligencia",
                icon: <IconBarChart size={18} className="text-accent/60" />,
              },
              {
                number: "80",
                label: "Preguntas del Test",
                icon: <IconClipboard size={18} className="text-accent/60" />,
              },
              {
                number: "1983",
                label: "Año de la Teoría",
                icon: <IconCalendar size={18} className="text-accent/60" />,
              },
              {
                number: "∞",
                label: "Potencial Humano",
                icon: <IconInfinity size={18} className="text-accent/60" />,
              },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="hidden md:block mb-2">{stat.icon}</div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-1">
                  {stat.number}
                </div>
                <div className="text-xs md:text-sm text-neutral-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ¿QUÉ SON? SECTION ============ */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
            <span className="badge bg-accent/10 text-accent mb-4">
              Fundamentos
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl mb-4">
              ¿Qué son las Inteligencias Múltiples?
            </h2>
            <div className="divider mx-auto mb-6"></div>
            <p className="text-base md:text-lg">
              En 1983, el psicólogo Howard Gardner propuso que la inteligencia
              no es una capacidad única, sino que existen al menos ocho tipos
              distintos de inteligencia. Cada persona posee una combinación
              única de estas inteligencias, lo que define su forma particular de
              aprender, resolver problemas y crear.
            </p>
          </div>

          {/* Grid de características */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-8">
            {[
              {
                icon: <IconTarget size={28} className="text-primary" />,
                title: "Únicas en cada persona",
                desc: "No hay dos personas con exactamente el mismo perfil de inteligencias. Tu combinación es única.",
              },
              {
                icon: <IconTrendingUp size={28} className="text-primary" />,
                title: "Se pueden desarrollar",
                desc: "Las inteligencias no son fijas. Con práctica y estímulo adecuado, puedes fortalecer cualquiera de ellas.",
              },
              {
                icon: <IconUsers size={28} className="text-primary" />,
                title: "Trabajan en conjunto",
                desc: "Las inteligencias interactúan y se complementan entre sí en las actividades cotidianas.",
              },
            ].map((item, i) => (
              <div key={i} className="card text-center group">
                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg md:text-xl mb-3">{item.title}</h3>
                <p className="text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LAS 8 INTELIGENCIAS SECTION ============ */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
            <span className="badge bg-primary/10 text-primary mb-4">
              Explorar
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl mb-4">
              Las 8 Inteligencias
            </h2>
            <div className="divider mx-auto mb-6"></div>
            <p className="text-base md:text-lg">
              Conoce cada una de las inteligencias propuestas por Howard Gardner
              y descubre cómo se manifiestan en la vida cotidiana.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {inteligencias.map((intel, i) => (
              <IntelligenceCard key={intel.id} intel={intel} index={i} />
            ))}
          </div>

          <div className="text-center mt-10 md:mt-12">
            <Link href="/inteligencias" className="btn-secondary">
              Ver todas en detalle
              <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA TEST SECTION ============ */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="bg-primary rounded-2xl p-8 md:p-10 lg:p-16 text-center relative overflow-hidden">
            {/* Decoración */}
            <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-36 md:w-48 h-36 md:h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
                <IconTarget size={32} className="text-accent" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                ¿Cuál es tu inteligencia dominante?
              </h2>
              <p className="text-neutral-300 text-base md:text-lg mb-8 max-w-xl mx-auto">
                Responde nuestro test de 80 preguntas y descubre tu perfil único
                de inteligencias múltiples. Solo te tomará 15 minutos.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
                <Link
                  href="/test"
                  className="btn-accent !text-sm md:!text-base !py-3.5 md:!py-4 !px-8 md:!px-10"
                >
                  Iniciar el Test Ahora
                  <IconArrowRight size={18} />
                </Link>
                <a
                  href={PDF_FICHAS_URL}
                  download
                  className="inline-flex items-center gap-2 px-8 md:px-10 py-3.5 md:py-4 text-sm md:text-base font-semibold text-white border-2 border-white/25 rounded-xl hover:bg-white/10 transition-all"
                >
                  <IconDownload size={18} />
                  Descargar Fichas Didácticas
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
