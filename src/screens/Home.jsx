import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";

// ✅ 1. Import Tema & Font (Sesuai kodemu)
import { fontType, colors } from "./src/assets/theme";

// ✅ 2. Import Screen GoDiet (Sesuaikan nama file di folder screens kamu)
import HomeScreen from "./src/screens/HomeScreen"; 
import RecipeDetailScreen from "./src/screens/RecipeDetailScreen";
import ProfileScreen from "./src/screens/ProfileScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  // ✅ 3. Load Font sebelum aplikasi merender tampilan
  const [loaded] = useFonts(fontType);

  if (!loaded) {
    return null; // Tampilkan blank (atau bisa diganti loading screen) sampai font siap
  }

  // ✅ 4. Tampilan utama GoDiet menggunakan React Navigation
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.white() },
          headerTintColor: colors.black(),
          headerTitleStyle: { fontFamily: 'Poppins-Bold' },
          headerShadowVisible: false, // Tampilan bersih tanpa bayangan header
        }}
      >
        {/* Halaman Utama: Daftar Resep */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }} // Header disembunyikan agar pakai custom header di dalam HomeScreen
        />

        {/* Halaman Detail Resep */}
        <Stack.Screen 
          name="RecipeDetail" 
          component={RecipeDetailScreen} 
          options={{ title: "Detail Resep" }} 
        />

        {/* Halaman Profil User */}
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ title: "Profil Saya" }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}