import React, { useState, useContext, useEffect } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { useAuth } from '../AuthContext';

const ProfileScreen = () => {
  const { userName } = useAuth();
  const [name, setName] = useState(userName || 'User');
  const [email, setEmail] = useState('user@hirely.com');
  const [image, setImage] = useState(null);
  const [resume, setResume] = useState(null);

  const pickImage = async () => {
    let res = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1] });
    if (!res.canceled) setImage(res.assets[0].uri);
  };

  const pickResume = async () => {
    let res = await DocumentPicker.getDocumentAsync({ type: "*/*" });
    if (!res.canceled) { setResume(res.assets[0].name); Alert.alert("Uploaded", resume); }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={pickImage}>
          {image ? <Image source={{ uri: image }} style={styles.avatar} /> : <View style={[styles.avatar, styles.placeholder]}><Ionicons name="camera" size={30} color="#9CA3AF"/></View>}
        </TouchableOpacity>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>Intern</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />
        
        <Text style={styles.label}>Email</Text>
        <TextInput style={[styles.input, { backgroundColor: '#F3F4F6' }]} value={email} editable={false} />
        
        <Text style={styles.label}>Resume</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={pickResume}>
          <Ionicons name="document-text-outline" size={24} color="#2563EB" />
          <Text style={styles.uploadText}>{resume || "Upload Resume (PDF/DOCX)"}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.saveBtn}><Text style={styles.saveText}>Save Profile</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { alignItems: 'center', paddingVertical: 40, backgroundColor: '#fff', marginBottom: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15, borderWidth: 3, borderColor: '#fff', shadowColor: '#000', shadowOffset: {width:0, height:4}, shadowOpacity: 0.1, elevation: 5 },
  placeholder: { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  role: { color: '#6B7280' },
  form: { paddingHorizontal: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8, marginLeft: 4 },
  input: { backgroundColor: '#fff', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 20, fontSize: 16 },
  uploadBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 12, borderWidth: 2, borderColor: '#E5E7EB', borderStyle: 'dashed', marginBottom: 20 },
  uploadText: { marginLeft: 12, color: '#374151' },
  saveBtn: { backgroundColor: '#2563EB', padding: 16, borderRadius: 12, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
export default ProfileScreen;