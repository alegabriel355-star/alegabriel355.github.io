import { LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function LogoutFooter() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <footer className="border-t border-border/30 px-4 py-3 flex items-center justify-between bg-card/20">
      <span className="text-xs text-muted-foreground truncate">{user?.email}</span>
      <Button variant="ghost" size="sm" onClick={handleLogout} className="text-xs text-muted-foreground hover:text-destructive gap-1">
        <LogOut className="w-3 h-3" />
        Salir
      </Button>
    </footer>
  );
}
