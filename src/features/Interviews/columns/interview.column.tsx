import dayjs from "dayjs";
import { type ColumnDef, tableFeatures } from "@tanstack/react-table";
import type { InterviewTableTypes } from "../types/interview-table.types";
import { Calendar, Clock } from "lucide-react";
import { interviewModeOptions, interviewRoundOptions } from "../../applications/constants/application.constants";

export const interviewFeatures = tableFeatures({});
export const interviewColumn: Array<ColumnDef<typeof interviewFeatures, InterviewTableTypes>> = [
  {
    header: "Company & Role",
    accessorKey: "company",
    cell: ({ row }) => (
      <>
        <p className="font-semibold">{row.original.company}</p>
        <p className="text-muted-foreground">{row.original.jobTitle}</p>
      </>
    ),
  },
  {
    header: "Date & Time",
    accessorKey: "scheduledAt",
    cell: ({ row }) => (
      <>
        <p className="text-muted-foreground flex items-center gap-2">
          <Calendar size={12} className="text-black" />
          {dayjs(row.original.scheduledAt).format("MMM DD")}
        </p>
        <p className="mt-2 text-muted-foreground flex items-center gap-2">
          <Clock size={12} className="text-black" />
          {dayjs(row.original.scheduledAt).format("hh:mm A")}
        </p>
      </>
    ),
  },
  {
    header: "Round & Mode",
    cell: ({ row }) => {
      return (
        <div>
          <p className="text-muted-foreground flex gap-2 items-center">
            {interviewRoundOptions.find(({ value }) => value === row.original.interviewRound)?.icon}
            {row.original.interviewRound}
          </p>
          <p className="mt-2 text-muted-foreground flex gap-2 items-center">
            {interviewModeOptions.find(({ value }) => value == row.original.interviewMode)?.icon}
            {row.original.interviewMode.replace("_", "-")}
          </p>
        </div>
      );
    },
  },
];
