import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Animated, 
  TouchableOpacity 
} from "react-native";
import React, { useRef } from 'react';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";
import { useNavigation } from '@react-navigation/native'; // Tambahkan ini

import colors from "../../assets/theme/colors";
import { fontFamily } from "../../assets/theme/fonts";
import { recipeList } from "../data/recipes";
import KartuKecil from "../components/KartuKecil";

const dataKategori = [
  { id: "1", label: "Sarapan" },
  { id: "2", label: "Makan Siang" },
  { id: "3", label: "Makan Malam" },
  { id: "4", label: "Cemilan" },
  { id: "5", label: "Minuman" },
];

const Discover = () => {
  const navigation = useNavigation(); // Inisialisasi navigasi
  const insets = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;
  const diffClampY = Animated.diffClamp(scrollY, 0, 142);

  const recentY = diffClampY.interpolate({
    inputRange: [0, 142],
    outputRange: [0, -142],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.mainContainer}>
      {/* ================= HEADER ================= */}
      <Animated.View 
        style={[
          styles.header, 
          { 
            paddingTop: insets.top + 10, 
            height: insets.top + 70,
            transform: [{ translateY: recentY }] 
          }
        ]}
      >
        {/* Mengubah View menjadi TouchableOpacity agar bisa diklik untuk mencari */}
        <TouchableOpacity 
          style={styles.bar}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Search")}
        >
          <Search size={18} color={colors.grey()} />
          <Text style={styles.placeholderFake}>Cari menu diet...</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* ================= KATEGORI ================= */}
      <Animated.View
        style={[
          recent.container,
          { 
            top: insets.top + 70, 
            transform: [{ translateY: recentY }] 
          }
        ]}
      >
        <Text style={recent.text}>Pencarian Terakhir</Text>
        <FlatList
          data={dataKategori}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity style={recent.button} activeOpacity={0.7}>
              <Text style={recent.label}>{item.label}</Text>
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 10 }}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </Animated.View>

      {/* ================= LIST KATALOG RESEP ================= */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={{ 
          paddingTop: insets.top + 160, 
          paddingBottom: 100,
          paddingHorizontal: 24
        }}
      >
        <View style={styles.listCard}>
          {recipeList && recipeList.map((item, index) => (
            <KartuKecil item={item} key={item.id ? String(item.id) : String(index)} />
          ))}
        </View>
      </Animated.ScrollView>
    </View>
  );
};

export default Discover;

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: "#FFFFFF" },
  listCard: { gap: 12 },
  header: { 
    paddingHorizontal: 24, 
    flexDirection: 'row', 
    alignItems: 'center', 
    position: 'absolute', 
    zIndex: 1000, 
    top: 0, right: 0, left: 0, 
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: colors.grey(0.05),
  },
  bar: { 
    flexDirection: "row", 
    paddingHorizontal: 12, 
    height: 45, 
    gap: 10, 
    alignItems: "center", 
    backgroundColor: colors.grey(0.05), 
    borderRadius: 20, 
    flex: 1 
  },
  placeholderFake: { 
    fontSize: 14, 
    fontFamily: fontFamily.button, 
    color: colors.grey(0.6), 
    flex: 1 
  },
});

const recent = StyleSheet.create({
  container: { position: 'absolute', backgroundColor: "#FFFFFF", zIndex: 999, left: 0, right: 0 },
  button: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: colors.grey(0.1), backgroundColor: "#FFFFFF" },
  label: { fontSize: 12, fontFamily: fontFamily.button, color: colors.grey() },
  text: { fontSize: 14, fontFamily: fontFamily.title, color: colors.black(), paddingHorizontal: 24, paddingTop: 10 },
});