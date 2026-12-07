"use client";

import { Area, AreaChart, CartesianGrid, Dot, XAxis } from "recharts";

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

export interface AreaChartCompProps {
  chartData?: ChartDataType[];
  chartConfig?: ChartConfig;
  chartTitle?: string;
  chartDescription?: string;
  footerTitle?: string;
  footerDescription?: string;
  withDots?: boolean;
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

export function AreaChartComp(
  props: AreaChartCompProps | { props: AreaChartCompProps }
) {
  const {
    chartData = assignColors(testChartData),
    chartConfig = configForLineChart(chartData),
    chartTitle = "Area chart",
    chartDescription,
    footerTitle,
    footerDescription,
    withDots,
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
      <CardContent className={print ? "h-65.5 w-98.5 px-6" : "px-6"}>
        <ChartContainer
          className={print ? "h-62.5" : "lg:h-62.5"}
          config={chartConfig}
        >
          <AreaChart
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
              cursor={false}
              content={
                <ChartTooltipContent
                  color={
                    withDots
                      ? undefined
                      : coloredData[Math.round(coloredData.length / 2)]?.fill ??
                        ""
                  }
                  indicator="line"
                  labelDimension={labelDimension}
                  valueDimension={valueDimension}
                  locale={locale}
                />
              }
            />
            <Area
              activeDot={withDots ? false : true}
              dataKey="value"
              type="linear"
              fill="var(--color-value)"
              fillOpacity={0.4}
              stroke="var(--color-value)"
              strokeWidth={2}
              dot={
                !withDots
                  ? false
                  : ({ payload, ...props }) => {
                      return (
                        <Dot
                          key={payload.axis}
                          r={5}
                          cx={props.cx}
                          cy={props.cy}
                          fill={payload.fill}
                          stroke={payload.fill}
                        />
                      );
                    }
              }
            />
          </AreaChart>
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
