import React, { useState } from "react";
import { StyleSheet, Text, View, StatusBar, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BookOpen, Bell } from "lucide-react-native"; 

import { colors } from "./assets/theme"; 
import { CategoryList } from "./src/data/categories";
import ListRecipe from "./src/components/ListRecipe"; // Cukup panggil ini

import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins';

const TombolCategory = ({ item, onPress, isActive }) => (
  <TouchableOpacity 
    onPress={onPress} 
    style={[styles.categoryBtn, isActive && styles.categoryBtnActive]}
  >
    <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>
      {item.categoryName}
    </Text>
  </TouchableOpacity>
);

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': Poppins_400Regular,
    'Poppins-Medium': Poppins_500Medium,
    'Poppins-SemiBold': Poppins_600SemiBold,
    'Poppins-Bold': Poppins_700Bold,
    'Poppins-ExtraBold': Poppins_800ExtraBold,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ backgroundColor: colors.green(), padding: 8, borderRadius: 12 }}>
            <BookOpen color={colors.white()} size={20} />
          </View>
          <Text style={styles.title}>DietGo</Text>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <Bell color={colors.black()} size={22} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <FlatList
          data={CategoryList}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingHorizontal: 24 }}
          renderItem={({ item }) => (
            <TombolCategory 
              item={item} 
              onPress={() => setSelectedCategory(item.id)} 
              isActive={selectedCategory === item.id} 
            />
          )}
        />
      </View>

      <View style={{ flex: 1 }}>
        <ListRecipe activeCategoryId={selectedCategory} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  header: { paddingHorizontal: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 15, paddingBottom: 10 },
  title: { fontSize: 22, fontFamily: 'Poppins-ExtraBold', color: colors.black() },
  bellBtn: { padding: 10, backgroundColor: colors.grey(0.05), borderRadius: 50 },
  filterContainer: { paddingVertical: 10 },
  categoryBtn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 25, backgroundColor: colors.white(), marginRight: 10, borderWidth: 1, borderColor: colors.grey(0.1) },
  categoryBtnActive: { backgroundColor: colors.green(0.1), borderColor: colors.green() },
  categoryText: { fontFamily: 'Poppins-Medium', fontSize: 14, color: colors.grey(0.6) },
  categoryTextActive: { color: colors.green(), fontFamily: 'Poppins-SemiBold' },
});