
"use client"

import { Bar, BarChart, XAxis, YAxis, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"

const chartData = [
  { group: "Elementary", count: 31768, fill: "hsl(var(--primary))" },
  { group: "High School", count: 25422, fill: "hsl(var(--primary))" },
  { group: "Middle School", count: 18945, fill: "hsl(var(--primary))" },
  { group: "Multi-level", count: 11234, fill: "hsl(var(--primary))" },
  { group: "No data", count: 2754, fill: "hsl(var(--primary))" },
];


export default function PlacementByStudentGroupBarChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Placement count by student group served</CardTitle>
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
              dataKey="group"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={5}
              width={100}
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
                            Group
                          </span>
                          <span className="font-bold text-foreground">
                            {payload[0].payload.group}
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
