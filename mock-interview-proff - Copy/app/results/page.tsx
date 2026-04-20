// app/results/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type QuestionSummary = {
  label: string;
  score: number;
};

type ResultPayload = {
  turns: {
    question: { id: number; label: string; text: string };
    answer: string;
    score: number;
  }[];
  totalScore: number;
  maxScore: number;
  percentage: number;
  createdAt: string;
};

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<ResultPayload | null>(null);
  const [history, setHistory] = useState<ResultPayload[]>([]);

  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      const lastRaw = window.localStorage.getItem("lastInterviewResultV1");
      const historyRaw = window.localStorage.getItem("interviewHistoryV1");

      if (lastRaw) {
        setResult(JSON.parse(lastRaw));
      }
      if (historyRaw) {
        setHistory(JSON.parse(historyRaw));
      }
    } catch {
      // ignore
    }
  }, []);

  const questionSummaries: QuestionSummary[] =
    result?.turns.map((t) => ({
      label: t.question.label,
      score: t.score,
    })) ?? [];

  const totalScore = result?.totalScore ?? 0;
  const maxScore = result?.maxScore ?? 0;
  const percentage =
    maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  return (
    <main className="min-h-screen bg-[#f5fdf7] text-[#0f172a] flex items-center justify-center">
      <div className="w-full max-w-5xl px-4 py-6 md:px-8 md:py-10">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-lg md:text-xl font-semibold text-[#022c22]">
            Session summary
          </h1>
          <button
            onClick={() => router.push("/")}
            className="text-[11px] rounded-full border border-[#d1fae5] bg-white px-3 py-1.5 text-[#166534] hover:border-[#4ade80] hover:bg-[#ecfdf5] transition"
          >
            ← Back to home
          </button>
        </header>

        <section className="rounded-3xl border border-[#d1fae5] bg-white px-5 py-6 md:px-8 md:py-8 shadow-[0_20px_45px_rgba(15,118,110,0.16)] text-xs md:text-sm">
          {/* Overall score */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-5">
            <div>
              <p className="text-[11px] font-semibold text-[#166534] uppercase tracking-wide">
                Overall score
              </p>
              <p className="mt-1 text-2xl font-semibold text-[#022c22]">
                {totalScore.toFixed(1)} / {maxScore.toFixed(1)}{" "}
                <span className="text-sm text-[#6b7280]">({percentage}%)</span>
              </p>
              <p className="mt-1 text-[11px] text-[#6b7280]">
                Score is based on simple rules: 1 point for strong answers and
                0.5 points for partially correct answers.
              </p>
            </div>

            <div className="rounded-2xl border border-[#bbf7d0] bg-[#ecfdf5] px-4 py-3 text-[11px] text-[#166534] max-w-xs">
              <p className="font-semibold">Quick verdict</p>
              <p className="mt-1 text-[#065f46]">
                Use this as a directional signal. Focus on questions where you
                consistently score low and rewrite your answers with more depth
                and structure.
              </p>
            </div>
          </div>

          {/* Per-question breakdown */}
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            {questionSummaries.length > 0 ? (
              questionSummaries.map((q) => (
                <div
                  key={q.label}
                  className="rounded-2xl border border-[#e5e7eb] bg-[#f9fffb] px-4 py-3"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[11px] font-semibold text-[#374151] uppercase tracking-wide">
                      {q.label}
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        q.score === 1
                          ? "bg-[#ecfdf5] text-[#166534]"
                          : q.score === 0.5
                          ? "bg-[#fef9c3] text-[#92400e]"
                          : "bg-[#fee2e2] text-[#b91c1c]"
                      }`}
                    >
                      {q.score === 1
                        ? "1.0 / 1"
                        : q.score === 0.5
                        ? "0.5 / 1"
                        : "0 / 1"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6b7280]">
                    {q.score === 1
                      ? "Answer hit the main points for this question."
                      : q.score === 0.5
                      ? "Partially correct. You covered some important parts but missed a few key details."
                      : "Did not really address what the interviewer was looking for. Revisit the core concept here."}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-[11px] text-[#6b7280]">
                No completed interview found. Go back and finish at least one
                session.
              </p>
            )}
          </div>

          {/* Recent history */}
          <div className="rounded-2xl border border-[#d1fae5] bg-[#f0fdf4] px-4 py-4 text-[11px] md:text-xs text-[#374151] mb-6">
            <p className="text-[11px] font-semibold text-[#166534] uppercase tracking-wide">
              Recent sessions
            </p>
            {history.length === 0 ? (
              <p className="mt-2 text-[11px] text-[#6b7280]">
                You don&apos;t have any saved sessions yet. Once you complete a
                mock interview, it will appear here.
              </p>
            ) : (
              <div className="mt-2 space-y-1">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl bg-white/80 border border-[#e5e7eb] px-3 py-2"
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#111827]">
                        Session {history.length - index}
                      </p>
                      <p className="text-[11px] text-[#6b7280]">
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-semibold text-[#166534]">
                        {item.totalScore.toFixed(1)} /{" "}
                        {item.maxScore.toFixed(1)}
                      </p>
                      <p className="text-[11px] text-[#6b7280]">
                        {item.percentage}% overall
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-[11px] text-[#6b7280]">
              Use this page as a simple dashboard of how you&apos;re doing over
              multiple attempts. Repeat the interview with different skills or
              difficulty to see how your score changes.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => router.push("/interview")}
                className="rounded-xl border border-[#d1fae5] bg-white px-4 py-2 text-[11px] font-semibold text-[#166534] hover:border-[#4ade80] hover:bg-[#ecfdf5] hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                Run another interview
              </button>
              <button
                onClick={() => router.push("/")}
                className="rounded-xl bg-[#16a34a] px-4 py-2 text-[11px] font-semibold text-white shadow-[0_8px_20px_rgba(22,163,74,0.55)] hover:bg-[#15803d] hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                Go to dashboard / home
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}