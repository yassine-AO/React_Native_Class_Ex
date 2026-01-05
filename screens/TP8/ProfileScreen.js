import React from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppBar from '../../components/AppBar';
import { useFirebaseAuth } from '../../context/FirebaseAuthContext';

const ProfileScreen = () => {
  const { user, signOut } = useFirebaseAuth();

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Sign in to view your Firebase profile.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppBar title="TP8 Profile" subtitle="Firebase user details" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>UID</Text>
          <Text style={styles.value}>{user.uid}</Text>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
          {user.displayName ? (
            <>
              <Text style={styles.label}>Display Name</Text>
              <Text style={styles.value}>{user.displayName}</Text>
            </>
          ) : null}
          <Button title="Sign out" onPress={signOut} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#020617',
  },
  info: {
    color: '#cbd5f5',
  },
  content: {
    padding: 24,
  },
  card: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 24,
    gap: 12,
  },
  label: {
    fontSize: 14,
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    color: '#e2e8f0',
  },
});

export default ProfileScreen;
