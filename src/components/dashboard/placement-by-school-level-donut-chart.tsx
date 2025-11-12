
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
  },
  Special: {
    label: "Special",
  },
  "Bilingual/ESL": {
    label: "Bilingual/ESL",
  },
  CTE: {
    label: "CTE",
  },
  Other: {
    label: "Other",
  },
  "No data": {
    label: "No data",
  },
  Compensatory: {
    label: "Compensatory",
  },
  "Gifted and talented": {
    label: "Gifted and talented",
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
              strokeWidth={5}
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
                className="-mt-4 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-start"
              />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
