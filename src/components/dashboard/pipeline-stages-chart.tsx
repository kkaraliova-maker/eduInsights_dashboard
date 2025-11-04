"use client"

import { FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const data = [
  {
    value: 480,
    name: 'Applied',
    fill: 'hsl(var(--primary))',
  },
  {
    value: 320,
    name: 'Screened',
    fill: 'hsl(var(--chart-2))',
  },
  {
    value: 210,
    name: 'Interviewed',
    fill: 'hsl(var(--chart-3))',
  },
  {
    value: 120,
    name: 'Offered',
    fill: 'hsl(var(--chart-4))',
  },
  {
    value: 95,
    name: 'Hired',
    fill: 'hsl(var(--chart-5))',
  },
];

export default function PipelineStagesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hiring Pipeline Stages</CardTitle>
        <CardDescription>Candidate progression from application to hire</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <FunnelChart>
            <Tooltip />
            <Funnel
              dataKey="value"
              data={data}
              isAnimationActive
            >
              <LabelList position="right" fill="#000" stroke="none" dataKey="name" />
              <LabelList position="center" fill="#fff" stroke="none" dataKey="value" formatters={(value: number) => `${value}`} />
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
