import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import Router from "./src/navigation/Router";

// COBA SALAH SATU JALUR DI BAWAH INI:
// Jika theme ada di dalam assets:
import { fontFamily } from "./assets/theme/fonts";

// Jika theme ada di luar (sejajar App.js):
// import { fontFamily } from "./theme/fonts"; 

import { useFonts } from "expo-font";

export default function App() {
  const [loaded] = useFonts(fontFamily);

  if (!loaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <Router />
    </NavigationContainer>
  );
}
