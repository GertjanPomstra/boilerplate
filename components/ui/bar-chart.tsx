"use client";

import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  assignColors,
  configFromData,
  shortenString,
} from "../componentHelpers";
import { ChartDataType, LabelStyleType } from "../types";
import { labelStyleDefaults, testChartData } from "../constants";
import { Button } from "./button";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import { LucideProps } from "lucide-react";

export interface BarChartCompProps {
  chartData?: ChartDataType[];
  chartConfig?: ChartConfig;
  chartTitle?: string;
  chartDescription?: string;
  footerTitle?: string;
  footerDescription?: string;
  labelDimension?: string;
  valueDimension?: string;
  buttonClick?: () => void;
  buttonTitle?: string;
  buttonIcon?: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  locale?: string;
  className?: string;
  style?: object;
  labelStyle?: LabelStyleType;
  chartColors?: string[];
  persistentLabels?: boolean;
  print?: boolean;
}

export function BarChartComp(
  props: BarChartCompProps | { props: BarChartCompProps }
) {
  const {
    chartData = testChartData,
    chartConfig = configFromData(chartData),
    chartTitle = "Bar chart",
    chartDescription,
    footerTitle,
    footerDescription,
    labelDimension,
    valueDimension,
    buttonClick,
    buttonTitle,
    buttonIcon: Icon,
    locale = "nl",
    className,
    style,
    labelStyle = labelStyleDefaults,
    chartColors,
    persistentLabels = true,
    print,
  } = "props" in props ? props.props : props;

  const chartDataWithDefaults = chartData.map((d) =>
    d.value !== undefined ? d : { ...d, value: 0 }
  );

  const coloredData =
    chartDataWithDefaults.length && chartDataWithDefaults[0].fill
      ? chartDataWithDefaults
      : assignColors(chartDataWithDefaults, chartColors);

  return (
    <Card className={"pt-6 pb-4 gap-2" + className} style={style}>
      <CardHeader className="gap-0">
        <div className="flex justify-between items-center">
          {chartTitle && <CardTitle>{chartTitle}</CardTitle>}
          {buttonClick && (
            <Button
              type="button"
              className="gap-2"
              variant="outline"
              onClick={buttonClick}
            >
              {Icon && <Icon className="size-4" />}
              {buttonTitle}
            </Button>
          )}
        </div>
        {chartDescription && (
          <CardDescription>{chartDescription}</CardDescription>
        )}
      </CardHeader>
      <CardContent className={print ? "h-70.5 px-6" : "px-6 max-sm:px-2"}>
        <ChartContainer
          className={print ? "h-70.5 w-120.5" : "lg:h-64.5 lg:w-98.5"}
          config={chartConfig}
        >
          <BarChart
            accessibilityLayer
            data={coloredData}
            margin={{
              top: 20,
              left: labelStyle?.chartMargin ?? labelStyleDefaults.chartMargin,
              right: labelStyle?.chartMargin ?? labelStyleDefaults.chartMargin,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="axis"
              tickLine={false}
              tickMargin={
                labelStyle?.tickMargin ?? labelStyleDefaults.tickMargin
              }
              interval={persistentLabels ? 0 : undefined}
              axisLine={false}
              angle={labelStyle?.angle ?? labelStyleDefaults.angle}
              height={labelStyle?.height ?? labelStyleDefaults.height}
              padding={{
                left: labelStyle?.axisPadding,
                right: labelStyle?.axisPadding,
              }}
              tickFormatter={(value: string | number) =>
                shortenString(
                  chartConfig[value as keyof typeof chartConfig]
                    ?.label as string
                )
              }
              textAnchor="end"
              dx={8}
              dy={8 - (labelStyle?.height ?? 0) / 2}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="line"
                  labelDimension={labelDimension}
                  valueDimension={valueDimension}
                  locale={locale}
                />
              }
            />
            <Bar dataKey="value" radius={8}>
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground text-nowrap"
                fontSize={12}
                content={({ x, y, width, value }) => {
                  if (!y) return;
                  const centerX = (x as number) + (width as number) / 2;
                  return (
                    <text
                      x={centerX}
                      y={y}
                      textAnchor="middle"
                      dy={-8}
                      fontSize={12}
                      className="fill-foreground"
                    >
                      {`${value?.toLocaleString(locale)}${
                        valueDimension || ""
                      }`}
                    </text>
                  );
                }}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      {footerTitle && (
        <CardFooter>
          <div className="flex w-full items-start gap-2 text-sm">
            <div className="grid gap-2">
              <div className="flex items-center gap-2 leading-none font-medium">
                {footerTitle}
              </div>
              {footerDescription && (
                <div className="text-muted-foreground flex items-center gap-2 leading-none">
                  {footerDescription}
                </div>
              )}
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
