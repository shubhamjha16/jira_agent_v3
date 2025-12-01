'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function NavLink(props: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const isActive = pathname === props.href;

  return (
    <Link
      {...props}
      className={cn(
        'text-muted-foreground transition-colors hover:text-foreground',
        isActive && 'text-primary',
        props.className
      )}
    />
  );
}
