
"use client"

import { Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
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
import { useMemo } from "react"

const chartConfig = {
  value: {
    label: "Placements",
  },
  General: {
    label: "General",
    color: "hsl(var(--primary))",
  },
  Special: {
    label: "Special",
    color: "hsl(var(--chart-2))",
  },
  "Bilingual/ESL": {
    label: "Bilingual/ESL",
    color: "hsl(var(--chart-3))",
  },
  CTE: {
    label: "CTE",
    color: "hsl(var(--chart-4))",
  },
  Other: {
    label: "Other",
    color: "hsl(var(--chart-5))",
  },
  "No data": {
    label: "No data",
    color: "hsl(var(--muted))",
  },
  Compensatory: {
    label: "Compensatory",
    color: "hsl(var(--accent))",
  },
  "Gifted/Talented": {
    label: "Gifted/Talented",
    color: "hsl(var(--destructive))",
  },
}

export default function PlacementBySchoolLevelDonutChart({ data }: { data: any[] }) {
    const totalPlacements = useMemo(() => {
        return data.reduce((acc, curr) => acc + curr.value, 0);
    }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Percent of placements by school level</CardTitle>
        <CardDescription>
          Distribution of new teacher placements across different school
          programs and levels.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-full max-h-[300px]"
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
              strokeWidth={32}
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
                className="-translate-y-2 grid grid-cols-2 gap-x-6 gap-y-1 [&>*]:justify-start"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
