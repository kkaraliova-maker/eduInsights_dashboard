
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
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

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

export default function PlacementByStudentGroupDonutChart({ data }: { data: any[] }) {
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
              strokeWidth={5}
            >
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
