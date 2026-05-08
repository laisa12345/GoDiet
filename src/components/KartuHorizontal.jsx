import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Bookmark } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

const KartuHorizontal = ({ item, isFavorited, onBookmarkPress }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.cardItem}
      activeOpacity={0.8}
      onPress={() => navigation.navigate("DetailRecipe", { recipeId: item.id })}
    >
      <Image
        style={styles.cardImage}
        source={{ uri: item.image }}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.overlayContainer}>
        <View style={styles.cardContent}>
          <View style={styles.cardIconContainer}>
            <TouchableOpacity style={styles.iconCircle} onPress={onBookmarkPress}>
              <Bookmark color="#FFFFFF" fill={isFavorited ? "#FFFFFF" : "transparent"} size={20} />
            </TouchableOpacity>
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardCategory}>{item.category}</Text>
            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.cardText}>By GoDiet Team</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default KartuHorizontal;

const styles = StyleSheet.create({
  cardItem: {
    width: 220,
    height: 280,
    marginRight: 15,
    position: "relative",
    borderRadius: 24,
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#F1F5F9"
  },
  overlayContainer: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.35)", // Overlay gelap agar teks jelas
  },
  cardContent: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
  },
  cardIconContainer: { alignSelf: "flex-end" },
  iconCircle: {
    backgroundColor: "rgba(255,255,255,0.25)",
    padding: 8,
    borderRadius: 20,
  },
  cardInfo: { gap: 2 },
  cardCategory: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#FFFFFF",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 20,
    fontFamily: "Poppins-Bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  cardText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: "rgba(255,255,255,0.8)",
  },
});