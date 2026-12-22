import { Badge } from "../ui/badge";
import type { ComponentProps } from "react";
import type { ApplicationFormValues } from "../../features/applications/types/Index";

const statusColor: Record<ApplicationFormValues["status"], string> = {
  APPLIED: "bg-blue-50 text-blue-700",
  UNDER_REVIEW: "bg-amber-50 text-amber-700",
  SHORTLISTED: "bg-cyan-50 text-cyan-700",
  ASSESSMENT: "bg-orange-50 text-orange-700",
  INTERVIEW_SCHEDULED: "bg-violet-50 text-violet-700",
  INTERVIEW_COMPLETED: "bg-indigo-50 text-indigo-700",
  OFFER_RECEIVED: "bg-teal-50 text-teal-700",
  OFFER_ACCEPTED: "bg-emerald-50 text-emerald-700",
  OFFER_DECLINED: "bg-pink-50 text-pink-700",
  REJECTED: "bg-red-50 text-red-700",
  WITHDRAWN: "bg-slate-100 text-slate-600",
  NO_RESPONSE: "bg-zinc-100 text-zinc-600",
};

interface CustomBadgeProps extends ComponentProps<typeof Badge> {
  status: ApplicationFormValues["status"];
}

const CustomBadge: React.FC<CustomBadgeProps> = ({ status, ...props }) => {
  return (
    <Badge
      className={statusColor[status] ?? "bg-gray-100 text-gray-700"}
      {...props}
    >
      <div>
        <p>{status}</p>
      </div>
    </Badge>
  );
};

export default CustomBadge;
