import React, { useState } from "react";
import { StyleSheet, View, FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import Komponen & Data
import SearchBar from "../components/SearchBar";
import KartuKecil from "../components/KartuKecil";
import { recipeList } from "../data/recipes"; // Pastikan path data resep benar
import colors from "../../assets/theme/colors";
import { fontFamily } from "../../assets/theme/fonts";

const Search = () => {
  const [searchPhrase, setSearchPhrase] = useState("");

  // 1. LOGIKA FILTER: Mencari resep berdasarkan judul (title/judul)
  const filteredRecipes = recipeList.filter((item) => {
    const itemData = item.title ? item.title.toLowerCase() : (item.judul ? item.judul.toLowerCase() : "");
    const textData = searchPhrase.toLowerCase();
    return itemData.indexOf(textData) > -1;
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER: Search Bar */}
      <View style={styles.header}>
        <SearchBar
          searchPhrase={searchPhrase}
          setSearchPhrase={setSearchPhrase}
        />
      </View>
      
      {/* HASIL PENCARIAN */}
      <FlatList
        data={filteredRecipes}
        // 2. FIX ERROR STRING: Memaksa ID menjadi string agar tidak error 'double'
        keyExtractor={(item) => String(item.id)} 
        renderItem={({ item }) => <KartuKecil item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        // Tampilan jika tidak ditemukan
        ListEmptyComponent={
          searchPhrase.length > 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Resep "{searchPhrase}" tidak ditemukan.</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 15,
    backgroundColor: colors.white(),
    borderBottomWidth: 1,
    borderBottomColor: colors.grey(0.05),
  },
  listContent: {
    paddingTop: 10,
    paddingBottom: 30, // Jarak agar tidak terpotong tab bar
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 50,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontFamily: fontFamily["Poppins-Medium"],
    color: colors.grey(0.5),
    textAlign: "center",
    fontSize: 14,
  },
});