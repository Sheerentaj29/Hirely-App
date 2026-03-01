import React, { useContext } from 'react';
import { 
  View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../SavedContext';

const SavedJobsScreen = ({ navigation }) => {
  const { savedJobs, toggleSaveJob } = useSaved();

  const handleApply = (jobTitle) => {
    Alert.alert('Success', `Applied to ${jobTitle}`);
  };

  if (savedJobs.length === 0) {
    return (
      <View style={styles.centerEmpty}>
        <Ionicons name="bookmark-outline" size={60} color="#D1D5DB" />
        <Text style={styles.emptyText}>No saved jobs yet</Text>
        <Text style={styles.emptySubText}>Go to the Jobs tab to save internships.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Saved Internships</Text>
      <FlatList
        data={savedJobs}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.titleBlock}>
                <Text style={styles.jobTitle}>{item.title}</Text>
                <Text style={styles.companyName}>{item.company}</Text>
              </View>
              
              <View style={styles.buttonRow}>
                {/* Unsave Button */}
                <TouchableOpacity 
                  style={styles.iconBtnSaved} 
                  onPress={() => toggleSaveJob(item)}
                >
                  <Ionicons name="bookmark" size={22} color="#fff" />
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.applyBtn} onPress={() => handleApply(item.title)}>
                  <Text style={styles.applyText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.tagsRow}>
              <View style={styles.tag}><Text style={styles.tagText}>{item.jobType}</Text></View>
              <View style={styles.tag}><Text style={styles.tagText}>{item.location}</Text></View>
              <View style={styles.tag}><Text style={styles.tagText}>{item.salary}</Text></View>
            </View>
            
            <Text style={styles.desc} numberOfLines={3}>{item.description.replace(/<[^>]*>?/gm, '')}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  centerEmpty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#6B7280', marginTop: 10 },
  emptySubText: { fontSize: 14, color: '#9CA3AF', textAlign: 'center' },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#111827', margin: 20, marginBottom: 10 },
  listContent: { paddingHorizontal: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: '#6B7280', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  titleBlock: { flex: 1, marginRight: 10 },
  jobTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 4 },
  companyName: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  buttonRow: { flexDirection: 'row', alignItems: 'center' },
  iconBtnSaved: { width: 40, height: 40, borderRadius: 8, backgroundColor: '#2563EB', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  applyBtn: { backgroundColor: '#2563EB', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, alignSelf: 'center' },
  applyText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  tag: { backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, marginRight: 8, marginBottom: 5 },
  tagText: { color: '#2563EB', fontSize: 12, fontWeight: '600' },
  desc: { fontSize: 14, color: '#4B5563', lineHeight: 22 }
});

export default SavedJobsScreen;