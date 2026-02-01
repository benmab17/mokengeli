import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { BlurView } from "expo-blur";
import { Feather } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import type { AlertItem, AlertSeverity } from "../store/alertStore";

type Props = {
  alert: AlertItem;
  onClose: () => void;
};

const levelStyles: Record<AlertSeverity, { label: string; color: string }> = {
  info: { label: "INFO", color: "#6fb4ff" },
  warning: { label: "ALERTE", color: colors.accent },
  critical: { label: "CRITIQUE", color: colors.danger },
};

export default function AlertBanner({ alert, onClose }: Props) {
  const level = levelStyles[alert.severity];

  return (
    <View style={styles.wrap}>
      <BlurView intensity={25} tint="dark" style={styles.blur} />
      <View style={styles.content}>
        <View style={[styles.levelPill, { borderColor: level.color }]}>
          <Text style={[styles.levelText, { color: level.color }]}>{level.label}</Text>
        </View>
        <View style={styles.textWrap}>
          <Text style={styles.title}>{alert.title}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {alert.message}
          </Text>
        </View>
        <Pressable style={styles.closeBtn} onPress={onClose}>
          <Feather name="x" size={18} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    borderRadius: 16,
    overflow: "hidden",
    zIndex: 10,
  },
  blur: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(18,18,26,0.72)",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 10,
  },
  levelPill: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  levelText: { fontSize: 11, fontWeight: "800", letterSpacing: 0.6 },
  textWrap: { flex: 1 },
  title: { color: colors.text, fontSize: 14, fontWeight: "800" },
  message: { color: colors.text2, marginTop: 2, fontSize: 12 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
  },
});
