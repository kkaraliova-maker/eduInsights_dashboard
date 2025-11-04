
'use client'
import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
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

const initialPlacementBySchoolLevelData = [
    { name: "General", value: 55422, fill: "hsl(var(--primary))" },
    { name: "Special", value: 12670, fill: "hsl(var(--chart-2))" },
    { name: "Bilingual/ESL", value: 6220, fill: "hsl(var(--chart-3))" },
    { name: "CTE", value: 4982, fill: "hsl(var(--chart-4))" },
    { name: "Other", value: 4378, fill: "hsl(var(--chart-5))" },
    { name: "No data", value: 2754, fill: "hsl(var(--muted))" },
    { name: "Compensatory", value: 2123, fill: "hsl(var(--accent))" },
    { name: "Gifted and talented", value: 1543, fill: "hsl(var(--destructive))" },
];

const initialPlacementByStudentGroupData = [
    { name: "Elementary", value: 31768, fill: "hsl(var(--primary))" },
    { name: "High School", value: 25422, fill: "hsl(var(--chart-2))" },
    { name: "Middle School", value: 18945, fill: "hsl(var(--chart-3))" },
    { name: "Multi-level", value: 11234, fill: "hsl(var(--chart-4))" },
    { name: "No data", value: 2754, fill: "hsl(var(--muted))" },
];

const initialYearByYearData = [
    { year: '2020', "employedInDistrict": 77, "movedToAnotherDistrict": 11, "employedInAnotherDistrict": 12 },
    { year: '2021', "employedInDistrict": 77, "movedToAnotherDistrict": 12, "employedInAnotherDistrict": 11 },
    { year: '2022', "employedInDistrict": 75, "movedToAnotherDistrict": 11, "employedInAnotherDistrict": 14 },
    { year: '2023', "employedInDistrict": 78, "movedToAnotherDistrict": 6, "employedInAnotherDistrict": 16 },
    { year: '2024', "employedInDistrict": 80, "movedToAnotherDistrict": 5, "employedInAnotherDistrict": 15 },
];

const initialPipelineStagesData = [
    { value: 480, name: 'Applied', fill: 'hsl(var(--primary))' },
    { value: 320, name: 'Screened', fill: 'hsl(var(--chart-2))' },
    { value: 210, name: 'Interviewed', fill: 'hsl(var(--chart-3))' },
    { value: 120, name: 'Offered', fill: 'hsl(var(--chart-4))' },
    { value: 95, name: 'Hired', fill: 'hsl(var(--chart-5))' },
];

const initialPipelineSourceData = [
    { source: "State University", candidates: 125, fill: "hsl(var(--primary))" },
    { source: "City College", candidates: 98, fill: "hsl(var(--primary))" },
    { source: "Online Portals", candidates: 75, fill: "hsl(var(--primary))" },
    { source: "Referrals", candidates: 62, fill: "hsl(var(--primary))" },
    { source: "Other Districts", candidates: 55, fill: "hsl(var(--primary))" },
    { source: "Job Fairs", candidates: 41, fill: "hsl(var(--primary))" },
    { source: "Other", candidates: 24, fill: "hsl(var(--primary))" },
];


