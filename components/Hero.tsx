export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-brand-900/60 via-slate-950 to-slate-950 p-10 shadow-xl">
      <div className="absolute inset-px rounded-[22px] border border-white/10" />
      <div className="relative grid gap-6 md:grid-cols-[2fr,1fr] md:items-center">
        <div className="space-y-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1 text-sm text-brand-200">
            Google Merchant Center Doctor
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Diagnóstico instantâneo para remover deturpações do seu e-commerce
          </h1>
          <p className="text-base text-slate-300 md:text-lg">
            Cole trechos da sua página, marque as políticas já atendidas e siga
            playbooks prontos para recuperar aprovações no Merchant Center.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full bg-white/5 px-3 py-1">Checklist vivo</span>
            <span className="rounded-full bg-white/5 px-3 py-1">
              Playbooks comprovados
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1">
              Tradução de políticas
            </span>
          </div>
        </div>
        <div className="h-full rounded-2xl border border-white/10 bg-slate-900/50 p-6">
          <ul className="space-y-4 text-sm text-slate-100">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
              <span>
                <strong className="text-white">Monitoramento proativo:</strong>{" "}
                gere ações antes da suspensão acontecer.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-orange-400" />
              <span>
                <strong className="text-white">Mapeamento de riscos:</strong>{" "}
                entenda deturpações, checkout quebrado e discrepância de preço.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
              <span>
                <strong className="text-white">Linguagem humana:</strong> traduza
                as mensagens do Google Ads para português claro e plano de ação.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
