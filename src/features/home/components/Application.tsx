import React from "react";
import { BriefcaseBusiness, Check, ChevronRight } from "lucide-react";
import CreateApplication from "./Create-Application";

const Application: React.FC = () => {
  const tipsToCreateApplication = [
    { id: 0, text: "Use the official company name" },
    { id: 1, text: "Add the job link for quick access" },
    { id: 2, text: "Keep the status updated" },
    { id: 3, text: "Add notes (e.g., referral, follow-up, etc.)" },
  ];

  return (
    <main className="ps-10 pe-10 pt-4">
      <section>
        <p className="flex items-center gap-3 text-[0.8rem] font-sans">
          Applications <ChevronRight className="!w-4 stroke-2" />
          <span className="font-semibold">Add Application</span>
        </p>

        <h5 className="font-bold pt-3 text-3xl">Add Application</h5>
        <p className="pt-1 text-sm">
          Save a new job application and keep your job search organized
        </p>
      </section>

      <main className="flex gap-3">
        <CreateApplication />

        <section className="pt-5 flex-1 border p-4 rounded-xl mt-5 h-fit">
          <div className="size-12 flex items-center justify-center rounded-lg bg-sidebar-active text-black">
            <BriefcaseBusiness className="size-5 stroke-2 shrink-0" />
          </div>

          <p className="font-medium mt-3 font-sans">
            Tips for adding an application
          </p>

          <hr className="mt-2 mb-2" />

          {tipsToCreateApplication.map(({ text }) => (
            <p className="flex items-center gap-2 text-sm mt-2">
              <Check size={16} />
              {text}
            </p>
          ))}
        </section>
      </main>
    </main>
  );
};

export default Application;
