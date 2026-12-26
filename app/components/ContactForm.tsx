import { Lock, Linkedin, Download, ArrowUpRight } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function ContactForm() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
        <p className="text-sm font-medium text-[var(--text)]">
          Canales directos
        </p>
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-subtle)]">
          <Lock className="h-3.5 w-3.5 text-emerald-500" />
          Sin email expuesto
        </span>
      </div>
      <p className="mt-4 text-justify text-[15px] leading-[1.6] text-[var(--text-body)]">
        Para oportunidades laborales o colaboraciones, contacto directo vía
        LinkedIn o descarga del CV actualizado.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href="https://www.linkedin.com/in/nocarrasco"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-text)] transition-colors hover:bg-[var(--btn-hover)]"
        >
          <Linkedin className="h-4 w-4" />
          Contactar por LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={`${BASE_PATH}/Norman_Carrasco_CV.pdf`}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]"
        >
          <Download className="h-4 w-4" />
          Descargar CV
        </a>
      </div>
    </div>
  );
}
