"use client"

import { Bar, BarChart, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LabelList } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"

const chartData = [
  { year: 2020, employedInDistrict: 77, movedToAnotherDistrict: 11, employedInAnotherDistrict: 12 },
  { year: 2021, employedInDistrict: 77, movedToAnotherDistrict: 12, employedInAnotherDistrict: 11 },
  { year: 2022, employedInDistrict: 75, movedToAnotherDistrict: 11, employedInAnotherDistrict: 14 },
  { year: 2023, employedInDistrict: 78, movedToAnotherDistrict: 6, employedInAnotherDistrict: 16 },
  { year: 2024, employedInDistrict: 80, movedToAnotherDistrict: 5, employedInAnotherDistrict: 15 },
];


export default function YearByYearChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Year-by-year retention and turnover rates</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                    stackOffset="expand"
                >
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis
                        dataKey="year"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                    />
                    <Tooltip
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                            return (
                                <div className="rounded-lg border bg-background p-2 shadow-sm">
                                <div className="text-center font-bold mb-2">{payload[0].payload.year}</div>
                                <div className="grid grid-cols-1 gap-2">
                                    {payload.map((p, i) => (
                                    <div key={i} className="flex justify-between items-center">
                                        <div className="flex items-center">
                                        <div className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: p.color}}></div>
                                        <span className="text-sm text-muted-foreground mr-2">{p.name}:</span>
                                        </div>
                                        <span className="font-bold">{`${p.value}%`}</span>
                                    </div>
                                    ))}
                                </div>
                                </div>
                            );
                            }
                            return null;
                        }}
                    />
                    <Legend align="center" verticalAlign="bottom" wrapperStyle={{paddingTop: 20}} iconType="circle" />
                    <Bar dataKey="employedInDistrict" name="Employed in district" stackId="a" fill="hsl(var(--primary))">
                        <LabelList dataKey="employedInDistrict" position="center" formatter={(value: number) => `${value}%`} className="fill-primary-foreground" />
                    </Bar>
                    <Bar dataKey="movedToAnotherDistrict" name="Moved to another district" stackId="a" fill="hsl(var(--accent))">
                        <LabelList dataKey="movedToAnotherDistrict" position="center" formatter={(value: number) => `${value}%`} className="fill-accent-foreground" />
                    </Bar>
                     <Bar dataKey="employedInAnotherDistrict" name="Employed in another district" stackId="a" fill="hsl(var(--chart-2))" >
                        <LabelList dataKey="employedInAnotherDistrict" position="center" formatter={(value: number) => `${value}%`} className="fill-primary-foreground" />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
