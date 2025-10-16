import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Screens (use exact filenames / extensions that exist in your project)
import LoginScreen from "./screens/LoginScreen";
import MainHomeScreen from "./screens/MainHomeScreen.jsx"; // explicit .jsx since your file uses .jsx
import DigitSpanTest from "./screens/DigitSpanTest";
import ClockDrawingTest from "./screens/ClockDrawingTest";
import TrailMakingTest from "./screens/TrailMakingTest";
import WordRecallTest from "./screens/WordRecallTest";
import VerbalFluencyTest from "./screens/VerbalFluencyTest";
// Note: SupportScreen is already used inside MainHomeScreen tabs; you can also keep a stack route if you want direct access
import SupportScreen from "./screens/SupportScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* main tabbed entry */}
          <Stack.Screen name="MainHome" component={MainHomeScreen} />

          {/* individual test screens */}
          <Stack.Screen name="DigitSpanTest" component={DigitSpanTest} />
          <Stack.Screen name="ClockDrawingTest" component={ClockDrawingTest} />
          <Stack.Screen name="TrailMakingTest" component={TrailMakingTest} />
          <Stack.Screen name="WordRecallTest" component={WordRecallTest} />
          <Stack.Screen name="VerbalFluencyTest" component={VerbalFluencyTest} />

          {/* optional: direct stack route for support (not required if present in tabs) */}
          <Stack.Screen name="SupportScreen" component={SupportScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
