import React from "react";
import SectionHeader from "../applications/components/section-header";
import InterwiewTable from "./components/interview-table";
import ApplicationCard from "../applications/components/application-card";
import { CalendarClock, CalendarDays, CircleCheck, Hourglass, Plus, Trophy } from "lucide-react";

const Interviews: React.FC = () => {
  const interviewCardMetric = [
    {
      id: 0,
      icon: <CalendarClock className="size-5 text-green-700" />,
      label: "Upcoming",
      bgColor: "bg-[#e5f5ec]",
      count: 24,
    },
    {
      id: 1,
      icon: <CalendarDays className="size-5 text-amber-600" />,
      label: "This week",
      bgColor: "bg-[#fff4db]",
      count: 12,
    },
    {
      id: 2,
      icon: <CircleCheck className="size-5 text-blue-600" />,
      label: "Completed",
      bgColor: "bg-[#e8efff]",
      count: 5,
    },
    {
      id: 3,
      icon: <Hourglass className="size-5 text-purple-600" />,
      label: "Awaiting Result",
      bgColor: "bg-[#f3e8ff]",
      count: 6,
    },
    {
      id: 4,
      icon: <Trophy className="size-5 text-green-600" />,
      label: "Offers Received",
      bgColor: "bg-[#dcfce7]",
      count: 2,
    },
  ];
  return (
    <main className="p-4 pt-5">
      <section>
        <SectionHeader
          title="Interviews"
          buttonClass="bg-secondary text-white hover:bg-blue-500 hover:text-white py-5"
          label="Manage your interview schedule and prepare for your next opportunity"
        >
          <Plus />
          Add Application
        </SectionHeader>
        <ApplicationCard
          applicationMetric={interviewCardMetric}
          parentClassName={"grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2 mt-3"}
        />
      </section>

      <section>
        <InterwiewTable />
      </section>
    </main>
  );
};

export default Interviews;
