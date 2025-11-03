"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { subject: "Math", retention: 88, fill: "var(--color-retention)" },
  { subject: "Science", retention: 92, fill: "var(--color-retention)" },
  { subject: "History", retention: 85, fill: "var(--color-retention)" },
  { subject: "English", retention: 90, fill: "var(--color-retention)" },
  { subject: "Arts", retention: 82, fill: "var(--color-retention)" },
  { subject: "P.E.", retention: 95, fill: "var(--color-retention)" },
];

const chartConfig = {
  retention: {
    label: "Retention",
    color: "hsl(var(--accent))",
  },
};

export default function RetentionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff Retention by Subject</CardTitle>
        <CardDescription>Academic Year 2023-2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="subject"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis unit="%" />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="retention" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
