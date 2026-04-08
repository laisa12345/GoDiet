import React, { useState } from "react";
import { View, FlatList, StyleSheet, TouchableOpacity, Image, Text } from "react-native";
import { Bookmark } from "lucide-react-native"; 
import { colors } from "../../assets/theme"; 

const KartuHorizontal = ({ item, onPressBookmark, isFavorited }) => (
  <TouchableOpacity style={horizonalCard.cardItem} activeOpacity={0.9}>
    <Image 
      style={horizonalCard.cardImage} 
      source={{ uri: item.image }} 
      resizeMode="cover" 
    />
    <View style={horizonalCard.overlay}>
      <View style={horizonalCard.contentWrapper}>
        <View style={horizonalCard.textInfo}>
          <Text style={horizonalCard.cardTitle} numberOfLines={1}>{item.title}</Text>
          <View style={horizonalCard.statsWrapper}>
            <View style={[horizonalCard.tag, { backgroundColor: colors.lightGreen() }]}>
              <Text style={horizonalCard.tagText}>{item.calories} Kcal</Text>
            </View>
            <Text style={horizonalCard.smallText}>- {item.duration} Mins</Text>
          </View>
        </View>
        <TouchableOpacity style={horizonalCard.bookmarkBtn} onPress={onPressBookmark}>
          <Bookmark 
            size={18} 
            color={isFavorited ? colors.green() : colors.black()} 
            fill={isFavorited ? colors.green() : 'transparent'} 
          />
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);

const ScrollResep = ({ data }) => {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const toggleFavorite = (id) => {
    setFavoriteIds(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };
  if (!data || data.length === 0) return null;

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <KartuHorizontal 
            item={item} 
            isFavorited={favoriteIds.includes(item.id)} 
            onPressBookmark={() => toggleFavorite(item.id)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        contentContainerStyle={{ paddingHorizontal: 24 }}
        snapToInterval={280 + 16}
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: { height: 180, marginTop: 10, marginBottom: 20 }
});

const horizonalCard = StyleSheet.create({
  cardItem: { width: 280, height: 170, borderRadius: 20, overflow: 'hidden', backgroundColor: colors.white(), elevation: 4 },
  cardImage: { width: '100%', height: '100%', position: 'absolute' },
  overlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 85, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.45)', padding: 16 },
  contentWrapper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  textInfo: { flex: 1 },
  cardTitle: { fontFamily: "Poppins-SemiBold", fontSize: 16, color: colors.white(), marginBottom: 4 },
  statsWrapper: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 50 },
  tagText: { color: colors.green(), fontFamily: "Poppins-Bold", fontSize: 10 },
  smallText: { color: 'rgba(255,255,255,0.9)', fontFamily: "Poppins-Medium", fontSize: 10 },
  bookmarkBtn: { backgroundColor: 'rgba(255,255,255,0.85)', padding: 10, borderRadius: 12, marginLeft: 10 }
});

export default ScrollResep;