import DistrictDataTable from "@/components/dashboard/district-data-table";
import Filters from "@/components/dashboard/filters";
import Header from "@/components/dashboard/header";
import RetentionChart from "@/components/dashboard/retention-chart";
import SummaryCards from "@/components/dashboard/summary-cards";
import TurnoverChart from "@/components/dashboard/turnover-chart";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        <SummaryCards />
        <Filters />
        <Tabs defaultValue="retention-turnover-subject">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="retention-turnover-subject">
              Staff retention and turnover by subject data
            </TabsTrigger>
            <TabsTrigger value="new-teacher-placement">
              Placement of new teachers
            </TabsTrigger>
            <TabsTrigger value="trends-over-time">
              Retention and turnover trends over time
            </TabsTrigger>
            <TabsTrigger value="pipeline-tracking">
              Internal pipeline tracking
            </TabsTrigger>
          </TabsList>
          <TabsContent value="retention-turnover-subject">
            <div className="grid gap-4 md:grid-cols-2 lg:gap-6 mt-4">
              <RetentionChart />
              <TurnoverChart />
            </div>
            <div className="mt-6">
              <DistrictDataTable />
            </div>
          </TabsContent>
          <TabsContent value="new-teacher-placement">
            <div className="flex items-center justify-center h-96">
              <p className="text-muted-foreground">Placement of new teachers data will be shown here.</p>
            </div>
          </TabsContent>
          <TabsContent value="trends-over-time">
          <div className="flex items-center justify-center h-96">
              <p className="text-muted-foreground">Retention and turnover trends over time data will be shown here.</p>
            </div>
          </TabsContent>
          <TabsContent value="pipeline-tracking">
          <div className="flex items-center justify-center h-96">
              <p className="text-muted-foreground">Internal pipeline tracking data will be shown here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
