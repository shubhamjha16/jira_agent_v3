'use client';

import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Ticket, Employee, TicketPriority } from '@/lib/types';
import { StatusSelector } from './status-selector';
import { PrioritySelector } from './priority-selector';
import { AssigneeSelector } from './assignee-selector';
import { cn } from '@/lib/utils';
import { Eye } from 'lucide-react';

interface TicketTableProps {
  tickets: Ticket[];
  employees: Employee[];
}

const priorityVariant: Record<TicketPriority, 'destructive' | 'default' | 'secondary' | 'outline'> = {
    'Urgent': 'destructive',
    'High': 'default',
    'Medium': 'secondary',
    'Low': 'outline',
};

export default function TicketTable({ tickets, employees }: TicketTableProps) {
  if (!tickets.length) {
    return <p className="text-center text-muted-foreground py-8">No tickets found.</p>;
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[20px] hidden md:table-cell">ID</TableHead>
            <TableHead>Summary</TableHead>
            <TableHead className="w-[120px]">Priority</TableHead>
            <TableHead className="w-[120px]">Status</TableHead>
            <TableHead className="w-[200px]">Assignee</TableHead>
            <TableHead className="w-[80px] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id}>
              <TableCell className="font-medium hidden md:table-cell">{ticket.id}</TableCell>
              <TableCell>
                <Link href={`/tickets/${ticket.id}`} className="font-medium hover:underline">
                  {ticket.summary}
                </Link>
              </TableCell>
              <TableCell>
                <PrioritySelector ticketId={ticket.id} currentPriority={ticket.priority} />
              </TableCell>
              <TableCell>
                <StatusSelector ticketId={ticket.id} currentStatus={ticket.status} />
              </TableCell>
              <TableCell>
                <AssigneeSelector ticketId={ticket.id} currentAssigneeId={ticket.assigneeId} employees={employees} />
              </TableCell>
              <TableCell className="text-right">
                <Button asChild variant="ghost" size="icon">
                  <Link href={`/tickets/${ticket.id}`}><Eye className="h-4 w-4" /></Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
