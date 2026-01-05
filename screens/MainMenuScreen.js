import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const MENU_OPTIONS = [
  { label: 'TP 4 - Navigation Basics', route: 'TP4' },
  { label: 'TP 5 - Drawer + AuthContext', route: 'TP5' },
  { label: 'TP 6 - Redux Tasks', route: 'TP6' },
  { label: 'TP 7 - Remote/Offline Tasks', route: 'TP7' },
  { label: 'TP 8 - Firebase Tasks', route: 'TP8' },
];

const MainMenuScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TP Solutions Hub</Text>
      <Text style={styles.subtitle}>
        Choose a TP to explore its dedicated implementation.
      </Text>
      <ScrollView contentContainerStyle={styles.menu}>
        {MENU_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.route}
            style={styles.button}
            onPress={() => navigation.navigate(option.route)}
          >
            <Text style={styles.buttonText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 56,
    backgroundColor: '#0e1621',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#e6f1ff',
  },
  subtitle: {
    fontSize: 16,
    color: '#a9bed1',
    marginTop: 8,
    marginBottom: 24,
  },
  menu: {
    paddingBottom: 32,
  },
  button: {
    backgroundColor: '#2176ff',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#2176ff',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
  },
  buttonText: {
    color: '#f8fbff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default MainMenuScreen;
