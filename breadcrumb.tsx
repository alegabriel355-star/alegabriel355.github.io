import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Outlet } from "react-router-dom";
import { Bot, Menu } from "lucide-react";
import { LogoutFooter } from "@/components/LogoutFooter";
import { useAuth } from "@/contexts/AuthContext";

export default function Layout() {
  const { user } = useAuth();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border/50 px-4 bg-card/30 backdrop-blur-sm sticky top-0 z-40">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground">
                <Menu className="w-5 h-5" />
              </SidebarTrigger>
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-accent" />
                <span className="font-semibold text-sm gradient-text">BetAI Predictor</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="pulse-dot" />
                <span className="text-muted-foreground">IA Activa</span>
              </div>
              {user && <div className="text-sm font-mono font-bold text-profit">${user.balance.toFixed(2)}</div>}
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
          <LogoutFooter />
        </div>
      </div>
    </SidebarProvider>
  );
}