export const barChartData = [
  { day: "Mon", count: 20 },
  { day: "Tue", count: 10 },
  { day: "Wed", count: 22 },
  { day: "Thu", count: 15 },
  { day: "Fri", count: 9 },
  { day: "Sat", count: 19 },
  { day: "Sun", count: 14 },
];

export const pieChartData = [
  { status: "APPLIED", count: 9 },
  { status: "UNDER_REVIEW", count: 4 },
  { status: "SHORTLISTED", count: 3 },
  { status: "INTERVIEW_SCHEDULED", count: 3 },
  { status: "OFFER_RECEIVED", count: 1 },
  { status: "REJECTED", count: 2 },
].map((item) => ({
  ...item,
  fill: `var(--color-${item.status})`,
}));
