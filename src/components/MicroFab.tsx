import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { colors } from "../theme/colors";

type Props = {
  onPress: () => void;
};

export default function MicroFab({ onPress }: Props) {
  return (
    <View style={styles.wrap}>
      <BlurView intensity={25} tint="dark" style={styles.blur} />
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
      >
        <Feather name="mic" size={28} color="#0b0b0f" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  blur: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 38,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  btn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
});
