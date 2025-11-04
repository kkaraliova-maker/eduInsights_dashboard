"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

export default function PipelineSourceChart({ data }: { data: any[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Candidate Sources</CardTitle>
        <CardDescription>Breakdown of candidates by source</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[300px] w-full">
            <BarChart 
                data={data} 
                layout="vertical"
                margin={{ left: 20, right: 20 }}
            >
                <CartesianGrid horizontal={false} />
                <YAxis 
                    dataKey="source" 
                    type="category" 
                    tickLine={false} 
                    axisLine={false}
                    tickMargin={10}
                    width={100}
                />
                <XAxis dataKey="candidates" type="number" hide />
                <Tooltip 
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent />}
                />
                <Bar dataKey="candidates" radius={4}>
                </Bar>
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
