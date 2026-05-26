import React from "react";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home as HomeIcon, Bookmark as BookmarkIcon, Compass, User } from "lucide-react-native"; 

// Import Screens (Autentikasi & Splash)
import SplashScreens from "../screens/SplashScreens"; // ✅ TAMBAHAN IMPORT SPLASH
import Login from "../screens/Login";                 // ✅ TAMBAHAN IMPORT LOGIN
import Register from "../screens/Register";           // ✅ TAMBAHAN IMPORT REGISTER

// Import Screens (Fitur Utama)
import Home from "../screens/Home";
import Discover from "../screens/Discover";
import Bookmark from "../screens/Bookmark";
import Profile from "../screens/Profile"; 
import Search from "../screens/Search";
import AddRecipe from "../screens/AddRecipe";
import DetailRecipe from "../screens/DetailRecipe"; 
import EditRecipeForm from "../screens/EditRecipeForm"; 
import colors from "../../assets/theme/colors";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainApp = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green(),
        tabBarInactiveTintColor: colors.grey(),
        tabBarStyle: { height: 65, paddingBottom: 10, paddingTop: 10 },
      }}
    >
      <Tab.Screen 
        name="Beranda" 
        component={Home} 
        options={{ tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} /> }} 
      />
      <Tab.Screen 
        name="Jelajahi" 
        component={Discover} 
        options={{ tabBarIcon: ({ color }) => <Compass color={color} size={24} /> }} 
      />
      <Tab.Screen 
        name="Simpan" 
        component={Bookmark} 
        options={{ tabBarIcon: ({ color }) => <BookmarkIcon color={color} size={24} /> }} 
      />
      <Tab.Screen 
        name="Profil" 
        component={Profile} 
        options={{ tabBarIcon: ({ color }) => <User color={color} size={24} /> }} 
      />
    </Tab.Navigator>
  );
};

const Router = () => {
  return (
    // ✅ Mengubah rute awal awal aplikasi (initialRouteName) langsung ke SplashScreens
    <Stack.Navigator initialRouteName="SplashScreens">
      
      {/* 🔐 SCREEN GRUP AUTENTIKASI DAN SPLASH */}
      <Stack.Screen 
        name="SplashScreens" 
        component={SplashScreens} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Login" 
        component={Login} 
        options={{ 
          headerShown: false,
          ...TransitionPresets.FadeFromBottomAndroid // Efek transisi halus saat masuk login
        }} 
      />
      <Stack.Screen 
        name="Register" 
        component={Register} 
        options={{ 
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS 
        }} 
      />

      {/* 🌐 SCREEN UTAMA & NAVIGASI TAB */}
      <Stack.Screen name="MainApp" component={MainApp} options={{ headerShown: false }} />
      
      {/* 🍲 SCREEN FITUR RESEP */}
      <Stack.Screen 
        name="DetailRecipe" 
        component={DetailRecipe} 
        options={{ 
          headerShown: false, 
          ...TransitionPresets.SlideFromRightIOS 
        }} 
      />
      
      <Stack.Screen 
        name="Search" 
        component={Search} 
        options={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }} 
      />
      
      <Stack.Screen 
        name="AddRecipe" 
        component={AddRecipe} 
        options={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }} 
      />

      <Stack.Screen 
        name="EditRecipeForm" 
        component={EditRecipeForm} 
        options={{ 
          headerShown: false, 
          ...TransitionPresets.SlideFromRightIOS 
        }} 
      />
    </Stack.Navigator>
  );
};

export default Router;