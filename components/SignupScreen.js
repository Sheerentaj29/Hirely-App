import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, ScrollView, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../AuthContext';
import DateTimePicker from '@react-native-community/datetimepicker';

const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [dob, setDob] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();

  const handleSignup = async () => {
    if (!name || !email || !password || !mobile) {
      return Alert.alert("Required", "Please fill all fields.");
    }
    if (mobile.length < 10) {
      return Alert.alert("Invalid Mobile", "Please enter a valid 10-digit mobile number.");
    }
    setLoading(true);
    const res = await signup(name, email, password, mobile, dob);
    setLoading(false);

    if (res.success) {
      Alert.alert("Welcome!", "Account created successfully. Please login.", [
        { text: "Go to Login", onPress: () => navigation.navigate('Login') }
      ]);
    } else {
      Alert.alert("Error", res.message);
    }
  };

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || dob;
    setShowDatePicker(Platform.OS === 'ios');
    setDob(currentDate.toISOString().split('T')[0]);
  };

  // Reusable Input Component for consistent styling
  const InputField = ({ icon, placeholder, value, onChangeText, keyboardType, secureTextEntry, isDate, onPress }) => {
    return (
      <TouchableOpacity 
        style={styles.inputContainer} 
        activeOpacity={1}
        onPress={isDate ? onPress : null}
        disabled={isDate ? false : true}
      >
        <Ionicons name={icon} size={22} color="#9CA3AF" style={styles.inputIcon} />
        {isDate ? (
          <Text style={dob ? styles.inputText : styles.placeholderText}>
            {dob || placeholder}
          </Text>
        ) : (
          <TextInput 
            style={styles.inputText} 
            placeholder={placeholder} 
            placeholderTextColor="#9CA3AF"
            value={value} 
            onChangeText={onChangeText} 
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
            autoCapitalize="none"
          />
        )}
        {isDate && <Ionicons name="chevron-down" size={20} color="#9CA3AF" />}
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join Hirely and find your dream job today.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <InputField 
            icon="person-outline" 
            placeholder="Full Name" 
            value={name} 
            onChangeText={setName} 
          />
          
          <InputField 
            icon="mail-outline" 
            placeholder="Email Address" 
            value={email} 
            onChangeText={setEmail} 
            keyboardType="email-address"
          />

          <InputField 
            icon="call-outline" 
            placeholder="Mobile Number" 
            value={mobile} 
            onChangeText={setMobile} 
            keyboardType="phone-pad"
            maxLength={10}
          />

          <InputField 
            icon="calendar-outline" 
            placeholder="Date of Birth" 
            value={dob} 
            onChangeText={setDob}
            isDate={true}
            onPress={() => setShowDatePicker(true)}
          />
          
          {showDatePicker && (
            <DateTimePicker
              value={dob ? new Date(dob) : new Date()}
              mode="date"
              display="default"
              onChange={onChangeDate}
              maximumDate={new Date()}
            />
          )}

          <InputField 
            icon="lock-closed-outline" 
            placeholder="Password" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry={true}
          />

          <TouchableOpacity style={styles.button} onPress={handleSignup} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.linkText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { paddingHorizontal: 24, paddingTop: 40, paddingBottom: 20, backgroundColor: '#F9FAFB' },
  title: { fontSize: 32, fontWeight: '800', color: '#111827', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#6B7280', marginBottom: 30 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 30 },
  
  card: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 24, 
    padding: 30, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 10 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 20, 
    elevation: 5 
  },
  
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F3F4F6', 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    paddingVertical: 4, 
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  inputIcon: { marginRight: 12 },
  inputText: { flex: 1, fontSize: 16, color: '#111827', paddingVertical: 12 },
  placeholderText: { flex: 1, fontSize: 16, color: '#9CA3AF', paddingVertical: 12 },

  button: { 
    backgroundColor: '#2563EB', 
    paddingVertical: 18, 
    borderRadius: 16, 
    alignItems: 'center', 
    marginTop: 10,
    shadowColor: '#2563EB', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 8, 
    elevation: 5 
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '700', letterSpacing: 0.5 },
  
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  footerText: { fontSize: 15, color: '#6B7280' },
  linkText: { fontSize: 15, fontWeight: '700', color: '#2563EB', marginLeft: 5 }
});

export default SignupScreen;