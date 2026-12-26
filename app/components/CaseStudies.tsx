"use client";

import { useState } from "react";
import { ChevronDown, ArrowUpRight, Lock } from "lucide-react";

type CaseItem = {
  id: string;
  title: string;
  context: string;
  summary: string;
  problem: string;
  role: string;
  method: string;
  result: string;
  evidence: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
};

const CASES: CaseItem[] = [
  {
    id: "fraudscope-poc",
    title: "FraudScope · Detección de fraude explicable (PoC)",
    context: "Tesis Maestría en Ciencia de Datos e IA (UASD) · Datos sintéticos",
    summary:
      "MVP local en Streamlit, DuckDB, XGBoost y SHAP sobre datos sintéticos con prevención estricta de fuga temporal y 50 pruebas unitarias.",
    problem:
      "Evaluar modelos analíticos e IA explicable (XAI) para detección de fraude transaccional sin comprometer datos bancarios reales ni introducir fuga temporal.",
    role: "Investigador y desarrollador integral del prototipo (anteproyecto aprobado con excelencia; tesis lista para defensa).",
    method:
      "Pipeline temporal estricto en Python con DuckDB, comparación de Regresión Logística, Random Forest y XGBoost por PR-AUC (Average Precision), SMOTE solo en entrenamiento, umbral fijo por costo asimétrico y explicabilidad local con SHAP (TreeExplainer) frente a límites de LIME.",
    result:
      "Evaluación única congelada sobre 1.678.186 operaciones sintéticas (XGBoost: recall 24,2%, precision 21,96%), interfaz interactiva en Streamlit con auditoría SHA-256 y 50 pruebas unitarias. Datos sintéticos: simulación académica, no validación bancaria operativa.",
    evidence: "MVP local reproducible en Python/Streamlit (datos sintéticos, sin conexión bancaria).",
    stack: ["Python aplicado", "ML académico", "Streamlit", "DuckDB", "XGBoost", "SHAP"],
  },
  {
    id: "fraude-alertas",
    title: "Fraude, reglas y alertas bancarias",
    context: "Prevención Interna y Canales Electrónicos · Banreservas",
    summary:
      "Detección de comportamiento atípico y evasión de controles mediante reglas, SQL, Power BI y Report Builder.",
    problem:
      "Comportamiento atípico, evasión de controles y alta carga operativa en la revisión de alertas.",
    role:
      "Liderazgo analítico y coordinación con el equipo operativo y áreas multidisciplinarias.",
    method:
      "Parametrización de reglas en Sentinel, reportes SQL de falsos positivos, tableros en Power BI y Report Builder, y trabajo en Falcon enfocado en eventos no monetarios, fraude interno y retail banking fase 2.",
    result:
      "Reducción significativa del volumen de casos, en trabajo conjunto con el equipo operativo, y reconocimiento en 2023 por automatización de reportes y tableros.",
    evidence: "Caso interno, sin datos sensibles.",
    stack: ["SQL", "Oracle", "Power BI", "Report Builder", "Sentinel", "Falcon"],
  },
  {
    id: "signature-etl",
    title: "Core Signature y migración de reportería",
    context: "BI e Ingeniería ETL · Banreservas",
    summary:
      "Migración ETL de DataManager a IBM DataStage y 50 reportes estratégicos a Power BI Report Builder.",
    problem:
      "Migrar procesos críticos de negocio y reportería sin interrumpir la operación bancaria diaria.",
    role:
      "Analista de Datos responsable de la coordinación técnica y entrega en producción.",
    method:
      "Migración de flujos ETL de DataManager a IBM DataStage, modelos en SQL Server y Oracle PL/SQL, y reconstrucción de reportería en Power BI Report Builder.",
    result:
      "50 reportes estratégicos migrados con continuidad operativa garantizada y soporte al nuevo core bancario Signature.",
    evidence: "Caso interno, sin datos sensibles.",
    stack: ["IBM DataStage", "SQL", "Oracle", "Power BI", "Report Builder"],
  },
  {
    id: "fraud-workflow",
    title: "Fraud Workflow Management",
    context: "Aplicación Web · Gestión Operativa",
    summary:
      "Plataforma web para gestión de alertas operativas, asignación a analistas, control de estados y auditoría.",
    problem:
      "Centralizar el seguimiento de alertas operativas con trazabilidad completa por analista y visibilidad ejecutiva.",
    role: "Diseño y desarrollo completo de la aplicación.",
    method:
      "Arquitectura web en ASP.NET Core MVC (.NET 8) orientada a flujos de investigación, estados y auditoría.",
    result:
      "Aplicación funcional con gestión de estados, asignación de casos y vista ejecutiva.",
    evidence: "Repositorio público en GitHub.",
    stack: ["ASP.NET Core MVC", ".NET 8", "Bootstrap"],
    link: "https://github.com/NCarrasco/FRAUD-WORKFLOW-MANAGEMENT",
    linkLabel: "Ver repositorio en GitHub",
  },
  {
    id: "matricula-ml",
    title: "Clasificación de matrícula en centros educativos (RD)",
    context: "ML académico · Datos abiertos",
    summary:
      "Predicción de alta/baja matrícula en 18.350 centros educativos (AUC-ROC 0,8443 · Accuracy 77,14%).",
    problem:
      "Clasificar niveles de matrícula en 18.350 centros educativos dominicanos con datos abiertos del Ministerio de Educación.",
    role: "Desarrollo individual del proyecto académico.",
    method:
      "Preprocesamiento, ingeniería de variables y modelado con Random Forest en Python con balance 50/50 y validación de métricas.",
    result:
      "AUC-ROC de 0,8443 y Accuracy de 77,14% en un pipeline reproducible.",
    evidence: "Código y documentación pública en GitHub.",
    stack: ["Python aplicado", "ML académico", "Random Forest"],
    link: "https://github.com/NCarrasco/clasificacion-matricula-rd",
    linkLabel: "Ver repositorio en GitHub",
  },
  {
    id: "abandono-laboral",
    title: "Evaluación de riesgo de abandono laboral",
    context: "Análisis de datos · Proyecto aplicado",
    summary:
      "Análisis descriptivo de 1.470 empleados con scoring de abandono y KPIs financieros (tasa 16,12% · USD 1,3 M de riesgo).",
    problem:
      "Identificar factores críticos de rotación y cuantificar la exposición financiera por departamento.",
    role: "Análisis exploratorio y construcción de indicadores.",
    method:
      "Scoring descriptivo de abandono y métricas financieras en Python sobre 1.470 registros.",
    result:
      "Cuantificación de una tasa de 16,12% y exposición estimada de USD 1,3 M.",
    evidence: "Repositorio público en GitHub.",
    stack: ["Python aplicado", "Análisis de datos", "KPIs"],
    link: "https://github.com/NCarrasco/riesgo-abandono-laboral",
    linkLabel: "Ver repositorio en GitHub",
  },
  {
    id: "optimizacion-cobro",
    title: "Proyecto Optimización de Cobro",
    context: "Analítica Operativa · Banreservas (2019)",
    summary:
      "Colaboración técnica y liderazgo analítico en la optimización de procesos de cobro, reconocido institucionalmente en octubre de 2019.",
    problem:
      "Mejorar la visibilidad y eficiencia operativa en el seguimiento de procesos de cobro.",
    role: "Colaboración analítica y liderazgo técnico en reportería y datos.",
    method:
      "Explotación de datos en SQL/Oracle y construcción de seguimiento operativo para áreas de negocio.",
    result:
      "Reconocimiento institucional en octubre de 2019 por destacada colaboración y liderazgo en el proyecto.",
    evidence: "Caso interno, sin datos sensibles.",
    stack: ["SQL", "Oracle", "BI"],
  },
  {
    id: "stellapay-pos",
    title: "StellaPay POS",
    context: "Proyecto personal · SaaS Multi-tenant y Caja POS",
    summary:
      "Plataforma POS SaaS-first en TypeScript con Next.js 15, cliente de escritorio Electron/SQLite, PostgreSQL, pagos Redsys sandbox y fiscalidad VERI*FACTU sandbox.",
    problem:
      "Construir una plataforma de punto de venta multi-tenant con operación local resiliente en caja, sincronización central y cumplimiento fiscal español.",
    role: "Diseño arquitectónico y desarrollo del monorepo (en desarrollo, pre-piloto).",
    method:
      "Arquitectura hexagonal en monorepo TypeScript (pnpm): web SaaS en Next.js 15 con API v1 y contratos Zod, caja de escritorio Electron con SQLite e impresión térmica ESC/POS, persistencia PostgreSQL, pagos Redsys sandbox y adaptador Verifacti/VERI*FACTU sandbox.",
    result:
      "Monorepo operativo en desarrollo con 311 pruebas automatizadas en verde, 76 rutas web y empaquetado Windows reproducible (sin piloto comercial ni cobros reales todavía).",
    evidence: "Repositorio público en GitHub.",
    stack: ["TypeScript", "Next.js 15", "Electron", "PostgreSQL", "SQLite"],
    link: "https://github.com/NCarrasco/stellapay-pos",
    linkLabel: "Ver repositorio en GitHub",
  },
  {
    id: "norman-portafolio",
    title: "Portafolio profesional (Next.js + GitHub Pages)",
    context: "Proyecto personal · Web y CI/CD",
    summary:
      "Portafolio técnico en Next.js 15, TypeScript y Tailwind CSS con tema claro/oscuro WCAG AA, exportación estática y despliegue automático vía GitHub Actions.",
    problem:
      "Presentar trayectoria, casos de estudio y proyectos técnicos en una web rápida, accesible y mantenible sin exponer datos sensibles.",
    role: "Diseño, implementación y configuración de despliegue continuo.",
    method:
      "Arquitectura modular en Next.js 15 (App Router) con Tailwind CSS, contraste WCAG AA en tema claro y oscuro, navegación adaptativa, exportación estática y pipeline CI/CD en GitHub Actions hacia GitHub Pages.",
    result:
      "Sitio en producción con carga estática, SEO técnico (sitemap, robots, Open Graph) y publicación automática en cada push a main.",
    evidence: "Repositorio público en GitHub.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    link: "https://github.com/NCarrasco/norman-portafolio",
    linkLabel: "Ver repositorio en GitHub",
  },
];

