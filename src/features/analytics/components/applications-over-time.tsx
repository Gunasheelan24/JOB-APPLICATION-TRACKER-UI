import React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Input } from "../../../components/ui/input";
import { barChartData } from "../constants/analytics.constants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../../../components/ui/chart";

const ApplicationsOverTime: React.FC = () => {
  const chartConfig = {
    count: {
      label: "Application",
      color: "#d14702",
    },
  } satisfies ChartConfig;
  return (
    <>
      <Card className="h-full">
        <CardHeader className="flex justify-between items-center">
          <div>
            <CardTitle>Bar Chart</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </div>

          <Input type="date" className="w-40" />
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={barChartData}>
              <CartesianGrid vertical={false} />

              <XAxis
                dataKey="day"
                tickLine={false}
                tickMargin={5}
                axisLine={false}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                domain={[0, 25]}
              />

              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />

              <Bar
                dataKey="count"
                fill="var(--color-count)"
                radius={7}
                barSize={40}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
};

export default ApplicationsOverTime;
