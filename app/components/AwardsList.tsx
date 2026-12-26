type Award = {
  date: string;
  title: string;
  org: string;
};

const AWARDS: Award[] = [
  {
    date: "Jun 2025",
    title: "Desempeño y aporte a la Dirección Gestión del Fraude",
    org: "Banreservas",
  },
  {
    date: "Dic 2024",
    title: "Desempeño y aporte a la Vicepresidencia de Operaciones",
    org: "Banreservas",
  },
  {
    date: "Dic 2023",
    title: "Destacado desempeño en automatización de reportes y tableros",
    org: "Banreservas",
  },
  {
    date: "Dic 2020",
    title: "Analista del Año, GSIG",
    org: "Banreservas",
  },
  {
    date: "Oct 2019",
    title:
      "Destacada colaboración y liderazgo en el Proyecto Optimización de Cobro",
    org: "Banreservas",
  },
];

export function AwardsList() {
  return (
    <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {AWARDS.map((award) => (
        <li
          key={award.date}
          className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
        >
          <div className="flex items-baseline gap-4">
            <span className="w-20 shrink-0 font-mono text-[13px] font-medium text-[var(--amber-text)]">
              {award.date}
            </span>
            <span className="text-[15px] leading-[1.55] text-[var(--text)]">
              {award.title}
            </span>
          </div>
          <span className="text-[13px] text-[var(--text-subtle)] sm:shrink-0">
            {award.org}
          </span>
        </li>
      ))}
    </ol>
  );
}
