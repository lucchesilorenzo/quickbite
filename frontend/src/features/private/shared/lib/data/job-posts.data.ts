import { EmploymentType, JobPostStatus } from "@/api/backend/models";

export const employmentTypes: {
  value: EmploymentType;
  label: string;
}[] = [
  { value: "full_time", label: "employmentType.fullTime" },
  { value: "part_time", label: "employmentType.partTime" },
  { value: "contract", label: "employmentType.contract" },
];

export const jobPostStatuses: { value: JobPostStatus; label: string }[] = [
  { value: "open", label: "jobPostStatus.open" },
  { value: "closed", label: "jobPostStatus.closed" },
];

export const MIN_SALARY = 10000;

export const MAX_SALARY = 100000;
