import React, { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity,
  Pressable 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell, Edit } from "lucide-react-native"; 
import { useNavigation } from "@react-navigation/native"; 

import { fontFamily as fontType } from "../../assets/theme/fonts";
import KartuHorizontal from "../components/KartuHorizontal";
import KartuKecil from "../components/KartuKecil";
import colors from "../../assets/theme/colors";
import { recipeList } from "../data/recipes"; 

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const navigation = useNavigation();

  if (!recipeList) return null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.white() }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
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

        <View style={[styles.section, { paddingBottom: 100 }]}> 
          <Text style={[styles.sectionTitle, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
            Eksplor Resep
          </Text>
          {recipeList.map((item) => (
            <KartuKecil 
            item={item} 
            key={item.id ? item.id.toString() : String(index)} // ✅ Pastikan key adalah string
           />
         ))}
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          styles.floatingButton,
          {
            opacity: pressed ? 0.8 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
        onPress={() => navigation.navigate("AddRecipe")}
      >
        <Edit color={colors.white()} size={20} />
      </Pressable>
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
  },
  floatingButton: {
    backgroundColor: colors.green(),
    padding: 15,
    position: 'absolute',
    bottom: 24,
    right: 24,
    borderRadius: 15,
    shadowColor: colors.green(),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
});