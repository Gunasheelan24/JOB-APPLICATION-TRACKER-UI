import { z } from "zod";
import {
  applicationStatusOptions,
  jobTypeOptions,
  workModeOptions,
} from "../constants/application.constants";

export const createApplicationSchema = z.object({
  company: z
    .string()
    .trim()
    .min(1, "Company name is required")
    .max(100, "Company name is too long"),
  jobTitle: z
    .string()
    .trim()
    .min(1, "Job title is required")
    .max(150, "Job title is too long"),
  jobLink: z
    .url("Enter a valid job URL")
    .max(2048, "Job URL is too long")
    .optional()
    .or(z.literal("")),
  location: z.string().trim().max(150, "Location is too long").optional,
  workMode: z.enum(workModeOptions.map(({ value }) => value)),
  jobType: z.enum(jobTypeOptions.map(({ value }) => value)),
  status: z.enum(applicationStatusOptions.map(({ value }) => value)),
  appliedOn: z
    .date()
    .max(new Date(), "Applied date cannot be in the future")
    .optional(),
  notes: z
    .string()
    .trim()
    .max(5000, "Notes cannot exceed 5000 characters")
    .optional(),
});

export type CreateApplication = z.infer<typeof createApplicationSchema>;
