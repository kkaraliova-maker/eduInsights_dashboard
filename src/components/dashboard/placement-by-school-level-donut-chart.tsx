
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
} from "@/components/ui/chart"

const chartData = [
  { name: "General", value: 55422, fill: "hsl(var(--primary))" },
  { name: "Special", value: 12670, fill: "hsl(var(--chart-2))" },
  { name: "Bilingual/ESL", value: 6220, fill: "hsl(var(--chart-3))" },
  { name: "CTE", value: 4982, fill: "hsl(var(--chart-4))" },
  { name: "Other", value: 4378, fill: "hsl(var(--chart-5))" },
  { name: "No data", value: 2754, fill: "hsl(var(--muted))" },
  { name: "Compensatory", value: 2123, fill: "hsl(var(--accent))" },
  { name: "Gifted and talented", value: 1543, fill: "hsl(var(--destructive))" },
];


const chartConfig = {
  value: {
    label: "Placements",
  },
  General: {
    label: "General (61.5%)",
  },
  Special: {
    label: "Special (14.0%)",
  },
  "Bilingual/ESL": {
    label: "Bilingual/ESL (6.9%)",
  },
  CTE: {
    label: "CTE (5.5%)",
  },
  Other: {
    label: "Other (4.8%)",
  },
  "No data": {
    label: "No data (3.0%)",
  },
  Compensatory: {
    label: "Compensatory (2.3%)",
  },
  "Gifted and talented": {
    label: "Gifted and talented (2.0%)",
  },
}

export default function PlacementBySchoolLevelDonutChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Percent of placements by school level</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={80}
              strokeWidth={5}
            >
            </Pie>
             <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-3xl font-bold"
              >
                90,092
              </text>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
