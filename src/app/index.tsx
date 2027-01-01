import { AlertsScreen } from "@/components/alerts/AlertsScreen";
import { fetchAlerts } from "@/data/fetch";
import type { AlertPayload } from "@/data/types";
import { useEffect, useState } from "react";

export default function IndexRoute() {
  const [alerts, setAlerts] = useState<AlertPayload[]>([]);

  useEffect(() => {
    let active = true;

    void fetchAlerts().then((result) => {
      if (active) setAlerts(result);
    });

    return () => {
      active = false;
    };
  }, []);

  return <AlertsScreen alerts={alerts} />;
}
