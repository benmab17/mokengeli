import React from "react";
import { View, StyleSheet, TextInput, Pressable } from "react-native";
import { colors } from "../theme/colors";
import AppText from "../components/AppText";
import AppCard from "../components/AppCard";
import AppButton from "../components/AppButton";

export default function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.hero} />

      <View style={styles.content}>
        {/* LOGO FICTIF */}
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle}>
            <AppText style={styles.logoLetter}>M</AppText>
          </View>
        </View>

        <AppText style={styles.title}>Mokengeli</AppText>
        <AppText style={styles.subtitle}>Notre quartier. Notre voix.</AppText>

        <AppCard style={styles.card}>
          <AppText style={styles.label}>Connexion</AppText>

          <TextInput
            placeholder="Téléphone ou Email"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <TextInput
            placeholder="Mot de passe"
            placeholderTextColor={colors.muted}
            style={styles.input}
            secureTextEntry
          />

          <AppButton
            title="Se connecter"
            onPress={() => navigation.replace("MainTabs")}
            style={{ marginTop: 10 }}
          />

          <View style={styles.row}>
            <Pressable>
              <AppText style={styles.link}>Mot de passe oublié</AppText>
            </Pressable>
            <Pressable onPress={() => navigation.replace("MainTabs")}>
              <AppText style={[styles.link, { color: colors.accent }]}>
                Continuer sans compte
              </AppText>
            </Pressable>
          </View>
        </AppCard>

        <AppText style={styles.footer}>
          En publiant, nous aidons notre quartier à rester informé.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  hero: {
    position: "absolute",
    top: -120,
    left: -80,
    right: -80,
    height: 320,
    borderRadius: 999,
    backgroundColor: "rgba(246,196,69,0.10)",
    transform: [{ rotate: "-8deg" }],
  },
  content: { flex: 1, padding: 22, justifyContent: "center" },

  logoWrap: { marginBottom: 10 },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "rgba(246,196,69,0.18)",
    borderWidth: 1,
    borderColor: "rgba(246,196,69,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  logoLetter: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.accent,
    letterSpacing: 0.2,
  },

  title: { color: colors.text, fontSize: 44, fontWeight: "900", letterSpacing: 0.3 },
  subtitle: { color: colors.text2, marginTop: 8, marginBottom: 26, fontWeight: "800", fontSize: 15 },

  card: { borderRadius: 24, padding: 18 },
  label: { color: colors.text2, fontWeight: "900", marginBottom: 12 },

  input: {
    backgroundColor: colors.surface2,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: colors.text,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  link: { color: colors.text2, fontWeight: "800", fontSize: 12 },
  footer: { marginTop: 18, color: colors.muted, fontWeight: "700", fontSize: 12 },
});
