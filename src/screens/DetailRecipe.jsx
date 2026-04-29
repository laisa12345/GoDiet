import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  Share2,
  MoreVertical,
  Star,
  Clock,
  Flame,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

// Import Tema (Warna & Font)
import colors from "../../assets/theme/colors";
import { fontType } from "../../assets/theme/fonts";

// Import Data
import { recipes } from "../data/recipes";

const DetailRecipe = ({ route }) => {
  const { recipeId } = route.params;
  const navigation = useNavigation();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const selectedRecipe = ListRecipe.find((recipe) => recipe.id === recipeId);

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  if (!selectedRecipe) return null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.white() }]}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey()} size={24} />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <Share2 color={colors.grey()} size={24} />
          <MoreVertical color={colors.grey()} size={24} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* GAMBAR RESEP */}
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={{ uri: selectedRecipe.image }}
            resizeMode="cover"
          />
        </View>

        {/* KATEGORI & RATING */}
        <View style={styles.metaContainer}>
          <Text style={[styles.kategori, { color: colors.green(), fontFamily: fontType.highlight }]}>
            {selectedRecipe.category}
          </Text>

          <View style={styles.ratingContainer}>
            <Star color="#F59E0B" fill="#F59E0B" size={16} />
            <Text style={[styles.ratingText, { color: colors.black(), fontFamily: fontType.recipeTitle }]}>
              {selectedRecipe.rating || "4.8"}
            </Text>
          </View>
        </View>

        {/* JUDUL RESEP */}
        <Text style={[styles.title, { color: colors.black(), fontFamily: fontType.title }]}>
          {selectedRecipe.title}
        </Text>

        {/* INFO DURASI & KALORI */}
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Clock size={16} color={colors.grey()} />
            <Text style={[styles.infoText, { fontFamily: fontType.button }]}>
              {selectedRecipe.duration || "20 Min"}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Flame size={16} color={colors.green()} />
            <Text style={[styles.infoText, { fontFamily: fontType.button }]}>
              {selectedRecipe.calories || "300 kcal"}
            </Text>
          </View>
        </View>

        {/* DESKRIPSI */}
        <Text style={[styles.sectionTitle, { color: colors.black(), fontFamily: fontType.recipeTitle }]}>
          Tentang Menu Ini
        </Text>
        <Text style={[styles.content, { color: colors.grey(), fontFamily: fontType.body }]}>
          {selectedRecipe.description || 
           "Nikmati sajian sehat nan lezat yang disusun khusus untuk mendukung program diet GoDiet Anda."}
        </Text>
      </ScrollView>

      {/* FOOTER ACTION */}
      <View style={[styles.bottomBar, { borderTopColor: colors.grey(0.1) }]}>
        <TouchableOpacity 
          style={[styles.btnPrimary, { backgroundColor: colors.green() }]}
        >
          <Text style={[styles.btnPrimaryText, { fontFamily: fontType.button }]}>
            Mulai Memasak
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.btnBookmark, 
            { borderColor: colors.grey(0.2) },
            isBookmarked && { backgroundColor: colors.lightGreen(0.2), borderColor: colors.green() }
          ]}
          onPress={toggleBookmark}
        >
          <Bookmark
            color={isBookmarked ? colors.green() : colors.grey()}
            fill={isBookmarked ? colors.green() : "none"}
            size={24}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DetailRecipe;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
  },
  headerRight: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 100,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 24,
    backgroundColor: "#F1F5F9",
  },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  kategori: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
  },
  title: {
    fontSize: 26,
    marginTop: 8,
    lineHeight: 34,
  },
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoText: {
    fontSize: 14,
    color: "#64748B",
  },
  sectionTitle: {
    fontSize: 18,
    marginTop: 24,
  },
  content: {
    fontSize: 15,
    lineHeight: 24,
    marginTop: 8,
    textAlign: "justify",
  },
  bottomBar: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 24,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
  },
  btnPrimary: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginRight: 12,
  },
  btnPrimaryText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
  btnBookmark: {
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
});