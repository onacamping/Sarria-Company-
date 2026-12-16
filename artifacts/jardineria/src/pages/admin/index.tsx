import { useState, useEffect } from "react";
import { adminMe, clearToken, getToken } from "@/lib/admin-api";
import Login from "./login";
import Dashboard from "./dashboard";

export default function AdminPage() {
  const [role, setRole] = useState<string | null | undefined>(undefined);

  function loadRole() {
    adminMe()
      .then((me) => setRole(me.role))
      .catch(() => {
        clearToken();
        setRole(null);
      });
  }

  useEffect(() => {
    if (!getToken()) {
      setRole(null);
      return;
    }
    loadRole();
  }, []);

  if (role === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (role === null) return <Login onLogin={loadRole} />;

  return <Dashboard role={role} onLogout={() => setRole(null)} />;
}
