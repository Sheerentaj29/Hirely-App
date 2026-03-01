import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedJobs = await AsyncStorage.getItem('hirely_saved_jobs');
      const storedTheme = await AsyncStorage.getItem('hirely_theme');
      if (storedJobs) setSavedJobs(JSON.parse(storedJobs));
      if (storedTheme !== null) setIsDarkMode(JSON.parse(storedTheme));
    } catch (error) { console.log(error); }
  };

  const toggleSaveJob = (job) => {
    const exists = savedJobs.some((item) => item.id === job.id);
    let newSavedList = exists ? savedJobs.filter((item) => item.id !== job.id) : [...savedJobs, job];
    setSavedJobs(newSavedList);
    AsyncStorage.setItem('hirely_saved_jobs', JSON.stringify(newSavedList));
  };

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    AsyncStorage.setItem('hirely_theme', JSON.stringify(newMode));
  };

  return (
    <SavedContext.Provider value={{ savedJobs, toggleSaveJob, isDarkMode, toggleTheme }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => useContext(SavedContext);