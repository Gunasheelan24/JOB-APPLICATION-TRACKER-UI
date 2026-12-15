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

const CreateApplication: React.FC = () => {
  const { handleSubmit, register, control } = useForm<ApplicationFormValues>({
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

  const createApplicationSubmit = (data: unknown) => {
    console.log(data);
  };

  return (
    <section className="pt-5 w-[70%] border p-4 rounded-xl mt-5">
      <h5 className="font-semibold text-xl">Job Details</h5>
      <form onSubmit={handleSubmit(createApplicationSubmit)}>
        <main className="flex gap-4 w-full">
          <CustomInput
            id="Company"
            type="text"
            placeholder="e.g., Google"
            className="mt-2 flex-1"
            labelText="Company"
            labelClass="mt-5"
            parentClass="w-1/2"
            {...register("company")}
          />
          <CustomInput
            id="jobTitle"
            type="text"
            placeholder="e.g., Software Engineer"
            className="mt-2 flex-1"
            labelText="Role/Job Title"
            labelClass="mt-5"
            parentClass="w-1/2"
            {...register("jobTitle")}
          />
        </main>

        <main className="flex gap-4 w-full">
          <CustomInput
            id="jobLink"
            type="text"
            placeholder="https://..."
            className="mt-2 flex-1"
            labelText="Job Link"
            labelClass="mt-5"
            parentClass="w-1/2"
            {...register("jobLink")}
          />
          <CustomInput
            id="Location"
            type="text"
            placeholder="e.g., Chennai, India"
            className="mt-2 flex-1"
            labelText="Location"
            labelClass="mt-5"
            parentClass="w-1/2"
            {...register("location")}
          />
        </main>

        <main className="flex gap-4 w-full">
          <section className="flex-1">
            <Label className="mt-5 mb-2">Work mode</Label>
            <Controller
              name="workMode"
              control={control}
              render={({ field, fieldState }) => (
                <Select
                  items={workModeOptions}
                  value={field.value}
                  onValueChange={field.onChange}
                  name={field.name}
                >
                  <SelectTrigger
                    id="workMode"
                    className="w-full"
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
            <Label className="mt-5 mb-2">Job Type</Label>
            <Select items={jobTypeOptions}>
              <SelectTrigger className="w-full">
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
          </section>
        </main>

        <hr className="mt-5" />

        <main className="flex gap-4 w-full">
          <section className="flex-1">
            <Label className="mt-5 mb-2">Status</Label>
            <Select items={applicationStatusOptions}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Select work mode</SelectLabel>
                  {applicationStatusOptions.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </section>

          <section className="flex-1">
            <CustomInput
              id="Company"
              type="date"
              className="mt-2 flex-1"
              labelText="Applied On"
              labelClass="mt-5"
              parentClass=""
              {...register("appliedOn")}
            />
          </section>
        </main>

        <main>
          <Label className="mt-5" htmlFor="notes">
            Notes
          </Label>
          <Textarea
            id="notes"
            className="mt-2"
            rows={15}
            placeholder="Add Notes, job description highlights, or next steps..."
          />
        </main>

        <hr className="mt-5" />

        <main className="flex items-center justify-end gap-3 mt-5 [&>button]:py-5">
          <Button variant="outline">Cancel</Button>
          <Button variant="secondary" className="text-white" type="submit">
            Add Application
          </Button>
        </main>
      </form>
    </section>
  );
};

export default CreateApplication;
