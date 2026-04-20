// app/interview/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Interviewer = "anya" | "rohan";

type Question = {
  id: number;
  interviewer: Interviewer;
  label: string;
  text: string;
  fullKeywords: string[];
  halfKeywords: string[];
};

type Turn = {
  question: Question;
  answer: string;
  score: number; // 0, 0.5, 1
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

const QUESTIONS: Question[] = [
  {
    id: 1,
    interviewer: "anya",
    label: "Intro",
    text:
      "Let’s start easy. Give me a concise self-introduction: your background, what you’re doing right now, and what you’re aiming for next.",
    fullKeywords: ["frontend", "backend", "full stack", "student", "developer", "engineer"],
    halfKeywords: ["college", "university", "experience"],
  },
  {
    id: 2,
    interviewer: "rohan",
    label: "Skills",
    text:
      "Pick one of the skills you listed and explain it like you would to a technical panel. What do you actually know there, beyond just the name?",
    fullKeywords: ["framework", "library", "time complexity", "data structures", "project"],
    halfKeywords: ["used in", "I have used", "experience with"],
  },
  {
    id: 3,
    interviewer: "anya",
    label: "DSA",
    text:
      "Let’s do a quick DSA check. Pick any data structure you know well and explain when you’d pick it, and what its average time complexity is for the main operations.",
    fullKeywords: [
      "Big O",
      "O(",
      "time complexity",
      "space complexity",
      "array",
      "linked list",
      "hash map",
      "stack",
      "queue",
    ],
    halfKeywords: ["insert", "delete", "search"],
  },
  {
    id: 4,
    interviewer: "rohan",
    label: "Project",
    text:
      "Choose one project from your resume and explain it as problem → approach → impact. Mention the tech stack and one real challenge you faced.",
    fullKeywords: ["problem", "approach", "impact", "stack", "frontend", "backend", "database"],
    halfKeywords: ["challenge", "issue", "bug", "scaling"],
  },
  {
    id: 5,
    interviewer: "anya",
    label: "Wrap-up",
    text:
      "Last one. If I give you one month before an important interview, how would you structure your preparation week-by-week?",
    fullKeywords: ["plan", "schedule", "week", "practice", "mock interview", "revise"],
    halfKeywords: ["daily", "every day", "routine"],
  },
];

export default function InterviewPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];

  const scoreAnswer = (q: Question, answer: string): number => {
    const lower = answer.toLowerCase();
    const hasFull = q.fullKeywords.some((kw) => lower.includes(kw.toLowerCase()));
    const hasHalf = q.halfKeywords.some((kw) => lower.includes(kw.toLowerCase()));

    if (hasFull) return 1;
    if (hasHalf) return 0.5;
    return 0;
  };

  const handleSend = () => {
    if (!answerInput.trim()) return;
    if (!currentQuestion) return;

    const score = scoreAnswer(currentQuestion, answerInput);

    const newTurn: Turn = {
      question: currentQuestion,
      answer: answerInput.trim(),
      score,
    };

    const updatedTurns = [...turns, newTurn];
    setTurns(updatedTurns);
    setAnswerInput("");

    const isLast = currentIndex + 1 >= QUESTIONS.length;

    if (!isLast) {
      setCurrentIndex((idx) => idx + 1);
      return;
    }

    // last question answered
    setFinished(true);

    const total = updatedTurns.reduce((sum, t) => sum + t.score, 0);
    const max = QUESTIONS.length * 1;
    const percentage = Math.round((total / max) * 100);

    const resultPayload: ResultPayload = {
      turns: updatedTurns.map((t) => ({
        question: {
          id: t.question.id,
          label: t.question.label,
          text: t.question.text,
        },
        answer: t.answer,
        score: t.score,
      })),
      totalScore: total,
      maxScore: max,
      percentage,
      createdAt: new Date().toISOString(),
    };

    try {
      if (typeof window !== "undefined") {
        const historyRaw = window.localStorage.getItem("interviewHistoryV1");
        const existing: ResultPayload[] = historyRaw ? JSON.parse(historyRaw) : [];
        const updatedHistory = [resultPayload, ...existing].slice(0, 10);

        window.localStorage.setItem(
          "interviewHistoryV1",
          JSON.stringify(updatedHistory)
        );
        window.localStorage.setItem(
          "lastInterviewResultV1",
          JSON.stringify(resultPayload)
        );
      }
    } catch {
      // ignore localStorage errors
    }

    router.push("/results");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    const el = document.getElementById("chat-scroll-area");
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [turns, currentIndex]);

  return (
    <main className="min-h-screen bg-[#f5fdf7] text-[#0f172a] flex items-center justify-center">
      <div className="w-full max-w-7xl px-4 py-6 md:px-8 md:py-10">
        {/* Top bar */}
        <header className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.push("/")}
            className="text-[11px] rounded-full border border-[#d1fae5] bg-white px-3 py-1.5 text-[#166534] hover:border-[#4ade80] hover:bg-[#ecfdf5] transition"
          >
            ← Exit to setup
          </button>
          <p className="text-[11px] text-[#6b7280]">
            {finished
              ? "Session finished · redirecting to results"
              : `Question ${currentIndex + 1} of ${QUESTIONS.length}`}
          </p>
        </header>

        <section className="rounded-3xl border border-[#d1fae5] bg-white px-5 py-6 md:px-8 md:py-8 shadow-[0_20px_45px_rgba(15,118,110,0.16)]">
          {/* Top row: avatars */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* Woman avatar - light purple */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#e9d5ff] bg-[#f5f3ff] px-3 py-2">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#e9d5ff] flex items-center justify-center text-lg">
                  👩🏻‍🏫
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6b21a8]">
                    Prof. Anya
                  </p>
                  <p className="text-[11px] text-[#6b7280]">
                    Calm, digs into fundamentals
                  </p>
                </div>
              </div>

              {/* Man avatar - sky blue */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] px-3 py-2">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#3b82f6] to-[#bfdbfe] flex items-center justify-center text-lg">
                  👨🏻‍💼
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1d4ed8]">
                    Mr. Rohan
                  </p>
                  <p className="text-[11px] text-[#6b7280]">
                    Direct, hiring-manager vibe
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#6b7280] mt-2 md:mt-0">
              <span className="inline-flex items-center rounded-full bg-[#ecfdf5] px-3 py-1 text-[#166534] font-medium">
                🔁 Mock interview · text mode
              </span>
              <span className="hidden md:inline text-[#9ca3af]">|</span>
              <span className="hidden md:inline">
                They&apos;ll take turns asking you structured questions.
              </span>
            </div>
          </div>

          {/* Main chat area */}
          <div className="grid gap-4 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.2fr)]">
            {/* Left: conversation */}
            <div className="flex flex-col rounded-2xl border border-[#d1fae5] bg-[#f9fffb] px-4 py-4 max-h-[420px]">
              <div
                id="chat-scroll-area"
                className="flex-1 space-y-3 overflow-y-auto pr-1 text-xs"
              >
                {turns.map((turn) => (
                  <div key={turn.question.id}>
                    <MessageBubble question={turn.question} />
                    <div className="flex justify-end mt-1">
                      <div className="rounded-2xl rounded-br-none bg-[#16a34a] px-3 py-2 text-[11px] text-white max-w-[80%] shadow-sm">
                        {turn.answer}
                      </div>
                    </div>
                  </div>
                ))}

                {currentQuestion && !finished && (
                  <MessageBubble question={currentQuestion} />
                )}
              </div>

              {!finished && (
                <div className="mt-3 border-t border-[#d1fae5] pt-3">
                  <p className="text-[11px] text-[#6b7280] mb-1">
                    Type your answer below. Press Enter to send, Shift+Enter for
                    a new line.
                  </p>
                  <div className="flex gap-2">
                    <textarea
                      rows={2}
                      value={answerInput}
                      onChange={(e) => setAnswerInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Answer like you would in a real interview..."
                      className="flex-1 resize-none rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                    />
                    <button
                      type="button"
                      onClick={handleSend}
                      className="self-end rounded-xl bg-[#16a34a] px-4 py-2 text-[11px] font-semibold text-white shadow-[0_8px_20px_rgba(22,163,74,0.55)] hover:bg-[#15803d] hover:-translate-y-0.5 active:translate-y-0 transition-all"
                    >
                      Send
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: notes / status */}
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl border border-[#d1fae5] bg-[#ecfdf5] px-4 py-4 text-xs text-[#374151]">
                <p className="text-[11px] font-semibold text-[#166534] uppercase tracking-wide">
                  Round checklist
                </p>
                <ul className="mt-2 space-y-1">
                  <li>• Use problem → approach → impact for project answers.</li>
                  <li>• Mention time complexity when talking about DSA.</li>
                  <li>• Keep sentences clear and structured.</li>
                  <li>• It&apos;s okay to pause and think before typing.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#d1fae5] bg-white px-4 py-4 text-xs text-[#374151]">
                <p className="text-[11px] font-semibold text-[#166534] uppercase tracking-wide">
                  Session status
                </p>
                <p className="mt-2 text-[11px] text-[#6b7280]">
                  Questions answered: {turns.length} / {QUESTIONS.length}
                </p>
                <p className="mt-1 text-[11px] text-[#6b7280]">
                  Once you complete all questions, you&apos;ll see a score
                  breakdown on the results page.
                </p>
                <button
                  type="button"
                  onClick={() => router.push("/results")}
                  className="mt-3 w-full rounded-xl border border-[#d1fae5] bg-[#f0fdf4] px-4 py-2 text-[11px] font-medium text-[#166534] hover:border-[#4ade80] hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  Skip to latest results
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function MessageBubble({ question }: { question: Question }) {
  const isAnya = question.interviewer === "anya";
  return (
    <div className="flex items-start gap-2 mb-1">
      <div className="mt-[2px] text-lg">
        {isAnya ? "👩🏻‍🏫" : "👨🏻‍💼"}
      </div>
      <div
        className={`rounded-2xl px-3 py-2 shadow-sm border max-w-[85%] ${
          isAnya
            ? "rounded-tl-none bg-white border-[#e9d5ff]"
            : "rounded-tl-none bg-white border-[#bfdbfe]"
        }`}
      >
        <p
          className={`font-medium ${
            isAnya ? "text-[#6b21a8]" : "text-[#1d4ed8]"
          }`}
        >
          {isAnya ? "Prof. Anya" : "Mr. Rohan"} · {question.label}
        </p>
        <p className="mt-1 text-[#374151]">{question.text}</p>
      </div>
    </div>
  );
}