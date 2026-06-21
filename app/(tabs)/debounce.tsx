import React, { useEffect, useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import useDebounce from "../hooks/useDebounce";

// ─────────────────────────────────────────────
//  TODO: Implement debounce logic here
//
//  QUESTION:
//  A user is typing in a search box. Every keystroke fires an API call,
//  which is very expensive. Implement a custom `useDebounce` hook (without
//  using any library) so that the API call is only triggered after the user
//  has STOPPED typing for 500 ms.
//
//  Requirements:
//  1. Create a `useDebounce(value, delay)` hook.
//  2. Hook should return the debounced value.
//  3. Wire the hook below so `debouncedQuery` updates only after 500 ms
//     of inactivity.
//  4. Each time any keystroke fires, increment `rawCallCount`.
//  5. Each time the debounced value actually updates (i.e., debounce fires),
//     increment `debouncedCallCount`.
// ─────────────────────────────────────────────

export default function DebounceScreen() {
  const [inputValue, setInputValue] = useState("");
  const debouncedQuery = useDebounce(inputValue, 500);
  const [rawCallCount, setRawCallCount] = useState(0); // ← wire up a counter that increments on every keystroke
  const [debouncedCallCount, setDebouncedCallCount] = useState(0); // ← wire up a counter that increments when debounce fires

  useEffect(() => {
    if (debouncedQuery) {
      setDebouncedCallCount((prev) => prev + 1);
    }
  }, [debouncedQuery]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* ── Header ── */}
        <View style={styles.headerRow}>
          <Text style={styles.badge}>Debouncing</Text>
          <Text style={styles.title}>Search with Debounce</Text>
          <Text style={styles.subtitle}>
            Type quickly — the "API call" should only fire 500 ms after you
            stop.
          </Text>
        </View>

        {/* ── Input ── */}
        <View style={styles.card}>
          <Text style={styles.label}>Search Query</Text>
          <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={(text) => {
              setInputValue(text);
              setRawCallCount((prev) => prev + 1);
            }}
            placeholder="Start typing to search…"
            placeholderTextColor="#9BA1A6"
            autoCorrect={false}
            autoCapitalize="none"
          />
        </View>

        {/* ── Live values ── */}
        <View style={styles.card}>
          <Text style={styles.label}>Live Values</Text>

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Raw input:</Text>
            <Text style={styles.valueText}>{inputValue || "—"}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Debounced value:</Text>
            <Text style={[styles.valueText, styles.highlight]}>
              {debouncedQuery || "—"}
            </Text>
          </View>
        </View>

        {/* ── Counters ── */}
        <View style={styles.counterRow}>
          <View style={[styles.counterCard, styles.counterCardRaw]}>
            <Text style={styles.counterNumber}>{rawCallCount}</Text>
            <Text style={styles.counterLabel}>Keystrokes{"\n"}(raw calls)</Text>
          </View>

          <View style={[styles.counterCard, styles.counterCardDebounced]}>
            <Text style={styles.counterNumber}>{debouncedCallCount}</Text>
            <Text style={styles.counterLabel}>Debounced{"\n"}fires</Text>
          </View>
        </View>

        {/* ── Simulated results ── */}
        <View style={styles.card}>
          <Text style={styles.label}>Simulated API Result</Text>
          {debouncedQuery ? (
            <View style={styles.resultItem}>
              <Text style={styles.resultText}>
                🔍 Results for:{" "}
                <Text style={styles.highlight}>"{debouncedQuery}"</Text>
              </Text>
            </View>
          ) : (
            <Text style={styles.emptyText}>
              No query yet — start typing above.
            </Text>
          )}
        </View>

        {/* ── Hint box ── */}
        <View style={styles.hintBox}>
          <Text style={styles.hintTitle}>Hint</Text>
          <Text style={styles.hintText}>
            Use <Text style={styles.mono}>useEffect</Text> +{" "}
            <Text style={styles.mono}>setTimeout</Text> inside your hook. Clear
            the timer with <Text style={styles.mono}>clearTimeout</Text> in the
            cleanup function so rapid keystrokes reset the countdown.
          </Text>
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
    backgroundColor: "#1E40AF",
    color: "#93C5FD",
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

  // Card
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    gap: 12,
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

  // Input
  input: {
    backgroundColor: "#0F172A",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#F1F5F9",
  },

  // Row
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLabel: {
    fontSize: 14,
    color: "#94A3B8",
  },
  valueText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#F1F5F9",
    flexShrink: 1,
    textAlign: "right",
  },
  highlight: {
    color: "#60A5FA",
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
  },

  // Counters
  counterRow: {
    flexDirection: "row",
    gap: 12,
  },
  counterCard: {
    flex: 1,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
  },
  counterCardRaw: {
    backgroundColor: "#1E293B",
    borderColor: "#475569",
  },
  counterCardDebounced: {
    backgroundColor: "#172554",
    borderColor: "#1D4ED8",
  },
  counterNumber: {
    fontSize: 36,
    fontWeight: "800",
    color: "#F1F5F9",
  },
  counterLabel: {
    fontSize: 12,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 4,
    lineHeight: 18,
  },

  // Result
  resultItem: {
    backgroundColor: "#0F172A",
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#3B82F6",
  },
  resultText: {
    fontSize: 14,
    color: "#CBD5E1",
  },
  emptyText: {
    fontSize: 14,
    color: "#475569",
    fontStyle: "italic",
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
});
