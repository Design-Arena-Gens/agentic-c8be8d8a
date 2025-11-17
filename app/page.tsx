import Hero from "@/components/Hero";
import AnalyzerForm from "@/components/AnalyzerForm";
import IssueMatrix from "@/components/IssueMatrix";
import PlaybookShelf from "@/components/PlaybookShelf";
import { getPlaybooks } from "@/lib/playbooks";

export default async function Page() {
  const playbooks = await getPlaybooks();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-12">
      <Hero />
      <AnalyzerForm />
      <IssueMatrix />
      <PlaybookShelf playbooks={playbooks} />
      <footer className="pb-10 text-center text-xs text-slate-500">
        Construído para analistas de Merchant Center que precisam de produtividade e precisão.
      </footer>
    </main>
  );
}
