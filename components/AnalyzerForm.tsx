"use client";

import { FormEvent, useMemo, useState } from "react";
import { MerchantIssue } from "@/lib/merchantIssues";
import { DiagnosticSignal } from "@/lib/analyzer";

type AnalysisResponse = {
  signals: DiagnosticSignal[];
  suggestions: MerchantIssue[];
};

const severityBadge: Record<DiagnosticSignal["severity"], string> = {
  critical: "bg-rose-500/10 text-rose-200 border border-rose-500/30",
  warning: "bg-amber-500/10 text-amber-200 border border-amber-500/30",
  info: "bg-sky-500/10 text-sky-200 border border-sky-500/30"
};

export default function AnalyzerForm() {
  const [snippet, setSnippet] = useState("");
  const [includePolicy, setIncludePolicy] = useState(true);
  const [includeContact, setIncludeContact] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checklist = useMemo(
    () => [
      {
        id: "policy",
        label: "Página tem links de política de devolução/troca",
        checked: includePolicy,
        toggle: () => setIncludePolicy((value) => !value)
      },
      {
        id: "contact",
        label: "Informações de contato aparecem em todas as páginas",
        checked: includeContact,
        toggle: () => setIncludeContact((value) => !value)
      }
    ],
    [includePolicy, includeContact]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          snippet,
          checklist: {
            policy: includePolicy,
            contact: includeContact
          }
        })
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.message ?? "Falha ao analisar o snippet.");
      }

      const data = (await response.json()) as AnalysisResponse;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 shadow-inner">
      <header className="mb-6 space-y-2">
        <h2 className="text-2xl font-semibold text-white">
          Check-up de deturpações
        </h2>
        <p className="text-sm text-slate-300">
          Cole HTML ou texto da página de destino para mapear sinais de risco. Nenhum dado
          é armazenado.
        </p>
      </header>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="snippet" className="text-sm font-medium text-slate-200">
            Trecho da página
          </label>
          <textarea
            id="snippet"
            className="h-48 w-full rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-400/40"
            placeholder="<html>...</html>"
            value={snippet}
            onChange={(event) => setSnippet(event.target.value)}
          />
          <p className="text-xs text-slate-400">
            Dica: copie o HTML da página ou use o inspetor `View Page Source`.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <p className="text-xs font-semibold uppercase text-slate-400">
            Itens atendidos
          </p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {checklist.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-brand-500/40 hover:bg-brand-500/10"
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={item.toggle}
                  className="mt-1 h-4 w-4 rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-brand-500"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 disabled:cursor-not-allowed disabled:bg-brand-500/60"
          disabled={loading}
        >
          {loading ? "Analisando..." : "Rodar diagnóstico"}
        </button>
      </form>

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
          {error}
        </div>
      ) : null}

      {result ? (
        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white">Sinais encontrados</h3>
            <p className="text-sm text-slate-300">
              Revise os pontos abaixo e compare com o que foi enviado ao Merchant Center.
            </p>
            <ul className="mt-4 space-y-4">
              {result.signals.length === 0 ? (
                <li className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                  Nenhuma inconsistência óbvia encontrada no trecho enviado.
                </li>
              ) : (
                result.signals.map((signal) => (
                  <li
                    key={signal.id}
                    className={`rounded-xl p-4 text-sm shadow-sm backdrop-blur ${severityBadge[signal.severity]}`}
                  >
                    <p className="font-semibold text-white">{signal.label}</p>
                    <p className="mt-1 text-slate-100">{signal.message}</p>
                    <p className="mt-2 text-xs text-slate-200">
                      Ação recomendada: {signal.recommendation}
                    </p>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Playbooks sugeridos</h3>
              <span className="text-xs text-slate-400">
                Baseado em sinais e checklist marcado
              </span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {result.suggestions.map((issue) => (
                <article
                  key={issue.id}
                  className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-4"
                >
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Gravidade: {issue.severity.toUpperCase()}
                  </span>
                  <h4 className="mt-2 text-lg font-semibold text-white">{issue.title}</h4>
                  <p className="mt-1 text-sm text-slate-300">{issue.description}</p>
                  <ul className="mt-3 space-y-2 text-xs text-slate-200">
                    {issue.quickFixes.slice(0, 3).map((fix) => (
                      <li key={fix} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-300" />
                        <span>{fix}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
              {result.suggestions.length === 0 ? (
                <p className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-sm text-slate-200">
                  Marque mais itens na checklist para personalizar os playbooks recomendados.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
