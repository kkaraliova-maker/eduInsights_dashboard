
"use client"

import { Bar, BarChart, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"

const chartData = [
  { year: 2020, employedInDistrict: 77, movedToAnotherDistrict: 11, employedInAnotherLEA: 12, total: 100 },
  { year: 2021, employedInDistrict: 77, movedToAnotherDistrict: 12, employedInAnotherLEA: 11, total: 100 },
  { year: 2022, employedInDistrict: 75, movedToAnotherDistrict: 11, employedInAnotherLEA: 14, total: 100 },
  { year: 2023, employedInDistrict: 78, movedToAnotherDistrict: 6, employedInAnotherLEA: 16, total: 100 },
  { year: 2024, employedInDistrict: 80, movedToAnotherDistrict: 5, employedInAnotherLEA: 15, total: 100 },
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
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                    <XAxis 
                        dataKey="year" 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={10} 
                    />
                    <YAxis hide domain={[0, 'dataMax + 1']} />
                    <Tooltip
                        cursor={{fill: 'hsl(var(--muted))', radius: 4}}
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                            return (
                                <div className="rounded-lg border bg-background p-3 shadow-sm min-w-[250px]">
                                <div className="text-center font-bold mb-2">{payload[0].payload.year}</div>
                                <div className="grid grid-cols-1 gap-2">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center">
                                            <div className="w-2.5 h-2.5 rounded-full mr-2" style={{backgroundColor: 'hsl(var(--primary))'}}></div>
                                            <span className="text-sm text-muted-foreground mr-2">Employed in district:</span>
                                        </div>
                                        <span className="font-bold">{`${payload[0].payload.employedInDistrict}%`}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center">
                                            <div className="w-2.5 h-2.5 rounded-full mr-2" style={{backgroundColor: 'hsl(var(--accent))'}}></div>
                                            <span className="text-sm text-muted-foreground mr-2">Moved to another district:</span>
                                        </div>
                                        <span className="font-bold">{`${payload[0].payload.movedToAnotherDistrict}%`}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center">
                                            <div className="w-2.5 h-2.5 rounded-full mr-2" style={{backgroundColor: 'hsl(var(--chart-2))'}}></div>
                                            <span className="text-sm text-muted-foreground mr-2">Employed in another LEA:</span>
                                        </div>
                                        <span className="font-bold">{`${payload[0].payload.employedInAnotherLEA}%`}</span>
                                    </div>
                                </div>
                                </div>
                            );
                            }
                            return null;
                        }}
                    />
                    <Legend 
                      align="center" 
                      verticalAlign="bottom" 
                      wrapperStyle={{paddingTop: 30}} 
                      iconType="circle"
                      payload={[
                        { value: 'Employed in district', type: 'circle', color: 'hsl(var(--primary))' },
                        { value: 'Moved to another district', type: 'circle', color: 'hsl(var(--accent))' },
                        { value: 'Employed in another LEA', type: 'circle', color: 'hsl(var(--chart-2))' },
                      ]}
                    />
                    <Bar dataKey="total" fill="hsl(var(--primary))" barSize={10} radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
