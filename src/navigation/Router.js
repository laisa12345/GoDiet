import React from "react";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// IMPORT TEMA (Warna & Font)
import colors from "../../assets/theme/colors";
import { fontType } from "../../assets/theme/fonts";

// IMPORT HALAMAN / SCREEN
import Home from "../screens/Home";
import Discover from "../screens/Discover";
import Bookmark from "../screens/Bookmark";
import Notification from "../screens/Notification";
import DetailRecipe from "../screens/DetailRecipe"; // Sudah diubah ke DetailRecipe

// IMPORT ICON
import {
  Home as HomeIcon,
  Search,
  Bookmark as BookmarkIcon,
  Bell,
} from "lucide-react-native";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// =======================================
// FUNGSI UNTUK MENU TAB BAWAH (BOTTOM TAB)
// =======================================
function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.green(), // Menggunakan warna hijau GoDiet
        tabBarInactiveTintColor: colors.grey(), // Menggunakan warna abu-abu
        tabBarStyle: {
          paddingBottom: 10,
          paddingTop: 8,
          height: 68,
          backgroundColor: colors.white(),
          borderTopWidth: 1,
          borderTopColor: colors.grey(0.1), // Transparansi 10%
        },
        tabBarLabelStyle: {
          marginTop: 2,
          fontSize: 10,
          fontFamily: fontType.button, // Menggunakan Poppins-Medium dari fonts.js
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: "Beranda",
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} />,
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Discover"
        component={Discover}
        options={{
          tabBarLabel: "Jelajahi",
          tabBarIcon: ({ color }) => <Search color={color} size={24} />,
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Bookmark"
        component={Bookmark}
        options={{
          tabBarLabel: "Simpan",
          tabBarIcon: ({ color }) => <BookmarkIcon color={color} size={24} />,
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Notification"
        component={Notification}
        options={{
          tabBarLabel: "Notifikasi",
          tabBarIcon: ({ color }) => <Bell color={color} size={24} />,
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

// =======================================
// ROUTER UTAMA APP (STACK NAVIGATOR)
// =======================================
const Router = () => {
  return (
    <Stack.Navigator>
      {/* Halaman utama berisi tab navigator */}
      <Stack.Screen
        name="MainApp"
        component={MainApp}
        options={{
          headerShown: false,
        }}
      />

      {/* Halaman Detail Resep */}
      <Stack.Screen
        name="DetailRecipe"
        component={DetailRecipe}
        options={{
          headerShown: false,
          animationEnabled: true,
          gestureEnabled: true,
          gestureDirection: "horizontal",
          ...TransitionPresets.SlideFromRightIOS, // Animasi slide dari kanan
        }}
      />
    </Stack.Navigator>
  );
};

export default Router;
