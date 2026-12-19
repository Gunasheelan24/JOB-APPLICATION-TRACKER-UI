import React from "react";

export interface ApplicationMetricType {
  id: number;
  icon: React.JSX.Element;
  label: string;
  bgColor: string;
  count: number;
}

interface ApplicationCardProp {
  applicationMetric: ApplicationMetricType[];
  parentClassName: string;
}

const ApplicationCard: React.FC<ApplicationCardProp> = ({
  applicationMetric,
  parentClassName,
}) => {
  return (
    <main className={parentClassName}>
      {applicationMetric.map(({ id, icon, label, count, bgColor }) => (
        <section
          key={id}
          className="bg-white px-3 py-3 rounded-md flex flex-col gap-1 shadow border"
        >
          <h4 className="text-sm font-normal mt-2 text-muted-foreground">
            {label}
          </h4>
          <div className="mt-1">
            <div className="flex items-center justify-between">
              <h6 className="font-bold text-2xl">{count}</h6>
              <div
                className={`inline-flex justify-center items-center self-start p-2 rounded-xl ${bgColor}`}
              >
                <h1>{icon}</h1>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
};

export default ApplicationCard;
