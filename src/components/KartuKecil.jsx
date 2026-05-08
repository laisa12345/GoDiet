import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { BookOpen } from "lucide-react-native"; // Menggunakan ikon Buku
import { useNavigation } from "@react-navigation/native";

const KartuKecil = ({ item }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.cardItem}
      activeOpacity={0.7}
      onPress={() => navigation.navigate("DetailRecipe", { recipeId: item.id })}
    >
      <Image
        style={styles.cardImage}
        source={{ uri: item.image }}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardCategory}>{item.category}</Text>
        <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>

        <View style={styles.cardInfo}>
          <Text style={styles.cardText}>{item.calories} Kalori</Text>
          <View style={styles.infoGroup}>
            <BookOpen size={14} color="#94A3B8" />
            <Text style={styles.cardText}>{item.duration} Menit Masak</Text>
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
    padding: 12, // Memberikan jarak antara gambar dan garis luar
    marginHorizontal: 24, // Mencegah kartu melar menyentuh ujung HP
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    // Efek bayangan tipis agar elegan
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
    color: "#0284C7", // Warna biru seperti di contoh modul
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
    flexDirection: "column", // Menyusun Kalori & Waktu ke bawah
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