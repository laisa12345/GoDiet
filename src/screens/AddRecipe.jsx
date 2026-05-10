import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import colors from "../../assets/theme/colors"; 
import { fontType } from "../../assets/theme/fonts";
const AddRecipe = () => {
  // Kategori disesuaikan dengan kebutuhan diet pengguna Go Diett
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

  // Menggunakan nama state 'recipeData' agar lebih relevan dibanding 'blogData'
  const [recipeData, setRecipeData] = useState({
    title: "",
    description: "",
    category: {},
    calories: "", // Tambahan fitur: Input kalori
  });

  const [imageUrl, setImageUrl] = useState("");
  const navigation = useNavigation();

  const handleInputChange = (key, value) => {
    setRecipeData({
      ...recipeData,
      [key]: value,
    });
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.black()} size={24} />
        </Pressable>
        <View style={styles.headerTitleWrapper}>
          <Text style={styles.headerTitle}>Post New Recipe</Text>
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
          />
        </View>

        {/* INPUT BAHAN & LANGKAH */}
        <View style={[inputStyles.card, { minHeight: 200 }]}>
          <TextInput
            placeholder="Ingredients and Cooking Steps..."
            value={recipeData.description}
            onChangeText={(text) => handleInputChange("description", text)}
            placeholderTextColor={colors.grey(0.6)}
            multiline
            textAlignVertical="top"
            style={inputStyles.contentInput}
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
          />
        </View>

        {/* PILIHAN KATEGORI */}
        <View style={inputStyles.card}>
          <Text style={categoryStyles.label}>Select Category</Text>
          <View style={categoryStyles.wrapper}>
            {recipeCategories.map((item) => {
              const isActive = item.id === recipeData.category.id;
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
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={() => console.log("Recipe Submitted:", { ...recipeData, imageUrl })}
        >
          <Text style={styles.submitText}>Upload Recipe</Text>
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
    marginRight: 24, // Offset to center text relative to back button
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