export default function Home() {
  const [activeTab, setActiveTab] = useState("retention-turnover-subject");
  const [filters, setFilters] = useState<any>({ 'academic-year': '2023-2024' });
  const [academicYear, setAcademicYear] = useState('2023-2024');

  const [retentionData, setRetentionData] = useState(initialRetentionData);
  const [turnoverData, setTurnoverData] = useState(initialTurnoverData);
  const [districtData, setDistrictData] = useState(initialDistrictData);

  const [placementBySchoolLevelData, setPlacementBySchoolLevelData] = useState(initialPlacementBySchoolLevelData);
  const [placementByStudentGroupData, setPlacementByStudentGroupData] = useState(initialPlacementByStudentGroupData);
  const [yearByYearData, setYearByYearData] = useState(initialYearByYearData);
  const [pipelineStagesData, setPipelineStagesData] = useState(initialPipelineStagesData);
  const [pipelineSourceData, setPipelineSourceData] = useState(initialPipelineSourceData);

  const handleApplyFilters = (newFilters: any) => {
    setFilters(newFilters);
    if (newFilters['academic-year']) {
      const yearLabel = {
        '2023-2024': '2023-2024',
        '2022-2023': '2022-2023',
        '2021-2022': '2021-2022',
      }[newFilters['academic-year']];
      setAcademicYear(yearLabel || '2023-2024');
    }
  };

  const downloadReport = () => {
    const dataToDownload = activeTab === 'retention-turnover-subject' ? districtData : [];
    
    if (dataToDownload.length === 0) {
      alert("No data available to download for the current view.");
      return;
    }

    const doc = new jsPDF();
    
    doc.text("District Data Report", 14, 16);

    autoTable(doc, {
      startY: 22,
      head: [['District', 'Total Teachers', 'Retention Rate', 'Attrition Rate', 'Status']],
      body: dataToDownload.map(row => [
        row.district,
        row.teachers,
        row.retention,
        row.attrition,
        row.status,
      ]),
    });
    
    doc.save('district-report.pdf');
  };

  useEffect(() => {
    if (Object.keys(filters).length > 0) {
      // Simulate data change for all tabs
      // Tab 1
      setRetentionData(initialRetentionData.map(d => ({ ...d, retention: d.retention - Math.floor(Math.random() * 5) })));
      setTurnoverData(initialTurnoverData.map(d => ({ ...d, turnover: d.turnover + Math.floor(Math.random() * 3) })));
      const newDistrictData = [...initialDistrictData].sort(() => 0.5 - Math.random());
      setDistrictData(newDistrictData.map(d => ({...d, teachers: d.teachers - Math.floor(Math.random() * 20)})))

      // Tab 2
      setPlacementBySchoolLevelData(initialPlacementBySchoolLevelData.map(d => ({...d, value: d.value - Math.floor(Math.random() * d.value * 0.2)})));
      setPlacementByStudentGroupData(initialPlacementByStudentGroupData.map(d => ({...d, value: d.value - Math.floor(Math.random() * d.value * 0.2)})));
      
      // Tab 3
      setYearByYearData(initialYearByYearData.map(d => ({
        ...d,
        "employedInDistrict": d["employedInDistrict"] - Math.floor(Math.random() * 5),
        "movedToAnotherDistrict": d["movedToAnotherDistrict"] + Math.floor(Math.random() * 3),
        "employedInAnotherDistrict": d["employedInAnotherDistrict"] + Math.floor(Math.random() * 2),
      })));

      // Tab 4
      setPipelineStagesData(initialPipelineStagesData.map((d,i) => ({...d, value: Math.max(0, d.value - Math.floor(Math.random() * 20 * (i + 1)))})));
      setPipelineSourceData(initialPipelineSourceData.map(d => ({...d, candidates: Math.max(0, d.candidates - Math.floor(Math.random() * 15))})).sort((a,b) => b.candidates - a.candidates));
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
                    <RetentionChart data={retentionData} academicYear={academicYear} />
                    <TurnoverChart data={turnoverData} academicYear={academicYear} />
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
                      <PlacementBySchoolLevelDonutChart data={placementBySchoolLevelData} />
                      <PlacementBySchoolLevelBarChart data={placementBySchoolLevelData} />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
                      <PlacementByStudentGroupDonutChart data={placementByStudentGroupData} />
                      <PlacementByStudentGroupBarChart data={placementByStudentGroupData} />
                    </div>
                  </div>
                </>
              )}
              {activeTab === 'trends-over-time' && (
                 <>
                  <Filters onApplyFilters={handleApplyFilters}/>
                  <div className="space-y-6">
                    <TrendsSummaryCards />
                    <YearByYearChart data={yearByYearData} />
                  </div>
                </>
              )}
              {activeTab === 'pipeline-tracking' && (
                <>
                  <Filters onApplyFilters={handleApplyFilters}/>
                  <div className="space-y-6">
                    <PipelineSummaryCards />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <PipelineStagesChart data={pipelineStagesData} />
                      <PipelineSourceChart data={pipelineSourceData} />
                    </div>
                  </div>
                </>
              )}
          </main>
        </div>
      </Sidebar>
    </div>
  );
}
