
'use client'
import { useState } from 'react';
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


export default function Home() {
  const [activeTab, setActiveTab] = useState("retention-turnover-subject");

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Sidebar>
        <Header>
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
                  <Filters />
                  <SummaryCards />
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 lg:gap-6 mt-6">
                    <RetentionChart />
                    <TurnoverChart />
                  </div>
                  <div className="mt-6">
                    <DistrictDataTable />
                  </div>
                </>
              )}
              {activeTab === 'new-teacher-placement' && (
                <>
                  <Filters />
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
                  <Filters />
                  <TrendsSummaryCards />
                  <YearByYearChart />
                </div>
              )}
              {activeTab === 'pipeline-tracking' && (
                <div className="space-y-6">
                  <Filters />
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
