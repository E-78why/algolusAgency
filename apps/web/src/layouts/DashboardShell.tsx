import { Outlet } from 'react-router';
import { DashboardLayout } from './DashboardLayout';

export function DashboardShell() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
