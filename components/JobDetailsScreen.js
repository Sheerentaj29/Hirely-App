import React, { useEffect, useState } from 'react';
import { 
  View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../SavedContext';

const JobDetailsScreen = () => {
  const { savedJobs, toggleSaveJob } = useSaved();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://remotive.com/api/remote-jobs')
      .then((response) => response.json())
      .then((json) => {
        const jobData = json.jobs.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          company: item.company_name,
          location: item.candidate_required_location,
          jobType: item.job_type,
          salary: '$40k - $60k',
          url: item.url
        }));
        setJobs(jobData);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const handleApply = (jobTitle) => {
    Alert.alert('Success', `Applied to ${jobTitle}`);
  };

  const isJobSaved = (jobId) => {
    return savedJobs.some((item) => item.id === jobId);
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#2563EB" /></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Latest Internships</Text>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const saved = isJobSaved(item.id);
          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.titleBlock}>
                  <Text style={styles.jobTitle}>{item.title}</Text>
                  <Text style={styles.companyName}>{item.company}</Text>
                </View>
                
                <View style={styles.buttonRow}>
                  <TouchableOpacity 
                    style={[styles.iconBtn, saved && styles.iconBtnSaved]} 
                    onPress={() => toggleSaveJob(item)}
                  >
                    <Ionicons 
                      name={saved ? "bookmark" : "bookmark-outline"} 
                      size={22} 
                      color={saved ? "#fff" : "#9CA3AF"} 
                    />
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
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#111827', margin: 20, marginBottom: 10 },
  listContent: { paddingHorizontal: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: '#6B7280', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  titleBlock: { flex: 1, marginRight: 10 },
  jobTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 4 },
  companyName: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  buttonRow: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { width: 40, height: 40, borderRadius: 8, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  iconBtnSaved: { backgroundColor: '#2563EB' },
  applyBtn: { backgroundColor: '#2563EB', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, alignSelf: 'center' },
  applyText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  tag: { backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, marginRight: 8, marginBottom: 5 },
  tagText: { color: '#2563EB', fontSize: 12, fontWeight: '600' },
  desc: { fontSize: 14, color: '#4B5563', lineHeight: 22 }
});

export default JobDetailsScreen;