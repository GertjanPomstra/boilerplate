import { ChartDataType, LabelStyleType } from "./types";

export const defaultColors = (a?: any[]) => {
  if (!a) return defaultColors9;
  if (a.length < 8) return defaultColors7;
  if (a.length < 10) return defaultColors9;
  if (a.length < 15) {
    const dcl = defaultColors7l.slice(0, Math.ceil(a.length / 2));
    const dcr = defaultColors7r.slice(0, Math.ceil(a.length / 2));
    return [...dcl, ...dcr];
  }
  if (a.length < 19) {
    const dcl = defaultColors9l.slice(0, Math.ceil(a.length / 2));
    const dcr = defaultColors9r.slice(0, Math.ceil(a.length / 2));
    return [...dcl, ...dcr];
  }
  if (a.length < 22) {
    const dc = defaultColors7.slice(0, Math.ceil(a.length / 3));
    const dcl = defaultColors7l.slice(0, Math.ceil(a.length / 3));
    const dcr = defaultColors7r.slice(0, Math.ceil(a.length / 3));
    return [...dc, ...dcl, ...dcr];
  }
  if (a.length < 28) {
    const dc = defaultColors9.slice(0, Math.ceil(a.length / 3));
    const dcl = defaultColors9l.slice(0, Math.ceil(a.length / 3));
    const dcr = defaultColors9r.slice(0, Math.ceil(a.length / 3));
    return [...dc, ...dcl, ...dcr];
  }
  if ((a.length - 1) % 9)
    return [...defaultColors9, ...defaultColors9l, ...defaultColors9r];
  if ((a.length - 1) % 7)
    return [...defaultColors7, ...defaultColors7l, ...defaultColors7r];
  return [...defaultColors9, ...defaultColors9l, ...defaultColors9r];
};

const defaultColors7 = [
  "var(--color-brand-primary)",
  "var(--color-brand-secondary)",
  "var(--color-purple-600)",
  "var(--color-green-600)",
  "var(--color-pink-700)",
  "var(--color-indigo-600)",
  "var(--color-emerald-600)",
];
const defaultColors9 = [
  "var(--color-brand-primary)",
  "var(--color-brand-secondary)",
  "var(--color-purple-600)",
  "var(--color-green-600)",
  "var(--color-orange-700)",
  "var(--color-indigo-600)",
  "var(--color-pink-700)",
  "var(--color-emerald-600)",
  "var(--color-blue-600)",
];
const defaultColors7l = [
  "var(--color-brand-primary-500)",
  "var(--color-brand-secondary-500)",
  "var(--color-purple-700)",
  "var(--color-green-500)",
  "var(--color-pink-800)",
  "var(--color-indigo-500)",
  "var(--color-emerald-700)",
];
const defaultColors7r = [
  "var(--color-brand-primary-700)",
  "var(--color-brand-secondary-700)",
  "var(--color-purple-500)",
  "var(--color-green-700)",
  "var(--color-pink-600)",
  "var(--color-indigo-700)",
  "var(--color-emerald-500)",
];
const defaultColors9l = [
  "var(--color-brand-primary-500)",
  "var(--color-brand-secondary-500)",
  "var(--color-purple-700)",
  "var(--color-green-500)",
  "var(--color-orange-800)",
  "var(--color-indigo-500)",
  "var(--color-pink-800)",
  "var(--color-emerald-500)",
  "var(--color-blue-700)",
];
const defaultColors9r = [
  "var(--color-brand-primary-700)",
  "var(--color-brand-secondary-700)",
  "var(--color-purple-500)",
  "var(--color-green-700)",
  "var(--color-orange-600)",
  "var(--color-indigo-700)",
  "var(--color-pink-600)",
  "var(--color-emerald-700)",
  "var(--color-blue-500)",
];

export const testChartData = [
  { axis: "asdf", value: 123 },
  { axis: "zxcv", value: 234 },
  { axis: "qwer", value: 345 },
  { axis: "vbnm", value: 135 },
  { axis: "ghjk", value: 246 },
  { axis: "uiop", value: 357 },
] as ChartDataType[];

export const labelStyleDefaults = {
  angle: -45,
  height: 42,
  chartMargin: 0,
  tickMargin: 14,
  axisPadding: 0,
} as LabelStyleType;

export const lightColors = [
  "var(--color-brand-primary-400)",
  "var(--color-brand-secondary-400)",
  "var(--color-purple-400)",
  "var(--color-green-400)",
  "var(--color-orange-500)",
  "var(--color-indigo-400)",
  "var(--color-pink-500)",
  "var(--color-emerald-400)",
  "var(--color-blue-400)",
];

export const darkColors = [
  "var(--color-brand-primary-800)",
  "var(--color-brand-secondary-800)",
  "var(--color-purple-800)",
  "var(--color-green-800)",
  "var(--color-orange-900)",
  "var(--color-indigo-800)",
  "var(--color-pink-900)",
  "var(--color-emerald-800)",
  "var(--color-blue-800)",
];
