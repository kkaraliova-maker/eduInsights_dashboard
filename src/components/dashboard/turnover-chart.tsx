"use client";

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  { subject: "Math", turnover: 12 },
  { subject: "Science", turnover: 8 },
  { subject: "History", turnover: 15 },
  { subject: "English", turnover: 10 },
  { subject: "Arts", turnover: 18 },
  { subject: "P.E.", turnover: 5 },
];

const chartConfig = {
  turnover: {
    label: "Turnover",
    color: "hsl(var(--primary))",
  },
};

export default function TurnoverChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff Turnover by Subject</CardTitle>
        <CardDescription>Academic Year 2023-2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="subject"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              unit="%"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="turnover"
              type="monotone"
              stroke="var(--color-turnover)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
