import React from "react";
import { Pie, PieChart } from "recharts";
import { pieChartData } from "../constants/analytics.constants";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../../../components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";

const ApplicationStatusBreakdown: React.FC = () => {
  const chartConfig = {
    count: {
      label: "Applications",
    },
    APPLIED: {
      label: "Applied",
      color: "#3b82f6",
    },
    UNDER_REVIEW: {
      label: "Under review",
      color: "#f59e0b",
    },
    SHORTLISTED: {
      label: "Shortlisted",
      color: "#0d9488",
    },
    ASSESSMENT: {
      label: "Assessment",
      color: "#6366f1",
    },
    INTERVIEW_SCHEDULED: {
      label: "Interview scheduled",
      color: "#8b5cf6",
    },
    INTERVIEW_COMPLETED: {
      label: "Interview completed",
      color: "#a855f7",
    },
    OFFER_RECEIVED: {
      label: "Offer received",
      color: "#22c55e",
    },
    OFFER_ACCEPTED: {
      label: "Offer accepted",
      color: "#047857",
    },
    OFFER_DECLINED: {
      label: "Offer declined",
      color: "#ea580c",
    },
    REJECTED: {
      label: "Rejected",
      color: "#ef4444",
    },
    WITHDRAWN: {
      label: "Withdrawn",
      color: "#64748b",
    },
    NO_RESPONSE: {
      label: "No response",
      color: "#a1a1aa",
    },
  } satisfies ChartConfig;
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Application Status Breakdown</CardTitle>
          <CardDescription>Status Wise Metric</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <PieChart data={pieChartData} accessibilityLayer>
              <ChartTooltip
                content={<ChartTooltipContent nameKey="status" hideLabel />}
              />
              <Pie
                data={pieChartData}
                dataKey="count"
                nameKey="Status"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
                strokeWidth={0}
              />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
};

export default ApplicationStatusBreakdown;
