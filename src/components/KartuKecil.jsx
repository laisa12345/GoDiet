import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { BookOpen } from "lucide-react-native"; 
import { useNavigation } from "@react-navigation/native";

const KartuKecil = ({ item }) => {
  const navigation = useNavigation();

  // Amankan data teks dan fallback jika nama properti dari API berbeda
  const titleText = String(item?.title || item?.judul || "Tanpa Judul");
  const categoryText = String(item?.category || item?.kategori || "Diet");
  const caloriesText = String(item?.calories || item?.kalori || "0");
  const durationText = String(item?.duration || item?.waktu || "0");
  const imageUrl = item?.image || item?.gambar || "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=256";

  return (
    <TouchableOpacity
      style={styles.cardItem}
      activeOpacity={0.7}
      // PENTING: Paksa parameter ID menjadi String murni agar aman di navigasi stack
      onPress={() => navigation.navigate("DetailRecipe", { recipeId: String(item?.id) })}
    >
      <Image
        style={styles.cardImage}
        source={{ uri: imageUrl }}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardCategory}>{categoryText}</Text>
        <Text style={styles.cardTitle} numberOfLines={1}>{titleText}</Text>

        <View style={styles.cardInfo}>
          {/* PENTING: Teks gabungan wajib dipastikan string murni */}
          <Text style={styles.cardText}>{caloriesText} Kalori</Text>
          <View style={styles.infoGroup}>
            <BookOpen size={14} color="#94A3B8" />
            <Text style={styles.cardText}>{durationText} Menit Masak</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default KartuKecil;

const styles = StyleSheet.create({
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12, 
    marginHorizontal: 24, 
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#F1F5F9"
  },
  cardContent: {
    justifyContent: "center",
    paddingLeft: 15,
    flex: 1,
  },
  cardCategory: {
    fontSize: 10,
    fontFamily: "Poppins-SemiBold",
    color: "#0284C7", 
    textTransform: "uppercase",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: "#0F172A",
    marginBottom: 6,
  },
  cardInfo: {
    flexDirection: "column", 
    gap: 4,
  },
  infoGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  cardText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: "#94A3B8",
  },
});