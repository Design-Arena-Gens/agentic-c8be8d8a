import { NextRequest, NextResponse } from "next/server";
import { analyzeSnippet } from "@/lib/analyzer";
import { merchantIssues } from "@/lib/merchantIssues";

type ChecklistPayload = {
  policy?: boolean;
  contact?: boolean;
};

export async function POST(request: NextRequest) {
  try {
    const { snippet, checklist } = (await request.json()) as {
      snippet?: string;
      checklist?: ChecklistPayload;
    };

    if (!snippet || typeof snippet !== "string") {
      return NextResponse.json(
        { message: "Envie um trecho da página para análise." },
        { status: 400 }
      );
    }

    const { signals, hints } = analyzeSnippet(snippet);

    const selected = new Set<string>();

    hints.forEach((hint) => {
      if (hint.confidence > 0.2) {
        selected.add(hint.issueId);
      }
    });

    if (checklist?.policy === false) {
      selected.add("missing_policy");
    }

    if (checklist?.contact === false) {
      selected.add("misrepresentation");
    }

    if (signals.some((signal) => signal.id === "missing_schema_offer")) {
      selected.add("price_mismatch");
    }

    if (selected.size === 0) {
      selected.add("mobile_readiness");
    }

    const suggestions = merchantIssues.filter((issue) => selected.has(issue.id));

    return NextResponse.json({ signals, suggestions });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Falha inesperada ao processar análise."
      },
      { status: 500 }
    );
  }
}
