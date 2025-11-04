
"use client"

import { Pie, PieChart } from "recharts"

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
} from "@/components/ui/chart"

const chartData = [
    { name: "Elementary", value: 31768, fill: "hsl(var(--primary))" },
    { name: "High School", value: 25422, fill: "hsl(var(--chart-2))" },
    { name: "Middle School", value: 18945, fill: "hsl(var(--chart-3))" },
    { name: "Multi-level", value: 11234, fill: "hsl(var(--chart-4))" },
    { name: "No data", value: 2754, fill: "hsl(var(--muted))" },
  ];
  
  
  const chartConfig = {
    value: {
      label: "Placements",
    },
    Elementary: {
        label: "Elementary",
      },
    "High School": {
        label: "High School",
      },
    "Middle School": {
        label: "Middle School",
      },
    "Multi-level": {
        label: "Multi-level",
      },
    "No data": {
        label: "No data",
      },
  }

export default function PlacementByStudentGroupDonutChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Percent of placements by student group served</CardTitle>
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
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
