import { merchantIssues } from "@/lib/merchantIssues";

const severityStyles = {
  critical: "bg-rose-500/10 text-rose-200 border border-rose-500/30",
  warning: "bg-amber-500/10 text-amber-200 border border-amber-500/30",
  info: "bg-sky-500/10 text-sky-200 border border-sky-500/30"
} as const;

export default function IssueMatrix() {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
      <header className="mb-6 space-y-2">
        <h2 className="text-2xl font-semibold text-white">Biblioteca de riscos</h2>
        <p className="text-sm text-slate-300">
          Compare com os avisos recebidos no Merchant Center para acelerar sua apelação.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {merchantIssues.map((issue) => (
          <article
            key={issue.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/40 p-5 shadow-inner"
          >
            <span className={`inline-flex w-fit rounded-full px-3 py-1 text-xs ${severityStyles[issue.severity]}`}>
              Severidade {issue.severity.toUpperCase()}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{issue.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{issue.description}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-200">
                Política traduzida
              </h4>
              <p className="mt-1 text-sm text-slate-300">{issue.policy}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Correções rápidas</h4>
              <ul className="mt-1 space-y-2 text-sm text-slate-200">
                {issue.quickFixes.map((fix) => (
                  <li key={fix} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-300" />
                    <span>{fix}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
