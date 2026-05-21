import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { colors } from "../../assets/theme";
import axios from "axios";

export default function EditRecipeForm({ route, navigation }) {
  // Menangkap data lemparan dari DetailRecipe menggunakan key 'recipeData'
  const { recipeData } = route.params;

  // Inisialisasi state form dengan fallback data lama dari API
  const [judul, setJudul] = useState(recipeData?.judul || recipeData?.title || "");
  const [kategori, setKategori] = useState(recipeData?.kategori || recipeData?.category || "");
  const [coverImage, setCoverImage] = useState(recipeData?.cover_image || recipeData?.image || "");
  const [totalKalori, setTotalKalori] = useState(recipeData?.total_kalori || recipeData?.calories || "");
  const [waktuMasak, setWaktuMasak] = useState(recipeData?.waktu_masak || recipeData?.duration || "");
  const [deskripsi, setDeskripsi] = useState(recipeData?.deskripsi || recipeData?.description || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!judul || !kategori) {
      Alert.alert("Peringatan", "Judul dan Kategori tidak boleh kosong!");
      return;
    }

    setLoading(true);

    try {
      // Mengirimkan request PUT menggunakan endpoint huruf kecil '/resep/' dan id yang valid
      await axios.put(
        `https://6a0ece5f1736097c360a9306.mockapi.io/resep/${recipeData.id}`,
        {
          judul: String(judul),
          kategori: String(kategori),
          cover_image: String(coverImage),
          total_kalori: String(totalKalori),
          waktu_masak: String(waktuMasak),
          deskripsi: String(deskripsi),
        }
      );

      setLoading(false);
      Alert.alert("Sukses", "Resep diet berhasil diperbarui!");
      
      // Kembali mundur ke daftar profil utama agar melakukan reload data terbaru
      navigation.pop(2);

    } catch (error) {
      console.error("Gagal mengupdate resep:", error);
      setLoading(false);
      
      if (error.response && error.response.status === 503) {
        Alert.alert("Server Sibuk", "Server MockAPI sedang mengalami gangguan (Error 503). Silakan coba kembali beberapa saat lagi.");
      } else {
        Alert.alert("Error", "Gagal memperbarui data resep. Periksa koneksi internet Anda.");
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft color={colors.black()} size={28} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Resep Diet</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nama Menu / Judul Resep</Text>
          <TextInput
            style={styles.input}
            value={judul}
            onChangeText={setJudul}
            placeholder="Contoh: Salad Dada Ayam Panggang"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Kategori Menu</Text>
          <TextInput
            style={styles.input}
            value={kategori}
            onChangeText={setKategori}
            placeholder="Contoh: Breakfast, Lunch, Dinner"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>URL Gambar Makanan</Text>
          <TextInput
            style={styles.input}
            value={coverImage}
            onChangeText={setCoverImage}
            placeholder="Masukkan URL foto resolusi baik"
          />
        </View>

        <View style={styles.rowInputs}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
            <Text style={styles.label}>Total Kalori (Kcal)</Text>
            <TextInput
              style={styles.input}
              value={totalKalori}
              onChangeText={setTotalKalori}
              placeholder="Misal: 350"
              keyboardType="numeric"
            />
          </View>

          <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
            <Text style={styles.label}>Waktu Masak (Menit)</Text>
            <TextInput
              style={styles.input}
              value={waktuMasak}
              onChangeText={setWaktuMasak}
              placeholder="Misal: 20"
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Deskripsi & Cara Pembuatan</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={deskripsi}
            onChangeText={setDeskripsi}
            multiline
            numberOfLines={5}
            placeholder="Tuliskan detail bahan, takaran, beserta instruksi pengerjaan masakan diet..."
          />
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleUpdate}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.submitButtonText}>Perbarui Resep</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderColor: "#F0F0F0" },
  headerTitle: { fontFamily: "Poppins-SemiBold", fontSize: 18, color: colors.black() },
  scrollContent: { padding: 24 },
  inputGroup: { marginBottom: 20 },
  rowInputs: { flexDirection: "row", justifyContent: "space-between" },
  label: { fontFamily: "Poppins-SemiBold", fontSize: 14, color: colors.black(), marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 12, padding: 12, fontSize: 14, fontFamily: "Poppins-Regular", backgroundColor: "#F9FAFB", color: colors.black() },
  textArea: { height: 140, textAlignVertical: "top" },
  submitButton: { backgroundColor: colors.green(), borderRadius: 12, padding: 14, alignItems: "center", marginTop: 10, elevation: 2, shadowColor: colors.green(), shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 3 },
  submitButtonText: { color: "#FFF", fontFamily: "Poppins-Bold", fontSize: 16 }
});