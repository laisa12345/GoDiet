import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// ✅ Gunakan kurung kurawal { colors }
import { colors } from "../../assets/theme";
import { Image } from "expo-image";
import { Heart } from "lucide-react-native";

const KartuHorizontal = ({ item, isFavorited, onPress }) => (
  <View style={styles.cardItem}>
    <Image 
      style={styles.cardImage} 
      source={{ uri: item.image }} 
      contentFit="cover" 
      transition={300} 
    />
    <View style={styles.overlay}>
      <View style={styles.cardContent}>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardText}>{item.duration}</Text>
        </View>
        <TouchableOpacity style={styles.iconContainer} onPress={onPress}>
          {/* Pemanggilan colors.white() sekarang aman karena colors sudah terdefinisi */}
          <Heart 
            color={colors.white()} 
            fill={isFavorited ? colors.white() : "transparent"} 
            size={20} 
          />
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

export default KartuHorizontal;

const styles = StyleSheet.create({
  // Gunakan tanda tanya (?) sebelum memanggil fungsi warna
  cardTitle: { 
    fontFamily: "Poppins-Bold", 
    fontSize: 16, 
    color: colors?.white ? colors.white() : "#FFFFFF" 
  },
  cardText: { 
    fontSize: 12, 
    color: colors?.white ? colors.white() : "#FFFFFF" 
  },
  // ... dst
});