import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userName, setUserName] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    isLoggedIn();
  }, []);

  const isLoggedIn = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const name = await AsyncStorage.getItem('userName');
      setUserToken(token);
      setUserName(name);
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const existingUsersJSON = await AsyncStorage.getItem('hirely_users');
      const users = existingUsersJSON ? JSON.parse(existingUsersJSON) : [];
      
      // Allow a "demo" login if no users exist yet
      if (users.length === 0 && email === 'demo@test.com' && password === '123456') {
         const newUser = { name: 'Demo User', email, password };
         await AsyncStorage.setItem('hirely_users', JSON.stringify([newUser]));
         return performLogin(newUser);
      }

      const user = users.find((u) => u.email === email && u.password === password);
      if (user) {
        return performLogin(user);
      }
      return { success: false, message: "Invalid credentials." };
    } catch (error) {
      return { success: false, message: "Login error." };
    }
  };

  const performLogin = async (user) => {
    const token = 'hirely-token-' + Date.now();
    setUserToken(token);
    setUserName(user.name);
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('userName', user.name);
    return { success: true };
  };

  const logout = async () => {
    setUserToken(null);
    setUserName(null);
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userName');
  };

    const signup = async (name, email, password, mobile, dob) => {
    try {
      const existingUsersJSON = await AsyncStorage.getItem('hirely_users');
      const existingUsers = existingUsersJSON ? JSON.parse(existingUsersJSON) : [];
      
      if (existingUsers.some((u) => u.email === email)) {
        return { success: false, message: "Email already registered." };
      }

      const newUser = { name, email, password, mobile, dob }; // <--- Save mobile and dob here
      existingUsers.push(newUser);
      await AsyncStorage.setItem('hirely_users', JSON.stringify(existingUsers));
      return { success: true, message: "Account created! Please login." };
    } catch (error) {
      return { success: false, message: "Signup failed." };
    }
  };

  return (
    <AuthContext.Provider value={{ userToken, userName, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;