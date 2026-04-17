export interface Segment {
  id: number;
  label: string;
}

export const DEFAULT_SEGMENTS: Segment[] = [
  { id: 0, label: "꽝" },
  { id: 1, label: "1만원" },
  { id: 2, label: "5만원" },
  { id: 3, label: "10만원" },
  { id: 4, label: "20만원" },
  { id: 5, label: "30만원" },
  { id: 6, label: "50만원" },
  { id: 7, label: "100만원" },
];

export const SEGMENT_COLORS = [
  "#FF6B9D",
  "#FFC86B",
  "#FFE66B",
  "#A8E890",
  "#6BC5E8",
  "#8B7FE8",
  "#E87FD1",
  "#FF9B7F",
];
