import "react-native-gesture-handler";
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppStack from "./src/navigation/AppStack";
import { FeedProvider } from "./src/store/feedStore";
import { Audio } from "expo-av";

export default function App() {
  React.useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    } as any);
  }, []);

  return (
    <FeedProvider>
      <NavigationContainer>
        <AppStack />
      </NavigationContainer>
    </FeedProvider>
  );
}
