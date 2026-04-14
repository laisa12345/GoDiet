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
  const renderItemResep = ({ item }) => (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.7}>
      <Image source={{ uri: item.gambar }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.kategoriText}>{item.kategori}</Text>
          <BookmarkIcon size={20} color="#27AE60" fill="#27AE60" />
        </View>
        <Text style={styles.judulText} numberOfLines={2}>{item.judul}</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Flame size={14} color="#94A3B8" />
            <Text style={styles.statText}>{item.kalori}</Text>
          </View>
          <View style={styles.statItem}>
            <Clock size={14} color="#94A3B8" />
            <Text style={styles.statText}>{item.waktu}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header dibuat di dalam View yang punya padding agar tidak ke pojok */}
      <View style={styles.header}>
        <Text style={styles.title}>Menu Tersimpan</Text>
        <BookmarkIcon color="#0F172A" size={24} />
      </View>

      <FlatList
        data={resepTersimpan}
        keyExtractor={(item) => item.id}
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
    backgroundColor: "#FFFFFF" 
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
    fontWeight: "bold", 
    color: "#0F172A" 
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    elevation: 2,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  cardContent: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  kategoriText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#27AE60",
  },
  judulText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1E293B",
  },
  statsContainer: {
    flexDirection: "row",
    gap: 15,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: "#64748B",
  },
});