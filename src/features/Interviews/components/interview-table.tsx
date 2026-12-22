import React, { useState } from "react";
import { useTable } from "@tanstack/react-table";
import { interviewData } from "../constants/interview.constant";
import { interviewColumn, interviewFeatures } from "../columns/interview.column";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table";
import InterviewCard from "../../dashboard/components/interview-card";
import InterviewDate from "./interview-date";

const InterwiewTable: React.FC = () => {
  const interviewTable = useTable({
    features: interviewFeatures,
    columns: interviewColumn,
    data: interviewData,
  });

  return (
    <main className="mt-3 flex gap-3 flex-wrap">
      <section className="flex-1">
        <Table className="bg-white rounded-md">
          <TableHeader>
            {interviewTable.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead className="p-5" key={header.id}>
                    {header.isPlaceholder ? null : <interviewTable.FlexRender header={header} />}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {interviewTable.getRowModel().rows.map((rowModel) => (
              <TableRow key={rowModel.id}>
                {rowModel.getAllCells().map((cell) => (
                  <TableCell className="p-4" key={cell.id}>
                    <interviewTable.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
      <section className="min-w-[350px] h-full flex md:flex-col max-[551px]:!flex-col max-[1066px]:w-full max-[1066px]:!flex-row gap-3">
        <InterviewDate data={interviewData} />
        <InterviewCard />
      </section>
    </main>
  );
};

export default InterwiewTable;
