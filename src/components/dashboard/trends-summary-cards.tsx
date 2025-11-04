import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Home, ArrowRightLeft } from "lucide-react";

const summaryData = [
  {
    title: 'Avg. "Employed in district"',
    value: "77.2%",
    change: "+0.75%",
    changeType: "positive",
    icon: Building,
  },
  {
    title: 'Avg. "Moved to another district"',
    value: "9%",
    change: "-1.5%",
    changeType: "negative",
    icon: ArrowRightLeft,
  },
  {
    title: 'Avg. "Employed in another district"',
    value: "13.6%",
    change: "+0.75%",
    changeType: "positive",
    icon: Home,
  },
];

export default function TrendsSummaryCards() {
  return (
    <div>
        <h2 className="text-xl font-semibold mb-4">Average rates and changes in retention and turnover, 2020-2025</h2>
        <div className="grid gap-4 md:grid-cols-3">
        {summaryData.map((item, index) => (
            <Card key={index}>
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardDescription>{item.title}</CardDescription>
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                </div>
            </CardHeader>
            <CardContent className="flex items-end justify-between">
                <div className="text-4xl font-bold">{item.value}</div>
                <Badge
                    className={
                        item.changeType === "positive"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : "bg-red-100 text-red-800 border-red-200"
                    }
                    variant="outline"
                >
                {item.change}
                </Badge>
            </CardContent>
            </Card>
        ))}
        </div>
    </div>
  );
}
