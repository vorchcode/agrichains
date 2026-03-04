import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import ErrorBoundary from "./ErrorBoundary";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  );
}
