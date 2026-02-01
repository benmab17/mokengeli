import "react-native-gesture-handler";
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppStack from "./src/navigation/AppStack";
import { FeedProvider } from "./src/store/feedStore";

export default function App() {
  return (
    <FeedProvider>
      <NavigationContainer>
        <AppStack />
      </NavigationContainer>
    </FeedProvider>
  );
}
