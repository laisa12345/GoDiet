import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
// Mengganti ikon BookText menjadi BellRing untuk nuansa pengingat makan/diet
import { BellRing } from "lucide-react-native";
import { colors } from "../../assets/theme";

const ItemNotification = ({ item }) => {
  return (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.8}>
      <View style={styles.iconContainer}>
        {/* Menggunakan warna hijau khas GoDiet sebagai fallback */}
        <BellRing color={colors.primary ? colors.primary() : "#27AE60"} size={20} />
      </View>

      <View style={styles.textContainer}>
        {/* Menampilkan judul notifikasi (misal: "Waktunya Makan Siang!") */}
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        
        {/* Menampilkan pesan notifikasi (misal: "Rekomendasi menu dada ayam...") */}
        <Text style={styles.message} numberOfLines={2}>
          {item.message}
        </Text>
        
        {/* Menampilkan waktu */}
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ItemNotification;

const styles = StyleSheet.create({
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    backgroundColor: "#E8F5E9", // Warna latar ikon menjadi hijau sangat muda
    padding: 12,
    borderRadius: 50,
    marginRight: 16,
  },
  textContainer: { 
    flex: 1, 
    gap: 4 
  },
  title: { 
    fontSize: 14, 
    fontFamily: "Pjs-Bold", 
    color: "#1E293B" // Teks gelap agar mudah dibaca
  },
  message: { 
    fontSize: 12, 
    fontFamily: "Pjs-Medium", 
    color: "#64748B", 
    lineHeight: 18 
  },
  time: { 
    fontSize: 10, 
    fontFamily: "Pjs-Medium", 
    color: "#94A3B8", 
    marginTop: 4 
  },
});