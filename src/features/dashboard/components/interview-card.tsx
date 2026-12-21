import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Calendar, CalendarClock, Clock, Video } from "lucide-react";
import { googleIcon } from "../../../assets/img/Index";
import { Button } from "../../../components/ui/button";

const InterviewCard: React.FC = () => {
  return (
    <>
      <Card className="h-full">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>
            <Badge
              variant="outline"
              className="[&>svg]:!size-5 px-3 py-5 rounded-xl"
            >
              <CalendarClock />
            </Badge>
          </CardTitle>
          <CardDescription>
            <Badge variant="outline" className="bg-[#ffe9e2] py-3 px-3">
              Tomorrow
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <h3 className="text-[0.9rem] font-medium">Next Interview</h3>

          <main className="flex items-center gap-4 mt-3">
            <section>
              <img
                src={googleIcon}
                alt="company-logo"
                className="w-6 object-contain"
              />
            </section>
            <section>
              <h2 className="font-bold">Google</h2>
              <p className="text-muted-foreground">Full Stack Developer</p>
            </section>
          </main>

          <hr className="mt-3" />

          <main className="[&>p]:flex [&>p]:gap-2 [&>p]:items-center mt-3 text-muted-foreground text-[0.88rem]">
            <p>
              <Calendar size={14} /> 22 December 2026
            </p>

            <p className="mt-2">
              <Clock size={14} />
              10:30 AM
            </p>

            <p className="mt-2">
              <Video size={14} />
              Technical interview
            </p>

            <Button className="mt-4 px-4 py-5 w-full" variant="default">
              View Interview Details
            </Button>
          </main>
        </CardContent>
      </Card>
    </>
  );
};

export default InterviewCard;
