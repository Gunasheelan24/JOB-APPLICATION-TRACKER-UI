import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";
import type { Updater } from "@tanstack/react-table";

interface CustomPaginationProps {
  currentPage: number;
  pageOption: Array<number>;
  nextPageHandler: () => void;
  previousePageHandler: () => void;
  isPreviousPageExist: () => boolean;
  isNextPageExist: () => boolean;
  changePageHandler: (updater: Updater<number>) => void;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({
  pageOption,
  nextPageHandler,
  previousePageHandler,
  isPreviousPageExist,
  isNextPageExist,
  currentPage,
  changePageHandler,
}) => {
  const windowSize = 5;
  const pageStartSize = Math.max(
    0,
    Math.min(currentPage - 2, pageOption.length - windowSize),
  );

  const pageEndSize = pageStartSize + windowSize;
  const sliceArry =
    currentPage > 1
      ? [0, ...pageOption.slice(pageStartSize, pageEndSize)]
      : [...pageOption.slice(pageStartSize, pageEndSize)];
  return (
    <main>
      <Pagination className="flex justify-end mt-3 mb-3">
        <PaginationContent>
          {/* Pagination Preview Button */}
          <PaginationItem
            className="mt-1"
            onClick={(e) => {
              e.preventDefault();
              if (isPreviousPageExist()) {
                previousePageHandler();
              }
            }}
          >
            <PaginationPrevious size={10} />
          </PaginationItem>

          {sliceArry.map((pageNumber) => (
            <PaginationItem key={pageNumber} className="p-1">
              <PaginationLink
                className="px-2.5 py-1 rounded-xl"
                isActive={pageNumber == currentPage}
                size={10}
                onClick={() => changePageHandler(pageNumber)}
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          ))}

          {/* Pagination Next Button */}
          <PaginationItem
            onClick={() => {
              if (isNextPageExist()) {
                nextPageHandler();
              }
            }}
          >
            <PaginationNext size={10} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </main>
  );
};

export default CustomPagination;
