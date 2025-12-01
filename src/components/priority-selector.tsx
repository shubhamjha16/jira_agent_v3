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
import { updateTicketPriorityAction } from '@/app/actions';
import type { TicketPriority } from '@/lib/types';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { AlertCircle, ArrowUp, ChevronUp, ChevronsUp, Minus } from 'lucide-react';

const priorities: TicketPriority[] = ['Low', 'Medium', 'High', 'Urgent'];

const priorityConfig: Record<TicketPriority, { variant: 'outline' | 'secondary' | 'default' | 'destructive', icon: React.ElementType }> = {
    'Low': { variant: 'outline', icon: Minus },
    'Medium': { variant: 'secondary', icon: ChevronUp },
    'High': { variant: 'default', icon: ChevronsUp },
    'Urgent': { variant: 'destructive', icon: AlertCircle },
};

export function PrioritySelector({ ticketId, currentPriority }: { ticketId: string; currentPriority: TicketPriority }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const Icon = priorityConfig[currentPriority].icon;

  const onPriorityChange = (priority: TicketPriority) => {
    startTransition(async () => {
      await updateTicketPriorityAction(ticketId, priority);
      router.refresh();
    });
  };

  return (
    <Select value={currentPriority} onValueChange={onPriorityChange} disabled={isPending}>
      <SelectTrigger className={cn("h-8 w-[120px] text-xs", isPending && 'animate-pulse')}>
        <SelectValue>
             <Badge variant={priorityConfig[currentPriority].variant} className="gap-1 px-2 py-0.5">
                <Icon className="h-3 w-3" />
                <span>{currentPriority}</span>
            </Badge>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {priorities.map((priority) => {
            const ItemIcon = priorityConfig[priority].icon;
            return (
                <SelectItem key={priority} value={priority} className="text-xs">
                     <Badge variant={priorityConfig[priority].variant} className="gap-1 px-2 py-0.5">
                        <ItemIcon className="h-3 w-3" />
                        <span>{priority}</span>
                    </Badge>
                </SelectItem>
            )
        })}
      </SelectContent>
    </Select>
  );
}
