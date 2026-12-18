import React from "react";
import { useTable } from "@tanstack/react-table";
import {
  applicationTablecolumns,
  applicationTableFeatures,
} from "../columns/application-column";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import type { ApplicationFormValues } from "../types/Index";

const ApplicationTable: React.FC = () => {
  const applicationsTableData: Array<ApplicationFormValues> = [
    {
      company: "Google",
      jobTitle: "Software Engineer",
      jobLink: "https://careers.google.com/",
      location: "Bengaluru, India",
      workMode: "HYBRID",
      jobType: "FULLTIME",
      status: "APPLIED",
      appliedOn: new Date("2026-12-01"),
      notes: "Applied through company website.",
    },
    {
      company: "Microsoft",
      jobTitle: "Full Stack Developer",
      jobLink: "https://careers.microsoft.com/",
      location: "Hyderabad, India",
      workMode: "HYBRID",
      jobType: "FULLTIME",
      status: "APPLIED",
      appliedOn: new Date("2026-12-03"),
      notes: "Technical interview scheduled.",
    },
    {
      company: "Amazon",
      jobTitle: "Backend Developer",
      jobLink: "https://www.amazon.jobs/",
      location: "Chennai, India",
      workMode: "ONSITE",
      jobType: "FULLTIME",
      status: "REJECTED",
      appliedOn: new Date("2026-12-05"),
      notes: "Received rejection email.",
    },
    {
      company: "Zoho",
      jobTitle: "Frontend Developer",
      jobLink: "https://www.zoho.com/careers/",
      location: "Chennai, India",
      workMode: "ONSITE",
      jobType: "FULLTIME",
      status: "SHORTLISTED",
      appliedOn: new Date("2026-12-07"),
      notes: "Waiting for technical round.",
    },
    {
      company: "Stripe",
      jobTitle: "React Developer",
      jobLink: "https://stripe.com/jobs",
      location: "India",
      workMode: "REMOTE",
      jobType: "FULLTIME",
      status: "APPLIED",
      appliedOn: new Date("2026-12-09"),
      notes: "",
    },
    {
      company: "Freshworks",
      jobTitle: "Software Development Engineer",
      jobLink: "https://www.freshworks.com/company/careers/",
      location: "Chennai, India",
      workMode: "HYBRID",
      jobType: "FULLTIME",
      status: "INTERVIEW_SCHEDULED",
      appliedOn: new Date("2026-12-10"),
      notes: "Completed recruiter screening.",
    },
    {
      company: "Atlassian",
      jobTitle: "Full Stack Engineer",
      jobLink: "https://www.atlassian.com/company/careers",
      location: "Bengaluru, India",
      workMode: "REMOTE",
      jobType: "FULLTIME",
      status: "APPLIED",
      appliedOn: new Date("2026-12-12"),
      notes: "Applied with updated resume.",
    },
    {
      company: "PayPal",
      jobTitle: "Node.js Developer",
      jobLink: "https://careers.pypl.com/",
      location: "Chennai, India",
      workMode: "HYBRID",
      jobType: "FULLTIME",
      status: "SHORTLISTED",
      appliedOn: new Date("2026-12-14"),
      notes: "Recruiter contacted via LinkedIn.",
    },
    {
      company: "Accenture",
      jobTitle: "Associate Software Engineer",
      jobLink: "https://www.accenture.com/",
      location: "Pune, India",
      workMode: "ONSITE",
      jobType: "FULLTIME",
      status: "REJECTED",
      appliedOn: new Date("2026-12-15"),
      notes: "Application unsuccessful.",
    },
    {
      company: "Razorpay",
      jobTitle: "Backend Engineer",
      jobLink: "https://razorpay.com/jobs/",
      location: "Bengaluru, India",
      workMode: "HYBRID",
      jobType: "FULLTIME",
      status: "APPLIED",
      appliedOn: new Date("2026-12-17"),
      notes: "",
    },
  ];

  const applicationTable = useTable({
    features: applicationTableFeatures,
    columns: applicationTablecolumns,
    data: applicationsTableData,
  });
  return (
    <Table className="border">
      <TableHeader>
        {applicationTable.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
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
          <TableRow>
            {rowModel.getAllCells().map((cell) => (
              <TableCell>
                {<applicationTable.FlexRender cell={cell} />}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ApplicationTable;
