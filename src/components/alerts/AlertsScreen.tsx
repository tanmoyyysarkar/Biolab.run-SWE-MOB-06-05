import { AppIcon, type AppIconName } from "@/components/ui/AppIcon";
import { PressableCard } from "@/components/ui/PressableCard";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { markAlertRead } from "@/data/fetch";
import type { AlertPayload, AlertSeverity, AlertType } from "@/data/types";
import { getAlertDestination } from "@/navigation/alertDestination";
import { DarkTheme, Radii, Spacing } from "@/theme/tokens";
import { router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const TYPE_META: Record<
  AlertType,
  { label: string; category: string; icon: AppIconName; fallbackColor: string }
> = {
  loads: {
    label: "Loads",
    category: "SEQUENCING",
    icon: "loads",
    fallbackColor: DarkTheme.running,
  },
  runs: {
    label: "Runs",
    category: "RUN",
    icon: "runs",
    fallbackColor: DarkTheme.warning,
  },
  samples: {
    label: "Samples",
    category: "SAMPLE",
    icon: "samples",
    fallbackColor: DarkTheme.failed,
  },
  credits: {
    label: "Credits",
    category: "CREDITS",
    icon: "credits",
    fallbackColor: DarkTheme.running,
  },
};

const SEVERITY_COLORS: Record<AlertSeverity, string> = {
  success: DarkTheme.done,
  warning: DarkTheme.warning,
  error: DarkTheme.failed,
  info: DarkTheme.running,
};

const TYPE_FILTERS: readonly ("All" | AlertType)[] = [
  "All",
  "loads",
  "runs",
  "samples",
  "credits",
];

function getCategoryColor(alert: AlertPayload): string {
  if (alert.severity) return SEVERITY_COLORS[alert.severity];
  return TYPE_META[alert.type].fallbackColor;
}

export function AlertsScreen({ alerts }: { alerts: AlertPayload[] }) {
  const [readFilter, setReadFilter] = useState<"All" | "Unread">("All");
  const [typeFilter, setTypeFilter] = useState<"All" | AlertType>("All");

  const visible = alerts.filter((alert) => {
    const matchesRead = readFilter === "All" || alert.readAt === null;
    const matchesType = typeFilter === "All" || alert.type === typeFilter;

    return matchesRead && matchesType;
  });

  const formatTimestamp = (createdAt: string) =>
    new Date(createdAt).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const openAlert = (alert: AlertPayload) => {
    markAlertRead(alert.id);

    const url = getAlertDestination(alert.type, alert.targetId);
    if (url) router.push(url);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.controls}>
        <SegmentedControl
          options={["All", "Unread"] as const}
          value={readFilter}
          onChange={setReadFilter}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {TYPE_FILTERS.map((item) => {
            const isActive = typeFilter === item;
            const meta = item === "All" ? null : TYPE_META[item];

            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                onPress={() => setTypeFilter(item)}
                style={[styles.chip, isActive && styles.chipActive]}
              >
                {meta ? (
                  <AppIcon
                    name={meta.icon}
                    size={13}
                    color={
                      isActive ? DarkTheme.accent : DarkTheme.textSecondary
                    }
                  />
                ) : null}
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {meta ? meta.label : "All Types"}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.feed}>
        {visible.length === 0 ? (
          <View style={styles.emptyState}>
            <AppIcon
              name="bell"
              size={24}
              color={DarkTheme.textMuted}
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyTitle}>No alerts match these filters</Text>
            <Text style={styles.emptyDetail}>
              Try switching to All or clearing the category filter.
            </Text>
          </View>
        ) : (
          visible.map((alert) => {
            const isUnread = alert.readAt === null;
            const categoryColor = getCategoryColor(alert);
            const meta = TYPE_META[alert.type];

            return (
              <PressableCard
                key={alert.id}
                accessibilityLabel={alert.title}
                onPress={() => openAlert(alert)}
                style={[styles.row, isUnread && styles.rowUnread]}
              >
                <View style={styles.rowContent}>
                  <View style={styles.metaRow}>
                    <View style={styles.metaLeft}>
                      <View
                        style={[
                          styles.dot,
                          {
                            backgroundColor: isUnread
                              ? categoryColor
                              : DarkTheme.textMuted,
                          },
                        ]}
                      />
                      <Text
                        style={[
                          styles.category,
                          { color: categoryColor },
                          !isUnread && styles.categoryRead,
                        ]}
                      >
                        {meta.category}
                      </Text>
                      <Text style={styles.timestamp}>
                        {formatTimestamp(alert.createdAt)}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[styles.title, !isUnread && styles.titleRead]}
                  >
                    {alert.title}
                  </Text>

                  {alert.body ? (
                    <Text
                      style={[styles.detail, !isUnread && styles.detailRead]}
                    >
                      {alert.body}
                    </Text>
                  ) : null}
                </View>

                <View style={styles.rowRight}>
                  {isUnread ? <View style={styles.unreadDot} /> : null}
                </View>
              </PressableCard>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: DarkTheme.bg,
    flex: 1,
  },
  controls: {
    borderBottomColor: DarkTheme.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 10,
    paddingBottom: 12,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  chipsRow: {
    gap: 8,
    paddingRight: Spacing.sm,
  },
  chip: {
    alignItems: "center",
    backgroundColor: DarkTheme.surface,
    borderColor: DarkTheme.border,
    borderRadius: Radii.pill,
    borderWidth: 1,
    flexDirection: "row",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  chipActive: {
    backgroundColor: DarkTheme.accentBg,
    borderColor: DarkTheme.accentBorder,
  },
  chipText: {
    color: DarkTheme.textSecondary,
    fontSize: 12.5,
    fontWeight: "600",
  },
  chipTextActive: {
    color: DarkTheme.accent,
  },
  feed: {
    paddingBottom: 28,
  },
  row: {
    alignItems: "center",
    backgroundColor: DarkTheme.bg,
    borderBottomColor: DarkTheme.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    paddingHorizontal: Spacing.lg,
    paddingVertical: 15,
  },
  rowUnread: {
    backgroundColor: "#101E22",
  },
  rowContent: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  rowRight: {
    alignItems: "center",
    justifyContent: "center",
    width: 14,
  },
  metaRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaLeft: {
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
  },
  dot: {
    borderRadius: 3.5,
    height: 7,
    width: 7,
  },
  category: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  categoryRead: {
    opacity: 0.72,
  },
  timestamp: {
    color: DarkTheme.textMuted,
    fontSize: 11.5,
    fontVariant: ["tabular-nums"],
  },
  unreadDot: {
    backgroundColor: DarkTheme.text,
    borderRadius: 3.5,
    height: 7,
    width: 7,
  },
  title: {
    color: DarkTheme.text,
    fontSize: 14.5,
    fontWeight: "600",
    lineHeight: 20,
    marginTop: 7,
  },
  titleRead: {
    color: DarkTheme.textSecondary,
    fontWeight: "500",
  },
  detail: {
    color: DarkTheme.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  detailRead: {
    color: DarkTheme.textMuted,
  },
  emptyState: {
    alignItems: "center",
    paddingHorizontal: Spacing.xxl,
    paddingTop: 64,
  },
  emptyIcon: {
    marginBottom: 10,
  },
  emptyTitle: {
    color: DarkTheme.text,
    fontSize: 15,
    fontWeight: "600",
  },
  emptyDetail: {
    color: DarkTheme.textMuted,
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
  },
});
