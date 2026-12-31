import { AlertsScreen } from "@/components/alerts/AlertsScreen";
import { mockAlerts } from "@/data/alerts";

export default function IndexRoute() {
  return <AlertsScreen alerts={mockAlerts} />;
}
