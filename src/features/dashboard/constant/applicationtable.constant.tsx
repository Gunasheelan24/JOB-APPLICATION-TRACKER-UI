import type { DashboardTableType } from "../types/applicationtable.types";
import dayjs from "dayjs";

const dashboardTableData: DashboardTableType[] = [
  {
    id: 0,
    company: "Google",
    jobTitle: "Full Stack Developer",
    location: "Chennai, India",
    date: dayjs().format("MMM DD"),
  },
  {
    id: 1,
    company: "Microsoft",
    jobTitle: "Backend Developer",
    location: "Chennai, India",
    date: dayjs().format("MMM DD"),
  },
  {
    id: 2,
    company: "Infosys",
    jobTitle: "Full Stack Developer",
    location: "Chennai, India",
    date: dayjs().format("MMM DD"),
  },
  {
    id: 3,
    company: "SysArc",
    jobTitle: "Software Engineer",
    location: "Chennai, India",
    date: dayjs().format("MMM DD"),
  },
];

export default dashboardTableData;
