import React, { useState, useContext } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../AuthContext';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert("Error", "Please fill all fields");
    const result = await login(email, password);
    if (!result.success) Alert.alert("Login Failed", result.message);
  };

  const SocialButton = ({ title, icon, color }) => (
    <TouchableOpacity style={[styles.socialBtn, { borderColor: color }]} onPress={() => Alert.alert("Social Login", `${title} clicked (Mock)`)}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={[styles.socialBtnText, { color }]}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to Hirely</Text>
        <Text style={styles.subtitle}>Find your dream Job today.</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} placeholder="Enter email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />

        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} placeholder="Enter password" value={password} onChangeText={setPassword} secureTextEntry />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryBtnText}>Log In</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider}><View style={styles.line}></View><Text style={styles.dividerText}>OR</Text><View style={styles.line}></View></View>

      <View style={styles.socialContainer}>
        <SocialButton title="Google" icon="logo-google" color="#DB4437" />
        <SocialButton title="LinkedIn" icon="logo-linkedin" color="#0077B5" />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  header: { marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#111827' },
  subtitle: { color: '#6B7280', marginTop: 5 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8, marginLeft: 4 },
  input: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 16, marginBottom: 20, fontSize: 16 },
  primaryBtn: { backgroundColor: '#2563EB', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
  dividerText: { marginHorizontal: 10, color: '#9CA3AF' },
  socialContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  socialBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12, borderRadius: 8, borderWidth: 1, marginHorizontal: 5 },
  socialBtnText: { marginLeft: 8, fontWeight: '600', fontSize: 14 },
  linkText: { textAlign: 'center', color: '#2563EB', fontWeight: '600', marginTop: 20 }
});

export default LoginScreen;