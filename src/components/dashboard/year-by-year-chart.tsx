
"use client"

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  {
    year: '2020',
    employedInDistrict: 77,
    movedToAnotherDistrict: 11,
    employedInAnotherDistrict: 12,
  },
  {
    year: '2021',
    employedInDistrict: 77,
    movedToAnotherDistrict: 12,
    employedInAnotherDistrict: 11,
  },
  {
    year: '2022',
    employedInDistrict: 75,
    movedToAnotherDistrict: 11,
    employedInAnotherDistrict: 14,
  },
  {
    year: '2023',
    employedInDistrict: 78,
    movedToAnotherDistrict: 6,
    employedInAnotherDistrict: 16,
  },
  {
    year: '2024',
    employedInDistrict: 80,
    movedToAnotherDistrict: 5,
    employedInAnotherDistrict: 15,
  },
];

const CustomLegend = (props: any) => {
  const { payload } = props;
  return (
    <div className="flex justify-center gap-6 pt-4">
      {payload.map((entry: any, index: number) => (
        <div key={`item-${index}`} className="flex items-center gap-2">
          <div style={{ width: 12, height: 12, backgroundColor: entry.color, borderRadius: '2px' }} />
          <span className="text-sm text-muted-foreground">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};


export default function YearByYearChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Year-by-year retention and turnover rates</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            barCategoryGap="35%"
          >
            <XAxis type="number" hide domain={[0, 100]} />
            <YAxis 
              dataKey="year" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              width={50}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 14 }}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }} 
              contentStyle={{ display: 'none' }}
            />
            <Legend content={<CustomLegend />} verticalAlign="bottom" />
            
            <Bar dataKey="employedInDistrict" stackId="a" fill="#3b82f6" radius={[4, 0, 0, 4]}>
              <LabelList dataKey="employedInDistrict" position="center" formatter={(value: number) => `${value}%`} className="fill-white font-bold" />
            </Bar>
            <Bar dataKey="movedToAnotherDistrict" stackId="a" fill="#8b5cf6">
               <LabelList dataKey="movedToAnotherDistrict" position="center" formatter={(value: number) => `${value}%`} className="fill-white font-bold" />
            </Bar>
            <Bar dataKey="employedInAnotherDistrict" stackId="a" fill="#22d3ee" radius={[0, 4, 4, 0]}>
               <LabelList dataKey="employedInAnotherDistrict" position="center" formatter={(value: number) => `${value}%`} className="fill-white font-bold" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
