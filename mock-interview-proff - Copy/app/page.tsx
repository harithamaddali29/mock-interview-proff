// app/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();

  // Auth-ish state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Config state
  const [jobPreset, setJobPreset] = useState("sde1");
  const [customRole, setCustomRole] = useState("");
  const [difficulty, setDifficulty] = useState<"easy" | "mid" | "hard">("easy");
  const [mood, setMood] = useState<"chill" | "stress">("chill");
  const [duration, setDuration] = useState("30");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // Skills
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState<string[]>([]);

  const isCustom = jobPreset === "custom";

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      setSkillInput("");
      return;
    }
    setSkills((prev) => [...prev, trimmed]);
    setSkillInput("");
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  const handleStart = (e: any) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Enter email and password so we can remember your session.");
      return;
    }

    if (!resumeFile) {
      alert("Upload your resume first so the questions can be tailored to you.");
      return;
    }

    if (skills.length === 0) {
      alert("Add at least one skill so the interview can focus on something.");
      return;
    }

    // Later you can also pass skills via query/localStorage to the interview page.
    router.push("/interview");
  };

  const handleLoginSubmit = (e: any) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill both email and password.");
      return;
    }
    alert("Login saved for this session (demo mode).");
  };

  return (
    <main className="min-h-screen bg-[#f5fdf7] text-[#0f172a] flex items-center justify-center">
      <div className="w-full max-w-7xl px-4 py-6 md:px-8 md:py-10">
        {/* Top bar with level (left) and icons (right) */}
        <header className="flex items-center justify-between mb-8">
          {/* Level badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#bbf7d0] bg-white/90 px-5 py-2 shadow-[0_10px_24px_rgba(15,118,110,0.12)]">
            <span className="h-2 w-2 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-wide text-[#166534] uppercase">
              Bronze · Rank 1
            </span>
          </div>

          {/* Right icons: history + performance */}
          <div className="flex items-center gap-3">
            <button
              className="relative rounded-full border border-[#e5e7eb] bg-white px-3 py-2 text-[11px] font-medium text-[#374151] shadow-[0_8px_18px_rgba(15,118,110,0.18)] hover:-translate-y-0.5 hover:border-[#86efac] hover:text-[#166534] active:translate-y-0 transition-all duration-150"
              aria-label="View interview history"
            >
              <span className="mr-1">🕒</span> History
            </button>
            <button
              className="relative rounded-full border border-[#e5e7eb] bg-white px-3 py-2 text-[11px] font-medium text-[#374151] shadow-[0_8px_18px_rgba(15,118,110,0.18)] hover:-translate-y-0.5 hover:border-[#4ade80] hover:text-[#166534] active:translate-y-0 transition-all duration-150"
              aria-label="View performance dashboard"
            >
              <span className="mr-1">📊</span> Scoreboard
            </button>
          </div>
        </header>

        {/* Main content card with intro + login + setup */}
        <section className="rounded-3xl border border-[#d1fae5] bg-white px-5 py-7 md:px-8 md:py-9 shadow-[0_20px_45px_rgba(15,118,110,0.16)]">
          <div className="flex flex-col gap-10">
            {/* Row 1: intro + login */}
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
              {/* Left: short intro + skills box */}
              <div className="lg:w-1/2">
                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#022c22] leading-tight">
                  Practice interviews that match your actual skills.
                </h1>

                {/* Skills input + pills */}
                <div className="mt-5">
                  <label className="text-xs font-medium text-[#374151]">
                    Skills you want to be tested on
                  </label>
                  <p className="mt-1 text-[11px] text-[#6b7280]">
                    Type a skill and press Enter or click Add. You can remove or
                    correct skills any time.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                      placeholder="e.g. React, DSA, SQL, System Design"
                      className="flex-1 rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="rounded-xl bg-[#16a34a] px-4 py-2 text-[11px] font-semibold text-white shadow-[0_8px_20px_rgba(22,163,74,0.55)] hover:bg-[#15803d] hover:-translate-y-0.5 active:translate-y-0 transition-all"
                    >
                      Add
                    </button>
                  </div>

                  {skills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#16a34a] px-3 py-1 text-[11px] font-medium text-white shadow-[0_4px_10px_rgba(22,163,74,0.45)] hover:bg-[#15803d] transition"
                        >
                          <span>{skill}</span>
                          <span className="text-xs">×</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: login card (email + password) */}
              <div className="lg:w-1/2">
                <div className="rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] px-5 py-6 shadow-inner">
                  <h2 className="text-sm font-semibold tracking-wide text-[#166534]">
                    Sign in to keep your progress
                  </h2>
                  <p className="mt-1 text-xs text-[#4b5563]">
                    Basic email + password to remember your sessions on this
                    device (demo only, no real database yet).
                  </p>

                  <form className="mt-4 space-y-3" onSubmit={handleLoginSubmit}>
                    <div className="space-y-1">
                      <label
                        htmlFor="email"
                        className="text-xs font-medium text-[#374151]"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@builds.cool"
                        className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs text-[#111827] outline-none ring-0 transition focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="password"
                        className="text-xs font-medium text-[#374151]"
                      >
                        Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs text-[#111827] outline-none ring-0 transition focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full rounded-xl bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_25px_rgba(22,163,74,0.55)] transition hover:bg-[#15803d] hover:-translate-y-0.5 active:translate-y-0"
                    >
                      Save login for this session
                    </button>
                  </form>

                  <p className="mt-3 text-[11px] text-[#6b7280]">
                    In the real version, this will connect to auth. For now,
                    it&apos;s just stored in the app while the tab is open.
                  </p>
                </div>
              </div>
            </div>

            {/* Row 2: resume upload + interview setup */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Resume upload */}
              <div className="rounded-2xl border border-[#d1fae5] bg-[#ecfdf5] px-5 py-6">
                <h2 className="text-sm font-semibold tracking-wide text-[#166534]">
                  1. Resume upload
                </h2>
                <p className="mt-1 text-xs text-[#4b5563]">
                  Drop in the resume you actually use. Questions will focus on
                  your work, projects, and experience.
                </p>

                <div className="mt-4">
                  <label
                    htmlFor="resume"
                    className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#a7f3d0] bg-white/70 px-4 py-6 text-center text-xs text-[#4b5563] hover:border-[#4ade80] hover:bg-[#f0fdf4] transition"
                  >
                    <span className="mb-2 text-xl group-hover:scale-110 transition">
                      📄
                    </span>
                    <span className="font-medium text-[#065f46]">
                      {resumeFile ? "Change resume" : "Click to upload PDF / DOCX"}
                    </span>
                    <span className="mt-1 text-[11px] text-[#6b7280]">
                      Max 5 MB. Used only for your interview sessions.
                    </span>
                    <input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setResumeFile(file);
                      }}
                    />
                  </label>

                  {resumeFile && (
                    <div className="mt-3 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-2 text-[11px] text-[#065f46] flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-semibold">Selected file:</span>
                        <span className="truncate max-w-[220px]">
                          {resumeFile.name}
                        </span>
                      </div>
                      <span className="ml-3 text-[#16a34a]">
                        {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Interview setup */}
              <div className="rounded-2xl border border-[#d1fae5] bg-[#f0fdf4] px-5 py-6">
                <h2 className="text-sm font-semibold tracking-wide text-[#166534]">
                  2. Session setup
                </h2>
                <p className="mt-1 text-xs text-[#4b5563]">
                  Pick the role you want to practice for. Use skills above to
                  keep the questions relevant.
                </p>

                <div className="mt-4 space-y-3 text-xs text-[#374151]">
                  {/* Job preset + custom role */}
                  <div className="space-y-2">
                    <label
                      htmlFor="jobPreset"
                      className="text-xs font-medium text-[#374151]"
                    >
                      Job profile
                    </label>
                    <select
                      id="jobPreset"
                      value={jobPreset}
                      onChange={(e) => setJobPreset(e.target.value)}
                      className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                    >
                      <option value="sde1">SDE-1 (Product)</option>
                      <option value="ml">ML Engineer</option>
                      <option value="backend">Backend Engineer</option>
                      <option value="datasci">Data Scientist</option>
                      <option value="system">System Design Heavy</option>
                      <option value="pm">Product Manager</option>
                      <option value="designer">UX / Product Designer</option>
                      <option value="hr">HR / People Ops</option>
                      <option value="custom">Custom role…</option>
                    </select>

                    {isCustom && (
                      <input
                        type="text"
                        value={customRole}
                        onChange={(e) => setCustomRole(e.target.value)}
                        placeholder="Write your role here (e.g. Marketing Manager, HRBP, Content Lead)"
                        className="mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                      />
                    )}
                  </div>

                  {/* Difficulty */}
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-[#374151]">
                      Difficulty
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setDifficulty("easy")}
                        className={`flex-1 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                          difficulty === "easy"
                            ? "border-[#16a34a] bg-[#ecfdf5] text-[#166534] shadow-sm"
                            : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#4ade80] hover:text-[#166534] hover:-translate-y-0.5 active:translate-y-0"
                        }`}
                      >
                        Easy
                      </button>
                      <button
                        type="button"
                        onClick={() => setDifficulty("mid")}
                        className={`flex-1 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                          difficulty === "mid"
                            ? "border-[#16a34a] bg-[#ecfdf5] text-[#166534] shadow-sm"
                            : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#22c55e] hover:text-[#166534] hover:-translate-y-0.5 active:translate-y-0"
                        }`}
                      >
                        Mid
                      </button>
                      <button
                        type="button"
                        onClick={() => setDifficulty("hard")}
                        className={`flex-1 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                          difficulty === "hard"
                            ? "border-[#16a34a] bg-[#ecfdf5] text-[#14532d] shadow-sm"
                            : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#15803d] hover:text-[#14532d] hover:-translate-y-0.5 active:translate-y-0"
                        }`}
                      >
                        Hard
                      </button>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="space-y-1">
                    <label
                      htmlFor="duration"
                      className="text-xs font-medium text-[#374151]"
                    >
                      Duration
                    </label>
                    <select
                      id="duration"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#bbf7d0]"
                    >
                      <option value="15">15 min · quick warm-up</option>
                      <option value="30">30 min · standard round</option>
                      <option value="45">45 min · deep dive</option>
                    </select>
                  </div>

                  {/* Mood */}
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-[#374151]">
                      Mood
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setMood("chill")}
                        className={`flex-1 rounded-xl border px-3 py-2 text-[11px] font-medium transition-all ${
                          mood === "chill"
                            ? "border-[#16a34a] bg-[#ecfdf5] text-[#166534] shadow-sm"
                            : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#4ade80] hover:text-[#166534] hover:-translate-y-0.5 active:translate-y-0"
                        }`}
                      >
                        Chill mentor
                      </button>
                      <button
                        type="button"
                        onClick={() => setMood("stress")}
                        className={`flex-1 rounded-xl border px-3 py-2 text-[11px] font-medium transition-all ${
                          mood === "stress"
                            ? "border-[#16a34a] bg-[#ecfdf5] text-[#166534] shadow-sm"
                            : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#22c55e] hover:text-[#166534] hover:-translate-y-0.5 active:translate-y-0"
                        }`}
                      >
                        Stress round
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleStart}
                    className="mt-3 w-full rounded-xl bg-[#16a34a] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_25px_rgba(22,163,74,0.55)] hover:bg-[#15803d] hover:-translate-y-0.5 active:translate-y-0 transition-all"
                  >
                    Start interview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}