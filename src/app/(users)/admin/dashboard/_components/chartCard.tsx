"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { BarChart, LineChart } from "@/src/components/ui/chart";

interface ChartCardProps {
  title: string;
  period?: string;
  chartType?: "bar" | "line";
  data: any[];
  xAxisDataKey: string;
  barDataKeys?: { key: string; color: string }[];
  lineDataKeys?: { key: string; color: string }[];
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  period = "Month: Jan - Mar",
  chartType = "bar",
  data,
  xAxisDataKey,
  barDataKeys = [{ key: "value", color: "#1F756E" }],
  lineDataKeys,
}) => {
  return (
    <Card className="border-2 border-[#00000033] hover:shadow-md transition-shadow duration-200 ease-in-out p-0">
      <CardHeader className="flex flex-row items-center justify-between pb-2 px-6 pt-4">
        <CardTitle className="text-md font-bold">{title}</CardTitle>
        <Button variant="outline" size="sm" className="h-8 text-sm font-normal">
          {period}
        </Button>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {chartType === "bar" ? (
          <BarChart
            data={data}
            xAxisDataKey={xAxisDataKey}
            barDataKeys={barDataKeys}
            height={250}
          />
        ) : (
          <LineChart
            data={data}
            xAxisDataKey={xAxisDataKey}
            lineDataKeys={lineDataKeys || barDataKeys}
            height={250}
          />
        )}
      </CardContent>
    </Card>
  );
};
