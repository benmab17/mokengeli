import * as React from "react";
import { View, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import MicroFab from "../components/MicroFab";

import FeedScreen from "../screens/FeedScreen";

const Tab = createBottomTabNavigator();

function Screen({ title }: { title: string }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.bg }}>
      <Text style={{ color: colors.accent }}>{title}</Text>
    </View>
  );
}

function Dummy() {
  return <View />;
}

export default function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 64,
          paddingBottom: 0,
          marginBottom: insets.bottom,
          backgroundColor: colors.tabBar,
        },
      }}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Map" children={() => <Screen title="Map SAFE" />} />
      <Tab.Screen
        name="Create"
        component={Dummy}
        options={{
          tabBarButton: () => <MicroFab />,
        }}
      />
      <Tab.Screen name="Live" children={() => <Screen title="Live SAFE" />} />
      <Tab.Screen name="Profile" children={() => <Screen title="Profile SAFE" />} />
    </Tab.Navigator>
  );
}
