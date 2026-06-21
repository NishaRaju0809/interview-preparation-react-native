import React, { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import useThrottle from "../hooks/useThrottle";

// ─────────────────────────────────────────────
//  TODO: Implement throttle logic here
//
//  QUESTION:
//  A user is tapping a "Like" button repeatedly (e.g., rage-clicking).
//  You want to ensure the handler fires AT MOST once every 1000 ms,
//  no matter how fast the user taps. Implement a custom `useThrottle` hook
//  (without using any library).
//
//  Requirements:
//  1. Create a `useThrottle(callback, limit)` hook that returns a throttled
//     version of `callback`.
//  2. The throttled function should execute immediately on the FIRST call,
//     then ignore subsequent calls until `limit` ms have elapsed.
//  3. Wire it below so `handleThrottledPress` is the throttled version of
//     `handleRawPress`.
//  4. Each tap should always increment `rawPressCount`.
//  5. Only throttled (allowed) taps should increment `throttledPressCount`.
// ─────────────────────────────────────────────

export default function ThrottleScreen() {
  const [rawPressCount, setRawPressCount] = useState(0);
  const [throttledPressCount, setThrottledPressCount] = useState(0);

  const handleAllowedPress = () => {
    setThrottledPressCount((prev) => prev + 1);
  };

  const throttledLike = useThrottle(handleAllowedPress, 1000);

  const handleThrottledPress = () => {
    setRawPressCount((prev) => prev + 1);
    throttledLike();
  };

  const blockedCount = rawPressCount - throttledPressCount;
  const blockedPercent =
    rawPressCount > 0 ? Math.round((blockedCount / rawPressCount) * 100) : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* ── Header ── */}
        <View style={styles.headerRow}>
          <Text style={styles.badge}>Throttling</Text>
          <Text style={styles.title}>Like Button Throttle</Text>
          <Text style={styles.subtitle}>
            Tap the button as fast as you can — the handler should fire at most
            once per second.
          </Text>
        </View>

        {/* ── Big tap button ── */}
        <TouchableOpacity
          style={styles.likeButton}
          onPress={handleThrottledPress}
          activeOpacity={0.75}
        >
          <Text style={styles.likeIcon}>♥</Text>
          <Text style={styles.likeButtonLabel}>TAP ME FAST</Text>
          <Text style={styles.likeButtonSub}>Throttled to 1 press / sec</Text>
        </TouchableOpacity>

        {/* ── Main counters ── */}
        <View style={styles.counterRow}>
          <View style={[styles.counterCard, styles.cardRaw]}>
            <Text style={styles.counterNumber}>{rawPressCount}</Text>
            <Text style={styles.counterLabel}>Total{"\n"}Taps</Text>
          </View>

          <View style={[styles.counterCard, styles.cardAllowed]}>
            <Text style={[styles.counterNumber, styles.green]}>
              {throttledPressCount}
            </Text>
            <Text style={styles.counterLabel}>Allowed{"\n"}(throttled)</Text>
          </View>

          <View style={[styles.counterCard, styles.cardBlocked]}>
            <Text style={[styles.counterNumber, styles.red]}>
              {blockedCount}
            </Text>
            <Text style={styles.counterLabel}>Blocked{"\n"}calls</Text>
          </View>
        </View>

        {/* ── Progress bar ── */}
        <View style={styles.card}>
          <Text style={styles.label}>Calls blocked</Text>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${blockedPercent}%` }]}
            />
          </View>
          <Text style={styles.progressLabel}>
            {blockedPercent}% of taps were throttled away
          </Text>
        </View>

        {/* ── Timeline log placeholder ── */}
        <View style={styles.card}>
          <Text style={styles.label}>Event Log</Text>
          <Text style={styles.emptyText}>
            Wire up your throttle logic and log events here to visualise which
            taps were allowed vs blocked.
          </Text>
          {/* ← You can render a FlatList / map of log entries here */}
        </View>

        {/* ── Difference callout ── */}
        <View style={styles.differenceCard}>
          <Text style={styles.differenceTitle}>Throttle vs Debounce</Text>
          <View style={styles.differenceRow}>
            <View style={styles.differenceItem}>
              <Text style={styles.differenceIcon}>⏱</Text>
              <Text style={styles.differenceLabel}>Throttle</Text>
              <Text style={styles.differenceDesc}>
                Fires at a <Text style={styles.bold}>regular interval</Text> —
                guarantees at least one call per window.
              </Text>
            </View>
            <View style={styles.differenceSeparator} />
            <View style={styles.differenceItem}>
              <Text style={styles.differenceIcon}>⏸</Text>
              <Text style={styles.differenceLabel}>Debounce</Text>
              <Text style={styles.differenceDesc}>
                Fires only after a <Text style={styles.bold}>quiet period</Text>{" "}
                — waits for the burst to stop.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },

  // Header
  headerRow: {
    alignItems: "flex-start",
    gap: 6,
    marginBottom: 4,
  },
  badge: {
    backgroundColor: "#14532D",
    color: "#86EFAC",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: "hidden",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#F1F5F9",
  },
  subtitle: {
    fontSize: 14,
    color: "#94A3B8",
    lineHeight: 20,
  },

  // Like button
  likeButton: {
    backgroundColor: "#BE123C",
    borderRadius: 16,
    paddingVertical: 28,
    alignItems: "center",
    gap: 4,
    shadowColor: "#BE123C",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  likeIcon: {
    fontSize: 40,
    color: "#FFFFFF",
  },
  likeButtonLabel: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  likeButtonSub: {
    fontSize: 12,
    color: "#FECDD3",
    marginTop: 2,
  },

  // Counters
  counterRow: {
    flexDirection: "row",
    gap: 10,
  },
  counterCard: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    gap: 4,
  },
  cardRaw: {
    backgroundColor: "#1E293B",
    borderColor: "#475569",
  },
  cardAllowed: {
    backgroundColor: "#052E16",
    borderColor: "#16A34A",
  },
  cardBlocked: {
    backgroundColor: "#2D0A0A",
    borderColor: "#DC2626",
  },
  counterNumber: {
    fontSize: 32,
    fontWeight: "800",
    color: "#F1F5F9",
  },
  green: { color: "#4ADE80" },
  red: { color: "#F87171" },
  counterLabel: {
    fontSize: 11,
    color: "#94A3B8",
    textAlign: "center",
    lineHeight: 16,
  },

  // Card
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  emptyText: {
    fontSize: 13,
    color: "#475569",
    fontStyle: "italic",
    lineHeight: 20,
  },

  // Progress
  progressTrack: {
    height: 10,
    backgroundColor: "#0F172A",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#EF4444",
    borderRadius: 6,
  },
  progressLabel: {
    fontSize: 12,
    color: "#94A3B8",
  },

  // Hint
  hintBox: {
    backgroundColor: "#1C1917",
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: "#F59E0B",
    gap: 8,
  },
  hintTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#F59E0B",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  hintText: {
    fontSize: 13,
    color: "#A8A29E",
    lineHeight: 20,
  },
  mono: {
    fontFamily: "monospace",
    color: "#FCD34D",
  },

  // Difference card
  differenceCard: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#334155",
    gap: 12,
  },
  differenceTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#CBD5E1",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  differenceRow: {
    flexDirection: "row",
    gap: 12,
  },
  differenceItem: {
    flex: 1,
    gap: 6,
  },
  differenceIcon: {
    fontSize: 22,
  },
  differenceLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#F1F5F9",
  },
  differenceDesc: {
    fontSize: 12,
    color: "#94A3B8",
    lineHeight: 18,
  },
  differenceSeparator: {
    width: 1,
    backgroundColor: "#334155",
  },
  bold: {
    fontWeight: "700",
    color: "#E2E8F0",
  },
});
