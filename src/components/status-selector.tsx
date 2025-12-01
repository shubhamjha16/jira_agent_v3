'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { updateTicketStatusAction } from '@/app/actions';
import type { TicketStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';

const statuses: TicketStatus[] = ['To Do', 'In Progress', 'Done'];

const statusColor: Record<TicketStatus, string> = {
    'To Do': 'bg-gray-500',
    'In Progress': 'bg-blue-500',
    'Done': 'bg-green-500',
};

export function StatusSelector({ ticketId, currentStatus }: { ticketId: string; currentStatus: TicketStatus }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onStatusChange = (status: TicketStatus) => {
    startTransition(async () => {
      await updateTicketStatusAction(ticketId, status);
      router.refresh();
    });
  };

  return (
    <Select value={currentStatus} onValueChange={onStatusChange} disabled={isPending}>
      <SelectTrigger className={cn("h-8 w-[120px] text-xs", isPending && 'animate-pulse')}>
        <SelectValue>
            <div className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", statusColor[currentStatus])} />
                <span>{currentStatus}</span>
            </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {statuses.map((status) => (
          <SelectItem key={status} value={status} className="text-xs">
            <div className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", statusColor[status])} />
                <span>{status}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
