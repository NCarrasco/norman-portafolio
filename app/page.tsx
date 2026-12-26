import Image from "next/image";
import { Download, Linkedin, Github, MapPin } from "lucide-react";
import { SidebarNav } from "./components/SidebarNav";
import { CaseStudies } from "./components/CaseStudies";
import { AwardsList } from "./components/AwardsList";
import { ContactForm } from "./components/ContactForm";
import { ThemeToggle } from "./components/ThemeToggle";

const EXPERIENCE = [
  {
    period: "Oct 2026 — Actualidad",
    role: "Subgerente de Datos, Oficina de Transformación",
    company: "Banreservas",
    summary:
      "Liderazgo de iniciativas de datos y analítica en la unidad de Gestión de Inteligencia de Datos, conectando el análisis con las necesidades estratégicas del negocio. Plataformas en adopción progresiva: PostgreSQL, MongoDB, Azure Databricks y Microsoft Fabric.",
  },
  {
    period: "Feb 2026 — Oct 2026",
    role: "Subgerente de Análisis del Fraude en Canales Electrónicos",
    company: "Banreservas",
    summary:
      "Analítica de prevención de fraude en canales electrónicos, supervisión de analistas, uso clave de FICO Falcon (eventos no monetarios, fraude interno y retail banking fase 2) y coordinación multidisciplinaria con tecnología y operaciones.",
  },
  {
    period: "Jul 2024 — Feb 2026",
    role: "Subgerente de Prevención Interna",
    company: "Banreservas",
    summary:
      "Supervisión y coordinación en monitoreo transaccional y analítica de prevención. Parametrización de reglas en Sentinel, reportes SQL de falsos positivos, tableros en Power BI y Report Builder, y aplicativo interno de gestión de casos en .NET. Reducción significativa del volumen de casos, en trabajo conjunto con el equipo operativo.",
  },
  {
    period: "Abr 2022 — Jul 2024",
    role: "Encargado de Prevención Interna",
    company: "Banreservas",
    summary:
      "Diseño de soluciones de Business Intelligence en Power BI y Report Builder, análisis de comportamiento transaccional, documentación de reglas de negocio y soporte a investigaciones internas.",
  },
  {
    period: "Jun 2016 — Abr 2022",
    role: "Analista de Datos",
    company: "Banreservas",
    summary:
      "Modelado analítico en SQL Server y Oracle PL/SQL, migración ETL de DataManager a IBM DataStage, migración de 50 reportes estratégicos a Power BI Report Builder, soporte al core bancario Signature y desarrollo de aplicativo web en .NET MVC.",
  },
  {
    period: "Nov 2014 — Jul 2016",
    role: "Analista de Desarrollo de Software",
    company: "Infosyp (Banreservas) · MOPC",
    summary:
      "Desarrollo de servicios web e integraciones para Internet Banking (web y mobile) y plataformas de interoperabilidad institucional.",
  },
];

const CORE_STACK = [
  "SQL",
  "Power BI",
  "Report Builder",
  "IBM DataStage",
  "Oracle",
  ".NET",
];

