import type z from "zod";
import type { createApplicationSchema } from "../schemas/application.schema";
import type { interviewModeOptions, interviewRoundOptions } from "../constants/application.constants";

// Literal Types
export type ApplicationFormValues = z.infer<typeof createApplicationSchema>;
export type InterviewRoundOptionsType = (typeof interviewRoundOptions)[number]["value"];
export type InterviewModeOptionsType = (typeof interviewModeOptions)[number]["value"];
