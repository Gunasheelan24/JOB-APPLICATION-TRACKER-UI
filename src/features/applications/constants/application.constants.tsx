import {
  BriefcaseBusiness,
  Building,
  ClipboardCheck,
  CodeXml,
  Ellipsis,
  Funnel,
  Globe,
  Smartphone,
  Users,
  Video,
} from "lucide-react";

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

export const interviewRoundOptions = [
  { label: "Screening", value: "SCREENING", icon: <Funnel size="15" /> },
  { label: "Technical", value: "TECHNICAL", icon: <CodeXml size="15" /> },
  { label: "Assessment", value: "ASSESSMENT", icon: <ClipboardCheck size="15" /> },
  { label: "Managerial", value: "MANAGERIAL", icon: <BriefcaseBusiness size="15" /> },
  { label: "HR", value: "HR", icon: <Users size="15" /> },
  { label: "Other", value: "OTHER", icon: <Ellipsis size="15" /> },
] as const;

export const interviewModeOptions = [
  { label: "Video", value: "VIDEO", icon: <Video size="15" /> },
  { label: "Phone", value: "PHONE", icon: <Smartphone size="15" /> },
  { label: "In Person", value: "IN_PERSON", icon: <Building size="15" /> },
  { label: "Online", value: "ONLINE", icon: <Globe size="15" /> },
] as const;
