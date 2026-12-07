"use client";

import { Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig,
} from "@/components/ui/chart";
import { assignColors, configFromData } from "../componentHelpers";
import { ChartDataType } from "../types";
import { testChartData } from "../constants";
import { Button } from "./button";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import { LucideProps } from "lucide-react";

export interface PieChartCompProps {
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
  chartColors?: string[];
  print?: boolean;
}

export function PieChartComp(
  props: PieChartCompProps | { props: PieChartCompProps }
) {
  const {
    chartData = testChartData,
    chartConfig = configFromData(chartData),
    chartTitle = "Pie chart",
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
      <CardHeader className="items-center pb-0 gap-0">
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
      <CardContent
        className={
          print
            ? "flex flex-row h-68.5 pr-4"
            : "flex-1 pb-0 px-4 gap-1 xs:flex xs:flex-row h-full w-full"
        }
      >
        <ChartContainer
          config={chartConfig}
          className={
            print
              ? "[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-6/5 w-full pb-0"
              : "[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-6/5 max-xs:h-full xs:w-full max-xs:max-h-62.5 lg:h-62.5 pb-0"
          }
        >
          <PieChart data={coloredData}>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  nameKey="value"
                  labelKey="axis"
                  indicator="line"
                  labelDimension={labelDimension}
                  valueDimension={valueDimension}
                  locale={locale}
                />
              }
            />
            <Pie
              className="*:translate-y-2 max-xs:*:translate-y-4"
              data={coloredData}
              dataKey="value"
              nameKey="axis"
              label={({ value }: { value: number }) =>
                valueDimension
                  ? `${value.toLocaleString(locale)}${valueDimension}`
                  : value.toLocaleString(locale)
              }
            />
            <ChartLegend
              content={<ChartLegendContent nameKey="axis" />}
              className="max-xs:translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center xs:hidden"
            />
          </PieChart>
        </ChartContainer>
        <div className="flex flex-col gap-2 justify-center max-xs:hidden">
          {coloredData.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <div
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor:
                    item.fill || `hsl(var(--chart-${index + 1}))`,
                }}
              />
              <span>{item.axisName?.slice(0, 15)}</span>
            </div>
          ))}
        </div>
      </CardContent>
      {footerTitle && (
        <CardFooter className="flex-col gap-2 text-sm">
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
