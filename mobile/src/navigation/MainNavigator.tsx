import React from "react";
import { createBottomTabNavigator, BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import HomeScreen from "@screens/home/HomeScreen";
import SalonDetailsScreen from "@screens/home/SalonDetailsScreen";
import ServicesListScreen from "@screens/home/ServicesListScreen";
import BookingScreen from "@screens/booking/BookingScreen";
import PaymentScreen from "@screens/booking/PaymentScreen";
import BookingSuccessScreen from "@screens/booking/BookingSuccessScreen";
import ProfileScreen from "@screens/profile/ProfileScreen";
import EditProfileScreen from "@screens/profile/EditProfileScreen";
import BookingHistoryScreen from "@screens/profile/BookingHistoryScreen";
import { HomeStackParamList, MainTabParamList, ProfileStackParamList, BookingsStackParamList } from "./types";
import { useTheme } from "react-native-paper";

const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();
const BookingsStack = createNativeStackNavigator<BookingsStackParamList>();

const HomeStackNavigator = () => (
  <HomeStack.Navigator>
    <HomeStack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: "Discover" }}
    />
    <HomeStack.Screen
      name="SalonDetails"
      component= {SalonDetailsScreen}
      options={{ title: "Salon Details" }}
    />
    <HomeStack.Screen
      name="ServicesList"
      component={ServicesListScreen}
      options={{ title: "Services" }}
    />
    <HomeStack.Screen
      name="Booking"
      component={BookingScreen}
      options={{ title: "Book Appointment" }}
    />
    <HomeStack.Screen
      name="Payment"
      component={PaymentScreen}
      options={{ title: "Payment" }}
    />
    <HomeStack.Screen
      name="BookingSuccess"
      component={BookingSuccessScreen}
      options={{ headerShown: false }}
    />
  </HomeStack.Navigator>
);

const ProfileStackNavigator = () => (
  <ProfileStack.Navigator>
    <ProfileStack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: "Profile" }}
    />
    <ProfileStack.Screen
      name="EditProfile"
      component={EditProfileScreen}
      options={{ title: "Edit Profile" }}
    />
    <ProfileStack.Screen
      name="BookingHistory"
      component={BookingHistoryScreen}
      options={{ title: "Booking History" }}
    />
  </ProfileStack.Navigator>
);

const BookingsStackNavigator = () => (
  <BookingsStack.Navigator>
    <BookingsStack.Screen
      name="BookingHistory"
      component={BookingHistoryScreen}
      options={{ title: "My Bookings" }}
    />
  </BookingsStack.Navigator>
);

const MainNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }): BottomTabNavigationOptions => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.outline,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopWidth: 0,
          elevation: 8,
        },
        tabBarIcon: ({ color, size }: { color: string; size: number }) => {
          let iconName: keyof typeof MaterialCommunityIcons.glyphMap = "home";

          if (route.name === "HomeStack") iconName = "home-variant";
          if (route.name === "BookingsStack") iconName = "calendar-check";
          if (route.name === "ProfileStack") iconName = "account";

          return (
            <MaterialCommunityIcons name={iconName} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStackNavigator}
        options={{ tabBarLabel: "Home" }}
      />
      <Tab.Screen
        name="BookingsStack"
        component={BookingsStackNavigator}
        options={{ tabBarLabel: "Bookings" }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStackNavigator}
        options={{ tabBarLabel: "Profile" }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