const APPLIED_STACK = ["Python aplicado", "ML académico"];

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function HomePage() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 py-8 md:px-12 lg:py-0">
      {/* Top-right utility bar */}
      <div className="flex flex-wrap items-center justify-end gap-3 pb-4 lg:sticky lg:top-0 lg:z-30 lg:border-b lg:border-[var(--border)]/70 lg:bg-[var(--bg)]/95 lg:py-4 lg:backdrop-blur-sm">
        <ThemeToggle />
        <a
          href={`${BASE_PATH}/Norman_Carrasco_CV.pdf`}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]"
        >
          <Download className="h-3.5 w-3.5" />
          Descargar CV
        </a>
        <a
          href="https://www.linkedin.com/in/nocarrasco"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="inline-flex items-center gap-1.5 px-1 text-xs font-medium text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
        >
          <Linkedin className="h-4 w-4" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
        <a
          href="https://github.com/NCarrasco"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="inline-flex items-center gap-1.5 px-1 text-xs font-medium text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
        >
          <Github className="h-4 w-4" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>

      {/* Compact mobile/tablet top navigation */}
      <SidebarNav variant="mobile" />

      <div className="lg:flex lg:justify-between lg:gap-16">
        {/* Left Column: Fixed Identity & Desktop Navigation */}
        <header className="lg:sticky lg:top-16 lg:flex lg:max-h-[calc(100vh-4rem)] lg:w-[42%] lg:flex-col lg:justify-between lg:py-10">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={`${BASE_PATH}/image/picture-norman-origen.jpg`}
                alt="Norman Carrasco"
                width={80}
                height={80}
                priority
                className="h-[76px] w-[76px] shrink-0 rounded-full object-cover object-top ring-1 ring-[var(--border-hover)] ring-offset-2 ring-offset-[var(--bg)] lg:h-20 lg:w-20"
              />
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
                  Norman Carrasco
                </h1>
                <p className="mt-0.5 text-[15px] text-[var(--text-muted)]">
                  Senior Data Analyst · BI y fraude bancario
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-justify text-[15px] leading-[1.6] text-[var(--text-muted)]">
              Más de 12 años en tecnología y 10 en banca diseñando analítica,
              procesos ETL y controles de fraude con SQL, Power BI, Report
              Builder, IBM DataStage y Oracle.
            </p>

            <p className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-[var(--text-subtle)]">
              <MapPin className="h-3.5 w-3.5 text-emerald-500" />
              Galicia · Híbrido Galicia/Madrid · Remoto España
            </p>

            <div className="mt-10">
              <SidebarNav variant="desktop" />
            </div>
          </div>
        </header>

        {/* Right Column: Editorial Content */}
        <main className="pt-8 lg:w-[58%] lg:py-10">
          {/* Sobre mí */}
          <section id="sobre-mi" className="scroll-mt-24">
            <h2 className="mb-4 text-[20px] font-semibold tracking-tight text-[var(--text)] sm:text-[22px] lg:hidden">
              Sobre mí
            </h2>
            <div className="space-y-4 text-justify text-[15px] leading-[1.65] text-[var(--text-body)]">
              <p>
                <span className="font-medium text-[var(--text)]">
                  Ingeniero en Informática
                </span>{" "}
                con más de 12 años en tecnología y 10 en entornos bancarios de
                alta exigencia operativa. Enfoque profesional orientado a
                conectar el rigor técnico en bases de datos y flujos ETL con
                decisiones claras de negocio y prevención de fraude.
              </p>
              <p>
                <span className="font-medium text-[var(--text)]">
                  Maestría en Ciencia de Datos e IA:
                </span>{" "}
                programa completado, anteproyecto aprobado con excelencia y
                tesis lista para defensa. Inglés B1.
              </p>
            </div>

            {/* Compact Verifiable Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[var(--border)] py-5">
              <div>
                <p className="font-mono text-2xl font-medium text-[var(--text)]">
                  12+
                </p>
                <p className="mt-1 text-xs text-[var(--text-subtle)]">
                  años en TI (10 en banca)
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium text-[var(--text)]">
                  50
                </p>
                <p className="mt-1 text-xs text-[var(--text-subtle)]">
                  reportes migrados a Power BI
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium text-[var(--text)]">
                  5
                </p>
                <p className="mt-1 text-xs text-[var(--text-subtle)]">
                  reconocimientos en Banreservas
                </p>
              </div>
            </div>

            {/* Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CORE_STACK.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                >
                  {item}
                </span>
              ))}
              {APPLIED_STACK.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-dashed border-[var(--violet-text)]/40 bg-[var(--violet-soft)] px-2.5 py-1 font-mono text-xs text-[var(--violet-text)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Experiencia */}
          <section id="experiencia" className="mt-20 scroll-mt-24">
            <h2 className="mb-6 text-[20px] font-semibold tracking-tight text-[var(--text)] sm:text-[22px]">
              Experiencia
            </h2>
            <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {EXPERIENCE.map((item) => (
                <li key={item.period} className="py-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-[18px] font-medium text-[var(--text)]">
                      {item.role}
                    </h3>
                    <span
                      className={`shrink-0 font-mono text-[13px] ${
                        item.period.includes("Actualidad")
                          ? "rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent-text)]"
                          : "text-[var(--text-subtle)]"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] font-medium text-[var(--text-muted)]">
                    {item.company}
                  </p>
                  <p className="mt-3 text-justify text-[15px] leading-[1.65] text-[var(--text-body)]">
                    {item.summary}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Proyectos y casos de análisis */}
          <section id="casos" className="mt-20 scroll-mt-24">
            <h2 className="mb-6 text-[20px] font-semibold tracking-tight text-[var(--text)] sm:text-[22px]">
              Proyectos y casos de análisis
            </h2>
            <CaseStudies />
          </section>

          {/* Reconocimientos */}
          <section id="reconocimientos" className="mt-20 scroll-mt-24">
            <h2 className="mb-6 text-[20px] font-semibold tracking-tight text-[var(--text)] sm:text-[22px]">
              Reconocimientos
            </h2>
            <AwardsList />
          </section>

          {/* Contacto */}
          <section id="contacto" className="mt-20 scroll-mt-24">
            <h2 className="mb-3 text-[20px] font-semibold tracking-tight text-[var(--text)] sm:text-[22px]">
              Contacto
            </h2>
            <p className="mb-6 text-justify text-[15px] leading-[1.6] text-[var(--text-muted)]">
              Disponible para roles Senior de Data Analytics, BI o Prevención de
              Fraude en Galicia, híbrido Galicia/Madrid o remoto en España.
            </p>
            <ContactForm />
          </section>

          <footer className="mt-16 border-t border-[var(--border)] pb-12 pt-6 text-xs text-[var(--text-subtle)]">
            © {new Date().getFullYear()} Norman Carrasco
          </footer>
        </main>
      </div>
    </div>
  );
}
