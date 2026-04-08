import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { Timer } from "lucide-react-native"; 

// ✅ Gunakan kurung kurawal { colors }
import { colors } from "../../assets/theme";

const KartuKecil = ({ item }) => (
  <View style={styles.cardItem}>
    <Image 
      style={styles.cardImage} 
      source={{ uri: item.image }} 
      contentFit="cover" 
      transition={200} 
    />
    <View style={styles.cardContent}>
      {/* Kategori menggunakan warna hijau */}
      <Text style={styles.cardCategory}>{item.category}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>
      
      <View style={styles.cardInfo}>
        <Timer size={12} color={colors.grey(0.6)} />
        <Text style={styles.cardText}>{item.duration}</Text>
      </View>
    </View>
  </View>
);

export default KartuKecil;

const styles = StyleSheet.create({
  cardItem: { 
    // Menggunakan lightGreen dengan opacity rendah untuk background kartu
    backgroundColor: colors.lightGreen(0.1), 
    flexDirection: "row", 
    borderRadius: 12, 
    marginHorizontal: 24, 
    marginVertical: 6,
    overflow: "hidden"
  },
  cardCategory: { 
    // Menggunakan warna green utama
    color: colors.green(), 
    fontSize: 10, 
    fontFamily: "Poppins-SemiBold",
    textTransform: "uppercase"
  },
  cardTitle: { 
    fontSize: 14, 
    fontFamily: "Poppins-Bold", 
    color: colors.black() 
  },
  cardText: { 
    fontSize: 11, 
    fontFamily: "Poppins-Medium", 
    color: colors.grey(0.8) 
  },
  cardImage: { 
    width: 90, 
    height: 90, 
    borderRadius: 10 
  },
  cardInfo: { 
    flexDirection: "row", 
    gap: 4, 
    alignItems: "center" 
  },
  cardContent: { 
    justifyContent: "center", 
    paddingLeft: 15, 
    flex: 1, 
    paddingVertical: 10 
  },
});