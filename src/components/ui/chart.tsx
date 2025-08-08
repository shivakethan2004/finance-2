"use client";

import type React from "react";

import {
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart as RechartsLineChart,
  Line,
  type TooltipProps,
  ReferenceLine,
} from "recharts";
import { cn } from "@/src/lib/utils";

interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  height?: number;
  children: React.ReactElement;
}

export function Chart({
  height = 300,
  className,
  children,
  ...props
}: ChartProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      <ResponsiveContainer width="100%" height={height}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}

import { Cell } from "recharts";

interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: any[];
  height?: number;
  xAxisDataKey: string;
  barDataKeys: { key: string; color: string }[];
}

export function BarChart({
  data,
  height = 300,
  xAxisDataKey,
  barDataKeys,
  className,
  ...props
}: BarChartProps) {
  const processedData = data.map((item) => {
    if (barDataKeys[0].color === "color" && item.color) {
      return item;
    }
    return item;
  });

  const barSize = 50;

  return (
    <div className={cn("w-full", className)} {...props}>
      <Chart height={height}>
        <RechartsBarChart
          data={processedData}
          margin={{ top: 10, right: 30, left: 10, bottom: 0 }}
        >
          {/* No grid lines but keep the X and Y axes */}
          <XAxis dataKey={xAxisDataKey} axisLine={true} tickLine={false} />
          <YAxis
            axisLine={true}
            tickLine={false}
            label={{
              value: "Expense",
              angle: -90,
              position: "insideLeft",
              style: {
                textAnchor: "middle",
                fill: "#000000B2",
                fontSize: 12,
                fontWeight: 700,
              },
            }}
          />
          <Tooltip content={<ChartTooltip />} cursor={false} />
          {barDataKeys.map((bar, index) => (
            <Bar
              key={index}
              dataKey={bar.key}
              fill={bar.color === "color" ? undefined : bar.color}
              fillOpacity={1}
              radius={[4, 4, 0, 0]}
              barSize={barSize}
              isAnimationActive={false}
            >
              {bar.color === "color" &&
                processedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
            </Bar>
          ))}
        </RechartsBarChart>
      </Chart>
    </div>
  );
}

interface LineChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: any[];
  height?: number;
  xAxisDataKey: string;
  lineDataKeys: { key: string; color: string }[];
}

export function LineChart({
  data,
  height = 300,
  xAxisDataKey,
  lineDataKeys,
  className,
  ...props
}: LineChartProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      <Chart height={height}>
        <RechartsLineChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="0" vertical={false} />

          <XAxis
            dataKey={xAxisDataKey}
            axisLine={false}
            tickLine={false}
            padding={{ left: 40, right: 40 }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            label={{
              value: "Revenue",
              angle: -90,
              position: "insideLeft",
              style: {
                textAnchor: "middle",
                fill: "#000000B2",
                fontSize: 12,
                fontWeight: 700,
              },
            }}
            domain={["auto", "auto"]}
            tickCount={5}
          />

          <Tooltip content={<ChartTooltip />} cursor={false} />

          {lineDataKeys.map((line, index) => (
            <Line
              key={index}
              type="linear"
              dataKey={line.key}
              stroke={line.color === "color" ? undefined : line.color}
              strokeWidth={2}
              activeDot={{ r: 6 }}
              dot={true}
              isAnimationActive={false}
            />
          ))}
        </RechartsLineChart>
      </Chart>
    </div>
  );
}

function ChartTooltip({ active, payload, label }: TooltipProps<any, any>) {
  if (active && payload && payload.length) {
    return (
      <div className="inline-block rounded-lg border bg-background px-4 py-2 shadow-lg text-center">
        <div className="flex flex-col items-center justify-center space-y-1">
          <span className="text-sm text-black font-semibold capitalize tracking-wide">
            {label}
          </span>
          <span className="font-bold text-primary">${payload[0].value}</span>
        </div>
      </div>
    );
  }

  return null;
}
