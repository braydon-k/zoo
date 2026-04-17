"use client";

import type { Segment } from "@/lib/types";

interface Props {
  segments: Segment[];
  onChange: (segments: Segment[]) => void;
  onSave: () => void;
  onReset: () => void;
}

export default function SegmentEditor({
  segments,
  onChange,
  onSave,
  onReset,
}: Props) {
  return (
    <div
      className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 space-y-4 border border-white/50"
      data-testid="segment-editor"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">항목 편집</h2>
        <span className="text-xs text-slate-500">최대 10자</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {segments.map((seg, i) => (
          <label key={seg.id} className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-500 ml-1">
              #{i + 1}
            </span>
            <input
              type="text"
              value={seg.label}
              data-testid={`segment-input-${i}`}
              onChange={(e) => {
                const next = segments.map((s, idx) =>
                  idx === i ? { ...s, label: e.target.value } : s,
                );
                onChange(next);
              }}
              maxLength={10}
              className="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 transition"
            />
          </label>
        ))}
      </div>
      <div className="flex gap-2 pt-2">
        <button
          onClick={onSave}
          data-testid="save-button"
          className="flex-1 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold py-3 shadow-lg hover:opacity-90 active:scale-95 transition"
        >
          저장
        </button>
        <button
          onClick={onReset}
          data-testid="reset-button"
          className="rounded-xl border-2 border-slate-300 px-5 py-3 text-slate-700 font-semibold hover:bg-slate-50 active:scale-95 transition"
        >
          초기화
        </button>
      </div>
    </div>
  );
}
