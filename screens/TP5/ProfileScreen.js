import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP5 - Profile</Text>
      {user ? (
        <>
          <Text style={styles.label}>Welcome, {user.displayName}</Text>
          <Text style={styles.label}>Email: {user.email}</Text>
        </>
      ) : (
        <Text style={styles.label}>You are not logged in.</Text>
      )}
      <Button title="Logout" onPress={logout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#0f172a',
  },
  title: {
    fontSize: 24,
    color: '#f1f5f9',
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontSize: 18,
    color: '#e2e8f0',
    marginBottom: 8,
  },
});

export default ProfileScreen;
