import { colors } from "./colors";

export const theme = {
  colors,
  radius: {
    sm: 12,
    md: 16,
    lg: 20,
    xl: 28,
    pill: 999,
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  },
  text: {
    h1: { fontSize: 40, fontWeight: "900" as const, letterSpacing: 0.2 },
    h2: { fontSize: 22, fontWeight: "800" as const },
    body: { fontSize: 14, fontWeight: "600" as const },
    small: { fontSize: 12, fontWeight: "700" as const },
  },
  shadow: {
    soft: {
      shadowColor: "#000",
      shadowOpacity: 0.35,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 12,
    },
  },
};
