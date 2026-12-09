import Image from "next/image";
import { ButtonLink } from "@/components/buttons";
import { Container } from "@/components/container";
import { GlassCard } from "@/components/glass-card";
import { PhoneContact } from "@/components/phone-contact";
import { StatusBadge } from "@/components/status-badge";

const services = [
  {
    number: "01",
    title: "Cristales arquitectónicos",
    text: "Restauración de ventanales, termopaneles y paños de vidrio con evaluación técnica previa.",
  },
  {
    number: "02",
    title: "Barandas y barandales",
    text: "Pulido de superficies de vidrio, rayas y piquetes leves según la factibilidad del daño.",
  },
  {
    number: "03",
    title: "Espejos",
    text: "Evaluación y tratamiento de marcas superficiales en espejos sin garantizar resultados fuera de alcance.",
  },
  {
    number: "04",
    title: "Encimeras",
    text: "Restauración de superficies de vidrio y vitrocerámica, dependiendo de su tipo y condición.",
  },
  {
    number: "05",
    title: "Shower doors",
    text: "Recuperación y pulido de puertas de ducha y cristales de baño con criterio técnico.",
  },
  {
    number: "06",
    title: "Trabajos especiales",
    text: "Cristales con rayas unitarias, bordes o cantos evaluados según su viabilidad real.",
  },
  {
    number: "07",
    title: "Vidrios automotrices",
    text: "Evaluación y posible pulido de cristales de vehículos cuando el daño lo permita.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Recepción",
    text: "Recibe fotos o una solicitud del daño para iniciar la evaluación.",
  },
  {
    number: "02",
    title: "Evaluación",
    text: "Se revisa el tipo y profundidad del daño para determinar viabilidad.",
  },
  {
    number: "03",
    title: "Cotización",
    text: "El valor considera el cristal, la cantidad de rayas y el área a trabajar.",
  },
  {
    number: "04",
    title: "Coordinación",
    text: "Se acuerda visita, demostración o ejecución según disponibilidad.",
  },
];

const faqs = [
  {
    question: "¿Todas las rayas se pueden pulir?",
    answer:
      "No. La viabilidad depende del tipo de vidrio y de la profundidad del daño. Una evaluación previa determina si el pulido es apropiado.",
  },
  {
    question: "¿Qué tipo de daños no conviene pulir?",
    answer:
      "Los daños profundos, quemaduras o ciertos defectos pueden requerir reemplazo o quedar fuera del alcance seguro del pulido.",
  },
  {
    question: "¿Cómo se calcula una cotización?",
    answer:
      "Se considera el tipo de cristal, la cantidad de rayas y si corresponde trabajar una zona puntual o el cuerpo completo.",
  },
  {
    question: "¿Atienden en todo Chile?",
    answer:
      "La cobertura declarada es todo Chile. La coordinación, visita o ejecución depende del tipo de trabajo y de la disponibilidad.",
  },
  {
    question: "¿Qué información debo enviar para evaluar un daño?",
    answer:
      "Conviene compartir fotografías claras del cristal y del daño desde distintos ángulos, además de su ubicación general.",
  },
];

