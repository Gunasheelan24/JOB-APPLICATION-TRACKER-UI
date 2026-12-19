import React from "react";
import { CalendarDays, Check, Clock, Layers, X } from "lucide-react";

const ApplicationCard: React.FC = () => {
  const applicationMetric = [
    {
      id: 0,
      icon: <Layers className="size-6 text-blue-600" />,
      label: "Total Applications",
      count: 24,
    },
    {
      id: 1,
      icon: <Clock className="size-6 text-blue-600" />,
      label: "In Progress",
      count: 12,
    },
    {
      id: 2,
      icon: <Check className="size-6 text-blue-600" />,
      label: "Shortlisted",
      count: 5,
    },
    {
      id: 3,
      icon: <CalendarDays className="size-6 text-blue-600" />,
      label: "Interviews",
      count: 6,
    },
    {
      id: 4,
      icon: <X className="size-6 text-blue-600" />,
      label: "Rejected",
      count: 8,
    },
  ];
  return (
    <main className="grid sm:grid-col-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2">
      {applicationMetric.map(({ id, icon, label, count }) => (
        <section
          key={id}
          className="bg-white p-4 rounded-md flex items-center gap-5 shadow border"
        >
          <div className="p-2 rounded">
            <h1>{icon}</h1>
          </div>
          <div className="border h-12 -ms-3" />
          <div>
            <h4 className="font-medium text-sm">{label}</h4>
            <h6 className="font-bold text-xl">{count}</h6>
          </div>
        </section>
      ))}
    </main>
  );
};

export default ApplicationCard;
