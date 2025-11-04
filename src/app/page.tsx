
'use client'
import { useState, useEffect } from 'react';
import DistrictDataTable from "@/components/dashboard/district-data-table";
import Filters from "@/components/dashboard/filters";
import Header from "@/components/dashboard/header";
import RetentionChart from "@/components/dashboard/retention-chart";
import SummaryCards from "@/components/dashboard/summary-cards";
import TurnoverChart from "@/components/dashboard/turnover-chart";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { BarChart, Briefcase, Users, LineChart } from "lucide-react";
import PlacementBySchoolLevelDonutChart from '@/components/dashboard/placement-by-school-level-donut-chart';
import PlacementBySchoolLevelBarChart from '@/components/dashboard/placement-by-school-level-bar-chart';
import PlacementByStudentGroupDonutChart from '@/components/dashboard/placement-by-student-group-donut-chart';
import PlacementByStudentGroupBarChart from '@/components/dashboard/placement-by-student-group-bar-chart';
import TrendsSummaryCards from '@/components/dashboard/trends-summary-cards';
import YearByYearChart from '@/components/dashboard/year-by-year-chart';
import PipelineSummaryCards from '@/components/dashboard/pipeline-summary-cards';
import PipelineStagesChart from '@/components/dashboard/pipeline-stages-chart';
import PipelineSourceChart from '@/components/dashboard/pipeline-source-chart';

const initialRetentionData = [
  { subject: "Math", retention: 88, fill: "var(--color-retention)" },
  { subject: "Science", retention: 92, fill: "var(--color-retention)" },
  { subject: "History", retention: 85, fill: "var(--color-retention)" },
  { subject: "English", retention: 90, fill: "var(--color-retention)" },
  { subject: "Arts", retention: 82, fill: "var(--color-retention)" },
  { subject: "P.E.", retention: 95, fill: "var(--color-retention)" },
];

const initialTurnoverData = [
  { subject: "Math", turnover: 12 },
  { subject: "Science", turnover: 8 },
  { subject: "History", turnover: 15 },
  { subject: "English", turnover: 10 },
  { subject: "Arts", turnover: 18 },
  { subject: "P.E.", turnover: 5 },
];

const initialDistrictData = [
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


export default function Home() {
  const [activeTab, setActiveTab] = useState("retention-turnover-subject");
  const [filters, setFilters] = useState({});

  const [retentionData, setRetentionData] = useState(initialRetentionData);
  const [turnoverData, setTurnoverData] = useState(initialTurnoverData);
  const [districtData, setDistrictData] = useState(initialDistrictData);

  const handleApplyFilters = (newFilters: any) => {
    setFilters(newFilters);
  };

  const downloadReport = () => {
    const dataToDownload = activeTab === 'retention-turnover-subject' ? districtData : [];
    
    if (dataToDownload.length === 0) {
      alert("No data available to download for the current view.");
      return;
    }

    const headers = Object.keys(dataToDownload[0]);
    const csvContent = [
      headers.join(','),
      ...dataToDownload.map(row => headers.map(header => (row as any)[header]).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'district-report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (Object.keys(filters).length > 0) {
      // Simulate data change on filter apply
      setRetentionData(initialRetentionData.map(d => ({ ...d, retention: d.retention - Math.floor(Math.random() * 5) })));
      setTurnoverData(initialTurnoverData.map(d => ({ ...d, turnover: d.turnover + Math.floor(Math.random() * 3) })));
      const newDistrictData = [...initialDistrictData].sort(() => 0.5 - Math.random());
      setDistrictData(newDistrictData.map(d => ({...d, teachers: d.teachers - Math.floor(Math.random() * 20)})))
    }
  }, [filters]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Sidebar>
        <Header onDownloadReport={downloadReport}>
          <SidebarTrigger className="md:hidden" />
        </Header>
        <div className="flex flex-1">
          <SidebarContent className="hidden border-r md:flex md:flex-col">
              <SidebarMenu style={{ marginTop: '65px' }}>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() => setActiveTab('retention-turnover-subject')}
                      isActive={activeTab === 'retention-turnover-subject'}
                      tooltip="Staff retention and turnover by subject data"
                      className="h-auto items-start"
                    >
                      <BarChart className="shrink-0 mt-1" />
                      <span className="flex-wrap">Staff retention and turnover by subject data</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      onClick={() => setActiveTab('new-teacher-placement')} 
                      isActive={activeTab === 'new-teacher-placement'}
                      tooltip="Placement of new teachers"
                      className="h-auto items-start"
                    >
                      <Users className="shrink-0 mt-1" />
                      <span className="flex-wrap">Placement of new teachers</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      onClick={() => setActiveTab('trends-over-time')} 
                      isActive={activeTab === 'trends-over-time'}
                      tooltip="Retention and turnover trends over time"
                      className="h-auto items-start"
                    >
                      <LineChart className="shrink-0 mt-1"/>
                      <span className="flex-wrap">Retention and turnover trends over time</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      onClick={() => setActiveTab('pipeline-tracking')} 
                      isActive={activeTab === 'pipeline-tracking'}
                      tooltip="Internal pipeline tracking"
                      className="h-auto items-start"
                    >
                      <Briefcase className="shrink-0 mt-1" />
                      <span className="flex-wrap">Internal pipeline tracking</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
          </SidebarContent>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
              {activeTab === 'retention-turnover-subject' && (
                <>
                  <Filters onApplyFilters={handleApplyFilters} />
                  <SummaryCards />
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 lg:gap-6 mt-6">
                    <RetentionChart data={retentionData} />
                    <TurnoverChart data={turnoverData} />
                  </div>
                  <div className="mt-6">
                    <DistrictDataTable data={districtData} />
                  </div>
                </>
              )}
              {activeTab === 'new-teacher-placement' && (
                <>
                  <Filters onApplyFilters={handleApplyFilters}/>
                  <div className="grid gap-6 mt-6">
                   <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
                      <PlacementBySchoolLevelDonutChart />
                      <PlacementBySchoolLevelBarChart />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
                      <PlacementByStudentGroupDonutChart />
                      <PlacementByStudentGroupBarChart />
                    </div>
                  </div>
                </>
              )}
              {activeTab === 'trends-over-time' && (
                <div className="space-y-6">
                  <Filters onApplyFilters={handleApplyFilters}/>
                  <TrendsSummaryCards />
                  <YearByYearChart />
                </div>
              )}
              {activeTab === 'pipeline-tracking' && (
                <div className="space-y-6">
                  <Filters onApplyFilters={handleApplyFilters}/>
                  <PipelineSummaryCards />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <PipelineStagesChart />
                    <PipelineSourceChart />
                  </div>
                </div>
              )}
          </main>
        </div>
      </Sidebar>
    </div>
  );
}
