import React from "react";
import { View, ViewProps, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function AppCard(props: ViewProps) {
  return <View {...props} style={[styles.card, props.style]} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(18,18,26,0.85)",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
});

