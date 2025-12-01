import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/icons';
import { NewTicketDialog } from '@/components/new-ticket-dialog';
import { NavLink } from './nav-link';

export function Header() {
  return (
    <header className="bg-card border-b">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <AppLogo />
            <span className="font-bold text-lg">JiraAgent</span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            <NavLink href="/">Dashboard</NavLink>
            <NavLink href="/employees">Employees</NavLink>
          </nav>
        </div>
        <NewTicketDialog>
          <Button>New Ticket</Button>
        </NewTicketDialog>
      </div>
    </header>
  );
}