export default function Home() {
  return (
    <main id="inicio" className="overflow-hidden pt-20">
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center py-16 lg:py-24">
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-sapphire-deep/20 blur-[130px]"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="col-span-4 flex flex-col items-start md:col-span-8 lg:col-span-7">
              <StatusBadge>Evaluación técnica previa</StatusBadge>

              <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-chrome-bright sm:text-5xl lg:text-[56px] lg:leading-16 lg:tracking-[-0.03em]">
                Restauración y pulido especializado de cristales
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-on-surface-variant sm:text-lg sm:leading-8">
                Recuperación técnica de superficies dañadas por rayas o marcas leves,
                ayudando a evitar reemplazos cuando el pulido es viable.
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <PhoneContact />
                <ButtonLink href="#servicios" variant="secondary">
                  Ver servicios
                </ButtonLink>
              </div>
            </div>

            <div className="mt-10 col-span-4 md:col-span-8 lg:col-span-5 lg:mt-0">
              <GlassCard className="relative min-h-80 overflow-hidden p-0">
                <Image
                  src="/images/gallery-placeholder.svg"
                  alt="Placeholder visual para futuras fotografías de trabajos"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-lowest p-6">
                  <StatusBadge>Viabilidad técnica: evaluar</StatusBadge>
                </div>
              </GlassCard>
            </div>
          </div>
        </Container>
      </section>

      <section id="servicios" className="border-t border-chrome-border py-20 lg:py-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <StatusBadge>Servicios</StatusBadge>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-chrome-bright sm:text-4xl">
                Soluciones de restauración para distintos cristales
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-on-surface-variant lg:col-span-5 lg:col-start-8 lg:self-end">
              El alcance se define según el tipo de vidrio, profundidad del daño y
              factibilidad técnica del trabajo.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <GlassCard key={service.number} className="group flex min-h-56 flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold text-cyan-refraction">
                    {service.number}
                  </span>
                  <span
                    className="size-2 rotate-45 border border-cyan-refraction/50 transition-transform group-hover:rotate-[135deg]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold text-chrome-bright">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  {service.text}
                </p>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-chrome-border bg-surface-lowest py-20 lg:py-28">
        <Container>
          <StatusBadge>Proceso técnico</StatusBadge>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight text-chrome-bright sm:text-4xl">
            Cómo trabajamos
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="border-t border-cyan-refraction/35 pt-5"
              >
                <span className="font-display text-xs text-cyan-refraction">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-chrome-bright">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-2 border-cyan-refraction bg-cyan-refraction/5 px-5 py-4 text-sm leading-6 text-on-surface-variant">
            La viabilidad depende del tipo y profundidad del daño. Quemaduras,
            daños profundos o ciertos defectos pueden requerir reemplazo.
          </div>
        </Container>
      </section>

      <section id="galeria" className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <StatusBadge>Galería</StatusBadge>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-chrome-bright sm:text-4xl">
                Antes y después
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-on-surface-variant">
              Próximamente se mostrarán fotografías reales. Estas imágenes son placeholders.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {["Cristales arquitectónicos", "Barandas de vidrio", "Vidrios especiales"].map((label) => (
              <GlassCard key={label} className="p-2">
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                  <Image
                    src="/images/gallery-placeholder.svg"
                    alt={`Imagen placeholder de ${label}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <p className="px-4 py-4 font-display text-sm font-semibold text-chrome-bright">
                  {label}
                </p>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>

      <section id="nosotros" className="border-y border-chrome-border bg-surface-low py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <StatusBadge>Nosotros</StatusBadge>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-chrome-bright sm:text-4xl">
                Evaluación, precisión y claridad técnica
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg leading-8 text-on-surface">
                JCW Inversiones ofrece soluciones de restauración y pulido de vidrio
                para recuperar superficies dañadas por rayas o marcas leves.
              </p>
              <p className="mt-5 text-sm leading-7 text-on-surface-variant">
                Cada trabajo comienza con una evaluación del daño. Si la profundidad,
                el tipo de cristal o la factibilidad no permiten un resultado seguro,
                se comunica la necesidad de reemplazar o descartar el pulido.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <GlassCard>
                  <p className="font-display text-2xl font-semibold text-cyan-refraction">Todo Chile</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.12em] text-on-surface-variant">Cobertura</p>
                </GlassCard>
                <GlassCard>
                  <p className="font-display text-2xl font-semibold text-cyan-refraction">Técnica</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.12em] text-on-surface-variant">Evaluación previa</p>
                </GlassCard>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="preguntas" className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <StatusBadge>Información útil</StatusBadge>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-chrome-bright sm:text-4xl">
                Preguntas frecuentes
              </h2>
            </div>

            <div className="divide-y divide-chrome-border border-y border-chrome-border lg:col-span-7 lg:col-start-6">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-base font-semibold text-chrome-bright marker:hidden">
                    {faq.question}
                    <span
                      className="flex size-7 shrink-0 items-center justify-center border border-chrome-border text-cyan-refraction transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pt-4 pr-10 text-sm leading-7 text-on-surface-variant">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-chrome-border bg-surface-lowest py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <StatusBadge>Cobertura todo Chile</StatusBadge>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight text-chrome-bright sm:text-4xl">
                ¿Quieres evaluar tu cristal?
              </h2>
            </div>
            <PhoneContact />
          </div>
        </Container>
      </section>
    </main>
  );
}
