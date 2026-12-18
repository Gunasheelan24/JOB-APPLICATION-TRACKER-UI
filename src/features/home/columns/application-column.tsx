import dayJs from "dayjs";
import { tableFeatures } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import type { ApplicationFormValues } from "../types/Index";
import { Badge } from "../../../components/ui/badge";

export const applicationTableFeatures = tableFeatures({});

export const applicationTablecolumns: Array<
  ColumnDef<typeof applicationTableFeatures, ApplicationFormValues>
> = [
  {
    accessorKey: "company",
    header: "Company",
  },
  {
    accessorKey: "jobTitle",
    header: "Role",
  },
  {
    accessorKey: "location",
    header: "Location",
  },
  {
    accessorKey: "jobType",
    header: "Job Type",
    cell: ({ row: { original } }) => (
      <Badge variant="outline">{original.jobType}</Badge>
    ),
  },
  {
    accessorKey: "workMode",
    header: "Work Mode",
    cell: ({ row }) => (
      <Badge variant="destructive">{row.original.workMode}</Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "appliedOn",
    header: "Applied On",
    cell: ({ row }) => {
      const appliedDate = dayJs(row.original.appliedOn).format(
        "MM/DD/YYYY h:mm A",
      );
      return <p>{appliedDate}</p>;
    },
  },
  {
    accessorKey: "jobLink",
    header: "link",
    cell: ({ getValue }) => (
      <a className="text-red-500 underline" href={getValue<string>()}>
        Click
      </a>
    ),
  },
];
