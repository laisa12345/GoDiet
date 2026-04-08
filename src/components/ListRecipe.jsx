import React from "react";
import { ScrollView, View, Text, StyleSheet, Image } from "react-native";
import { User, Bookmark } from "lucide-react-native"; 
import ScrollResep from "./ScrollResep"; 
import { RecipeList } from '../data/recipes';
import { colors } from "../../assets/theme"; 

export default function ListRecipe({ activeCategoryId }) {
  const filteredData = RecipeList.filter(item => {
    if (activeCategoryId === 1) return true;
    const categoryMap = { 2: 'Sarapan', 3: 'Makan Siang', 4: 'Makan Malam', 5: 'Cemilan' };
    return item.category === categoryMap[activeCategoryId];
  });

  const horizontalData = filteredData.slice(0, 3);
  const verticalData = filteredData.slice(3);

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
      <View style={{ marginTop: 5 }}>
        {horizontalData.length > 0 && (
          <View>
            <Text style={styles.mainTitle}>Pilihan Terpopuler</Text>
            <ScrollResep data={horizontalData} />
          </View>
        )}
        <View style={styles.listCard}>
          <Text style={styles.titleSection}>Rekomendasi Menu Diet</Text>
          {verticalData.map((item, index) => (
            <View key={item.id || index} style={styles.cardItem}>
              <Image 
                style={styles.cardImage} 
                source={{ uri: item.image }} 
                resizeMode="cover" // ✅ SANGAT PENTING
              />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                <View style={styles.cardInfo}>
                  <User size={14} color={colors.grey(0.6)} />
                  <Text style={styles.cardText}>Kontributor GoDiet</Text>
                </View>
              </View>
              <Bookmark color={colors.green(0.6)} size={20} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainTitle: { fontFamily: "Poppins-Bold", fontSize: 18, color: colors.black(), marginLeft: 24, marginBottom: 5 },
  listCard: { paddingHorizontal: 24, marginTop: 20 },
  titleSection: { fontFamily: "Poppins-Bold", fontSize: 18, color: colors.black(), marginBottom: 15 },
  cardItem: { flexDirection: "row", alignItems: "center", marginBottom: 15, backgroundColor: colors.white(), padding: 12, borderRadius: 18, elevation: 3 },
  cardImage: { width: 75, height: 75, borderRadius: 12, backgroundColor: '#f0f0f0' },
  cardContent: { flex: 1, paddingLeft: 12 },
  cardTitle: { fontFamily: "Poppins-SemiBold", fontSize: 15, color: colors.black() },
  cardInfo: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  cardText: { fontSize: 11, fontFamily: "Poppins-Medium", color: colors.grey(0.5) }
});