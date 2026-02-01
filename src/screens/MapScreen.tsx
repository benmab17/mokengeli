import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.h}>Carte</Text>
      <Text style={styles.p}>Ici nous afficherons la carte des quartiers.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 18, justifyContent: "center" },
  h: { color: colors.text, fontSize: 22, fontWeight: "800" },
  p: { color: colors.text2, marginTop: 6 },
});
