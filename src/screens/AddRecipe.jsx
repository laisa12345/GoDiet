import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import { ArrowLeft, Plus, SquarePlus } from "lucide-react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";

import colors from "../../assets/theme/colors"; 
import { fontType } from "../../assets/theme/fonts";
import { supabase } from "../libs/supabase";

const AddRecipe = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // State Kontrol Loading & Preview Image
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null); // Menyimpan URI lokal dari Kamera

  // Menangkap data lemparan dari halaman sebelumnya jika dalam mode EDIT
  const editModeData = route.params?.editRecipeData;

  // Daftar kategori diet
  const recipeCategories = [
    { id: 1, name: "Breakfast" },
    { id: 2, name: "Lunch" },
    { id: 3, name: "Dinner" },
    { id: 4, name: "Snack" },
    { id: 5, name: "Drink" },
    { id: 6, name: "Vegetarian" },
    { id: 7, name: "Keto" },
    { id: 8, name: "High Protein" },
  ];

  // State Utama Form
  const [recipeData, setRecipeData] = useState({
    title: "",
    description: "",
    category: {},
    calories: "", 
    duration: "", 
  });

  // Hook useEffect untuk memuat data resep lama jika mendeteksi Mode Edit
  useEffect(() => {
    if (editModeData) {
      setRecipeData({
        title: editModeData.title || editModeData.judul || "",
        description: editModeData.description || editModeData.deskripsi || "",
        category: editModeData.category 
          ? { id: editModeData.category.id, name: editModeData.category.name }
          : { id: null, name: editModeData.kategori || "" },
        calories: editModeData.calories || String(editModeData.total_kalori || ""),
        duration: editModeData.duration || String(editModeData.waktu_masak || ""),
      });
      // Jika mode edit memiliki gambar, set ke state image
      setImage(editModeData.image || editModeData.cover_image || null);
    }
  }, [editModeData]);

  // Handler pengubah state input text
  const handleInputChange = (key, value) => {
    setRecipeData({
      ...recipeData,
      [key]: value,
    });
  };

  // 2. Fungsi Mengambil Gambar dari Kamera HP langsung
  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Izin Diperlukan",
        "Aplikasi membutuhkan akses kamera untuk mengambil gambar resep.",
      );
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    console.log("Camera Result:", result);

    if (!result.canceled) {
      const manipulatedResult = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1920, height: 1080 } }],
        { compress: 1, format: ImageManipulator.SaveFormat.JPEG },
      );
      setImage(manipulatedResult.uri);
    }
  };

  // Fungsi Utama Upload Aset & Simpan/Update Data ke Supabase
  const handleSaveRecipe = async () => {
    // Validasi input wajib terisi
    if (!recipeData.title || !recipeData.description || !recipeData.category.name) {
      Alert.alert("Peringatan", "Judul, Deskripsi langkah, dan Kategori wajib diisi!");
      return;
    }

    if (!image) {
      Alert.alert("Peringatan", "Silakan ambil foto thumbnail resep terlebih dahulu!");
      return;
    }

    setLoading(true);
    let finalImageUrl = image;

    try {
      // JIKA GAMBAR ADALAH FILE BARU DARI HP, UPLOAD KE STORAGE BUCKET "GoDiet"
      if (image && !image.startsWith("http")) {
        let filename = image.substring(image.lastIndexOf("/") + 1);
        const extension = filename.split(".").pop();
        const name = filename.split(".").slice(0, -1).join(".");
        filename = `${name}_${Date.now()}.${extension}`;

        const fileImage = await fetch(image);
        const arrayBuffer = await fileImage.arrayBuffer();

        // 🔄 SEKARANG SUDAH SINKRON: Menggunakan bucket "GoDiet" sesuai screenshot kamu
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("GoDiet") 
          .upload(filename, arrayBuffer, {
            contentType: "image/jpeg",
            upsert: true,
          });

        if (uploadError) {
          throw new Error(`Storage Error: ${uploadError.message}`);
        }

        // 🔄 Ambil Public URL dari bucket "GoDiet"
        const { data: urlData } = supabase.storage.from("GoDiet").getPublicUrl(filename);
        finalImageUrl = urlData.publicUrl;
      }

      // Pemetaan Objek Payload Database (Tabel data resep tetap bernama "resep")
      const payload = {
        judul: recipeData.title,
        deskripsi: recipeData.description,
        kategori: recipeData.category.name,
        cover_image: finalImageUrl,
        penulis: "3b2b4e8c-12ec-4f76-8890-bc890123abcd", // Placeholder UUID user
        total_kalori: recipeData.calories ? Number(recipeData.calories) : 0,
        waktu_masak: recipeData.duration ? Number(recipeData.duration) : 0,
      };

      if (editModeData) {
        // AKSI UPDATE (PUT DATA) ke tabel "resep"
        const { error: updateError } = await supabase
          .from("resep")
          .update(payload)
          .eq("id", editModeData.id);

        if (updateError) throw updateError;

        Alert.alert("Sukses", "Resep diet Anda berhasil diperbarui!");
        navigation.navigate("MainApp", { screen: "Profile" });
      } else {
        // AKSI TAMBAH BARU (POST DATA) ke tabel "resep"
        const { error: insertError } = await supabase
          .from("resep")
          .insert({
            ...payload,
            created_at: new Date(),
          });

        if (insertError) throw insertError;

        Alert.alert("Sukses", "Resep diet baru berhasil diunggah ke GoDiet!");
        navigation.navigate("MainApp", { screen: "Profile" });
      }
    } catch (error) {
      console.error("Proses pemrosesan resep gagal:", error.message);
      Alert.alert("Error", error.message || "Gagal memproses data ke server database.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} disabled={loading}>
          <ArrowLeft color={colors.black()} size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrapper}>
          <Text style={styles.headerTitle}>
            {editModeData ? "Edit Recipe" : "Write Recipe"}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* INPUT JUDUL RESEP */}
        <View style={inputStyles.card}>
          <TextInput
            placeholder="Recipe Title (e.g. Avocado Toast)"
            value={recipeData.title}
            onChangeText={(text) => handleInputChange("title", text)}
            placeholderTextColor={colors.grey(0.6)}
            multiline
            style={inputStyles.titleInput}
            editable={!loading}
          />
        </View>

        {/* INPUT BAHAN & LANGKAH */}
        <View style={[inputStyles.card, { minHeight: 160 }]}>
          <TextInput
            placeholder="Ingredients and Cooking Steps..."
            value={recipeData.description}
            onChangeText={(text) => handleInputChange("description", text)}
            placeholderTextColor={colors.grey(0.6)}
            multiline
            textAlignVertical="top"
            style={inputStyles.contentInput}
            editable={!loading}
          />
        </View>

        {/* INPUT TOTAL KALORI */}
        <View style={inputStyles.card}>
          <TextInput
            placeholder="Total Calories (e.g. 350 Kcal)"
            value={recipeData.calories}
            onChangeText={(text) => handleInputChange("calories", text)}
            keyboardType="numeric"
            placeholderTextColor={colors.grey(0.6)}
            style={inputStyles.contentInput}
            editable={!loading}
          />
        </View>

        {/* INPUT WAKTU MASAK */}
        <View style={inputStyles.card}>
          <TextInput
            placeholder="Cooking Time in minutes (e.g. 20 Min)"
            value={recipeData.duration}
            onChangeText={(text) => handleInputChange("duration", text)}
            keyboardType="numeric"
            placeholderTextColor={colors.grey(0.6)}
            style={inputStyles.contentInput}
            editable={!loading}
          />
        </View>

        {/* PILIHAN KATEGORI */}
        <View style={inputStyles.card}>
          <Text style={categoryStyles.label}>Select Category</Text>
          <View style={categoryStyles.wrapper}>
            {recipeCategories.map((item) => {
              const isActive = 
                item.id === recipeData.category.id || 
                item.name === recipeData.category.name;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() =>
                    handleInputChange("category", { id: item.id, name: item.name })
                  }
                  style={[
                    categoryStyles.item,
                    { backgroundColor: isActive ? colors.black() : colors.grey(0.08) }
                  ]}
                  disabled={loading}
                >
                  <Text style={[
                    categoryStyles.text,
                    { color: isActive ? colors.white() : colors.grey() }
                  ]}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 4. AREA PREVIEW / UPLOAD THUMBNAIL GAMBAR KAK *) */}
        {image ? (
          <View style={{ position: "relative", marginTop: 8 }}>
            <Image
              style={{ width: "100%", height: 180, borderRadius: 12 }}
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
                padding: 4,
              }}
              onPress={() => setImage(null)}
              disabled={loading}
            >
              <Plus
                size={20}
                color={colors.white()}
                style={{ transform: [{ rotate: "45deg" }] }}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={handleImagePick} disabled={loading} style={{ marginTop: 8 }}>
            <View style={inputStyles.borderDashed}>
              <SquarePlus color={colors.grey(0.6)} size={42} />
              <Text style={inputStyles.uploadText}>
                Upload Thumbnail Resep
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* BOTTOM SUBMIT BAR */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            { opacity: pressed || loading ? 0.8 : 1 },
          ]}
          onPress={handleSaveRecipe}
          disabled={loading}
        >
          <Text style={styles.submitText}>
            {editModeData ? "Update Recipe" : "Upload"}
          </Text>
        </Pressable>
      </View>

      {/* OVERLAY LOADING SPINNER */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.green()} />
        </View>
      )}
    </SafeAreaView>
  );
};

