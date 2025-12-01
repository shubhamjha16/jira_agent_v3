import type { Ticket, Employee, TicketStatus, TicketPriority } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

let tickets: Ticket[] = [
  {
    id: 'TKT-001',
    summary: 'Login button unresponsive on the main page',
    description: 'The main login button on the homepage is not responding to clicks. This is preventing users from accessing their accounts. Tested on Chrome, Firefox, and Safari with the same result. The console shows a JavaScript error: `TypeError: Cannot read properties of null (reading \'addEventListener\')`. This is a critical issue blocking all users.',
    priority: 'Urgent',
    status: 'In Progress',
    assigneeId: '1',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    history: [
      {
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        change: 'Ticket created.',
      },
      {
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        change: 'Assigned to Alice.',
      },
    ],
  },
  {
    id: 'TKT-002',
    summary: 'API response times are slower than usual',
    description: 'Over the past 48 hours, we have observed a significant increase in the response times for several key API endpoints, including `/api/users` and `/api/data`. Average latency has increased from 150ms to over 800ms. This is impacting user experience and causing timeouts in downstream services.',
    priority: 'High',
    status: 'To Do',
    assigneeId: '2',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    history: [
      {
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        change: 'Ticket created and assigned to Bob.',
      },
    ],
  },
  {
    id: 'TKT-003',
    summary: 'Update the copyright year in the footer',
    description: 'The copyright year in the website footer still says 2023. It needs to be updated to the current year, 2024. This is a simple text change but is important for legal and professional appearance.',
    priority: 'Low',
    status: 'To Do',
    assigneeId: null,
    createdAt: new Date().toISOString(),
    history: [{ timestamp: new Date().toISOString(), change: 'Ticket created.' }],
  },
];

let employees: Employee[] = [
  { id: '1', name: 'Alice', role: 'Frontend Developer', qualifications: ['React', 'TypeScript', 'CSS'], availability: 'Available', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar1')?.imageUrl || '' },
  { id: '2', name: 'Bob', role: 'Backend Developer', qualifications: ['Node.js', 'Python', 'SQL'], availability: 'Busy', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar2')?.imageUrl || '' },
  { id: '3', name: 'Charlie', role: 'System Administrator', qualifications: ['AWS', 'Docker', 'Linux'], availability: 'On Vacation', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar3')?.imageUrl || '' },
  { id: '4', name: 'Diana', role: 'Project Manager', qualifications: ['Agile', 'Scrum', 'Jira'], availability: 'Available', avatarUrl: PlaceHolderImages.find(p => p.id === 'avatar4')?.imageUrl || '' },
];


// Simulate network latency
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getTickets = async (): Promise<Ticket[]> => {
  await sleep(200);
  return tickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getTicketById = async (id: string): Promise<Ticket | undefined> => {
  await sleep(100);
  return tickets.find(ticket => ticket.id === id);
};

export const addTicket = async (ticket: Omit<Ticket, 'id' | 'createdAt' | 'history'>): Promise<Ticket> => {
  await sleep(500);
  const newIdNumber = tickets.length > 0 ? Math.max(...tickets.map(t => parseInt(t.id.split('-')[1]))) + 1 : 1;
  const newTicket: Ticket = {
    ...ticket,
    id: `TKT-${String(newIdNumber).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    history: [{ timestamp: new Date().toISOString(), change: 'Ticket created.' }],
  };
  tickets.push(newTicket);
  return newTicket;
};

export const updateTicket = async (id: string, updates: Partial<Omit<Ticket, 'id'>>): Promise<Ticket | undefined> => {
  await sleep(300);
  const ticketIndex = tickets.findIndex(ticket => ticket.id === id);
  if (ticketIndex === -1) return undefined;

  const originalTicket = tickets[ticketIndex];
  const updatedTicket = { ...originalTicket, ...updates, history: [...originalTicket.history] };

  // Add history entries for specific field changes
  if (updates.status && updates.status !== originalTicket.status) {
    updatedTicket.history.push({ timestamp: new Date().toISOString(), change: `Status changed from ${originalTicket.status} to ${updates.status}.` });
  }
  if (updates.priority && updates.priority !== originalTicket.priority) {
    updatedTicket.history.push({ timestamp: new Date().toISOString(), change: `Priority changed to ${updates.priority}.` });
  }
  if (updates.assigneeId !== undefined && updates.assigneeId !== originalTicket.assigneeId) {
    const oldAssignee = getEmployeeById(originalTicket.assigneeId || '')?.name || 'Unassigned';
    const newAssignee = getEmployeeById(updates.assigneeId || '')?.name || 'Unassigned';
    updatedTicket.history.push({ timestamp: new Date().toISOString(), change: `Assignee changed from ${oldAssignee} to ${newAssignee}.` });
  }

  tickets[ticketIndex] = updatedTicket;
  return updatedTicket;
};

export const getEmployees = async (): Promise<Employee[]> => {
  await sleep(100);
  return employees;
};

export const getEmployeeById = (id: string): Employee | undefined => {
  return employees.find(employee => employee.id === id);
};

export const addEmployee = async (employeeData: Omit<Employee, 'id' | 'avatarUrl'>): Promise<Employee> => {
    await sleep(400);
    const newId = String(employees.length + 1);
    const newEmployee: Employee = {
      ...employeeData,
      id: newId,
      avatarUrl: `https://picsum.photos/seed/${newId}/100/100`,
    };
    employees.push(newEmployee);
    // Also update placeholder JSON - in a real app this would be different
    PlaceHolderImages.push({
        id: `avatar${newId}`,
        description: `Avatar for ${newEmployee.name}`,
        imageUrl: newEmployee.avatarUrl,
        imageHint: 'person portrait',
    });
    return newEmployee;
};
