import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const tableData = [
  {
    district: "Northwood District",
    teachers: 450,
    retention: "88%",
    attrition: "12%",
    status: "Improving",
  },
  {
    district: "South Valley Unified",
    teachers: 320,
    retention: "91%",
    attrition: "9%",
    status: "Stable",
  },
  {
    district: "Eastside Charter",
    teachers: 180,
    retention: "82%",
    attrition: "18%",
    status: "Action Needed",
  },
  {
    district: "Westgate Academy",
    teachers: 300,
    retention: "85%",
    attrition: "15%",
    status: "Stable",
  },
  {
    district: "Bayview Public Schools",
    teachers: 510,
    retention: "89%",
    attrition: "11%",
    status: "Improving",
  },
];

export default function DistrictDataTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Data by District</CardTitle>
        <CardDescription>
          Aggregated teacher retention and attrition data across districts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>District</TableHead>
              <TableHead className="text-center">Total Teachers</TableHead>
              <TableHead className="text-center">Retention Rate</TableHead>
              <TableHead className="text-center">Attrition Rate</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((row) => (
              <TableRow key={row.district}>
                <TableCell className="font-medium">{row.district}</TableCell>
                <TableCell className="text-center">{row.teachers}</TableCell>
                <TableCell className="text-center">{row.retention}</TableCell>
                <TableCell className="text-center">{row.attrition}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={
                      row.status === "Improving"
                        ? "default"
                        : row.status === "Action Needed"
                        ? "destructive"
                        : "secondary"
                    }
                    className="capitalize"
                  >
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
