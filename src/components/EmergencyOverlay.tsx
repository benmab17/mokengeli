import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, Platform, Vibration } from "react-native";
import { Feather } from "@expo/vector-icons";
import AppText from "./AppText";
import { colors } from "../theme/colors";
import { useAlertStore } from "../store/alertStore";

export default function EmergencyOverlay() {
  const alert = useAlertStore((s: any) => s.alert);
  const closeAlert = useAlertStore((s: any) => s.closeAlert);

  const isCritical = alert && (alert.severity === "critical" || alert.severity === "danger");

  useEffect(() => {
    if (!isCritical) return;

    // Vibration uniquement sur mobile
    if (Platform.OS !== "web") {
      Vibration.vibrate([0, 450, 200, 450, 200, 450]);
    }
  }, [isCritical]);

  if (!isCritical) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Feather name="alert-triangle" size={16} color={colors.bg} />
          <AppText style={styles.badgeText}>URGENCE</AppText>
        </View>
      </View>

      <View style={styles.body}>
        <AppText style={styles.title}>{alert.title ?? "Alerte critique"}</AppText>
        <AppText style={styles.message}>{alert.message ?? "Restez vigilant et suivez les consignes."}</AppText>

        {alert.location ? (
          <View style={styles.locationRow}>
            <Feather name="map-pin" size={16} color="rgba(255,255,255,0.9)" />
            <AppText style={styles.location}>{alert.location}</AppText>
          </View>
        ) : null}

        <Pressable onPress={closeAlert} style={({ pressed }) => [styles.cta, pressed && { transform: [{ scale: 0.98 }] }]}>
          <AppText style={styles.ctaText}>J’ai compris</AppText>
        </Pressable>

        <AppText style={styles.note}>
          Astuce: ce mode s’affiche uniquement pour les alertes “critical/danger”.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    backgroundColor: "rgba(0,0,0,0.72)",
    justifyContent: "center",
    padding: 18,
  },
  header: {
    position: "absolute",
    top: 28,
    left: 18,
    right: 18,
    flexDirection: "row",
    justifyContent: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.danger,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  badgeText: {
    color: colors.bg,
    fontWeight: "900",
    letterSpacing: 0.6,
    fontSize: 12,
  },
  body: {
    backgroundColor: "rgba(18,18,26,0.92)",
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  title: {
    fontSize: 20,
    fontWeight: "900",
  },
  message: {
    marginTop: 10,
    color: "rgba(255,255,255,0.86)",
    fontWeight: "700",
    lineHeight: 20,
  },
  locationRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  location: {
    color: "rgba(255,255,255,0.86)",
    fontWeight: "800",
  },
  cta: {
    marginTop: 16,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    color: colors.bg,
    fontWeight: "900",
    letterSpacing: 0.2,
  },
  note: {
    marginTop: 12,
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
  },
});
