import React from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image, 
  TouchableOpacity 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bookmark as BookmarkIcon, Flame, Clock } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

// Pastikan path import ini sesuai dengan project Anda
import colors from "../../assets/theme/colors"; 
import { fontType } from "../../assets/theme/fonts"; // (atau fontFamily, sesuaikan dengan nama variabel di file fonts.js Anda)

const resepTersimpan = [
  {
    id: "1",
    kategori: "MAKAN MALAM",
    judul: "Ayam Kukus Sayuran",
    kalori: "250 Kcal",
    waktu: "10 Mins",
    gambar: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=200", 
  },
  {
    id: "2",
    kategori: "MAKAN SIANG",
    judul: "Salmon Panggang Lemon",
    kalori: "450 Kcal",
    waktu: "25 Mins",
    gambar: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=200", 
  },
];

const Bookmark = () => {
  // 1. Inisialisasi navigation
  const navigation = useNavigation();

  const renderItemResep = ({ item }) => (
    <TouchableOpacity 
      style={styles.cardItem} 
      activeOpacity={0.7}
      onPress={() => 
        navigation.navigate("DetailRecipe", {
          recipeId: item.id,
        })
      }
    >
      <Image source={{ uri: item.gambar }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={[styles.kategoriText, { color: colors.green(), fontFamily: fontType.highlight }]}>
            {item.kategori}
          </Text>
          <TouchableOpacity>
            <BookmarkIcon size={20} color={colors.green()} fill={colors.green()} />
          </TouchableOpacity>
        </View>
        
        <Text style={[styles.judulText, { color: colors.black(), fontFamily: fontType.recipeTitle }]} numberOfLines={2}>
          {item.judul}
        </Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Flame size={14} color={colors.grey(0.6)} />
            <Text style={[styles.statText, { color: colors.grey(0.8), fontFamily: fontType.body }]}>
              {item.kalori}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Clock size={14} color={colors.grey(0.6)} />
            <Text style={[styles.statText, { color: colors.grey(0.8), fontFamily: fontType.body }]}>
              {item.waktu}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.white() }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.black(), fontFamily: fontType.title }]}>
          Menu Tersimpan
        </Text>
        <BookmarkIcon color={colors.black()} size={24} />
      </View>

      <FlatList
        data={resepTersimpan}
        keyExtractor={(item) => String(item.id)} // ✅ Cegah error 'double'
        renderItem={renderItemResep}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Bookmark;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingHorizontal: 24,
    paddingVertical: 15,
  },
  title: { 
    fontSize: 20, 
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 10,
  },
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
    // Shadow
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardImage: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
  },
  cardContent: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  kategoriText: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  judulText: {
    fontSize: 16,
    lineHeight: 22,
    marginTop: 2,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 4,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 12,
  },
});