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
import { User, Sms, Lock, Eye, EyeSlash } from "iconsax-react-native";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";

export default function Register({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
  if (!email || !password || !fullName) {
    Alert.alert("Error", "Semua kolom wajib diisi!");
    return;
  }

  setLoading(true);
  try {
    // 1. Daftarkan User ke Sistem Autentikasi Supabase
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        // Menyimpan nama di metadata auth standar Supabase
        data: {
          full_name: fullName,
        }
      }
    });

    if (authError) throw authError;

    // Jika user berhasil dibuat di Auth
    if (authData?.user) {
      
      // 2. Simpan Data Profil Tambahan ke Tabel public.users
      const { error: dbError } = await supabase
        .from('users')
        .insert([
          {
            id: authData.user.id, // Ambil UUID yang sama dari auth user
            full_name: fullName,
            email: email,
            created_at: new Date(),
            photo_url: null, // Default kosong, bisa diupdate nanti
            total_post: 0,
            followers_count: 0,
            following_count: 0
          }
        ]);

      if (dbError) {
        throw new Error(`Gagal menyimpan data profil: ${dbError.message}`);
      }

      Alert.alert("Sukses", "Registrasi Berhasil! Silakan cek email Anda untuk konfirmasi (jika fitur konfirmasi email aktif).");
      navigation.navigate('Login');
    }

  } catch (error) {
    Alert.alert("Registrasi Gagal", error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.registerHeader}>
          <Text style={styles.title}>Gabung Go Diet ✨</Text>
          <Text style={styles.subtitle}>Mulai perjalanan pola makan sehat, kalkulasi nutrisi, dan koleksi resep diet terbaik.</Text>
        </View>

        <View style={styles.form}>
          {/* NAMA LENGKAP */}
          <Text style={styles.label}>Nama Lengkap</Text>
          <View style={styles.inputBox}>
            <User size={20} color={colors.grey(0.5)} variant="Linear" />
            <TextInput
              style={styles.input}
              placeholder="Masukkan nama lengkap Anda"
              placeholderTextColor={colors.grey(0.4)}
              value={fullName}
              onChangeText={setFullName}
              editable={!loading}
            />
          </View>

          {/* EMAIL */}
          <Text style={styles.label}>Alamat Email</Text>
          <View style={styles.inputBox}>
            <Sms size={20} color={colors.grey(0.5)} variant="Linear" />
            <TextInput
              style={styles.input}
              placeholder="Contoh: waka@gmail.com"
              placeholderTextColor={colors.grey(0.4)}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />
          </View>

          {/* PASSWORD */}
          <Text style={styles.label}>Kata Sandi</Text>
          <View style={styles.inputBox}>
            <Lock size={20} color={colors.grey(0.5)} variant="Linear" />
            <TextInput
              style={styles.input}
              placeholder="Minimal 6 karakter"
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
        <TouchableOpacity style={[styles.buttonSubmit, { opacity: loading ? 0.7 : 1 }]} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Buat Akun</Text>}
        </TouchableOpacity>

        {/* LINK LOGIN */}
        <View style={styles.footerLink}>
          <Text style={styles.footerText}>Sudah memiliki akun? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")} disabled={loading}>
            <Text style={styles.linkText}>Masuk Sini</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  scrollContent: { padding: 24, flexGrow: 1, justifyContent: "center" },
  registerHeader: { marginBottom: 32 },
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