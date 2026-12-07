"use client";

import { CartesianGrid, Dot, Line, LineChart, XAxis } from "recharts";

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
import { assignColors, configForLineChart } from "../componentHelpers";
import { ChartDataType } from "../types";
import { testChartData } from "../constants";
import { Button } from "./button";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import { LucideProps } from "lucide-react";

export interface LineChartCompProps {
  chartData?: ChartDataType[];
  chartConfig?: ChartConfig;
  chartTitle?: string;
  chartDescription?: string;
  footerTitle?: string;
  footerDescription?: string;
  dotsOnly?: boolean;
  lineOnly?: boolean;
  withCursor?: boolean;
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
  chartColors?: string[];
  print?: boolean;
}

export function LineChartComp(
  props: LineChartCompProps | { props: LineChartCompProps }
) {
  const {
    chartData = testChartData,
    chartConfig = configForLineChart(chartData),
    chartTitle = "Line chart",
    chartDescription,
    footerTitle,
    footerDescription,
    dotsOnly,
    lineOnly,
    withCursor,
    labelDimension,
    valueDimension,
    buttonClick,
    buttonTitle,
    buttonIcon: Icon,
    locale = "nl",
    className,
    style,
    chartColors,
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
    <Card className={"py-6 gap-2" + className} style={style}>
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
      <CardContent className={print ? "h-68.5 w-98.5 px-6" : "px-6"}>
        <ChartContainer
          className={print ? "h-68.5 w-120.5" : "lg:h-62.5 lg:w-98.5"}
          config={chartConfig}
        >
          <LineChart
            accessibilityLayer
            data={coloredData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="axis"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value: string | number) =>
                typeof value === "number" ? value.toString() : value.slice(0, 3)
              }
            />
            <ChartTooltip
              cursor={!!withCursor}
              content={
                <ChartTooltipContent
                  color={
                    lineOnly
                      ? coloredData[Math.round(coloredData.length / 2)]?.fill ??
                        ""
                      : undefined
                  }
                  indicator="line"
                  labelDimension={labelDimension}
                  valueDimension={valueDimension}
                  locale={locale}
                />
              }
            />
            <Line
              activeDot={lineOnly ? true : false}
              dataKey="value"
              type="linear"
              stroke={
                coloredData[Math.round(coloredData.length / 2)]?.fill ?? ""
              }
              connectNulls
              strokeWidth={dotsOnly ? 0 : 2}
              dot={
                lineOnly
                  ? false
                  : ({ payload, ...props }) => {
                      return (
                        <Dot
                          key={payload.axis}
                          r={payload.value ? 3 : 0}
                          cx={props.cx}
                          cy={props.cy}
                          fill={payload.fill}
                          stroke={payload.fill}
                        />
                      );
                    }
              }
            />
          </LineChart>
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
