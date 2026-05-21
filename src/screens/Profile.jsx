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
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { ChevronLeft, Settings, Plus, Flame, Clock } from 'lucide-react-native';
import { colors } from '../../assets/theme';
import axios from 'axios';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; 

export default function Profile() {
  const navigation = useNavigation();
  const [recipesData, setRecipesData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getRecipesData = async () => {
    try {
      // Mengambil data langsung dari endpoint resource '/resep'
      const response = await axios.get(
        "https://6a0ece5f1736097c360a9306.mockapi.io/resep"
      );

      const sanitizedData = response.data.map((item, index) => ({
        id: item.id ? String(item.id) : String(index),
        title: item.judul ? String(item.judul) : "Menu Diet Sehat",
        description: item.deskripsi ? String(item.deskripsi) : "",
        category: item.kategori ? String(item.kategori) : "General",
        image: item.cover_image ? String(item.cover_image) : "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=256",
        calories: item.total_kalori ? String(item.total_kalori) : "0",
        duration: item.waktu_masak ? String(item.waktu_masak) : "0",
      }));

      setRecipesData(sanitizedData);
      setLoading(false);
    } catch (error) {
      console.error("Gagal memuat data profil dari MockAPI baru:", error);
      setLoading(false); 
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getRecipesData();
    }, [])
  );

  const ProfileHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.ornamentCircleLeft} />
      <View style={styles.ornamentCircleRight} />

      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navButton}>
          <ChevronLeft color={colors.black()} size={26} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Profil Kontributor</Text>
        <TouchableOpacity style={styles.navButton}>
          <Settings color={colors.black()} size={22} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileCentralInfo}>
        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: "https://api.dicebear.com/9.x/adventurer/png?seed=LaisaImama&accessoriesProbability=0&glassesProbability=0&backgroundColor=b6e3f4" }}
            style={styles.avatar}
          />
        </View>
        <Text style={styles.nameText}>Laisa Imama Fajarina.</Text>
        <Text style={styles.memberText}>Diet Partner sejak 2026</Text>
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{recipesData.length.toString()}</Text>
          <Text style={styles.statLabel}>Resep</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>50K</Text>
          <Text style={styles.statLabel}>Pengikut</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>500</Text>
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

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.gridCard}
      activeOpacity={0.8}
      // FINAL FIX: Mengirimkan utuh satu objek resep (item) dengan nama parameter recipeData
      onPress={() => navigation.navigate('DetailRecipe', { recipeData: item })}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.recipeImage} />
        <View style={styles.badgeAbsolute}>
          <Text style={styles.badgeText}>{item.category}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.recipeTitle} numberOfLines={2}>{item.title}</Text>
        
        <View style={styles.metaInfoRow}>
          <View style={styles.metaItem}>
            <Flame color="#FF5A5F" size={12} />
            <Text style={styles.metaText}>{item.calories} Kcal</Text>
          </View>
          <View style={styles.metaItem}>
            <Clock color={colors.grey()} size={12} />
            <Text style={styles.metaText}>{item.duration} Min</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" translucent={false} />
      {loading ? (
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