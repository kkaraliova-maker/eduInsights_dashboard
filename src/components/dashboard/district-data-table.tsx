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

type DistrictData = {
  district: string;
  teachers: number;
  retention: string;
  attrition: string;
  status: string;
};

export default function DistrictDataTable({ data }: { data: DistrictData[] }) {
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
            {data.map((row) => (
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
