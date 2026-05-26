import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ✅ 1. TAMBAHKAN IMPORT INI AGAR TIDAK ERROR 'useNavigation doesn't exist' LAGI!
import { useNavigation } from "@react-navigation/native";

// Import warna jika diperlukan (opsional, disesuaikan dengan kebutuhan Anda)
import { colors } from "../../assets/theme";

export default function SplashScreens() {
  // ✅ Sekarang hook ini akan dikenali dengan benar oleh React Navigation
  const navigation = useNavigation();

  useEffect(() => {
    const checkUserSession = async () => {
      try {
        // 1. Ambil data sesi login lokal dari storage handphone
        const session = await AsyncStorage.getItem('@user_session');

        // Beri jeda 2 detik untuk menampilkan logo GoDiet Anda
        setTimeout(() => {
          if (session) {
            // 🔓 Jika sesi ditemukan, arahkan langsung ke MainApp (Halaman Utama)
            navigation.replace('MainApp');
          } else {
            // 🔒 Jika sesi kosong, arahkan ke gerbang Login
            navigation.replace('Login');
          }
        }, 2000);

      } catch (error) {
        console.error('Gagal memeriksa sesi pengguna:', error);
        // Fallback aman jika terjadi error internal, lemparkan ke Login
        navigation.replace('Login');
      }
    };

    checkUserSession();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logoText}>GoDiet<Text style={styles.dot}>.</Text></Text>
      <ActivityIndicator size="small" color="#2E7D32" style={styles.loader} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111',
    letterSpacing: -0.5,
  },
  dot: {
    color: '#2E7D32',
  },
  loader: {
    marginTop: 20,
  },
});