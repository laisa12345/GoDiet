import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import colors from "../../assets/theme/colors"; 
import { fontType } from "../../assets/theme/fonts";
import axios from "axios"; 

const AddRecipe = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // State untuk mengontrol loading spinner saat simpan data
  const [loading, setLoading] = useState(false);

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

  // State Utama Form (Semua input text ditampung sebagai String awal)
  const [recipeData, setRecipeData] = useState({
    title: "",
    description: "",
    category: {},
    calories: "", // Menampung input total_kalori
    duration: "", // Menampung input waktu_masak
  });

  const [imageUrl, setImageUrl] = useState("");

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
      setImageUrl(editModeData.image || editModeData.cover_image || "");
    }
  }, [editModeData]);

  // Handler pengubah state input
  const handleInputChange = (key, value) => {
    setRecipeData({
      ...recipeData,
      [key]: value,
    });
  };

  // Fungsi Utama Simpan Data (POST Baru / PUT Edit) ke MockAPI
  const handleSaveRecipe = async () => {
    // Validasi input wajib terisi
    if (!recipeData.title || !recipeData.description || !recipeData.category.name) {
      Alert.alert("Peringatan", "Judul, Bahan/Langkah, dan Kategori wajib diisi!");
      return;
    }

    setLoading(true);

    // Pemetaan payload data agar SINKRON dengan skema database baru Anda
    const payload = {
      judul: recipeData.title,
      deskripsi: recipeData.description,
      kategori: recipeData.category.name,
      cover_image: imageUrl || "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=256",
      penulis: "3b2b4e8c-12ec-4f76-8890-bc890123abcd", // Contoh placeholder UUID penulismu
      total_kalori: recipeData.calories ? Number(recipeData.calories) : 0, // Dikonversi ke int4/integer
      waktu_masak: recipeData.duration ? Number(recipeData.duration) : 0,   // Dikonversi ke int4/integer
    };

    try {
      if (editModeData) {
        // AKSI PUT: Mengupdate data yang sudah ada berdasarkan ID resep
        await axios.put(
          `https://6a0ece5f1736097c360a9306.mockapi.io/resep/${editModeData.id}`,
          payload
        );
        Alert.alert("Sukses", "Resep berhasil diperbarui!");
        navigation.pop(1); // Kembali ke screen sebelumnya dan refresh
      } else {
        // AKSI POST: Menambahkan resep baru ke server MockAPI
        await axios.post(
          "https://6a0ece5f1736097c360a9306.mockapi.io/resep",
          payload
        );
        Alert.alert("Sukses", "Resep baru berhasil diunggah ke Go Diet!");
        navigation.goBack();
      }
    } catch (error) {
      console.error("Gagal mengirim data resep ke MockAPI:", error);
      Alert.alert("Error", "Gagal memproses data ke server API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} disabled={loading}>
          <ArrowLeft color={colors.black()} size={24} />
        </Pressable>
        <View style={styles.headerTitleWrapper}>
          <Text style={styles.headerTitle}>
            {editModeData ? "Edit Recipe" : "Post New Recipe"}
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
            style={inputStyles.titleInput}
            disabled={loading}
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
            disabled={loading}
          />
        </View>

        {/* INPUT LINK GAMBAR */}
        <View style={inputStyles.card}>
          <TextInput
            placeholder="Image URL"
            value={imageUrl}
            onChangeText={(text) => setImageUrl(text)}
            placeholderTextColor={colors.grey(0.6)}
            style={inputStyles.contentInput}
            disabled={loading}
          />
        </View>

        {/* INPUT TOTAL KALORI (BARU) */}
        <View style={inputStyles.card}>
          <TextInput
            placeholder="Total Calories (e.g. 350)"
            value={recipeData.calories}
            onChangeText={(text) => handleInputChange("calories", text)}
            keyboardType="numeric" // Membuka numpad otomatis di HP
            placeholderTextColor={colors.grey(0.6)}
            style={inputStyles.contentInput}
            disabled={loading}
          />
        </View>

        {/* INPUT WAKTU MASAK (BARU) */}
        <View style={inputStyles.card}>
          <TextInput
            placeholder="Cooking Time in minutes (e.g. 20)"
            value={recipeData.duration}
            onChangeText={(text) => handleInputChange("duration", text)}
            keyboardType="numeric"
            placeholderTextColor={colors.grey(0.6)}
            style={inputStyles.contentInput}
            disabled={loading}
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
                <Pressable
                  key={item.id}
                  onPress={() =>
                    handleInputChange("category", { id: item.id, name: item.name })
                  }
                  style={[
                    categoryStyles.item,
                    { backgroundColor: isActive ? colors.green() : colors.grey(0.08) }
                  ]}
                  disabled={loading}
                >
                  <Text style={[
                    categoryStyles.text,
                    { color: isActive ? colors.white() : colors.grey() }
                  ]}>
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM BUTTON */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            { opacity: pressed || loading ? 0.8 : 1 },
          ]}
          onPress={handleSaveRecipe}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white()} />
          ) : (
            <Text style={styles.submitText}>
              {editModeData ? "Update Recipe" : "Upload Recipe"}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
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
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    backgroundColor: colors.white(),
    borderBottomWidth: 1,
    borderBottomColor: colors.grey(0.05),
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
    paddingVertical: 20,
    gap: 16,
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
});

const inputStyles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.grey(0.2),
    borderRadius: 12,
    padding: 15,
    backgroundColor: colors.white(),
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