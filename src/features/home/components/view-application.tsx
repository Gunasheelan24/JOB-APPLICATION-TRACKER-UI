import React from "react";
import { Plus, SquareKanban, Table } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { applicationStatusOptions } from "../constants/application.constants";
import { Controller, useForm } from "react-hook-form";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "../../../components/ui/button-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import type { searchApplicationType } from "../schemas/application.schema";
import ApplicationCard from "./application-card";
import ApplicationTable from "./application-table";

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
  return (
    <main className="p-4 pt-5">
      <section className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">App Applications</h1>
          <h5 className="text-sm text-muted-foreground mt-1">
            Track and manage all your job application in one place
          </h5>
        </div>
        <Button variant="outline" className="bg-blue-600 text-white py-5">
          <Plus />
          Add Application
        </Button>
      </section>

      <section className="mt-5">
        <ApplicationCard />
      </section>

      <section className="flex justify-between mt-5 bg-w rounded-md shadow-md border items-center p-3">
        <div>
          <form
            className="flex items-center justify-between gap-2"
            onSubmit={handleSubmit(handleSearch)}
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
          <ButtonGroup>
            <Button
              variant="outline"
              size="sm"
              className="py-5 w-24 bg-blue-500 text-white"
            >
              <Table />
              Table
            </Button>
            <ButtonGroupSeparator />
            <Button variant="outline" size="sm" className="py-5 w-24">
              <SquareKanban className="stroke-2" />
              Kanban
            </Button>
          </ButtonGroup>
        </div>
      </section>

      <section className="mt-5">
        <ApplicationTable />
      </section>
    </main>
  );
};

export default ViewApplication;
