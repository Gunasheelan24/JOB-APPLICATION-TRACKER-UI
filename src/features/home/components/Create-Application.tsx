import React from "react";
import CustomInput from "../../../components/custom-ui/Custom-Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Button } from "../../../components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { createApplicationSchema } from "../schemas/application.schema";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "../../../components/ui/select";
import {
  applicationStatusOptions,
  jobTypeOptions,
  workModeOptions,
} from "../constants/application.constants";
import type { ApplicationFormValues } from "../types/Index";
import { Link } from "react-router-dom";

const CreateApplication: React.FC = () => {
  const { handleSubmit, register, control, formState } =
    useForm<ApplicationFormValues>({
      defaultValues: {
        company: "",
        jobTitle: "",
        jobLink: "",
        location: "",
        workMode: "ONSITE",
        jobType: "FULLTIME",
        status: "APPLIED",
        appliedOn: new Date(),
        notes: "",
      },
      resolver: zodResolver(createApplicationSchema),
    });

  const createApplicationSubmit = (data: ApplicationFormValues) => {
    console.log(data, formState);
  };

  return (
    <section className="pt-5 xl:w-[70%] border p-4 rounded-xl mt-2 bg-white">
      <h5 className="font-semibold text-xl">Job Details</h5>
      <form onSubmit={handleSubmit(createApplicationSubmit)}>
        <main className="flex flex-wrap md:flex-nowrap sm:gap-4 w-full">
          <CustomInput
            id="Company"
            type="text"
            placeholder="e.g., Google"
            className="mt-2 flex-1 py-5"
            labelText="Company"
            labelClass="mt-5"
            parentClass="w-full"
            {...register("company")}
          />
          <CustomInput
            id="jobTitle"
            placeholder="e.g., Software Engineer"
            labelText="Role/Job Title"
            type="text"
            className="mt-2 flex-1 py-5"
            labelClass="mt-5"
            parentClass="w-full"
            {...register("jobTitle")}
          />
        </main>

        <main className="flex flex-wrap md:flex-nowrap md:gap-4 w-full">
          <CustomInput
            type="text"
            id="jobLink"
            placeholder="https://..."
            labelText="Job Link"
            className="mt-2 flex-1 py-5"
            labelClass="mt-5"
            parentClass="md:w-1/2 w-full"
            {...register("jobLink")}
          />
          <CustomInput
            type="text"
            id="Location"
            placeholder="e.g., Chennai, India"
            labelText="Location"
            className="mt-2 flex-1 py-5"
            labelClass="mt-5"
            parentClass="md:w-1/2 w-full"
            {...register("location")}
          />
        </main>

        <main className="flex gap-4 w-full">
          <section className="flex-1">
            <Label htmlFor="workMode" className="mt-5 mb-2">
              Work mode
            </Label>
            <Controller
              name="workMode"
              control={control}
              render={({ field, fieldState }) => (
                <Select
                  items={workModeOptions}
                  value={field.value}
                  onValueChange={field.onChange}
                  name={field.name}
                  id="workMode"
                >
                  <SelectTrigger
                    id="workMode"
                    className="w-full py-5"
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Select work mode" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select work mode</SelectLabel>

                      {workModeOptions.map(({ value, label }) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />
          </section>

          <section className="flex-1">
            <Label id="jobType" className="mt-5 mb-2">
              Job Type
            </Label>
            <Controller
              name="jobType"
              control={control}
              render={({ field, fieldState }) => (
                <Select
                  items={jobTypeOptions}
                  name="jobType"
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    className="w-full py-5"
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                    id="workMode"
                  >
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select work mode</SelectLabel>
                      {jobTypeOptions.map(({ value, label }) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />
          </section>
        </main>

        <hr className="mt-5" />

        <main className="flex gap-4 w-full">
          <section className="flex-1">
            <Label htmlFor="status" className="mt-5 mb-2">
              Status
            </Label>
            <Controller
              name="status"
              control={control}
              render={({ field, fieldState }) => (
                <Select
                  items={applicationStatusOptions}
                  name="status"
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    className="w-full py-5"
                    onBlur={field.onBlur}
                    ref={field.ref}
                    aria-invalid={fieldState.invalid}
                    id="status"
                  >
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select application status</SelectLabel>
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
          </section>

          <section className="flex-1">
            <CustomInput
              type="date"
              id="appliedOn"
              className="mt-2 flex-1 py-5"
              labelText="Applied On"
              labelClass="mt-5"
              parentClass=""
              {...register("appliedOn", { valueAsDate: true })}
            />
          </section>
        </main>

        <main>
          <Label className="mt-5" htmlFor="notes">
            Notes
          </Label>
          <Textarea
            id="notes"
            placeholder="Add Notes, job description highlights, or next steps..."
            className="mt-2"
            rows={15}
            {...register("notes")}
          />
        </main>

        <hr className="mt-5" />

        <main className="flex items-center justify-end gap-3 mt-2 [&>button]:py-5">
          <Link to="/ApplyFlow/application">
            <Button variant="outline">Cancel</Button>
          </Link>
          <Button variant="secondary" className="text-white" type="submit">
            Add Application
          </Button>
        </main>
      </form>
    </section>
  );
};

export default CreateApplication;
