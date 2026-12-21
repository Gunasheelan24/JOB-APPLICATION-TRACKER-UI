import React from "react";
import { Pie, PieChart, Label } from "recharts";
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
    INTERVIEW_SCHEDULED: {
      label: "Interview scheduled",
      color: "#8b5cf6",
    },
    OFFER_RECEIVED: {
      label: "Offer received",
      color: "#22c55e",
    },
    REJECTED: {
      label: "Rejected",
      color: "#ef4444",
    },
  } satisfies ChartConfig;
  return (
    <>
      <Card className="h-full">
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
                label={({ payload, ...props }) => {
                  return (
                    <text
                      className="font-semibold"
                      cx={props.cx}
                      cy={props.cy}
                      x={props.x}
                      y={props.y}
                      textAnchor={props.textAnchor}
                      dominantBaseline={props.dominantBaseline}
                      fill="var(--foreground)"
                    >
                      {payload.status.toUpperCase().replace("_", " ")}
                    </text>
                  );
                }}
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
                strokeWidth={0}
              >
                <Label
                  position="center"
                  value={24}
                  className="fill-foreground text-3xl font-bold"
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
};

export default ApplicationStatusBreakdown;
