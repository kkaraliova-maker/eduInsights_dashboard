import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, TrendingUp, TrendingDown, Calendar } from "lucide-react";

const summaryData = [
  {
    title: "Total Teachers",
    value: "1,250",
    icon: Users,
    description: "+20.1% from last month",
  },
  {
    title: "Retention Rate",
    value: "85.4%",
    icon: TrendingUp,
    description: "+2.3% from last year",
  },
  {
    title: "Turnover Rate",
    value: "14.6%",
    icon: TrendingDown,
    description: "-1.1% from last year",
  },
  {
    title: "Average Tenure",
    value: "7.2 Yrs",
    icon: Calendar,
    description: "Stable since last year",
  },
];

export default function SummaryCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {summaryData.map((item, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