export function CaseStudies() {
  const [expandedId, setExpandedId] = useState<string>("fraude-alertas");

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {CASES.map((item) => {
        const isOpen = expandedId === item.id;
        return (
          <article key={item.id} className="py-6 first:pt-5 last:pb-5">
            <button
              type="button"
              onClick={() => setExpandedId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-4 text-left cursor-pointer"
            >
              <div>
                <p className="font-mono text-[13px] text-[var(--accent-text)]">
                  {item.context}
                </p>
                <h3 className="mt-1.5 text-[18px] font-medium tracking-tight text-[var(--text)] underline-offset-4 group-hover:underline">
                  {item.title}
                </h3>
                {!isOpen && (
                  <p className="mt-2.5 text-justify text-[15px] leading-[1.6] text-[var(--text-muted)]">
                    {item.summary}
                  </p>
                )}
              </div>
              <ChevronDown
                className={`mt-1 h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-200 group-hover:text-[var(--text)] ${
                  isOpen ? "rotate-180 text-[var(--text)]" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="mt-4 space-y-3 text-justify text-[15px] leading-[1.65] text-[var(--text-body)]">
                <p>
                  <strong className="font-semibold text-[var(--text)]">
                    Problema:{" "}
                  </strong>
                  {item.problem}
                </p>
                <p>
                  <strong className="font-semibold text-[var(--text)]">
                    Rol:{" "}
                  </strong>
                  {item.role}
                </p>
                <p>
                  <strong className="font-semibold text-[var(--text)]">
                    Método:{" "}
                  </strong>
                  {item.method}
                </p>
                <p>
                  <strong className="font-semibold text-[var(--text)]">
                    Resultado:{" "}
                  </strong>
                  {item.result}
                </p>
                <p className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[var(--text-muted)]">
                  <strong className="font-semibold text-[var(--text)]">
                    Evidencia:
                  </strong>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--emerald-soft)] px-2 py-0.5 font-medium text-[var(--emerald-text)] underline underline-offset-4 hover:opacity-85"
                    >
                      {item.linkLabel || item.evidence}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--amber-soft)] px-2 py-0.5 font-medium text-[var(--amber-text)]">
                      <Lock className="h-3.5 w-3.5" />
                      {item.evidence}
                    </span>
                  )}
                </p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
