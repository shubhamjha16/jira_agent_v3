export type TicketStatus = 'To Do' | 'In Progress' | 'Done';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Employee {
  id: string;
  name: string;
  role: string;
  qualifications: string[];
  availability: 'Available' | 'Busy' | 'On Vacation';
  avatarUrl: string;
}

export interface TicketHistoryEntry {
  timestamp: string;
  change: string;
}

export interface Ticket {
  id: string;
  summary: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assigneeId: string | null;
  createdAt: string;
  history: TicketHistoryEntry[];
}
