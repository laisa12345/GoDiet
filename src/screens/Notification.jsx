import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// Menggunakan ikon Bell dari lucide-react-native
import { Bell } from "lucide-react-native";

// Baris 8: Coba hapus .jsx dan pastikan huruf besar kecilnya sama persis dengan nama file di folder
import ItemNotification from "../components/ItemNotification";

// Baris 10: Sesuaikan folder 'data' (D kecil atau D besar)
import { NotificationData } from "../data/notificationdata";

const Notification = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifikasi</Text>
        {/* Menggunakan warna hijau khas GoDiet untuk ikon Bell */}
        <Bell color="#27AE60" size={24} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {NotificationData.map((item, index) => (
            // Merender data notifikasi makanan/diet
            <ItemNotification item={item} key={index} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFFFFF" 
  },
  header: { 
    paddingHorizontal: 24, 
    justifyContent: "space-between", 
    flexDirection: "row", 
    alignItems: "center", 
    height: 60, // Sedikit lebih tinggi agar lebih lega
    marginTop: 10
  },
  title: { 
    fontSize: 20, 
    fontFamily: "Pjs-ExtraBold", 
    color: "#0F172A" // Warna Slate gelap untuk judul tetap elegan
  },
  listContainer: { 
    paddingHorizontal: 24, 
    paddingVertical: 15 
  },
});