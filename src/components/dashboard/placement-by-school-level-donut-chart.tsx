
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
import { useMemo } from "react"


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
              data={data}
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
                {totalPlacements.toLocaleString()}
              </text>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
