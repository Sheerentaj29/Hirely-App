import React, { useContext } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../AuthContext';
import { useSaved } from '../SavedContext';

const SettingsScreen = ({ navigation }) => {
  const { logout } = useAuth();
  const { isDarkMode, toggleTheme } = useSaved();
  
  // Mock State
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = React.useState(false);

  const SettingItem = ({ icon, title, subtitle, rightComponent, onPress, color = "#2563EB" }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.settingLeft}>
        <View style={[styles.iconBox, { backgroundColor: color + '15' }]}>
          <Ionicons name={icon} size={22} color={color} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} /> 
      </View>

      <ScrollView style={styles.scrollContent}>
        
        <Text style={styles.sectionHeader}>Account</Text>
        <View style={styles.sectionContainer}>
          <SettingItem 
            icon="person-outline" 
            title="Edit Profile" 
            subtitle="Update your personal details" 
            color="#2563EB"
            onPress={() => navigation.navigate('Tabs', { screen: 'Tabs', params: { screen: 'Profile' } })} 
          />
          <SettingItem 
            icon="lock-closed-outline" 
            title="Change Password" 
            subtitle="Security settings" 
            color="#F59E0B"
            onPress={() => Alert.alert("Security", "Redirect to Change Password flow...")}
          />
        </View>

        <Text style={styles.sectionHeader}>Preferences</Text>
        <View style={styles.sectionContainer}>
          <SettingItem 
            icon="notifications-outline" 
            title="Push Notifications" 
            rightComponent={
              <Switch 
                value={notificationsEnabled} 
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#E5E7EB', true: '#2563EB' }}
                thumbColor="#fff"
              />
            }
            color="#10B981"
          />
          <SettingItem 
            icon="moon-outline" 
            title="Dark Mode" 
            subtitle="Adjust appearance" 
            rightComponent={
              <Switch 
                value={isDarkMode} 
                onValueChange={toggleTheme}
                trackColor={{ false: '#E5E7EB', true: '#111827' }}
                thumbColor="#fff"
              />
            }
            color="#6366F1"
          />
          <SettingItem 
            icon="language-outline" 
            title="Language" 
            subtitle="English (US)" 
            color="#8B5CF6"
          />
        </View>

        <Text style={styles.sectionHeader}>Security</Text>
        <View style={styles.sectionContainer}>
          <SettingItem 
            icon="finger-print-outline" 
            title="Face ID / Biometrics" 
            rightComponent={
              <Switch 
                value={biometricsEnabled} 
                onValueChange={setBiometricsEnabled}
                trackColor={{ false: '#E5E7EB', true: '#10B981' }}
                thumbColor="#fff"
              />
            }
            color="#EC4899"
          />
          <SettingItem 
            icon="shield-checkmark-outline" 
            title="Privacy Policy" 
            color="#64748B"
            onPress={() => Alert.alert("Privacy", "Opening Privacy Policy...")}
          />
        </View>

        <Text style={styles.sectionHeader}>Support</Text>
        <View style={styles.sectionContainer}>
          <SettingItem 
            icon="help-circle-outline" 
            title="Help Center" 
            onPress={() => Alert.alert("Help", "Navigating to Help Center...")}
            color="#F97316"
          />
          <SettingItem 
            icon="information-circle-outline" 
            title="About Hirely" 
            subtitle="Version 1.0.0" 
            color="#64748B"
          />
        </View>

        <View style={styles.sectionContainer}>
          <TouchableOpacity style={styles.dangerBtn} onPress={() => Alert.alert("Delete Account", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            { text: "Delete", style: "destructive", onPress: () => Alert.alert("Deleted", "Account deleted.") }
          ])}>
            <Ionicons name="trash-outline" size={20} color="#EF4444" />
            <Text style={styles.dangerText}>Delete Account</Text>
          </TouchableOpacity>
        </View>
        
        <View style={{ height: 40 }} />
        {/* Wrapped strictly in Text */}
        <Text style={styles.versionText}>Hirely v1.0.0 (Build 2023)</Text>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20, backgroundColor: '#2563EB', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  scrollContent: { flex: 1 },
  sectionHeader: { fontSize: 13, fontWeight: '700', color: '#6B7280', marginLeft: 20, marginTop: 25, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  sectionContainer: { backgroundColor: '#fff', marginHorizontal: 20, borderRadius: 12, marginBottom: 10, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', backgroundColor: '#fff' },
  settingLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  textContainer: { flex: 1 },
  settingTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  settingSubtitle: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  dangerBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: '#fff' },
  dangerText: { color: '#EF4444', fontSize: 16, fontWeight: '600', marginLeft: 8 },
  versionText: { textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginBottom: 20 }
});

export default SettingsScreen;