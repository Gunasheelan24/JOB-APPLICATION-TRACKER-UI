import { tableFeatures, type ColumnDef } from "@tanstack/react-table";
import type { DashboardTableType } from "../types/applicationtable.types";

export const dashboardTableFeatures = tableFeatures({});

export const dashboardTableColumns: Array<
  ColumnDef<typeof dashboardTableFeatures, DashboardTableType>
> = [
  {
    header: () => <p className="text-muted-foreground">Company</p>,
    accessorKey: "company",
    cell: ({ getValue }) => <p className="font-medium">{getValue<string>()}</p>,
  },
  {
    header: () => <p className="text-muted-foreground">Job Title</p>,
    accessorKey: "jobTitle",
    cell: (row) => (
      <p className="text-muted-foreground">{row.getValue<string>()}</p>
    ),
  },
  {
    header: () => <p className="text-muted-foreground">Date</p>,
    accessorKey: "date",
    cell: (row) => (
      <p className="text-muted-foreground">{row.getValue<string>()}</p>
    ),
  },
];
