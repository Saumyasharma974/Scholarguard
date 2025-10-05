import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import navigation hook
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { UploadSection } from "@/components/dashboard/UploadSection";
import { ReportsSection } from "@/components/dashboard/ReportsSection";
import { SettingsSection } from "@/components/dashboard/SettingsSection";
import { SidebarTrigger } from "@/components/ui/sidebar";

type DashboardView = "upload" | "reports" | "settings";

const Dashboard = () => {
  const [currentView, setCurrentView] = useState<DashboardView>("upload");
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token"); // or your auth check
    if (!token) {
      navigate("/login"); // Redirect to login page
    }
  }, [navigate]);

  const renderContent = () => {
    switch (currentView) {
      case "upload":
        return <UploadSection />;
      case "reports":
        return <ReportsSection />;
      case "settings":
        return <SettingsSection />;
      default:
        return <UploadSection />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar currentView={currentView} setCurrentView={setCurrentView} />
        
        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border bg-card flex items-center px-6">
            <SidebarTrigger className="mr-4" />
            <h1 className="text-2xl font-bold text-foreground">Professor Dashboard</h1>
          </header>
          
          <main className="flex-1 p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
