import React, { useEffect, useState } from "react";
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
import { Image } from "expo-image";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";

// HANYA GUNAKAN SATU BARIS INI UNTUK ICONSAX:
import { ArrowLeft, AddSquare, Add } from "iconsax-react-native";

export default function EditRecipeForm({ route, navigation }) {
  // Menangkap data resep lama dari params navigasi
  const { recipeData } = route.params;

  // Daftar Kategori Diet
  const dataCategory = [
    { id: 1, name: "Breakfast" },
    { id: 2, name: "Lunch" },
    { id: 3, name: "Dinner" },
    { id: 4, name: "Snack" },
    { id: 5, name: "Drink" },
    { id: 6, name: "Vegetarian" },
    { id: 7, name: "Keto" },
    { id: 8, name: "High Protein" },
  ];

  // Inisialisasi State Form Utama
  const [formData, setFormData] = useState({
    judul: recipeData?.judul || recipeData?.title || "",
    categoryObj: {}, // Menyimpan representasi object {id, name}
    totalKalori: recipeData?.total_kalori || recipeData?.calories || "",
    waktuMasak: recipeData?.waktu_masak || recipeData?.duration || "",
    deskripsi: recipeData?.deskripsi || recipeData?.description || "",
  });

  // State Manajemen Aset Gambar
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Efek Siklus Memuat Awal Data Penyelarasan Kategori & Gambar
  useEffect(() => {
    if (recipeData) {
      const currentCategoryName = recipeData.kategori || recipeData.category || "";
      const findCategory = dataCategory.find(
        (cat) => cat.name.toLowerCase() === currentCategoryName.toLowerCase()
      );

      setFormData({
        judul: recipeData.judul || recipeData.title || "",
        categoryObj: findCategory || { id: 0, name: currentCategoryName },
        totalKalori: String(recipeData.total_kalori || recipeData.calories || ""),
        waktuMasak: String(recipeData.waktu_masak || recipeData.duration || ""),
        deskripsi: recipeData.deskripsi || recipeData.description || "",
      });

      const initialImg = recipeData.cover_image || recipeData.image || null;
      setOldImage(initialImg);
      setImage(initialImg);
    }
  }, [recipeData]);

  // Handler Perubahan State Teks Dinamis
  const handleTextChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // Mengambil Gambar via Media Library (Galeri) HP
  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Akses Ditolak",
        "Aplikasi memerlukan izin galeri untuk memperbarui foto makanan resep Anda."
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      const manipulatedResult = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1920 } }],
        { compress: 1, format: ImageManipulator.SaveFormat.JPEG },
      );
      setImage(manipulatedResult.uri);
    }
  };

  // Fungsi Kirim Pembaruan Data ke Supabase Storage & Database
  const handleUpdate = async () => {
    if (!formData.judul || !formData.categoryObj.name || !formData.deskripsi) {
      Alert.alert("Peringatan", "Mohon lengkapi kolom Judul, Kategori, dan Deskripsi Resep!");
      return;
    }

    if (!image) {
      Alert.alert("Peringatan", "Foto thumbnail makanan tidak boleh kosong.");
      return;
    }

    setLoading(true);

    try {
      let publicUrl = oldImage;

      // Jika user memilih gambar baru dari penyimpanan lokal (bukan tautan eksternal http)
      if (image !== oldImage && !image.startsWith("http")) {
        let filename = image.substring(image.lastIndexOf("/") + 1);
        const extension = filename.split(".").pop();
        const name = filename.split(".").slice(0, -1).join(".");
        filename = name + "_" + Date.now() + "." + extension;

        const response = await fetch(image);
        const arrayBuffer = await response.arrayBuffer();

        const { error: uploadError } = await supabase.storage
          .from("GoDiet") // Silakan sesuaikan dengan nama bucket penyimpanan resep Anda
          .upload(filename, arrayBuffer, {
            contentType: "image/jpeg",
          });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from("woco").getPublicUrl(filename);
        publicUrl = urlData.publicUrl;
      }

      // Operasi Pembaruan Data Tabel Supabase
      const { error: dbError } = await supabase
        .from("GoDiet")
        .update({
          judul: String(formData.judul),
          kategori: String(formData.categoryObj.name),
          cover_image: String(publicUrl),
          total_kalori: formData.totalKalori ? Number(formData.totalKalori) : 0,
          waktu_masak: formData.waktuMasak ? Number(formData.waktuMasak) : 0,
          deskripsi: String(formData.deskripsi),
        })
        .eq("id", recipeData.id);

      if (dbError) throw dbError;

      setLoading(false);
      Alert.alert("Sukses", "Resep diet berhasil diperbarui!");
      navigation.pop(2); // Kembali ke list utama profil

    } catch (error) {
      console.error("Gagal mengupdate resep:", error);
      setLoading(false);
      Alert.alert("Error", error.message || "Gagal memperbarui data resep ke database.");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} disabled={loading}>
          <ArrowLeft color={colors.black()} size={24} variant="Linear" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Edit Resep Diet</Text>
        </View>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* INPUT NAMA MENU */}
        <View style={textInput.borderDashed}>
          <Text style={styles.fieldLabel}>Nama Menu / Judul Resep</Text>
          <TextInput
            style={textInput.title}
            value={formData.judul}
            onChangeText={(text) => handleTextChange("judul", text)}
            placeholder="Contoh: Salad Dada Ayam Panggang"
            placeholderTextColor={colors.grey(0.5)}
            editable={!loading}
          />
        </View>

        {/* INPUT DESKRIPSI CARA PEMBUATAN */}
        <View style={[textInput.borderDashed, { minHeight: 140 }]}>
          <Text style={styles.fieldLabel}>Deskripsi & Cara Pembuatan</Text>
          <TextInput
            style={textInput.content}
            value={formData.deskripsi}
            onChangeText={(text) => handleTextChange("deskripsi", text)}
            multiline
            textAlignVertical="top"
            placeholder="Tuliskan detail bahan, takaran, beserta instruksi pengerjaan..."
            placeholderTextColor={colors.grey(0.5)}
            editable={!loading}
          />
        </View>

        {/* ROW DATA INPUT NUMERIK */}
        <View style={styles.rowInputs}>
          <View style={[textInput.borderDashed, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.fieldLabel}>Total Kalori (Kcal)</Text>
            <TextInput
              style={textInput.content}
              value={formData.totalKalori}
              onChangeText={(text) => handleTextChange("totalKalori", text)}
              placeholder="Misal: 350"
              keyboardType="numeric"
              placeholderTextColor={colors.grey(0.5)}
              editable={!loading}
            />
          </View>

          <View style={[textInput.borderDashed, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.fieldLabel}>Waktu Masak (Menit)</Text>
            <TextInput
              style={textInput.content}
              value={formData.waktuMasak}
              onChangeText={(text) => handleTextChange("waktuMasak", text)}
              placeholder="Misal: 20"
              keyboardType="numeric"
              placeholderTextColor={colors.grey(0.5)}
              editable={!loading}
            />
          </View>
        </View>

        {/* PEMILIHAN SELEKTOR KATEGORI */}
        <View style={textInput.borderDashed}>
          <Text style={category.title}>Kategori Menu Diet</Text>
          <View style={category.container}>
            {dataCategory.map((item, index) => {
              const isActive = item.name === formData.categoryObj.name;
              const bgColor = isActive ? colors.green() : colors.grey(0.08);
              const textColor = isActive ? colors.white() : colors.grey();

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleTextChange("categoryObj", { id: item.id, name: item.name })}
                  style={[category.item, { backgroundColor: bgColor }]}
                  disabled={loading}
                >
                  <Text style={[category.name, { color: textColor }]}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* CONTAINER PREVIEW / PICKER GAMBAR */}
        {image ? (
          <View style={{ position: "relative", marginTop: 4 }}>
            <Image
              style={{ width: "100%", height: 160, borderRadius: 12 }}
              source={{ uri: image }}
              contentFit="cover"
            />
            <TouchableOpacity
              style={{
                position: "absolute",
                top: -5,
                right: -5,
                backgroundColor: colors.green(),
                borderRadius: 25,
                padding: 4
              }}
              onPress={() => setImage(null)}
              disabled={loading}
            >
              <Add
                size={20}
                variant="Linear"
                color={colors.white()}
                style={{ transform: [{ rotate: "45deg" }] }}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={handleImagePick} disabled={loading} style={{ marginTop: 4 }}>
            <View style={textInput.imagePlaceholderDashed}>
              <AddSquare color={colors.grey(0.6)} variant="Linear" size={42} />
              <Text style={styles.uploadBtnText}>Pilih Foto Makanan Baru</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* BUTTON SUBMIT FORM */}
        <TouchableOpacity
          style={[styles.submitButton, { opacity: loading ? 0.7 : 1 }]}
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
  container: { 
    flex: 1, 
    backgroundColor: "#FFF" 
  },
  header: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    paddingHorizontal: 20, 
    height: 56,
    borderBottomWidth: 1, 
    borderColor: "#F0F0F0" 
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center"
  },
  headerTitle: { 
    fontFamily: "Poppins-SemiBold", 
    fontSize: 16, 
    color: colors.black() 
  },
  scrollContent: { 
    padding: 24,
    gap: 14
  },
  rowInputs: { 
    flexDirection: "row", 
    justifyContent: "space-between" 
  },
  fieldLabel: { 
    fontFamily: "Poppins-SemiBold", 
    fontSize: 12, 
    color: colors.black(), 
    marginBottom: 4 
  },
  uploadBtnText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey(0.6),
  },
  submitButton: { 
    backgroundColor: colors.green(), 
    borderRadius: 30, 
    padding: 14, 
    alignItems: "center", 
    marginTop: 10,
    elevation: 2, 
    shadowColor: colors.green(), 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.2, 
    shadowRadius: 3 
  },
  submitButtonText: { 
    color: "#FFF", 
    fontFamily: "Poppins-Bold", 
    fontSize: 16 
  }
});

const textInput = StyleSheet.create({
  borderDashed: {
    borderWidth: 1,
    borderColor: colors.grey(0.2),
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#F9FAFB",
  },
  imagePlaceholderDashed: {
    borderStyle: "dashed",
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 30,
    borderColor: colors.grey(0.4),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    gap: 8
  },
  title: {
    fontSize: 15,
    fontFamily: "Poppins-Medium",
    color: colors.black(),
    padding: 0,
    marginTop: 2
  },
  content: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    padding: 0,
    marginTop: 2
  },
});

const category = StyleSheet.create({
  title: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
    marginBottom: 4
  },
  container: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: 8,
    marginTop: 6,
  },
  item: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  name: {
    fontSize: 11,
    fontFamily: "Poppins-Medium",
  },
});