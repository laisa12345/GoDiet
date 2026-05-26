import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Sms, Lock, Eye, EyeSlash } from "iconsax-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);

 const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Email dan password wajib diisi!");
    return;
  }

  setLoading(true);
  try {
    // 1. Lakukan Autentikasi ke Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) throw error;

    if (data?.session) {
      // 2. Simpan session token ke AsyncStorage (Kunci: @user_session sesuai Profile.jsx)
      await AsyncStorage.setItem('@user_session', JSON.stringify(data.session));

      Alert.alert("Sukses", "Selamat datang kembali di GoDiet!");
      
      // 3. Reset tumpukan navigasi langsung ke halaman utama / Profile
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainApp' }], // Sesuaikan dengan nama Navigator Utama Anda
      });
    }

  } catch (error) {
    Alert.alert("Login Gagal", error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.welcomeHeader}>
          <Text style={styles.title}>Halo, Selamat Datang! 👋</Text>
          <Text style={styles.subtitle}>Masuk untuk melanjutkan pelacakan program menu diet sehat Anda.</Text>
        </View>

        <View style={styles.form}>
          {/* INPUT EMAIL */}
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputBox}>
            <Sms size={20} color={colors.grey(0.5)} variant="Linear" />
            <TextInput
              style={styles.input}
              placeholder="Masukkan alamat email Anda"
              placeholderTextColor={colors.grey(0.4)}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />
          </View>

          {/* INPUT PASSWORD */}
          <Text style={styles.label}>Kata Sandi</Text>
          <View style={styles.inputBox}>
            <Lock size={20} color={colors.grey(0.5)} variant="Linear" />
            <TextInput
              style={styles.input}
              placeholder="Masukkan kata sandi"
              placeholderTextColor={colors.grey(0.4)}
              secureTextEntry={secureText}
              autoCapitalize="none"
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />
            <TouchableOpacity onPress={() => setSecureText(!secureText)} disabled={loading}>
              {secureText ? <EyeSlash size={20} color={colors.grey(0.5)} /> : <Eye size={20} color={colors.grey(0.5)} />}
            </TouchableOpacity>
          </View>
        </View>

        {/* BUTTON SUBMIT */}
        <TouchableOpacity style={[styles.buttonSubmit, { opacity: loading ? 0.7 : 1 }]} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Masuk Aplikasi</Text>}
        </TouchableOpacity>

        {/* FOOTER LINK REGISTER */}
        <View style={styles.footerLink}>
          <Text style={styles.footerText}>Belum bergabung? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")} disabled={loading}>
            <Text style={styles.linkText}>Daftar Akun Sekarang</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  scrollContent: { padding: 24, flexGrow: 1, justifyContent: "center" },
  welcomeHeader: { marginBottom: 32 },
  title: { fontFamily: "Poppins-Bold", fontSize: 24, color: colors.black() },
  subtitle: { fontFamily: "Poppins-Regular", fontSize: 13, color: colors.grey(0.6), marginTop: 6, lineHeight: 20 },
  form: { gap: 16 },
  label: { fontFamily: "Poppins-SemiBold", fontSize: 12, color: colors.black(), marginBottom: -8 },
  inputBox: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.grey(0.2), borderRadius: 12, paddingHorizontal: 14, backgroundColor: "#F9FAFB", height: 50 },
  input: { flex: 1, fontFamily: "Poppins-Regular", fontSize: 13, color: colors.black(), marginLeft: 10, paddingVertical: 0 },
  buttonSubmit: { backgroundColor: colors.green(), borderRadius: 25, height: 50, justifyContent: "center", alignItems: "center", marginTop: 32, elevation: 2, shadowColor: colors.green(), shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 3 },
  buttonText: { color: "#FFF", fontFamily: "Poppins-Bold", fontSize: 15 },
  footerLink: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 24 },
  footerText: { fontFamily: "Poppins-Regular", fontSize: 12, color: colors.grey() },
  linkText: { fontFamily: "Poppins-SemiBold", fontSize: 12, color: colors.green() },
});