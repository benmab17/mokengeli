import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SafeHome from "../screens/SafeHome";

const Stack = createNativeStackNavigator();

export default function SafeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SafeHome" component={SafeHome} />
    </Stack.Navigator>
  );
}
