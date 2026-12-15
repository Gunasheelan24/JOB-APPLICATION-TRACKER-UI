export const jobTypeOptions = [
  { label: "Full-time", value: "FULLTIME" },
  { label: "Part-time", value: "PARTTIME" },
  { label: "Internship", value: "INTERNSHIP" },
  { label: "Contract", value: "CONTRACT" },
  { label: "Freelance", value: "FREELANCE" },
  { label: "Temporary", value: "TEMPORARY" },
] as const;

export const workModeOptions = [
  { label: "On-site", value: "ONSITE" },
  { label: "REMOTE", value: "REMOTE" },
  { label: "HYBRID", value: "HYBRID" },
] as const;

export const applicationStatusOptions = [
  { label: "Saved", value: "SAVED" },
  { label: "Applied", value: "APPLIED" },
  { label: "Under Review", value: "UNDER_REVIEW" },
  { label: "Shortlisted", value: "SHORTLISTED" },
  { label: "Assessment", value: "ASSESSMENT" },
  { label: "Interview Scheduled", value: "INTERVIEW_SCHEDULED" },
  { label: "Interview Completed", value: "INTERVIEW_COMPLETED" },
  { label: "Offer Received", value: "OFFER_RECEIVED" },
  { label: "Offer Accepted", value: "OFFER_ACCEPTED" },
  { label: "Offer Declined", value: "OFFER_DECLINED" },
  { label: "Rejected", value: "REJECTED" },
  { label: "Withdrawn", value: "WITHDRAWN" },
  { label: "No Response", value: "NO_RESPONSE" },
] as const;
