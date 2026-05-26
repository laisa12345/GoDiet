import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
  Modal,
  Pressable,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  MessageCircle,
  Share2,
  MoreVertical,
  Edit,
  Trash,
  Trash2,
  Star,
  Clock,
  Flame,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { colors } from "../../assets/theme";
import { formatNumber } from "../utils/formatNumber";
import { formatDate } from "../utils/formatDate";
import { supabase } from "../libs/supabase";

const DetailRecipe = ({ route }) => {
  const { recipeData } = route.params;
  const navigation = useNavigation();
  
  // State Management
  const [selectedRecipe, setSelectedRecipe] = useState(recipeData);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(false);

  const scrollY = useRef(new Animated.Value(0)).current;
  const recipeId = selectedRecipe?.id;

  // Efek Samping: Memuat data resep ter-update dari Supabase saat halaman dibuka
  useEffect(() => {
    if (recipeId) {
      getRecipeById();
    }
  }, [recipeId]);

  // 1. Ambil Data Spesifik Resep dari Supabase (Pengganti getBlogById)
  const getRecipeById = async () => {
    try {
      setLoading(true);
      const response = await supabase
        .from("resep")
        .select("*")
        .eq("id", recipeId)
        .single();

      if (response.error) throw response.error;
      
      // Sanitasi data agar cocok dengan struktur UI
      if (response.data) {
        const item = response.data;
        setSelectedRecipe({
          id: item.id ? String(item.id) : String(recipeId),
          title: item.judul ? String(item.judul) : "Menu Diet Sehat",
          description: item.deskripsi ? String(item.deskripsi) : "",
          category: item.kategori ? String(item.kategori) : "General",
          image: item.cover_image ? String(item.cover_image) : "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=256",
          calories: item.total_kalori ? String(item.total_kalori) : "0",
          duration: item.waktu_masak ? String(item.waktu_masak) : "0",
          rating: item.rating ? String(item.rating) : "4.8",
        });
      }
    } catch (error) {
      console.error("Gagal mengambil detail resep:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. Fungsi Hapus Resep dari Supabase (Pengganti handleDelete berbasis Axios/Blog)
  const handleDelete = async () => {
    Alert.alert(
      "Hapus Resep",
      `Apakah Anda yakin ingin menghapus resep "${selectedRecipe?.title}" secara permanen?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);
              const { error } = await supabase
                .from("resep")
                .delete()
                .eq("id", recipeId);

              if (error) throw error;

              Alert.alert("Sukses", "Resep berhasil dihapus.");
              
              // Kembali ke halaman profile dan memicu refresh data
              navigation.navigate("MainApp", { screen: "Profile" });
            } catch (error) {
              console.error("Gagal menghapus resep:", error.message);
              Alert.alert("Error", "Gagal menghapus resep dari database.");
            } finally {
              setLoading(false);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  // Animasi Kontrol Navigasi/Header saat Scroll
  const diffClampHeader = Animated.diffClamp(scrollY, 0, 52);
  const headerY = diffClampHeader.interpolate({
    inputRange: [0, 52],
    outputRange: [0, -52],
  });

  const diffClampBottom = Animated.diffClamp(scrollY, 0, 100);
  const bottomBarY = diffClampBottom.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 100],
  });

  // Mengambil deskripsi/cara pembuatan resep
  const teksDeskripsi = selectedRecipe?.description || "Nikmati sajian sehat nan lezat yang disusun khusus untuk mendukung program diet GoDiet Anda.";

  if (!selectedRecipe && loading) {
    return (
      <View style={styles.centerWrapper}>
        <ActivityIndicator size="large" color={colors.green()} />
      </View>
    );
  }

  if (!selectedRecipe) {
    return (
      <View style={styles.centerWrapper}>
        <Text style={{ fontFamily: "Poppins-Medium" }}>Data resep gagal dimuat.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.white() }]}>
      
      {/* HEADER HALAMAN */}
      <Animated.View style={[styles.header, { transform: [{ translateY: headerY }] }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey()} size={24} />
        </TouchableOpacity>
        
        <View style={styles.headerRight}>
          <Share2 color={colors.grey()} size={22} />
        </View>
      </Animated.View>

      {/* ISI KONTEN RESEP */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={{ uri: selectedRecipe.image }}
            contentFit="cover"
            transition={200}
          />
        </View>

        <View style={styles.metaContainer}>
          <Text style={[styles.kategori, { color: colors.green(), fontFamily: "Poppins-Medium" }]}>
            {selectedRecipe.category}
          </Text>
          <View style={styles.ratingContainer}>
            <Star color="#F59E0B" fill="#F59E0B" size={16} />
            <Text style={[styles.ratingText, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
              {selectedRecipe.rating}
            </Text>
          </View>
        </View>

        <Text style={[styles.title, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
          {selectedRecipe.title}
        </Text>

        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Clock size={16} color={colors.grey()} />
            <Text style={[styles.infoText, { fontFamily: "Poppins-Medium" }]}>
              {selectedRecipe.duration} Min
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Flame size={16} color={colors.green()} />
            <Text style={[styles.infoText, { fontFamily: "Poppins-Medium" }]}>
              {selectedRecipe.calories} Kcal
            </Text>
          </View>
        </View>
        
        <Text style={[styles.sectionTitle, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
          Tentang Menu Ini
        </Text>
        <Text style={[styles.content, { color: colors.grey(), fontFamily: "Poppins-Regular" }]}>
          {teksDeskripsi}
        </Text>
      </Animated.ScrollView>

      {/* FOOTER BAR: SEJAJAR ANTARA UPDATE, HAPUS, DAN SIMPAN */}
      <Animated.View style={[styles.bottomBar, { borderTopColor: colors.grey(0.1), transform: [{ translateY: bottomBarY }] }]}>
        
        {/* Tombol Utama: Update Resep */}
        <TouchableOpacity 
          style={[styles.btnPrimary, { backgroundColor: colors.green() }]}
          onPress={() => navigation.navigate('EditRecipeForm', { recipeData: selectedRecipe })}
          activeOpacity={0.8}
          disabled={loading}
        >
          <Text style={[styles.btnPrimaryText, { fontFamily: "Poppins-Bold" }]}>
            Update Resep
          </Text>
        </TouchableOpacity>
        
        {/* Tombol Tambahan Baru: Fitur Hapus Resep */}
        <TouchableOpacity
          style={[styles.btnActionSquare, { borderColor: colors.grey(0.2), marginRight: 12 }]}
          onPress={handleDelete}
          disabled={loading}
          activeOpacity={0.7}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FF5A5F" />
          ) : (
            <Trash2 color="#FF5A5F" size={24} />
          )}
        </TouchableOpacity>

        {/* Tombol Fitur Simpan / Bookmark */}
        <TouchableOpacity
          style={[
            styles.btnActionSquare, 
            { borderColor: colors.grey(0.2) },
            isBookmarked && { backgroundColor: colors.lightGreen ? colors.lightGreen(0.2) : "#E8F5E9", borderColor: colors.green() }
          ]}
          onPress={() => setIsBookmarked(!isBookmarked)}
          activeOpacity={0.7}
          disabled={loading}
        >
          <Bookmark
            color={isBookmarked ? colors.green() : colors.grey()}
            fill={isBookmarked ? colors.green() : "none"}
            size={24}
          />
        </TouchableOpacity>

      </Animated.View>
    </SafeAreaView>
  );
};

export default DetailRecipe;

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerWrapper: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { paddingHorizontal: 24, justifyContent: "space-between", flexDirection: "row", alignItems: "center", height: 52, position: "absolute", top: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", zIndex: 1000 },
  headerRight: { flexDirection: "row", gap: 14, alignItems: "center" },
  scrollContent: { paddingHorizontal: 24, paddingTop: 62, paddingBottom: 120 },
  imageContainer: { alignItems: "center", marginBottom: 20, marginTop: 10 },
  image: { width: "100%", height: 250, borderRadius: 24, backgroundColor: "#F1F5F9" },
  metaContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  kategori: { fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 },
  ratingContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { fontSize: 14 },
  title: { fontSize: 26, marginTop: 8, lineHeight: 34 },
  infoContainer: { flexDirection: "row", alignItems: "center", gap: 16, marginTop: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" },
  infoItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  infoText: { fontSize: 14, color: "#64748B" },
  sectionTitle: { fontSize: 18, marginTop: 24 },
  content: { fontSize: 15, lineHeight: 24, marginTop: 8, textAlign: "justify" },
  bottomBar: { position: "absolute", backgroundColor: "#FFFFFF", paddingVertical: 16, paddingHorizontal: 24, bottom: 0, left: 0, right: 0, flexDirection: "row", alignItems: "center", borderTopWidth: 1, zIndex: 1000 },
  btnPrimary: { flex: 1, paddingVertical: 16, borderRadius: 16, alignItems: "center", marginRight: 12 },
  btnPrimaryText: { color: "#FFFFFF", fontSize: 16 },
  btnActionSquare: { backgroundColor: "#F8FAFC", padding: 14, borderRadius: 16, borderWidth: 1, justifyContent: "center", alignItems: "center" },
});