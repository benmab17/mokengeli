import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.h}>Profil</Text>
      <Text style={styles.p}>Ici nous gérerons le profil et les paramètres.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 18, justifyContent: "center" },
  h: { color: colors.text, fontSize: 22, fontWeight: "800" },
  p: { color: colors.text2, marginTop: 6 },
});
