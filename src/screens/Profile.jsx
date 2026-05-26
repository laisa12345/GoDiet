import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Dimensions,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { ChevronLeft, Settings, Plus, Flame, Clock } from 'lucide-react-native';
import { colors } from '../../assets/theme';

// Import Tambahan Sesuai Panduan Modul
import { supabase } from "../libs/supabase";
import { useActionSheet } from "@expo/react-native-action-sheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { formatDate } from "../utils/formatDate";

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; 

export default function Profile() {
  const navigation = useNavigation();
  const { showActionSheetWithOptions } = useActionSheet();

  // 🔄 State Management (Diselaraskan menggunakan nama recipesData)
  const [recipesData, setRecipesData] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fungsi Logout via Supabase & AsyncStorage
  const handleLogout = async () => {
    await supabase.auth.signOut();
    await AsyncStorage.removeItem("@user_session"); 
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  // Trigger Action Sheet Menu Settings
  const openActionSheet = () => {
    const options = ["Log out", "Cancel"];
    const destructiveButtonIndex = 0;
    const cancelButtonIndex = 1;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      (selectedIndex) => {
        if (selectedIndex === 0) {
          handleLogout();
        }
      }
    );
  };

  // Ambil Data Profil User Aktif dari Supabase
  const getDataProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id) 
          .maybeSingle(); 

        if (error) throw error;

        if (data) {
          setProfileData(data); 
        } else {
          setProfileData({
            id: user.id,
            full_name: user.user_metadata?.full_name || "GoDiet Member",
            email: user.email,
            created_at: user.created_at,
            photo_url: null,
            total_post: "0",
            followers_count: "0",
            following_count: "0"
          });
        }
      }
    } catch (error) {
      console.error("Error fetching profile:", error.message);
    }
  };

  // 🔄 Fungsi Mengambil Data Resep (Menggunakan setRecipesData agar sinkron)
  const getRecipesData = async () => {
    try {
      const { data, error } = await supabase
        .from("resep")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      // 🔄 Diubah ke setRecipesData agar sesuai dengan deklarasi awal di atas
      setRecipesData(data || []); 

    } catch (error) {
      console.error("Gagal memuat resep di profile:", error.message);
    }
  };

  // Logika Tarik Layar (Pull to Refresh)
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDataProfile().then(() => {
      getRecipesData().then(() => {
        setRefreshing(false);
      });
    });
  }, []);

  // 🔄 Memuat Data Setiap Kali Halaman Profil Fokus/Terbuka kembali
  useFocusEffect(
    useCallback(() => {
      const initProfilePage = async () => {
        setLoading(true);
        await getDataProfile();
        await getRecipesData();
        setLoading(false);
      };

      initProfilePage();
    }, [])
  );

  // Komponen Header Profil Komplit
  const ProfileHeader = () => {
    if (!profileData) return null;

    return (
      <View style={styles.headerContainer}>
        <View style={styles.ornamentCircleLeft} />
        <View style={styles.ornamentCircleRight} />

        <View style={styles.topNav}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navButton}>
            <ChevronLeft color={colors.black()} size={26} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Profil Kontributor</Text>
          <TouchableOpacity onPress={openActionSheet} style={styles.navButton}>
            <Settings color={colors.black()} size={22} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileCentralInfo}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: profileData.photo_url || "https://api.dicebear.com/9.x/adventurer/png?seed=LaisaImama" }}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.nameText}>{profileData.full_name || "GoDiet Member"}</Text>
          <Text style={styles.memberText}>
            Diet Partner sejak {profileData.created_at ? formatDate(profileData.created_at) : "2026"}
          </Text>
        </View>

        <View style={styles.statsBar}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{recipesData ? recipesData.length.toString() : "0"}</Text>
            <Text style={styles.statLabel}>Resep</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profileData.followers_count || "0"}</Text>
            <Text style={styles.statLabel}>Pengikut</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{profileData.following_count || "0"}</Text>
            <Text style={styles.statLabel}>Mengikuti</Text>
          </View>
        </View>

        <View style={styles.sectionTitleContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.sectionTitle}>Resep Diet Saya</Text>
            <View style={styles.accentLine} />
          </View>
          <Text style={styles.sectionSubtitle}>Daftar kreasi kuliner sehat Anda</Text>
        </View>
      </View>
    );
  };

  // 🔄 Komponen item list (Properti disesuaikan ke struktur kolom database Supabase Anda)
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.gridCard}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('DetailRecipe', { recipeData: item })}
    >
      <View style={styles.imageContainer}>
        {/* Properti diubah dari item.image -> item.cover_image */}
        <Image source={{ uri: item.cover_image }} style={styles.recipeImage} />
        <View style={styles.badgeAbsolute}>
          {/* Properti diubah dari item.category -> item.kategori */}
          <Text style={styles.badgeText}>{item.kategori}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        {/* Properti diubah dari item.title -> item.judul */}
        <Text style={styles.recipeTitle} numberOfLines={2}>{item.judul}</Text>
        
        <View style={styles.metaInfoRow}>
          <View style={styles.metaItem}>
            <Flame color="#FF5A5F" size={12} />
            {/* Properti diubah dari item.calories -> item.total_kalori */}
            <Text style={styles.metaText}>{item.total_kalori} Kcal</Text>
          </View>
          <View style={styles.metaItem}>
            <Clock color={colors.grey()} size={12} />
            {/* Properti diubah dari item.duration -> item.waktu_masak */}
            <Text style={styles.metaText}>{item.waktu_masak} Min</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" translucent={false} />
      {loading && !refreshing ? (
        <View style={styles.loadingWrapper}>
          <ActivityIndicator size="large" color={colors.green()} />
        </View>
      ) : (
        <FlatList
          data={recipesData}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          ListHeaderComponent={ProfileHeader}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Belum ada resep yang dibuat.</Text>
            </View>
          }
        />
      )}
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddRecipe')}
        activeOpacity={0.8}
      >
        <Plus color={colors.white()} size={28} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCEFEF' },
  loadingWrapper: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listContent: { paddingBottom: 110 },
  emptyContainer: { flex: 1, alignItems: 'center', marginTop: 40 },
  emptyText: { fontFamily: "Poppins-Regular", color: colors.grey() },
  headerContainer: {
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    paddingBottom: 28,
    elevation: 4,
    shadowColor: '#3A5F43',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
    position: 'relative',
    zIndex: 1 
  },
  ornamentCircleLeft: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.green(0.04),
    top: -30, left: -40, zIndex: -1 
  },
  ornamentCircleRight: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.green(0.03),
    bottom: 40, right: -30, zIndex: -1 
  },
  topNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, zIndex: 10 },
  navButton: { padding: 6, backgroundColor: '#F8F9FA', borderRadius: 10 },
  navTitle: { fontFamily: "Poppins-SemiBold", fontSize: 16, color: colors.black() },
  profileCentralInfo: { alignItems: 'center', marginTop: 10, zIndex: 10 },
  avatarWrapper: { borderWidth: 3, borderColor: colors.green(), borderRadius: 55, padding: 4, marginBottom: 12, backgroundColor: '#FFF', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 4 },
  avatar: { width: 86, height: 86, borderRadius: 43, backgroundColor: '#FFF' },
  nameText: { fontFamily: "Poppins-Bold", fontSize: 20, color: colors.black(), letterSpacing: -0.2 },
  memberText: { fontFamily: "Poppins-Regular", fontSize: 12, color: colors.grey(), marginTop: 1 },
  statsBar: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginHorizontal: 24, marginTop: 24, paddingVertical: 14, backgroundColor: '#FAFDFB', borderWidth: 1, borderColor: colors.green(0.08), borderRadius: 20, zIndex: 10 },
  statBox: { alignItems: 'center', flex: 1 },
  statValue: { fontFamily: "Poppins-Bold", fontSize: 16, color: colors.green() },
  statLabel: { fontFamily: "Poppins-Regular", fontSize: 11, color: colors.grey(), marginTop: 1 },
  statDivider: { width: 1, height: 24, backgroundColor: '#EAEAEA' },
  sectionTitleContainer: { paddingHorizontal: 24, marginTop: 26 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  sectionTitle: { fontFamily: "Poppins-Bold", fontSize: 18, color: colors.black() },
  accentLine: { width: 24, height: 5, borderRadius: 3, backgroundColor: colors.green(), marginTop: 2 },
  sectionSubtitle: { fontFamily: "Poppins-Regular", fontSize: 12, color: colors.grey(), marginTop: 1 },
  gridRow: { justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 16, zIndex: 5 },
  gridCard: { backgroundColor: '#FFF', width: CARD_WIDTH, borderRadius: 24, overflow: 'hidden', elevation: 3, shadowColor: '#4A3E3E', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 6 },
  imageContainer: { width: '100%', height: 124, backgroundColor: '#F5F5F5', position: 'relative' },
  recipeImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  badgeAbsolute: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(255, 255, 255, 0.85)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.5)' },
  badgeText: { fontFamily: "Poppins-SemiBold", fontSize: 9, color: colors.green() },
  cardContent: { padding: 14, justifyContent: 'space-between', flex: 1 },
  recipeTitle: { fontFamily: "Poppins-Bold", fontSize: 14, color: colors.black(), height: 38, lineHeight: 19 },
  metaInfoRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderColor: '#F8F9FA' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontFamily: "Poppins-Medium", fontSize: 10, color: colors.grey() },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: colors.green(), width: 58, height: 58, borderRadius: 20, justifyContent: 'center', alignItems: 'center', elevation: 6, shadowColor: colors.green(), shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6, zIndex: 99 }
});