import type { ApplicationFormValues } from "../../applications/types/Index";

export type DashboardTableType = Pick<
  ApplicationFormValues,
  "company" | "jobTitle" | "location"
> & { id: number; date: string };
