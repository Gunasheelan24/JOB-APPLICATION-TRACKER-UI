import React from "react";
import SectionHeader from "../applications/components/section-header";
import ApplicationsOverTime from "../analytics/components/applications-over-time";
import ApplicationStatusBreakdown from "../analytics/components/application-status-breakdown";
import DashboardTable from "./components/dashboard-table";
import { CalendarDays, CircleX, Layers, Plus, Trophy } from "lucide-react";
import ApplicationCard, { type ApplicationMetricType } from "../applications/components/application-card";

import InterviewCard from "./components/interview-card";

const Dashboard: React.FC = () => {
  // Metric
  const dashboardMetric: ApplicationMetricType[] = [
    {
      id: 0,
      icon: <Layers className="size-5 text-blue-600" />,
      label: "Total Applications",
      bgColor: "bg-[#e5f5ec]",
      count: 24,
    },
    {
      id: 1,
      icon: <CalendarDays className="size-5 text-blue-600" />,
      label: "Interviews",
      bgColor: "bg-[#e8efff]",
      count: 6,
    },
    {
      id: 2,
      icon: <Trophy className="size-5 text-green-500" />,
      label: "Offers Received",
      bgColor: "bg-[#dcfce7]",
      count: 2,
    },
    {
      id: 3,
      icon: <CircleX className="size-5 text-red-500" />,
      label: "Rejected",
      bgColor: "bg-[#feecec]",
      count: 8,
    },
  ];
  return (
    <main className="p-4 pt-5">
      <SectionHeader
        title="Analytics"
        label="Track, manage, and analyze your job applications in one place."
        buttonClass="bg-secondary text-white hover:bg-blue-500 hover:text-white py-5"
      >
        <Plus />
        Add Application
      </SectionHeader>

      <section className="mt-4">
        <ApplicationCard
          parentClassName={"grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-2"}
          applicationMetric={dashboardMetric}
        />
      </section>

      <main>
        <section className="flex flex-col xl:flex-row mt-3 gap-2 ">
          <div className="flex-1">
            <ApplicationsOverTime />
          </div>

          <div className="flex-1">
            <ApplicationStatusBreakdown />
          </div>
        </section>

        <section className="flex gap-3 flex-wrap mt-3">
          <DashboardTable />
          <InterviewCard />
        </section>
      </main>
    </main>
  );
};

export default Dashboard;
