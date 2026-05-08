import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";

// 1. Import Router (Pusat navigasi Anda)
import Router from "./src/navigation/Router";

// 2. Import Font (Gunakan ./ karena App.js ada di root)
// Sesuai modul Tugas 5, variabel untuk loading adalah fontFamily
import { fontFamily } from "./assets/theme/fonts"; 

export default function App() {
  // 3. Load Font dengan penanganan error agar tidak stuck di layar putih
  const [loaded, error] = useFonts(fontFamily); 

  // Debugging: Munculkan log di terminal jika font gagal dimuat
  if (error) {
    console.error("Font Error:", error);
  }

  // Jika belum dimuat, jangan tampilkan layar (blank sementara)
  if (!loaded) {
    return null; 
  }

  return (
    <NavigationContainer>
      {/* 4. Panggil Router agar Bottom Tab muncul */}
      <Router />
    </NavigationContainer>
  );
}