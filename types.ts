
export enum Role {
  GUEST = 'Guest',
  STUDENT = 'Student',
  MENTOR = 'Mentor',
  ADMIN = 'Admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
}

export enum PublicationStatus {
  DRAFT = 'Draft',
  SUBMITTED = 'Submitted for Review',
  UNDER_REVIEW = 'Under Mentor Review',
  FEEDBACK_PROVIDED = 'Feedback Provided',
  REVISIONS_REQUESTED = 'Revisions Requested',
  ACCEPTED = 'Accepted',
  PUBLISHED = 'Published',
}

export interface PublicationVersion {
  versionNumber: number;
  date: string;
  changeSummary: string;
  fileUrl: string;
}

export interface PlagiarismReport {
  lexicalScore: number;
  semanticScore: number;
  checkedDate: string;
}

export interface Annotation {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: string;
  section: string; // e.g., "Introduction", "Methodology"
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
}

export interface Publication {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  keywords: string[];
  status: PublicationStatus;
  versions: PublicationVersion[];
  plagiarismReport: PlagiarismReport | null;
  aiFeedback: string[];
  mentorId: string | null;
  mentorName?: string;
  annotations: Annotation[];
  messages: Message[];
}

export interface Mentor extends User {
  expertiseTags: string[];
  availability: 'Available' | 'Busy' | 'Unavailable';
  currentLoad: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
}

export enum GrantStatus {
  DRAFT = 'Draft',
  SUBMITTED = 'Submitted',
  UNDER_REVIEW = 'Under Review',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
}

export interface GrantProposal {
  id: string;
  publicationId: string;
  publicationTitle: string;
  studentId: string;
  studentName: string;
  budget: {
    personnel: number;
    equipment: number;
    travel: number;
    other: number;
  };
  timeline: string;
  methodology: string;
  status: GrantStatus;
}

export interface MentorMatch {
  mentor: Mentor;
  confidenceScore: number;
}
