export type ChartDataType = {
  axis: string; // axisKey for every data point
  value: number; // value of data point
  axisName?: string; // visual name of axis
  valueName?: string; // label name for data value (constant for all axes)
  fill?: string; // color for dot/bar/slice of the data point
};

export type LabelStyleType = {
  angle?: number;
  height?: number;
  chartMargin?: number;
  tickMargin?: number;
  axisPadding?: number;
};

export type LabeledCount = {
  label: string;
  count: number;
};
