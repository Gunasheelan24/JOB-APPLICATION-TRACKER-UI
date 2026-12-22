import React, { useState } from "react";
import { Calendar } from "../../../components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Calendar as CalendarIcon } from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import type { InterviewTableTypes } from "../types/interview-table.types";

interface InterviewCalendarProps {
  data: InterviewTableTypes[];
}
const InterviewDate: React.FC<InterviewCalendarProps> = ({ data }) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const interviewScheduledDate = data.map(({ scheduledAt }) => scheduledAt);
  return (
    <main className="max-[1066px]:w-full">
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="size-4" />
            <p className="text-[0.7rem] md:text-sm">Interview Calendar</p>
          </CardTitle>
          <CardDescription>
            <Badge variant="outline">0 interviews</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <main>
            <section>
              <Calendar
                mode="single"
                selected={selectedDate}
                className="w-full"
                onSelect={setSelectedDate}
                modifiers={{ interviews: interviewScheduledDate }}
                modifiersClassNames={{
                  interviews:
                    "relative after:absolute after:bottom-0.5 after:left-1/2 after:-translate-x-1/2 after:size-1.5 after:rounded-full after:bg-secondary after:content-['']",
                }}
              />
            </section>
            <hr className="mt-3" />
            <section>
              <Badge variant="outline" className="mt-3">
                <div className="h-2 w-2 bg-red-500 rounded-2xl"></div>
                <p>Scheduled interviews</p>
              </Badge>
            </section>
          </main>
        </CardContent>
      </Card>
    </main>
  );
};

export default InterviewDate;
