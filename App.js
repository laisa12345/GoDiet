import { StyleSheet, Text, View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, BookOpen } from 'lucide-react-native';
import { colors } from './assets/theme';
import ListRecipe from './src/components/ListRecipe';

// ✅ IMPORT FONT DARI PACKAGE (BUKAN require)
import {
  useFonts,
  Poppins_300Light,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins';

export default function App() {

  // ✅ LOAD FONT DENGAN CARA BENAR
  const [loaded] = useFonts({
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  });

  // ⛔ JANGAN RENDER APA2 SEBELUM FONT SIAP
  if (!loaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      {/* HEADER */}
      <View style={styles.header}>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <BookOpen color={colors.green()} size={28} />
          <Text style={styles.title}>DietGo</Text>
        </View>

        <Bell color={colors.black()} size={24} />
      </View>

      {/* LIST RECIPE */}
      <ListRecipe styles={styles} />

    </SafeAreaView>
  );
}

// ================= STYLE =================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },

  header: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  title: {
    fontSize: 24,
    fontFamily: 'Poppins-ExtraBold', // ✅ sesuai permintaan kamu
    color: colors.black(),
  },

  listBlog: {
    marginTop: 10,
  },
});