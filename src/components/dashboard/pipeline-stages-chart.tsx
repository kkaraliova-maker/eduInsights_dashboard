"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

export default function PipelineStagesChart({ data }: { data: any[] }) {
  const chartData = data.map(item => ({
    name: item.name,
    value: item.value,
    fill: item.fill,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hiring Pipeline Stages</CardTitle>
        <CardDescription>Candidate progression from application to hire</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[300px] w-full">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" name="Candidates">
                  <LabelList dataKey="value" position="top" />
                </Bar>
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
