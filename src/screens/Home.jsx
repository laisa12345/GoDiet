import React, { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell } from "lucide-react-native";

import KartuHorizontal from "../components/KartuHorizontal";
import KartuKecil from "../components/KartuKecil";

import colors from "../../assets/theme/colors";

// ✅ 1. Import fontType DIHAPUS karena menyebabkan error
// ✅ 2. Import nama variabel data yang benar
import { recipeList } from "../data/recipes"; 

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");

  // Mencegah error jika data kosong
  if (!recipeList) return null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.white() }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          {/* ✅ 3. fontType diganti langsung dengan nama font ("Poppins-Bold") */}
          <Text style={[styles.brandLogo, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
            GoDiet<Text style={{ color: colors.green() }}>.</Text>
          </Text>
          <TouchableOpacity>
            <Bell color="#EAB308" fill="#EAB308" size={24} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {["Semua", "Sarapan", "Makan Siang", "Makan Malam"].map((cat, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.categoryButton, 
                activeCategory === cat ? { backgroundColor: colors.lightGreen(0.2) } : { backgroundColor: colors.grey(0.1) }
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              {/* ✅ 4. fontType diganti dengan "Poppins-Medium" */}
              <Text style={[
                styles.categoryText, 
                { fontFamily: "Poppins-Medium" },
                activeCategory === cat ? { color: colors.green() } : { color: colors.grey() }
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.section}>
          {/* ✅ 5. fontType diganti dengan "Poppins-Bold" */}
          <Text style={[styles.sectionTitle, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
            Rekomendasi Utama
          </Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.rekomendasiContainer}
          >
            {recipeList.slice(0, 2).map((item) => (
              <KartuHorizontal key={item.id} item={item} />
            ))}
          </ScrollView>
        </View>

        <View style={[styles.section, { paddingBottom: 30 }]}>
          {/* ✅ 6. fontType diganti dengan "Poppins-Bold" */}
          <Text style={[styles.sectionTitle, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
            Eksplor Resep
          </Text>
          {recipeList.map((item) => (
            <KartuKecil key={item.id} item={item} />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 15,
  },
  brandLogo: { fontSize: 24 },
  categoryContainer: {
    paddingHorizontal: 24,
    gap: 10,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  categoryText: { fontSize: 14 },
  section: { marginBottom: 10 },
  sectionTitle: {
    fontSize: 18,
    paddingHorizontal: 24,
    marginBottom: 15,
  },
  rekomendasiContainer: {
    paddingHorizontal: 24,
    paddingBottom: 10,
  }
});