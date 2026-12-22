import React, { useState } from "react";
import { useTable, type PaginationState } from "@tanstack/react-table";
import {
  applicationTablecolumns,
  applicationTableFeatures,
} from "../columns/application-column";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "../../../components/ui/table";
import type { ApplicationFormValues } from "../types/Index";
import CustomPagination from "../../../components/custom-ui/custom-pagination";

interface ApplicationTableProps {
  applicationsTableData: Array<ApplicationFormValues>;
}

const ApplicationTable: React.FC<ApplicationTableProps> = ({
  applicationsTableData,
}) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const applicationTable = useTable({
    features: applicationTableFeatures,
    columns: applicationTablecolumns,
    data: applicationsTableData,

    manualPagination: true,
    state: {
      pagination: pagination,
    },
    rowCount: 100,
    onPaginationChange: setPagination,
  });

  return (
    <main>
      <section>
        <Table className="border sm:min-w-[40%] md:min-w-[70%] overflow-auto bg-white">
          <TableHeader>
            {applicationTable.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="py-4 text-center">
                    {header.isPlaceholder ? null : (
                      <applicationTable.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {applicationTable.getRowModel().rows.map((rowModel) => (
              <TableRow key={rowModel.id}>
                {rowModel.getAllCells().map((cell) => (
                  <TableCell key={cell.id} className="py-4 text-center">
                    {<applicationTable.FlexRender cell={cell} />}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section>
        <CustomPagination
          nextPageHandler={applicationTable.nextPage}
          previousePageHandler={applicationTable.previousPage}
          isPreviousPageExist={applicationTable.getCanPreviousPage}
          isNextPageExist={applicationTable.getCanNextPage}
          pageOption={applicationTable.getPageOptions()}
          changePageHandler={applicationTable.setPageIndex}
          currentPage={pagination.pageIndex}
        />
      </section>
    </main>
  );
};

export default ApplicationTable;
