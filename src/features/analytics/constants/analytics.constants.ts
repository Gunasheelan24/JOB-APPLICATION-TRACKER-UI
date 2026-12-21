export const barChartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
];

export const pieChartData = [
  { status: "APPLIED", count: 9 },
  { status: "UNDER_REVIEW", count: 4 },
  { status: "SHORTLISTED", count: 3 },
  { status: "ASSESSMENT", count: 2 },
  { status: "INTERVIEW_SCHEDULED", count: 3 },
  { status: "OFFER_RECEIVED", count: 1 },
  { status: "REJECTED", count: 2 },
].map((item) => ({
  ...item,
  fill: `var(--color-${item.status})`,
}));
