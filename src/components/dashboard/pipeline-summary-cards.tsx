import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, UserCheck, Percent, Clock } from "lucide-react";

const summaryData = [
  {
    title: "Total Candidates",
    value: "480",
    icon: Users,
    description: "+32 since last month",
  },
  {
    title: "Hired This Year",
    value: "95",
    icon: UserCheck,
    description: "+15 from last year",
  },
  {
    title: "Conversion Rate",
    value: "19.8%",
    icon: Percent,
    description: "From applicant to hire",
  },
  {
    title: "Avg. Time to Hire",
    value: "42 Days",
    icon: Clock,
    description: "-3 days from last year",
  },
];

export default function PipelineSummaryCards() {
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
