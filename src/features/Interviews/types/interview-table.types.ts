import type {
  ApplicationFormValues,
  InterviewModeOptionsType,
  InterviewRoundOptionsType,
} from "../../applications/types/Index";

export type InterviewTableTypes = Pick<ApplicationFormValues, "company" | "jobTitle" | "status"> & {
  interviewRound: InterviewRoundOptionsType;
  interviewMode: InterviewModeOptionsType;
  scheduledAt: Date;
};
