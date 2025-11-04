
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


export default function Home() {
  const [activeTab, setActiveTab] = useState("retention-turnover-subject");

  return (
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <Header />
        <div className="flex flex-1">
          <Sidebar className="hidden border-r md:flex md:flex-col">
            <SidebarTrigger className="md:hidden" />
            <SidebarContent>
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
          </Sidebar>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
              <Filters />
              <SummaryCards />
              
              {activeTab === 'retention-turnover-subject' && (
                <div>
                  <div className="grid gap-4 md:grid-cols-2 lg:gap-6 mt-4">
                    <RetentionChart />
                    <TurnoverChart />
                  </div>
                  <div className="mt-6">
                    <DistrictDataTable />
                  </div>
                </div>
              )}
              {activeTab === 'new-teacher-placement' && (
                <div className="flex items-center justify-center h-96">
                  <p className="text-muted-foreground">Placement of new teachers data will be shown here.</p>
                </div>
              )}
              {activeTab === 'trends-over-time' && (
                <div className="flex items-center justify-center h-96">
                  <p className="text-muted-foreground">Retention and turnover trends over time data will be shown here.</p>
                </div>
              )}
              {activeTab === 'pipeline-tracking' && (
                <div className="flex items-center justify-center h-96">
                  <p className="text-muted-foreground">Internal pipeline tracking data will be shown here.</p>
                </div>
              )}
          </main>
        </div>
      </div>
  );
}
