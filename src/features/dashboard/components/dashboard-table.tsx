import React from "react";
import dashboardTableData from "../constant/applicationtable.constant";
import { MoveUpRight } from "lucide-react";
import { useTable } from "@tanstack/react-table";
import {
  dashboardTableColumns,
  dashboardTableFeatures,
} from "../columns/dashboardtable.column";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Table,
} from "../../../components/ui/table";

const DashboardTable: React.FC = () => {
  const dashboardTable = useTable({
    columns: dashboardTableColumns,
    data: dashboardTableData,
    features: dashboardTableFeatures,
  });

  return (
    <>
      <Card className="h-full flex-1/2">
        <CardHeader className="flex items-center justify-between px-5">
          <div>
            <CardTitle>Upcoming Interviews</CardTitle>
            <CardDescription className="text-[0.6rem] md:text-sm">
              Stay prepared for your scheduled interviews.
            </CardDescription>
          </div>
          <div>
            <Button variant="outline">
              View All <MoveUpRight className="size-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table className="bg-white rounded-xl">
            <TableHeader>
              {dashboardTable.getHeaderGroups().map(({ headers, id }) => (
                <TableRow className="bg-[#effcf5]" key={id}>
                  {headers.map((header) => (
                    <TableHead className="p-3" key={header.id}>
                      {header.isPlaceholder ? null : (
                        <dashboardTable.FlexRender header={header} />
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {dashboardTable.getRowModel().rows.map((rowModel) => (
                <TableRow key={rowModel.id}>
                  {rowModel.getAllCells().map((cell) => (
                    <TableCell className="p-3 cursor-pointer" key={cell.id}>
                      <dashboardTable.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
};

export default DashboardTable;
