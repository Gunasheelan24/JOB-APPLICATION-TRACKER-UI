import dayJs from "dayjs";
import CustomBadge from "../../../components/custom-ui/custom-badge";
import { Badge } from "../../../components/ui/badge";
import { rowPaginationFeature, tableFeatures } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import type { ApplicationFormValues } from "../types/Index";

export const applicationTableFeatures = tableFeatures({
  rowPaginationFeature: rowPaginationFeature,
});

export const applicationTablecolumns: Array<
  ColumnDef<typeof applicationTableFeatures, ApplicationFormValues>
> = [
  {
    accessorKey: "company",
    header: "Company",
  },
  {
    accessorKey: "jobTitle",
    header: "Job Title",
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
    cell: ({ row }) => <CustomBadge status={row.original.status} />,
  },
  {
    accessorKey: "appliedOn",
    header: "Applied On",
    cell: ({ row }) => {
      const appliedDate = dayJs(row.original.appliedOn).format("DD/MM/YYYY");
      const appliedTime = dayJs(row.original.appliedOn).format("h:mm A");
      return (
        <div className="text-center">
          <p>{appliedDate}</p>
          <p>{appliedTime}</p>
        </div>
      );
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
