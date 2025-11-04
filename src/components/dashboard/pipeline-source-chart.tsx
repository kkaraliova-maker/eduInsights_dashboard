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

const chartData = [
  { source: "State University", candidates: 125, fill: "hsl(var(--primary))" },
  { source: "City College", candidates: 98, fill: "hsl(var(--primary))" },
  { source: "Online Portals", candidates: 75, fill: "hsl(var(--primary))" },
  { source: "Referrals", candidates: 62, fill: "hsl(var(--primary))" },
  { source: "Other Districts", candidates: 55, fill: "hsl(var(--primary))" },
  { source: "Job Fairs", candidates: 41, fill: "hsl(var(--primary))" },
  { source: "Other", candidates: 24, fill: "hsl(var(--primary))" },
];

export default function PipelineSourceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Candidate Sources</CardTitle>
        <CardDescription>Breakdown of candidates by source</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[300px] w-full">
            <BarChart 
                data={chartData} 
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
