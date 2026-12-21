import type { ApplicationFormValues } from "../../home/types/Index";

export type DashboardTableType = Pick<
  ApplicationFormValues,
  "company" | "jobTitle" | "location"
> & { id: number; date: string };
