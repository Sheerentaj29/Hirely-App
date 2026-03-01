import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Imports
import { AuthProvider, useAuth } from './AuthContext';
import { SavedProvider, useSaved } from './SavedContext';
import HomeScreen from './components/HomeScreen';
import JobDetailsScreen from './components/JobDetailsScreen';
import SavedJobsScreen from './components/SavedJobsScreen';
import ProfileScreen from './components/ProfileScreen';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import SettingsScreen from './components/SettingsScreen';

// Custom Dark Theme
const MyDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#2563EB',
    background: '#111827',
    card: '#1F2937',
    text: '#F3F4F6',
    border: '#374151',
  },
};

// --- NAVIGATORS ---
const Stack = createStackNavigator();
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Signup" component={SignupScreen} />
  </Stack.Navigator>
);

const Tab = createBottomTabNavigator();
const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route, navigation }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Jobs') iconName = focused ? 'briefcase' : 'briefcase-outline';
        else if (route.name === 'Saved') iconName = focused ? 'bookmark' : 'bookmark-outline';
        else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#2563EB',
      tabBarInactiveColor: '#9CA3AF',
      headerShown: route.name === 'Home',
      headerStyle: { backgroundColor: '#2563EB' },
      headerTintColor: '#fff',
      headerTitle: 'Hirely',
      headerTitleAlign: 'center',
      headerLeft: () => (
        route.name === 'Home' ? (
          <TouchableOpacity onPress={() => navigation.openDrawer()} style={{ marginLeft: 15 }}>
            <Ionicons name="menu" size={26} color="#fff" />
          </TouchableOpacity>
        ) : null
      ),
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Jobs" component={JobDetailsScreen} />
    <Tab.Screen name="Saved" component={SavedJobsScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const MainStack = createStackNavigator();
const MainStackNavigator = () => (
  <MainStack.Navigator screenOptions={{ headerShown: false }}>
    <MainStack.Screen name="Tabs" component={TabNavigator} />
    <MainStack.Screen name="Settings" component={SettingsScreen} />
  </MainStack.Navigator>
);

// Drawer Item Component
const DrawerItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.drawerItem} onPress={onPress}>
    <Ionicons name={icon} size={22} color="#374151" style={{ marginRight: 15 }} />
    <Text style={styles.drawerItemText}>{label}</Text>
  </TouchableOpacity>
);

const CustomDrawerContent = (props) => {
  const { logout } = useAuth();
  return (
    <ScrollView style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <View style={styles.logoBox}><Text style={styles.logoText}>H</Text></View>
        <Text style={styles.drawerTitle}>Hirely</Text>
      </View>
      
      {/* FIX: Use unique names for Drawer navigation to avoid 'Tabs > Tabs' warning */}
      <DrawerItem 
        icon="home-outline" 
        label="Home" 
        onPress={() => { props.navigation.navigate('Tabs', { screen: 'Home' }); }} 
      />
      <DrawerItem 
        icon="briefcase-outline" 
        label="Job Details" 
        onPress={() => { props.navigation.navigate('Tabs', { screen: 'Jobs' }); }} 
      />
      <DrawerItem 
        icon="bookmark-outline" 
        label="Saved" 
        onPress={() => { props.navigation.navigate('Tabs', { screen: 'Saved' }); }} 
      />
      <DrawerItem 
        icon="person-outline" 
        label="Profile" 
        onPress={() => { props.navigation.navigate('Tabs', { screen: 'Profile' }); }} 
      />
      <DrawerItem 
        icon="settings-outline" 
        label="Settings" 
        onPress={() => { 
          props.navigation.navigate('Tabs', { screen: 'Settings' }); 
        }} 
      />
      
      <View style={styles.drawerFooter}>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const Drawer = createDrawerNavigator();
const MainDrawer = () => (
  <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />} screenOptions={{ headerShown: false, drawerStyle: { width: 280 } }}>
    <Drawer.Screen name="Tabs" component={MainStackNavigator} />
  </Drawer.Navigator>
);

// ROOT COMPONENT
const RootNavigator = () => {
  const { userToken, isLoading } = useAuth();
  const { isDarkMode } = useSaved();

  if (isLoading) return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator size="large" color="#2563EB"/></View>;

  return (
    <NavigationContainer theme={isDarkMode ? MyDarkTheme : DefaultTheme}>
      {userToken ? <MainDrawer /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <SavedProvider>
          <RootNavigator />
        </SavedProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  drawerHeader: { alignItems: 'center', marginBottom: 20 },
  logoBox: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#2563EB', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  logoText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  drawerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  drawerItem: { flexDirection: 'row', paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  drawerItemText: { fontSize: 16, color: '#374151' },
  drawerFooter: { marginTop: 'auto', padding: 20 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12, backgroundColor: '#FEF2F2', borderRadius: 8 },
  logoutText: { color: '#EF4444', marginLeft: 8, fontWeight: '600' }
});