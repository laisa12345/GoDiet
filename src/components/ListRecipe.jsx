import { ScrollView, View, StyleSheet, Text, ImageBackground, Image } from "react-native";
import { colors } from "../../assets/theme";
import { BookOpen, User, Star, Bookmark } from "lucide-react-native";

export default function ListRecipe({ styles }) {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
      
      <View style={styles.listBlog}>

        {/* ================= HERO CARD ================= */}
        <View style={{ marginHorizontal: 24 }}>
          <ImageBackground
            style={itemHorizontal.cardImage}
            imageStyle={{ borderRadius: 15 }}
            source={{ uri: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c" }}
          >
            {/* 🔥 OVERLAY DI SINI */}
            <View style={itemHorizontal.overlay} />

            <Text style={itemHorizontal.cardTitle}>
              Salad Sayur
            </Text>
          </ImageBackground>
        </View>

        {/* ================= LIST ================= */}
        <View style={itemVertical.listCard}>
          
          <Text style={itemVertical.titleSection}>
            Rekomendasi Menu Diet
          </Text>

          {/* ITEM 1 */}
          <View style={itemVertical.cardItem}>
            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1511690078903-71dc5a49f5e3" }}
            />

            <View style={itemVertical.cardContent}>
              <Text style={itemVertical.cardTitle}>Oatmeal Buah</Text>

              <View style={itemVertical.cardInfo}>
                <User size={14} color={colors.grey(0.6)} />
                <Text style={itemVertical.cardText}>Chef Andi</Text>
              </View>
            </View>

            <Bookmark color={colors.green(0.6)} size={20} />
          </View>

          {/* ITEM 2 */}
          <View style={itemVertical.cardItem}>
            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1498837167922-ddd27525d352" }}
            />

            <View style={itemVertical.cardContent}>
              <Text style={itemVertical.cardTitle}>Salmon Panggang</Text>

              <View style={itemVertical.cardInfo}>
                <User size={14} color={colors.grey(0.6)} />
                <Text style={itemVertical.cardText}>Chef Budi</Text>
              </View>
            </View>

            <Bookmark color={colors.green(0.6)} size={20} />
          </View>

          {/* ITEM 3 */}
          <View style={itemVertical.cardItem}>
            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd" }}
            />

            <View style={itemVertical.cardContent}>
              <Text style={itemVertical.cardTitle}>Chicken Salad</Text>

              <View style={itemVertical.cardInfo}>
                <User size={14} color={colors.grey(0.6)} />
                <Text style={itemVertical.cardText}>Chef Rina</Text>
              </View>
            </View>

            <Bookmark color={colors.green(0.6)} size={20} />
          </View>

        </View>

      </View>
    </ScrollView>
  );
}

// ================= STYLE =================

const itemHorizontal = StyleSheet.create({
  cardImage: {
    height: 180,
    justifyContent: "flex-end",
    padding: 15,
  },

  // 🔥 INI OVERLAY YANG KAMU TANYAKAN
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 15,
  },

  cardTitle: {
    color: "#fff",
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
  },
});

const itemVertical = StyleSheet.create({
  listCard: {
    paddingHorizontal: 24,
    marginTop: 20,
  },

  titleSection: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: colors.black(),
    marginBottom: 10,
  },

  cardItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    gap: 10,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,

    // 🔥 SHADOW
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  cardImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },

  cardContent: {
    flex: 1,
    justifyContent: "space-between",
  },

  cardTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: colors.black(),
  },

  cardInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },

  cardText: {
    fontSize: 12,
    color: colors.grey(0.6),
  },
});