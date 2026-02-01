import React, { createContext, useContext, useMemo, useState } from "react";

export type AlertSeverity = "info" | "warning" | "critical";

export type AlertItem = {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
};

type AlertStore = {
  alert: AlertItem | null;
  closeAlert: () => void;
  setAlert: (next: AlertItem | null) => void;
};

const AlertContext = createContext<AlertStore | null>(null);

const initialAlert: AlertItem = {
  id: "alert-1",
  title: "Coupure d'eau",
  message: "Coupure d'eau a Masina. Reserve recommandee.",
  severity: "warning",
};

export function AlertProvider({ children }: { children: React.ReactNode }) {
  const [alert, setAlert] = useState<AlertItem | null>(initialAlert);

  const closeAlert = () => setAlert(null);

  const value = useMemo(() => ({ alert, closeAlert, setAlert }), [alert]);

  return <AlertContext.Provider value={value}>{children}</AlertContext.Provider>;
}

export function useAlertStore() {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    throw new Error("useAlertStore must be used within AlertProvider");
  }
  return ctx;
}

