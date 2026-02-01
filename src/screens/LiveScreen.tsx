import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function LiveScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.h}>En direct</Text>
      <Text style={styles.p}>Ici nous aurons la liste des lives par quartier.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 18, justifyContent: "center" },
  h: { color: colors.text, fontSize: 22, fontWeight: "800" },
  p: { color: colors.text2, marginTop: 6 },
});
