import { AlertsScreen } from "@/components/alerts/AlertsScreen";
import { fetchAlerts } from "@/data/fetch";
import { subscribeToMockAlerts } from "@/data/mockBackend";
import type { AlertPayload } from "@/data/types";
import { useEffect, useState } from "react";

export default function IndexRoute() {
  const [alerts, setAlerts] = useState<AlertPayload[]>([]);

  useEffect(() => {
    let active = true;

    const loadAlerts = () => {
      void fetchAlerts().then((result) => {
        if (active) setAlerts(result);
      });
    };

    loadAlerts();
    const unsubscribe = subscribeToMockAlerts(loadAlerts);

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return <AlertsScreen alerts={alerts} />;
}
