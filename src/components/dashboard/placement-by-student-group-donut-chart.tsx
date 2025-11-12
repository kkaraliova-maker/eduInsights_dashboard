
"use client"

import { Pie, PieChart } from "recharts"
import { useMemo } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

  const chartConfig = {
    value: {
      label: "Placements",
    },
    Elementary: {
        label: "Elementary",
        color: "hsl(var(--primary))",
      },
    "High School": {
        label: "High School",
        color: "hsl(var(--chart-2))",
      },
    "Middle School": {
        label: "Middle School",
        color: "hsl(var(--chart-3))",
      },
    "Multi-level": {
        label: "Multi-level",
        color: "hsl(var(--chart-4))",
      },
    "No data": {
        label: "No data",
        color: "hsl(var(--muted))",
      },
  }

export default function PlacementByStudentGroupDonutChart({ data }: { data: any[] }) {
  const totalPlacements = useMemo(() => {
    return data.reduce((acc, curr) => acc + curr.value, 0);
  }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Percent of placements by student group served</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={24}
            >
            <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-foreground text-3xl font-bold"
              >
                {totalPlacements.toLocaleString()}
              </text>
            </Pie>
            <ChartLegend
                content={<ChartLegendContent nameKey="name" />}
                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
