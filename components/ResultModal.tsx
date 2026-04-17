"use client";

import { useEffect } from "react";
import type { Segment } from "@/lib/types";

interface Props {
  winner: Segment | null;
  onClose: () => void;
}

export default function ResultModal({ winner, onClose }: Props) {
  useEffect(() => {
    if (!winner) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [winner, onClose]);

  if (!winner) return null;

  const isMiss = winner.label.trim() === "꽝";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      data-testid="result-modal"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: "pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        <div className="text-7xl mb-3" aria-hidden="true">
          {isMiss ? "😢" : "🎉"}
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-1">
          {isMiss ? "아쉬워요!" : "축하합니다!"}
        </h2>
        <p className="text-slate-500 mb-5 text-sm">
          {isMiss ? "다음 기회에 도전해 보세요" : "당첨되셨습니다!"}
        </p>
        <div
          className={`text-white text-3xl font-black rounded-2xl py-5 mb-6 shadow-lg ${
            isMiss
              ? "bg-gradient-to-r from-slate-500 to-slate-700"
              : "bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400"
          }`}
          data-testid="result-label"
        >
          {winner.label}
        </div>
        <button
          onClick={onClose}
          data-testid="close-modal"
          className="w-full rounded-xl bg-slate-800 text-white font-semibold py-3 hover:bg-slate-700 active:scale-95 transition"
        >
          확인
        </button>
      </div>

      <style jsx>{`
        @keyframes pop {
          0% {
            transform: scale(0.7);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
