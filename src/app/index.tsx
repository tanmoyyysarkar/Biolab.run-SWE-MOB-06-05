import { AlertsScreen } from "@/components/alerts/AlertsScreen";
import { mockAlerts } from "@/data/mockMobile";

export default function IndexRoute() {
  return <AlertsScreen alerts={mockAlerts} />;
}
