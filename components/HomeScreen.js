import React, { useContext } from 'react';
import { View, StyleSheet, Text, FlatList, Image, TouchableOpacity, ScrollView, Dimensions, Alert, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../AuthContext';
import { useSaved } from '../SavedContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { logout , userName } = useAuth();
  const { savedJobs } = useSaved();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure?", [
      { text: "Cancel" },
      { text: "Yes", onPress: logout }
    ]);
  };

  const quickActions = [
    { id: '1', icon: 'business-outline', color: '#DBEAFE', text: 'Companies', nav: 'Jobs' },
    { id: '2', icon: 'bookmark-outline', color: '#FEF3C7', text: 'Saved', nav: 'Saved' },
  ];

  const notifications = [
    { id: '1', title: 'Application Viewed', desc: 'Google viewed your profile', time: '2h ago', icon: 'eye-outline', color: '#10B981' },
    { id: '2', title: 'New Internship Alert', desc: 'Meta is hiring React Developers', time: '5h ago', icon: 'briefcase-outline', color: '#3B82F6' },
    { id: '3', title: 'Interview Scheduled', desc: 'Zoom call with Amazon tomorrow', time: '1d ago', icon: 'calendar-outline', color: '#F59E0B' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {userName || 'User'}! 👋</Text>
          <Text style={styles.subGreeting}>Let's find your dream role.</Text>
        </View>
        <TouchableOpacity onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={{ marginRight: 10 }} />
        <TextInput placeholder="Search for jobs, companies..." style={styles.searchInput} placeholderTextColor="#9CA3AF" />
      </View>

      <View style={styles.banner}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={styles.bannerTitle}>Internship Fair</Text>
          <Text style={styles.bannerSubtitle}>Apply to top startups</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.gridContainer}>
        {quickActions.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[styles.gridItem, { backgroundColor: item.color }]}
            onPress={() => navigation.navigate('MainStack', { screen: 'Tabs', params: { screen: item.nav } })}
          >
            <Ionicons name={item.icon} size={32} color="#1F2937" />
            <Text style={styles.gridText}>
              {item.text} {item.id === '2' && `(${savedJobs.length || 0})`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.notificationList}>
        {notifications.map((item) => (
          <View key={item.id} style={styles.notificationItem}>
            <View style={[styles.notificationIcon, { backgroundColor: item.color + '20' }]}>
              <Ionicons name={item.icon} size={20} color={item.color} />
            </View>
            <View style={styles.notificationContent}>
              <Text style={styles.notifTitle}>{item.title}</Text>
              <Text style={styles.notifDesc}>{item.desc}</Text>
            </View>
            <Text style={styles.notifTime}>{item.time}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Popular Categories</Text>
      <View style={styles.categoryContainer}>
        {['Engineering', 'Design', 'Marketing', 'Data'].map((cat, index) => (
          <TouchableOpacity key={index} style={styles.chip}>
            <Text style={styles.chipText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10, backgroundColor: '#fff' },
  greeting: { fontSize: 24, fontWeight: '700', color: '#111827' },
  subGreeting: { fontSize: 14, color: '#6B7280' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 20, marginVertical: 15, paddingHorizontal: 15, paddingVertical: 12, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  searchInput: { flex: 1, fontSize: 15, color: '#1F2937' },
  banner: { flexDirection: 'row', backgroundColor: '#2563EB', marginHorizontal: 20, borderRadius: 16, padding: 20, marginBottom: 25, alignItems: 'center' },
  bannerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  bannerSubtitle: { fontSize: 12, color: '#DBEAFE' },
  bannerImage: { width: 60, height: 60, tintColor: '#fff' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 12, marginTop: 10 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 20 },
  seeAllText: { color: '#2563EB', fontSize: 14, fontWeight: '600' },
  
  gridContainer: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 10 },
  gridItem: { width: (width / 2) - 25, height: 120, borderRadius: 16, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  gridText: { marginTop: 10, fontSize: 15, fontWeight: '600', color: '#374151' },

  notificationList: { paddingHorizontal: 20, marginBottom: 10 },
  notificationItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 3, elevation: 1 },
  notificationIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  notificationContent: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 2 },
  notifDesc: { fontSize: 12, color: '#6B7280' },
  notifTime: { fontSize: 11, color: '#9CA3AF', marginLeft: 8 },

  categoryContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, marginBottom: 30 },
  chip: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  chipText: { color: '#4B5563', fontWeight: '500' }
});

export default HomeScreen;