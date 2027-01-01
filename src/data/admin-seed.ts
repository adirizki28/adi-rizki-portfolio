export type ApplicationStatus =
  | "saved"
  | "applied"
  | "interview"
  | "test"
  | "offer"
  | "rejected";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  workType: "On-site" | "Hybrid" | "Remote Lokal" | "Remote Global";
  location: string;
  hrName: string;
  hrEmail: string;
  jobUrl?: string;
  status: ApplicationStatus;
  cvVersion: "id" | "en";
  highlightedSlugs: string[];
  note: string;
  progress: number;
  appliedAt: string | null;
  tags: string[];
  msgCount: number;
  attachCount: number;
  checklist?: Array<{ label: string; done: boolean }>;
  createdAt?: string;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

// Keep empty exports removed: all runtime data comes strictly from Supabase.
export const initialApplications: JobApplication[] = [];
export const initialInbox: InboxMessage[] = [];
