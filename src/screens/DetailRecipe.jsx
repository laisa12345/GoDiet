import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState, useRef } from "react";
import {
  ArrowLeft,
  Bookmark,
  Share2,
  MoreVertical,
  Star,
  Clock,
  Flame,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

// Import Tema (Warna)
import colors from "../../assets/theme/colors";

// Import Data 
import { recipeList } from "../data/recipes";

const DetailRecipe = ({ route }) => {
  const { recipeId } = route.params;
  const navigation = useNavigation();
  const [isBookmarked, setIsBookmarked] = useState(false);

  // --- SETUP ANIMASI SCROLL --- 
  const scrollY = useRef(new Animated.Value(0)).current;

  // Animasi Header
  const diffClampHeader = Animated.diffClamp(scrollY, 0, 52);
  const headerY = diffClampHeader.interpolate({
    inputRange: [0, 52],
    outputRange: [0, -52],
  });

  // Animasi Bottom Bar
  const diffClampBottom = Animated.diffClamp(scrollY, 0, 100);
  const bottomBarY = diffClampBottom.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 100],
  });

  // --- DATA DESKRIPSI (SINOPSIS) --- 
  // --- DATA DESKRIPSI PANJANG (UNTUK MENGAKTIFKAN SCROLL) --- 
  const kumpulanDeskripsi = {
    "1": "Salad Quinoa ini adalah pilihan sempurna untuk makan siang sehat Anda. Quinoa, sebagai bahan utama, merupakan sumber protein lengkap yang mengandung semua asam amino esensial. Dipadukan dengan sayuran segar seperti mentimun, tomat ceri, dan paprika, serta dressing lemon-olive oil yang ringan, membuatnya tidak hanya lezat tetapi juga kaya akan nutrisi.\n\nMenu ini sangat cocok untuk Anda yang ingin menjaga berat badan atau meningkatkan asupan serat harian. Quinoa juga memiliki indeks glikemik rendah, sehingga membantu menjaga kadar gula darah tetap stabil. Anda bisa menambahkan potongan ayam panggang atau tahu untuk variasi protein tambahan sesuai selera.",
    
    "2": "Oatmeal Berry adalah menu sarapan andalan GoDiet. Serat larut dalam gandum membantu menjaga rasa kenyang lebih lama, sehingga Anda tidak mudah tergoda untuk ngemil sebelum jam makan siang. Buah berry segar seperti strawberry dan blueberry ditambahkan sebagai antioksidan alami yang baik untuk kesehatan kulit dan jantung.\n\nProses pembuatannya sangat cepat dan praktis, cocok untuk Anda yang memiliki rutinitas pagi yang padat. Anda juga bisa menambahkan sedikit kacang almond atau biji-bijian lainnya untuk menambah asupan protein harian Anda.\n\nKandungan beta-glukan dalam oatmeal terbukti secara ilmiah dapat membantu menurunkan kadar kolesterol jahat dalam darah. Untuk hasil terbaik, gunakan gandum utuh (rolled oats) daripada gandum instan. Sajian ini juga sangat fleksibel; Anda dapat mengganti topping buah sesuai dengan musim yang tersedia di pasar lokal Anda.",
    
    "3": "Salmon Grill merupakan menu mewah yang tetap mendukung gaya hidup sehat. Ikan salmon kaya akan asam lemak Omega-3 yang sangat baik untuk fungsi otak dan kesehatan jantung. Dipanggang dengan suhu yang pas untuk mempertahankan kelembutan dagingnya.\n\nSajian ini biasanya dilengkapi dengan asparagus atau brokoli kukus sebagai sumber vitamin dan mineral tambahan. Rendah karbohidrat namun tinggi nutrisi, menjadikannya menu makan malam ideal untuk pemulihan otot setelah beraktivitas seharian.\n\nPastikan Anda memilih salmon yang segar untuk mendapatkan manfaat lemak baik secara utuh. Pemberian perasan jeruk lemon saat proses pemanggangan tidak hanya menghilangkan aroma amis, tetapi juga menambah asupan Vitamin C yang membantu penyerapan nutrisi lainnya dalam tubuh.",
  };

  const defaultDeskripsi = "Nikmati sajian sehat nan lezat yang disusun khusus untuk mendukung program diet GoDiet Anda.";

  const selectedRecipe = recipeList.find((recipe) => recipe.id === recipeId);
  
  // Memastikan teksDeskripsi mendapatkan nilai sebelum dirender
  const teksDeskripsi = kumpulanDeskripsi[recipeId] || selectedRecipe?.description || defaultDeskripsi;

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  if (!selectedRecipe) return null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.white() }]}>
      
      {/* HEADER ANIMASI */}
      <Animated.View style={[styles.header, { transform: [{ translateY: headerY }] }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey()} size={24} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <Share2 color={colors.grey()} size={24} />
          <MoreVertical color={colors.grey()} size={24} />
        </View>
      </Animated.View>

      {/* KONTEN SCROLL ANIMASI */}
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
            resizeMode="cover"
          />
        </View>

        <View style={styles.metaContainer}>
          {/* Menggunakan nama font langsung untuk menghindari garis merah */}
          <Text style={[styles.kategori, { color: colors.green(), fontFamily: "Poppins-Medium" }]}>
            {selectedRecipe.category}
          </Text>
          <View style={styles.ratingContainer}>
            <Star color="#F59E0B" fill="#F59E0B" size={16} />
            <Text style={[styles.ratingText, { color: colors.black(), fontFamily: "Poppins-Bold" }]}>
              {selectedRecipe.rating || "4.8"}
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
              {selectedRecipe.duration || "20 Min"}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Flame size={16} color={colors.green()} />
            <Text style={[styles.infoText, { fontFamily: "Poppins-Medium" }]}>
              {selectedRecipe.calories || "300 kcal"}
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

      {/* FOOTER ACTION ANIMASI */}
      <Animated.View style={[styles.bottomBar, { borderTopColor: colors.grey(0.1), transform: [{ translateY: bottomBarY }] }]}>
        <TouchableOpacity style={[styles.btnPrimary, { backgroundColor: colors.green() }]}>
          <Text style={[styles.btnPrimaryText, { fontFamily: "Poppins-Bold" }]}>
            Mulai Memasak
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.btnBookmark, 
            { borderColor: colors.grey(0.2) },
            isBookmarked && { backgroundColor: colors.lightGreen(0.2), borderColor: colors.green() }
          ]}
          onPress={toggleBookmark}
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
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    position: "absolute",
    top: 0, left: 0, right: 0,
    backgroundColor: "#FFFFFF",
    zIndex: 1000,
  },
  headerRight: { flexDirection: "row", gap: 20, alignItems: "center" },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 62,
    paddingBottom: 120,
  },
  imageContainer: { alignItems: "center", marginBottom: 20, marginTop: 10 },
  image: { width: "100%", height: 250, borderRadius: 24, backgroundColor: "#F1F5F9" },
  metaContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  kategori: { fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 },
  ratingContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { fontSize: 14 },
  title: { fontSize: 26, marginTop: 8, lineHeight: 34 },
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  infoItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  infoText: { fontSize: 14, color: "#64748B" },
  sectionTitle: { fontSize: 18, marginTop: 24 },
  content: { fontSize: 15, lineHeight: 24, marginTop: 8, textAlign: "justify" },
  bottomBar: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 24,
    bottom: 0, left: 0, right: 0,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    zIndex: 1000,
  },
  btnPrimary: { flex: 1, paddingVertical: 16, borderRadius: 16, alignItems: "center", marginRight: 12 },
  btnPrimaryText: { color: "#FFFFFF", fontSize: 16 },
  btnBookmark: { backgroundColor: "#F8FAFC", padding: 14, borderRadius: 16, borderWidth: 1 },
});