export default AddRecipe;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },
  header: {
    paddingHorizontal: 24,
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    backgroundColor: colors.white(),
  },
  headerTitleWrapper: {
    flex: 1,
    alignItems: "center",
    marginRight: 24,
  },
  headerTitle: {
    fontFamily: fontType.recipeTitle,
    fontSize: 18,
    color: colors.black(),
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    gap: 12,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.grey(0.05),
  },
  submitButton: {
    backgroundColor: colors.green(),
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },
  submitText: {
    color: colors.white(),
    fontFamily: fontType.button,
    fontSize: 16,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
});

const inputStyles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.grey(0.15),
    borderRadius: 12,
    padding: 15,
    backgroundColor: colors.white(),
  },
  borderDashed: {
    borderWidth: 2,
    borderColor: colors.grey(0.4),
    borderStyle: "dashed",
    borderRadius: 12,
    gap: 10,
    paddingVertical: 35,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  titleInput: {
    fontSize: 16,
    fontFamily: fontType.recipeTitle,
    color: colors.black(),
  },
  contentInput: {
    fontSize: 14,
    fontFamily: fontType.body,
    color: colors.black(),
  },
  uploadText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey(0.6),
  },
});

const categoryStyles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontFamily: fontType.button,
    color: colors.grey(0.7),
    marginBottom: 10,
  },
  wrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  text: {
    fontSize: 12,
    fontFamily: fontType.body,
  },
});