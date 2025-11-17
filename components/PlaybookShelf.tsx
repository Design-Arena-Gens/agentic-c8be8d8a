import { Playbook } from "@/lib/playbooks";

type PlaybookShelfProps = {
  playbooks: Playbook[];
};

export default function PlaybookShelf({ playbooks }: PlaybookShelfProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
      <header className="mb-6 space-y-2">
        <h2 className="text-2xl font-semibold text-white">Playbooks rápidos</h2>
        <p className="text-sm text-slate-300">
          Sequência de correções para os problemas mais comuns de suspensão.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {playbooks.map((playbook) => (
          <article
            key={playbook.slug}
            className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/50 p-5 shadow-inner"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Categoria: {playbook.category}</span>
              <span>Esforço: {playbook.effort}</span>
            </div>
            <h3 className="text-lg font-semibold text-white">{playbook.title}</h3>
            <div
              className="prose prose-invert max-w-none text-sm text-slate-200 prose-headings:text-white prose-strong:text-white prose-a:text-brand-300"
              dangerouslySetInnerHTML={{ __html: playbook.content }}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
