import { defaultColors } from "./constants";
import { ChartDataType } from "./types";
import { ChartConfig } from "@/components/ui/chart";

export const assignColors = <T extends Record<string, string | number>>(
  data: T[],
  colors = defaultColors(data)
): (T & { fill: string })[] => {
  if (colors.length === 2 && data.length > 2) {
    const [startColor, endColor] = colors;

    return data.map((item, index) => {
      const ratio = index / Math.max(data.length - 1, 1);
      const fill = interpolateColorHex(startColor, endColor, ratio);
      return { ...item, fill };
    });
  }

  return data.map((item, index) => ({
    ...item,
    fill: colors[index % colors.length],
  }));
};

export const configFromData = (
  data: ChartDataType[],
  valueLabel = data[0]?.valueName ?? "Value"
) => {
  return {
    value: {
      label: valueLabel,
    },
    ...Object.fromEntries(
      data.map(({ axis, fill, axisName }) => [
        axis,
        {
          label: axisName ?? axis.charAt(0).toUpperCase() + axis.slice(1),
          color: fill,
        },
      ])
    ),
  } satisfies ChartConfig;
};

export const configForLineChart = (
  dataOrValueLabel: ChartDataType[] | string = "Value"
) => {
  return {
    value: {
      label:
        typeof dataOrValueLabel === "string"
          ? dataOrValueLabel
          : dataOrValueLabel[0]?.valueName ?? "Value",
      color: "var(--color-brand-secondary-300)",
    },
  } satisfies ChartConfig;
};

function hexToHSL(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = 0,
    s = 0,
    l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return [h * 360, s * 100, l * 100];
}

function hslToHex(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    Math.round(
      255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))
    );
  return `#${f(0).toString(16).padStart(2, "0")}${f(8)
    .toString(16)
    .padStart(2, "0")}${f(4).toString(16).padStart(2, "0")}`;
}

function interpolateColorHex(
  startHex: string,
  endHex: string,
  t: number
): string {
  const [h1, s1, l1] = hexToHSL(startHex);
  const [h2, s2, l2] = hexToHSL(endHex);
  const h = h1 + (h2 - h1) * t;
  const s = s1 + (s2 - s1) * t;
  const l = l1 + (l2 - l1) * t;
  return hslToHex(h, s, l);
}

export function shortenString(input?: string | null): string {
  if (!input) return "";

  const trimmed = input.trim();

  if (trimmed.length <= 12) return trimmed;

  const words = trimmed.split(/\s+/);
  const spaceCount = words.length - 1;

  if (spaceCount === 0) {
    return trimmed.slice(0, 11) + ".";
  }

  let maxLenPerWord: number;
  if (spaceCount === 1) {
    maxLenPerWord = 5;
  } else if (spaceCount === 2) {
    maxLenPerWord = 3;
  } else {
    maxLenPerWord = 2;
  }

  const cutoff = maxLenPerWord + 1;
  const shortened = words
    .map((word) =>
      word.length > cutoff ? word.slice(0, maxLenPerWord) + "." : word
    )
    .join(" ");

  return shortened;
}

export function shortenWords(input?: string | null): string {
  if (!input) return "";

  const trimmed = input.trim();
  const addSpaceToHyphens = trimmed.replaceAll("-", "- ");

  const words = addSpaceToHyphens.split(/\s+/);

  const maxLenPerWord = 6;
  const cutoff = maxLenPerWord + 1;
  const shortened = words
    .map((word) => {
      if (word.length > cutoff + 1 && word.includes("-")) {
        return word.slice(0, maxLenPerWord) + ".-";
      } else if (word.length > cutoff) {
        return word.slice(0, maxLenPerWord) + ".";
      }
      return word;
    })
    .join(" ");

  const removeSpaceAtHyphens = shortened.replaceAll(" -", "-");

  return removeSpaceAtHyphens;
}

export function arrayToggle<T>(a: T[], b: T[]): T[];
export function arrayToggle<T, K extends keyof T>(a: T[], b: T[], key: K): T[];

export function arrayToggle<T, K extends keyof T>(
  a: T[],
  b: T[],
  key?: K
): T[] {
  if (!key) {
    const set = new Set<T>();

    for (const item of a) set.has(item) ? set.delete(item) : set.add(item);
    for (const item of b) set.has(item) ? set.delete(item) : set.add(item);

    return [...set];
  }

  const map = new Map<T[K], T>();

  for (const item of a) {
    map.set(item[key], item);
  }

  for (const item of b) {
    const k = item[key];
    map.has(k) ? map.delete(k) : map.set(k, item);
  }

  return [...map.values()];
}
