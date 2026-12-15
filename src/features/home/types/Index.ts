import type z from "zod";
import type { createApplicationSchema } from "../schemas/application.schema";

export type ApplicationFormValues = z.infer<typeof createApplicationSchema>;
