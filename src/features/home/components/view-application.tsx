import React from "react";
import ApplicationCard from "./application-card";
import ApplicationTable from "./application-table";
import EmptyApplication from "./empty-application";
import SectionHeader from "./section-header";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Controller, useForm } from "react-hook-form";
import { applicationStatusOptions } from "../constants/application.constants";
import { ButtonGroup } from "../../../components/ui/button-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import {
  CalendarDays,
  Clock,
  Layers,
  ListTodo,
  CircleX,
  Trophy,
  SquareKanban,
  Table,
} from "lucide-react";
import type { searchApplicationType } from "../schemas/application.schema";
import type { ApplicationFormValues } from "../types/Index";

const ViewApplication: React.FC = () => {
  const { register, control, handleSubmit } = useForm<searchApplicationType>({
    defaultValues: {
      search: "",
      status: "",
      date: new Date(),
    },
  });

  const handleSearch = (value: searchApplicationType) => {
    console.log(value);
  };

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

  const applicationMetric = [
    {
      id: 0,
      icon: <Layers className="size-5 text-blue-600" />,
      label: "Total Applications",
      bgColor: "bg-[#e5f5ec]",
      count: 24,
    },
    {
      id: 1,
      icon: <Clock className="size-5 text-green-600" />,
      label: "In Progress",
      bgColor: "bg-[#fff4db]",
      count: 12,
    },
    {
      id: 2,
      icon: <ListTodo className="size-5 text-blue-600" />,
      label: "Shortlisted",
      bgColor: "bg-[#e8efff]",
      count: 5,
    },
    {
      id: 3,
      icon: <CalendarDays className="size-5 text-blue-600" />,
      label: "Interviews",
      bgColor: "bg-[#e8efff]",
      count: 6,
    },
    {
      id: 4,
      icon: <Trophy className="size-5 text-green-500" />,
      label: "Offers Received",
      bgColor: "bg-[#dcfce7]",
      count: 2,
    },
    {
      id: 5,
      icon: <CircleX className="size-5 text-red-500" />,
      label: "Rejected",
      bgColor: "bg-[#feecec]",
      count: 8,
    },
  ];
  return (
    <main className="flex-1 min-h-0 overflow-auto p-4 pt-5">
      <SectionHeader
        title="App Applications"
        label="Track and manage all your job application in one place"
      />

      {!applicationsTableData.length ? (
        <div>
          <EmptyApplication />
        </div>
      ) : (
        <>
          <section className="mt-5 h-full">
            <ApplicationCard
              parentClassName={
                "grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2"
              }
              applicationMetric={applicationMetric}
            />
          </section>

          <section className="flex justify-between mt-5 bg-w rounded-t-md shadow-sm border border-b-0 items-center p-3 bg-white">
            <div>
              <form
                onSubmit={handleSubmit(handleSearch)}
                className="flex items-center flex-wrap  gap-2"
              >
                <Input
                  type="text"
                  placeholder="Search application"
                  id="search"
                  className="py-5 w-82 border-[#e5e5e5]"
                  {...register("search")}
                />

                <Controller
                  name="status"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Select
                      items={applicationStatusOptions}
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        onBlur={field.onBlur}
                        ref={field.ref}
                        aria-invalid={fieldState.invalid}
                        className="py-5 w-40 border-[#e5e5e5]"
                      >
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>All Status</SelectLabel>
                          {applicationStatusOptions.map(({ value, label }) => (
                            <SelectItem key={value} value={value}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />

                <Input
                  type="date"
                  id="appliedDate"
                  className="py-5 w-40 border-[#e5e5e5]"
                  {...(register("date"), { valueAsDate: true })}
                />
              </form>
            </div>
            <div>
              <ButtonGroup className="flex gap-2 justify-end items-center flex-wrap md:flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  className="py-5 w-24 bg-blue-500 text-white !rounded-xl !border-none"
                >
                  <Table />
                  Table
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="py-5 w-24 !rounded-xl !border"
                >
                  <SquareKanban className="stroke-2" />
                  Kanban
                </Button>
              </ButtonGroup>
            </div>
          </section>

          <section>
            <ApplicationTable applicationsTableData={applicationsTableData} />
          </section>
        </>
      )}
    </main>
  );
};

export default ViewApplication;
