import React from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  FlatList 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Bookmark, Clock, Flame } from "lucide-react-native";

// Data menu diet
const dataMenu = [
  {
    id: "1",
    kategori: "SARAPAN",
    judul: "Buah",
    kalori: "250 Kcal",
    waktu: "10 Mins",
    // Gambar PERTAMA ini saja yang diubah menjadi mangkuk oatmeal berry
    gambar: "https://images.pexels.com/photos/5945848/pexels-photo-5945848.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: "2",
    kategori: "MAKAN SIANG",
    judul: "Salmon Panggang",
    kalori: "450 Kcal",
    waktu: "25 Mins",
    // Dikembalikan ke gambar Salmon pilihan Anda
    gambar: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=200", 
  },
  {
    id: "3",
    kategori: "MINUMAN",
    judul: "Smoothie Hijau",
    kalori: "120 Kcal",
    waktu: "5 Mins",
    // Dikembalikan ke gambar Buah/Smoothie pilihan Anda
    gambar: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=200", 
  },
  {
    id: "4",
    kategori: "MAKAN MALAM",
    judul: "Ayam Kukus Sayuran",
    kalori: "300 Kcal",
    waktu: "20 Mins",
    // Dikembalikan ke gambar Ayam pilihan Anda
    gambar: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=200", 
  },
];

const Discover = () => {
  const renderItemMenu = ({ item }) => (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.7}>
      <Image source={{ uri: item.gambar }} style={styles.cardImage} />
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.kategoriText}>{item.kategori}</Text>
          <TouchableOpacity>
            <Bookmark size={20} color="#64748B" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.judulText} numberOfLines={2}>
          {item.judul}
        </Text>
        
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
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Search size={18} color="#64748B" />
          <TextInput 
            placeholder="Cari menu diet, bahan masakan..." 
            style={styles.placeholder}
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Rekomendasi Menu Diet</Text>
        
        <FlatList
          data={dataMenu}
          keyExtractor={(item) => item.id}
          renderItem={renderItemMenu}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFFFFF" 
  },
  header: { 
    paddingHorizontal: 24, 
    paddingTop: 10, 
    paddingBottom: 15 
  },
  searchBar: { 
    flexDirection: "row", 
    paddingHorizontal: 15, 
    height: 48, 
    gap: 10,
    alignItems: "center", 
    backgroundColor: "#F8FAFC", 
    borderRadius: 24, 
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  placeholder: { 
    fontSize: 14, 
    color: "#1E293B", 
    flex: 1 
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#1E293B", 
    marginBottom: 16 
  },
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardImage: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: "#E2E8F0", 
  },
  cardContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  kategoriText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#27AE60", 
    letterSpacing: 0.5,
  },
  judulText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#334155",
    marginTop: 4,
    marginBottom: 8,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statText: {
    fontSize: 12,
    color: "#64748B",
  },
});