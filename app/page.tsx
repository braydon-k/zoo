"use client";

import { useEffect, useState } from "react";
import Roulette from "@/components/Roulette";
import SegmentEditor from "@/components/SegmentEditor";
import ResultModal from "@/components/ResultModal";
import { DEFAULT_SEGMENTS, type Segment } from "@/lib/types";

const STORAGE_KEY = "roulette-segments-v1";
const SPIN_DURATION_MS = 5000;

function pickWinnerIndex(rotation: number, n: number): number {
  const posRot = ((rotation % 360) + 360) % 360;
  const angleAtTop = (360 - posRot) % 360;
  const step = 360 / n;
  return Math.floor((angleAtTop + step / 2) / step) % n;
}

export default function Home() {
  const [segments, setSegments] = useState<Segment[]>(DEFAULT_SEGMENTS);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [winner, setWinner] = useState<Segment | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Segment[];
        if (
          Array.isArray(parsed) &&
          parsed.length === DEFAULT_SEGMENTS.length &&
          parsed.every((s) => typeof s?.label === "string")
        ) {
          setSegments(parsed);
        }
      }
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(segments));
    } catch {
      // ignore quota
    }
  }, [segments, hydrated]);

  const handleSpin = () => {
    if (isSpinning || isEditing) return;
    setWinner(null);
    setIsSpinning(true);

    const fullSpins = 5 + Math.floor(Math.random() * 3);
    const extra = Math.random() * 360;
    const newRotation = rotation + fullSpins * 360 + extra;
    setRotation(newRotation);

    window.setTimeout(() => {
      const idx = pickWinnerIndex(newRotation, segments.length);
      setWinner(segments[idx]);
      setIsSpinning(false);
    }, SPIN_DURATION_MS);
  };

  const handleReset = () => {
    setSegments(DEFAULT_SEGMENTS);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start py-8 px-4 bg-gradient-to-br from-violet-600 via-fuchsia-500 to-rose-400 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-yellow-300/30 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-[32rem] h-[32rem] bg-pink-300/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-10 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl" />

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-xl">
        <header className="text-center pt-4">
          <h1 className="text-5xl sm:text-6xl font-black text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] tracking-tight">
            <span aria-hidden="true">🎡</span> 행운의 룰렛
          </h1>
          <p className="mt-3 text-white/95 font-semibold text-lg drop-shadow">
            버튼을 눌러 룰렛을 돌려보세요!
          </p>
        </header>

        <Roulette
          segments={segments}
          rotation={rotation}
          isSpinning={isSpinning}
          spinDurationMs={SPIN_DURATION_MS}
        />

        <div className="flex gap-3 w-full max-w-sm">
          <button
            onClick={handleSpin}
            disabled={isSpinning || isEditing}
            data-testid="spin-button"
            className="flex-1 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white text-2xl font-black py-5 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSpinning ? "돌아가는 중..." : "🎯 SPIN!"}
          </button>
          <button
            onClick={() => setIsEditing((v) => !v)}
            disabled={isSpinning}
            data-testid="edit-button"
            className="bg-white/95 text-slate-800 font-bold px-5 py-5 rounded-2xl shadow-xl hover:bg-white active:scale-95 transition disabled:opacity-60"
          >
            {isEditing ? "닫기" : "편집"}
          </button>
        </div>

        {isEditing && (
          <SegmentEditor
            segments={segments}
            onChange={setSegments}
            onSave={() => setIsEditing(false)}
            onReset={handleReset}
          />
        )}

        <footer className="text-white/70 text-sm pb-4 text-center">
          위메이드플레이 × 룰렛 게임
        </footer>
      </div>

      <ResultModal winner={winner} onClose={() => setWinner(null)} />
    </main>
  );
}
