
"use client"

import { Bar, BarChart, XAxis, YAxis, Legend, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"

const chartData = [
  { level: "General", count: 55422, fill: "hsl(var(--primary))" },
  { level: "Special", count: 12670, fill: "hsl(var(--primary))" },
  { level: "Bilingual/ESL", count: 6220, fill: "hsl(var(--primary))" },
  { level: "CTE", count: 4982, fill: "hsl(var(--primary))" },
  { level: "Other", count: 4378, fill: "hsl(var(--primary))" },
  { level: "No data", count: 2754, fill: "hsl(var(--primary))" },
  { level: "Compensatory", count: 2123, fill: "hsl(var(--primary))" },
  { level: "Gifted and talented", count: 1543, fill: "hsl(var(--primary))" },
];


export default function PlacementBySchoolLevelBarChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Placement count by school level</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[300px] w-full">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ left: 10, right: 40 }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="level"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={5}
              width={120}
            />
            <Tooltip
              cursor={{ fill: "hsl(var(--muted))" }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">
                            Level
                          </span>
                          <span className="font-bold text-foreground">
                            {payload[0].payload.level}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">
                            Count
                          </span>
                          <span className="font-bold">
                            {payload[0].value?.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                }

                return null
              }}
            />
            <Bar dataKey="count" radius={4}>
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
